/**
 * 搜索结果合并、去重与构图方向过滤工具（纯函数，便于单元测试）
 */

import type { ImageItem } from './types';

export type OrientationFilter = 'all' | 'landscape' | 'portrait' | 'square';

/**
 * 判断图片是否符合指定构图方向（若上游未提供宽高，则在非 all 时保守跳过）
 */
export function matchesOrientation(item: Pick<ImageItem, 'width' | 'height'>, orientation: OrientationFilter): boolean {
  if (orientation === 'all') return true;
  if (!item.width || !item.height || item.width <= 0 || item.height <= 0) {
    return false;
  }
  const ratio = item.width / item.height;
  if (orientation === 'landscape') return ratio >= 1.15;
  if (orientation === 'portrait') return ratio <= 0.87;
  if (orientation === 'square') return ratio > 0.87 && ratio < 1.15;
  return true;
}

/**
 * 轮询交错合并多图源结果，避免单个图源霸占前排，同时按 URL 去重
 */
export function interleaveAndDedupe(buckets: ImageItem[][]): ImageItem[] {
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
