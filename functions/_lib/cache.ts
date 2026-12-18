/**
 * Cloudflare 边缘缓存与简易限流工具
 */

const ipBuckets = new Map<string, { count: number; resetAt: number }>();

/**
 * 轻量级按 IP 软限流（每个边缘节点实例内有效，防止恶意刷接口耗尽上游免费额度）
 */
export function checkRateLimit(request: Request, maxPerMinute = 30): { allowed: boolean; retryAfterSec: number } {
  const ip =
    request.headers.get('CF-Connecting-IP') ||
    request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ||
    'local';

  const now = Date.now();
  const bucket = ipBuckets.get(ip);

  if (!bucket || now >= bucket.resetAt) {
    ipBuckets.set(ip, { count: 1, resetAt: now + 60_000 });
    // 顺手清理过期桶避免内存缓慢增长
    if (ipBuckets.size > 500) {
      for (const [k, v] of ipBuckets.entries()) {
        if (now >= v.resetAt) ipBuckets.delete(k);
      }
    }
    return { allowed: true, retryAfterSec: 0 };
  }

  if (bucket.count >= maxPerMinute) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
    };
  }

  bucket.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

export async function getEdgeCache(cacheKeyUrl: string): Promise<Response | undefined> {
  try {
    const cache = (caches as unknown as { default?: Cache }).default;
    if (!cache) return undefined;
    return await cache.match(new Request(cacheKeyUrl, { method: 'GET' }));
  } catch {
    return undefined;
  }
}

export async function putEdgeCache(cacheKeyUrl: string, response: Response): Promise<void> {
  try {
    const cache = (caches as unknown as { default?: Cache }).default;
    if (!cache) return;
    await cache.put(new Request(cacheKeyUrl, { method: 'GET' }), response.clone());
  } catch {
    // 本地预览或受限环境跳过边缘缓存写入
  }
}

export function jsonResponse(body: unknown, status = 200, extraHeaders: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
      ...extraHeaders,
    },
  });
}
