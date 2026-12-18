import test from 'node:test';
import assert from 'node:assert/strict';
import { prepareQuery } from '../functions/_lib/query-helper.ts';
import { interleaveAndDedupe, matchesOrientation } from '../functions/_lib/merge.ts';
import type { ImageItem } from '../functions/_lib/types.ts';

function mockImage(id: string, url: string, width: number | null = 1600, height: number | null = 900): ImageItem {
  return {
    id,
    source: 'nasa',
    sourceNameZh: 'NASA',
    sourceNameEn: 'NASA',
    title: id,
    description: '',
    thumbnailUrl: url,
    previewUrl: url,
    fullUrl: url,
    pageUrl: 'https://images.nasa.gov/',
    width,
    height,
    author: 'NASA',
    authorUrl: null,
    licenseCategory: 'public-domain',
    licenseName: 'NASA Public Domain',
    licenseUrl: 'https://www.nasa.gov/',
    attributionRequired: false,
    attributionTextZh: 'NASA',
    attributionTextEn: 'NASA',
  };
}

test('prepareQuery: 中文关键词自动映射为英文检索词', () => {
  const r1 = prepareQuery('星云');
  assert.equal(r1.blocked, false);
  assert.equal(r1.translated, true);
  assert.equal(r1.englishQuery, 'nebula');

  const r2 = prepareQuery('  雪山  风景 ');
  assert.equal(r2.translated, true);
  assert.ok(r2.englishQuery.includes('mountain'));
  assert.ok(r2.englishQuery.includes('landscape'));
});

test('prepareQuery: 英文关键词不误翻译，且正常词不误拦截', () => {
  const r = prepareQuery('golden sunset mountain');
  assert.equal(r.blocked, false);
  assert.equal(r.translated, false);
  assert.equal(r.englishQuery, 'golden sunset mountain');

  // 包含子串但非独立违禁词（如 Essex / Sussex）不应误杀
  const safeWord = prepareQuery('Sussex landscape');
  assert.equal(safeWord.blocked, false);
});

test('prepareQuery: 拦截中英文显式违禁敏感词（保护 AdSense 合规）', () => {
  assert.equal(prepareQuery('nsfw wallpaper').blocked, true);
  assert.equal(prepareQuery('色情图片').blocked, true);
  assert.equal(prepareQuery('NUDE art').blocked, true);
});

test('matchesOrientation: 横图/竖图/方图比例判定准确', () => {
  assert.equal(matchesOrientation({ width: 1920, height: 1080 }, 'landscape'), true);
  assert.equal(matchesOrientation({ width: 1920, height: 1080 }, 'portrait'), false);
  assert.equal(matchesOrientation({ width: 1080, height: 1920 }, 'portrait'), true);
  assert.equal(matchesOrientation({ width: 1000, height: 1000 }, 'square'), true);
  assert.equal(matchesOrientation({ width: null, height: null }, 'all'), true);
  assert.equal(matchesOrientation({ width: null, height: null }, 'landscape'), false);
});

test('interleaveAndDedupe: 轮询交错合并多图源并按 URL 去重', () => {
  const b1 = [mockImage('a1', 'https://ex.com/1.jpg'), mockImage('a2', 'https://ex.com/2.jpg')];
  const b2 = [mockImage('b1', 'https://ex.com/3.jpg'), mockImage('b2', 'https://ex.com/1.jpg')];
  const merged = interleaveAndDedupe([b1, b2]);

  assert.deepEqual(
    merged.map((m) => m.id),
    ['a1', 'b1', 'a2']
  );
});
