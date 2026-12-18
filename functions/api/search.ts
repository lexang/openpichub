import type { Env, ImageItem, SearchResponse, SourceId, SourceRunStat } from '../_lib/types';
import { listSources, runSourceAdapter } from '../_lib/sources';
import { prepareQuery } from '../_lib/query-helper';
import { checkRateLimit, getEdgeCache, jsonResponse, putEdgeCache } from '../_lib/cache';

/**
 * 轮询交错合并多图源结果，避免单个图源霸占前排，同时按 URL 去重
 */
function interleaveAndDedupe(buckets: ImageItem[][]): ImageItem[] {
  const merged: ImageItem[] = [];
  const seenUrls = new Set<string>();
  const maxLen = Math.max(0, ...buckets.map((b) => b.length));

  for (let i = 0; i < maxLen; i += 1) {
    for (const list of buckets) {
      const item = list[i];
      if (!item) continue;
      const dedupeKey = item.fullUrl || item.thumbnailUrl;
      if (seenUrls.has(dedupeKey)) continue;
      seenUrls.add(dedupeKey);
      merged.push(item);
    }
  }
  return merged;
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const { request, env, waitUntil } = context;

  // 1. 软限流
  const rate = checkRateLimit(request, 35);
  if (!rate.allowed) {
    return jsonResponse(
      {
        error: '请求过于频繁，请稍后再试 / Too many requests, please retry shortly.',
        retryAfterSec: rate.retryAfterSec,
      },
      429,
      { 'Retry-After': String(rate.retryAfterSec) }
    );
  }

  const url = new URL(request.url);
  const qParam = (url.searchParams.get('q') || '').trim();
  const lang: 'zh' | 'en' = url.searchParams.get('lang') === 'en' ? 'en' : 'zh';
  const page = Math.max(1, Math.min(10, Number.parseInt(url.searchParams.get('page') || '1', 10) || 1));
  const perSource = Math.max(4, Math.min(16, Number.parseInt(url.searchParams.get('limit') || '10', 10) || 10));
  const cc0Only = url.searchParams.get('cc0Only') === '1' || url.searchParams.get('cc0Only') === 'true';

  if (!qParam) {
    return jsonResponse({ error: '缺少搜索关键词 q / Missing query parameter q' }, 400);
  }

  const prepared = prepareQuery(qParam);
  if (prepared.blocked) {
    const blockedBody: SearchResponse = {
      query: prepared.rawQuery,
      englishQuery: prepared.englishQuery,
      translated: false,
      lang,
      page,
      cc0Only,
      cached: false,
      totalReturned: 0,
      items: [],
      sourceStats: [],
      blockedReason:
        lang === 'zh'
          ? '该关键词触发安全内容过滤规则，请更换健康合规的素材关键词。'
          : 'This query is restricted by Safe Search policy. Please try another keyword.',
    };
    return jsonResponse(blockedBody, 200, { 'Cache-Control': 'public, max-age=300' });
  }

  // 2. 解析并校验选中的图源
  const allSources = listSources(env);
  const enabledMap = new Map(allSources.filter((s) => s.enabled).map((s) => [s.id, s]));
  const rawSources = (url.searchParams.get('sources') || '')
    .split(',')
    .map((s) => s.trim() as SourceId)
    .filter((s) => enabledMap.has(s));

  // 默认自动启用所有已激活图源（若激活超过 6 个则优先取最均衡的 6 个，避免子请求过多）
  const selectedIds: SourceId[] =
    rawSources.length > 0
      ? Array.from(new Set(rawSources)).slice(0, 8)
      : Array.from(enabledMap.keys()).slice(0, 7);

  // 3. 边缘缓存查询（规范化缓存 Key）
  const normalizedCacheUrl = new URL(url.origin + url.pathname);
  normalizedCacheUrl.searchParams.set('q', prepared.rawQuery.toLowerCase());
  normalizedCacheUrl.searchParams.set('lang', lang);
  normalizedCacheUrl.searchParams.set('page', String(page));
  normalizedCacheUrl.searchParams.set('limit', String(perSource));
  normalizedCacheUrl.searchParams.set('cc0Only', cc0Only ? '1' : '0');
  normalizedCacheUrl.searchParams.set('sources', [...selectedIds].sort().join(','));

  const cacheKey = normalizedCacheUrl.toString();
  const hit = await getEdgeCache(cacheKey);
  if (hit) {
    const cachedData = (await hit.json()) as SearchResponse;
    return jsonResponse(
      { ...cachedData, cached: true },
      200,
      {
        'Cache-Control': 'public, max-age=300, s-maxage=1800',
        'X-Cache': 'HIT',
      }
    );
  }

  // 4. 并发拉取各官方开放 API
  const tasks = selectedIds.map(async (sourceId) => {
    const meta = enabledMap.get(sourceId)!;
    const t0 = Date.now();
    try {
      const items = await runSourceAdapter(
        sourceId,
        {
          rawQuery: prepared.rawQuery,
          englishQuery: prepared.englishQuery,
          lang,
          page,
          perSource,
          cc0Only,
        },
        env
      );
      const stat: SourceRunStat = {
        source: sourceId,
        nameZh: meta.nameZh,
        nameEn: meta.nameEn,
        ok: true,
        count: items.length,
        durationMs: Date.now() - t0,
      };
      return { items, stat };
    } catch (err) {
      const stat: SourceRunStat = {
        source: sourceId,
        nameZh: meta.nameZh,
        nameEn: meta.nameEn,
        ok: false,
        count: 0,
        durationMs: Date.now() - t0,
        error: err instanceof Error ? err.message : 'Unknown upstream error',
      };
      return { items: [] as ImageItem[], stat };
    }
  });

  const settled = await Promise.all(tasks);
  const items = interleaveAndDedupe(settled.map((r) => r.items));
  const sourceStats = settled.map((r) => r.stat);

  const payload: SearchResponse = {
    query: prepared.rawQuery,
    englishQuery: prepared.englishQuery,
    translated: prepared.translated,
    lang,
    page,
    cc0Only,
    cached: false,
    totalReturned: items.length,
    items,
    sourceStats,
  };

  // 只在有有效结果时写入边缘缓存（30 分钟），避免缓存上游偶发超时
  const cacheHeader = items.length > 0 ? 'public, max-age=300, s-maxage=1800' : 'public, max-age=30';
  const resp = jsonResponse(payload, 200, {
    'Cache-Control': cacheHeader,
    'X-Cache': 'MISS',
  });

  if (items.length > 0) {
    waitUntil(putEdgeCache(cacheKey, resp));
  }

  return resp;
};
