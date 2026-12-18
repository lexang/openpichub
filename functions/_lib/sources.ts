/**
 * 官方开放 API 图源适配器（全部基于官方公开 JSON API，无浏览器爬虫依赖）
 * - 第一层（7 个）：免 API Key，零配置开箱即用，均为公有领域 / CC0 / CC-BY 开源资源
 * - 第二层（3 个）：配置官方免费 API Key 后自动激活，提供主流商业摄影高清素材
 */

import type { Env, ImageItem, LicenseCategory, OrientationFilter, SourceDescriptor, SourceId } from './types';
import { matchesOrientation } from './merge';

const DEFAULT_UA =
  'Mozilla/5.0 (compatible; OpenPicHub/1.0; +https://openpichub.pages.dev)';

function getUA(env: Env): string {
  return env.UPSTREAM_USER_AGENT || DEFAULT_UA;
}

function stripHtml(input: string | undefined | null): string {
  if (!input) return '';
  return input
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function ensureHttps(url: string | undefined | null): string {
  if (!url) return '';
  if (url.startsWith('//')) return `https:${url}`;
  if (url.startsWith('http://')) return `https://${url.slice(7)}`;
  return url;
}

async function fetchJson<T>(url: string, env: Env, extraHeaders: Record<string, string> = {}, timeoutMs = 6500): Promise<T> {
  const res = await fetch(url, {
    headers: {
      Accept: 'application/json',
      'User-Agent': getUA(env),
      ...extraHeaders,
    },
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return (await res.json()) as T;
}

export function listSources(env: Env): SourceDescriptor[] {
  return [
    {
      id: 'unsplash',
      nameZh: 'Unsplash 官方图库',
      nameEn: 'Unsplash',
      category: 'photography',
      requiresKey: true,
      enabled: Boolean(env.UNSPLASH_ACCESS_KEY),
      supportsChinese: false,
      defaultLicense: 'free-commercial',
      website: 'https://unsplash.com/',
      descriptionZh: '全球顶级高审美免费摄影图库；配置 UNSPLASH_ACCESS_KEY 后自动启用。',
      descriptionEn: 'High-resolution editorial and creative photography (activates with UNSPLASH_ACCESS_KEY).',
    },
    {
      id: 'pexels',
      nameZh: 'Pexels 官方图库',
      nameEn: 'Pexels',
      category: 'photography',
      requiresKey: true,
      enabled: Boolean(env.PEXELS_API_KEY),
      supportsChinese: true,
      defaultLicense: 'free-commercial',
      website: 'https://www.pexels.com/',
      descriptionZh: '高质量现代商业与生活方式免费摄影图库；配置 PEXELS_API_KEY 后自动启用。',
      descriptionEn: 'Curated modern commercial stock photography (activates with PEXELS_API_KEY).',
    },
    {
      id: 'pixabay',
      nameZh: 'Pixabay 官方图库',
      nameEn: 'Pixabay',
      category: 'photography',
      requiresKey: true,
      enabled: Boolean(env.PIXABAY_API_KEY),
      supportsChinese: true,
      defaultLicense: 'free-commercial',
      website: 'https://pixabay.com/',
      descriptionZh: '主流商业免费摄影与插画图库，支持中文直搜；配置 PIXABAY_API_KEY 后自动启用。',
      descriptionEn: 'Popular royalty-free commercial photography and vectors (activates with PIXABAY_API_KEY).',
    },
    {
      id: 'wikimedia',
      nameZh: '维基共享资源',
      nameEn: 'Wikimedia Commons',
      category: 'general',
      requiresKey: false,
      enabled: true,
      supportsChinese: true,
      defaultLicense: 'cc-by',
      website: 'https://commons.wikimedia.org/',
      descriptionZh: '全球最大开放媒体库，涵盖风景、建筑、科学、历史与百科高清素材，支持中英文检索。',
      descriptionEn: 'World largest open media archive with CC & Public Domain images across every topic.',
    },
    {
      id: 'nasa',
      nameZh: 'NASA 太空图库',
      nameEn: 'NASA Image Library',
      category: 'space',
      requiresKey: false,
      enabled: true,
      supportsChinese: false,
      defaultLicense: 'public-domain',
      website: 'https://images.nasa.gov/',
      descriptionZh: '美国宇航局官方开放图库，宇宙星云、行星与地球实拍，属公有领域素材。',
      descriptionEn: 'Official NASA space, astronomy, and Earth imagery in the public domain.',
    },
    {
      id: 'cleveland',
      nameZh: '克利夫兰艺术博物馆',
      nameEn: 'Cleveland Museum of Art',
      category: 'museum',
      requiresKey: false,
      enabled: true,
      supportsChinese: false,
      defaultLicense: 'cc0',
      website: 'https://www.clevelandart.org/open-access',
      descriptionZh: '官方 Open Access CC0 开放馆藏，提供海量高清世界名画、雕塑与古代工艺品。',
      descriptionEn: 'Official Open Access CC0 museum collection with high-resolution paintings and artifacts.',
    },
    {
      id: 'vam',
      nameZh: '英国 V&A 博物馆',
      nameEn: 'V&A Museum',
      category: 'museum',
      requiresKey: false,
      enabled: true,
      supportsChinese: false,
      defaultLicense: 'public-domain',
      website: 'https://collections.vam.ac.uk/',
      descriptionZh: '维多利亚与艾伯特博物馆官方 IIIF 高清图库，涵盖装饰艺术、平面设计、服饰与插画。',
      descriptionEn: 'Victoria and Albert Museum official collection of art, design, textiles, and illustrations.',
    },
    {
      id: 'wellcome',
      nameZh: '惠康收藏馆',
      nameEn: 'Wellcome Collection',
      category: 'museum',
      requiresKey: false,
      enabled: true,
      supportsChinese: false,
      defaultLicense: 'public-domain',
      website: 'https://wellcomecollection.org/',
      descriptionZh: '英国知名开放历史与自然插画图库，含大量公有领域/CC0 版画、植物与医学手稿。',
      descriptionEn: 'Open historical prints, botanical art, vintage science, and cultural illustrations.',
    },
    {
      id: 'inaturalist',
      nameZh: 'iNaturalist 自然生态',
      nameEn: 'iNaturalist',
      category: 'nature',
      requiresKey: false,
      enabled: true,
      supportsChinese: false,
      defaultLicense: 'cc-by',
      website: 'https://www.inaturalist.org/',
      descriptionZh: '全球自然观察者上传的真实动植物高清摄影，仅筛选 CC0 与 CC-BY 开放授权。',
      descriptionEn: 'Real-world wildlife and botanical photography filtered strictly to CC0 and CC-BY licenses.',
    },
    {
      id: 'gbif',
      nameZh: 'GBIF 生物多样性图库',
      nameEn: 'GBIF Media',
      category: 'nature',
      requiresKey: false,
      enabled: true,
      supportsChinese: false,
      defaultLicense: 'cc-by',
      website: 'https://www.gbif.org/',
      descriptionZh: '全球生物多样性信息网络官方图库，收录海量野生动植物实拍与标本图像。',
      descriptionEn: 'Global Biodiversity Information Facility open-licensed nature and species photography.',
    },
  ];
}

export interface AdapterSearchOptions {
  rawQuery: string;
  englishQuery: string;
  lang: 'zh' | 'en';
  page: number;
  perSource: number;
  cc0Only: boolean;
  orientation: OrientationFilter;
}

// 1. Wikimedia Commons
async function searchWikimedia(opts: AdapterSearchOptions, env: Env): Promise<ImageItem[]> {
  const q = opts.rawQuery;
  const offset = (opts.page - 1) * opts.perSource;
  const url =
    `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6` +
    `&gsrsearch=${encodeURIComponent(q)}` +
    `&gsrlimit=${Math.min(opts.perSource + 4, 20)}&gsroffset=${offset}` +
    `&prop=imageinfo&iiprop=url|size|extmetadata&iiurlwidth=640&format=json`;

  interface WikiResp {
    query?: {
      pages?: Record<
        string,
        {
          pageid: number;
          title: string;
          imageinfo?: Array<{
            url?: string;
            thumburl?: string;
            descriptionurl?: string;
            width?: number;
            height?: number;
            extmetadata?: Record<string, { value?: string }>;
          }>;
        }
      >;
    };
  }

  const data = await fetchJson<WikiResp>(url, env);
  const pages = Object.values(data.query?.pages || {});
  const items: ImageItem[] = [];

  for (const page of pages) {
    const info = page.imageinfo?.[0];
    if (!info?.url) continue;
    // 仅保留浏览器可直接渲染的常见图片格式
    if (!/\.(jpe?g|png|webp|gif)(\?|$)/i.test(info.url)) continue;

    const meta = info.extmetadata || {};
    const rawLicense = stripHtml(meta.LicenseShortName?.value) || 'CC / Wikimedia';
    const licenseUrl = ensureHttps(meta.LicenseUrl?.value) || 'https://commons.wikimedia.org/wiki/Commons:Licensing';
    const lowerLic = rawLicense.toLowerCase();

    // 过滤非商业或禁止演绎的高风险协议，保障站点“可商用/开放”定位
    if (lowerLic.includes('nc') || lowerLic.includes('nd') || lowerLic.includes('copyrighted')) {
      continue;
    }

    let licenseCategory: LicenseCategory = 'cc-by';
    let attributionRequired = true;
    if (lowerLic.includes('cc0')) {
      licenseCategory = 'cc0';
      attributionRequired = false;
    } else if (lowerLic.includes('public domain') || lowerLic === 'pd' || lowerLic.startsWith('pd-')) {
      licenseCategory = 'public-domain';
      attributionRequired = false;
    }

    if (opts.cc0Only && attributionRequired) continue;

    const cleanTitle = page.title.replace(/^File:/i, '').replace(/\.[^.]+$/, '').replace(/_/g, ' ');
    const author = stripHtml(meta.Artist?.value).slice(0, 80) || 'Wikimedia Contributor';
    const description = stripHtml(meta.ImageDescription?.value).slice(0, 220);

    items.push({
      id: `wikimedia-${page.pageid}`,
      source: 'wikimedia',
      sourceNameZh: '维基共享资源',
      sourceNameEn: 'Wikimedia Commons',
      title: cleanTitle,
      description,
      thumbnailUrl: ensureHttps(info.thumburl || info.url),
      previewUrl: ensureHttps(info.thumburl || info.url),
      fullUrl: ensureHttps(info.url),
      pageUrl: ensureHttps(info.descriptionurl || `https://commons.wikimedia.org/?curid=${page.pageid}`),
      width: info.width || null,
      height: info.height || null,
      author,
      authorUrl: null,
      licenseCategory,
      licenseName: rawLicense,
      licenseUrl,
      attributionRequired,
      attributionTextZh: `图片来源：${author} / Wikimedia Commons（${rawLicense}）`,
      attributionTextEn: `Photo by ${author} via Wikimedia Commons (${rawLicense})`,
    });
  }
  return items;
}

// 2. NASA Image Library
async function searchNasa(opts: AdapterSearchOptions, env: Env): Promise<ImageItem[]> {
  const q = opts.englishQuery;
  const url =
    `https://images-api.nasa.gov/search?q=${encodeURIComponent(q)}&media_type=image` +
    `&page=${opts.page}&page_size=${Math.min(opts.perSource, 20)}`;

  interface NasaResp {
    collection?: {
      items?: Array<{
        data?: Array<{
          nasa_id?: string;
          title?: string;
          description?: string;
          photographer?: string;
          secondary_creator?: string;
          center?: string;
        }>;
        links?: Array<{ href?: string; rel?: string; render?: string }>;
      }>;
    };
  }

  const data = await fetchJson<NasaResp>(url, env);
  const items: ImageItem[] = [];

  for (const entry of data.collection?.items || []) {
    const meta = entry.data?.[0];
    const previewLink = entry.links?.find((l) => l.rel === 'preview' && l.href)?.href;
    if (!meta?.nasa_id || !previewLink) continue;

    const thumb = ensureHttps(previewLink);
    const largeCandidate = thumb.replace('~thumb.', '~medium.');
    const author = meta.photographer || meta.secondary_creator || (meta.center ? `NASA/${meta.center}` : 'NASA');

    items.push({
      id: `nasa-${meta.nasa_id}`,
      source: 'nasa',
      sourceNameZh: 'NASA 太空图库',
      sourceNameEn: 'NASA Image Library',
      title: meta.title || meta.nasa_id,
      description: stripHtml(meta.description).slice(0, 220),
      thumbnailUrl: thumb,
      previewUrl: largeCandidate,
      fullUrl: largeCandidate,
      pageUrl: `https://images.nasa.gov/details/${encodeURIComponent(meta.nasa_id)}`,
      width: null,
      height: null,
      author,
      authorUrl: 'https://images.nasa.gov/',
      licenseCategory: 'public-domain',
      licenseName: 'NASA Public Domain',
      licenseUrl: 'https://www.nasa.gov/nasa-brand-center/images-and-media/',
      attributionRequired: false,
      attributionTextZh: `图片来源：${author}（NASA 公有领域素材）`,
      attributionTextEn: `Image credit: ${author} (NASA Public Domain)`,
    });
  }
  return items;
}

// 3. Cleveland Museum of Art (Open Access CC0)
async function searchCleveland(opts: AdapterSearchOptions, env: Env): Promise<ImageItem[]> {
  const skip = (opts.page - 1) * opts.perSource;
  const url =
    `https://openaccess-api.clevelandart.org/api/artworks/?q=${encodeURIComponent(opts.englishQuery)}` +
    `&has_image=1&cc0=1&skip=${skip}&limit=${Math.min(opts.perSource, 20)}`;

  interface ClevResp {
    data?: Array<{
      id: number;
      title?: string;
      creation_date?: string;
      technique?: string;
      url?: string;
      creators?: Array<{ description?: string }>;
      images?: {
        web?: { url?: string; width?: string | number; height?: string | number };
        print?: { url?: string; width?: string | number; height?: string | number };
      };
    }>;
  }

  const data = await fetchJson<ClevResp>(url, env);
  const items: ImageItem[] = [];

  for (const art of data.data || []) {
    const webUrl = ensureHttps(art.images?.web?.url);
    if (!webUrl) continue;
    const printUrl = ensureHttps(art.images?.print?.url) || webUrl;
    const author = art.creators?.[0]?.description || 'Cleveland Museum of Art';
    const w = Number(art.images?.print?.width || art.images?.web?.width) || null;
    const h = Number(art.images?.print?.height || art.images?.web?.height) || null;

    items.push({
      id: `cleveland-${art.id}`,
      source: 'cleveland',
      sourceNameZh: '克利夫兰艺术博物馆',
      sourceNameEn: 'Cleveland Museum of Art',
      title: art.title || `Artwork #${art.id}`,
      description: [art.creation_date, art.technique].filter(Boolean).join(' · '),
      thumbnailUrl: webUrl,
      previewUrl: webUrl,
      fullUrl: printUrl,
      pageUrl: ensureHttps(art.url) || 'https://www.clevelandart.org/art/collection/search',
      width: w,
      height: h,
      author,
      authorUrl: 'https://www.clevelandart.org/open-access',
      licenseCategory: 'cc0',
      licenseName: 'CC0 1.0 Public Domain',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
      attributionRequired: false,
      attributionTextZh: `作品来源：${author} / 克利夫兰艺术博物馆 Open Access（CC0）`,
      attributionTextEn: `${art.title || 'Artwork'} by ${author}, Cleveland Museum of Art (CC0)`,
    });
  }
  return items;
}

// 4. V&A Museum (Victoria and Albert Museum)
async function searchVam(opts: AdapterSearchOptions, env: Env): Promise<ImageItem[]> {
  const url =
    `https://api.vam.ac.uk/v2/objects/search?q=${encodeURIComponent(opts.englishQuery)}` +
    `&images_exist=1&page=${opts.page}&page_size=${Math.min(opts.perSource, 20)}`;

  interface VamResp {
    records?: Array<{
      systemNumber: string;
      _primaryTitle?: string;
      objectType?: string;
      _primaryDate?: string;
      _primaryMaker?: { name?: string };
      _images?: {
        _primary_thumbnail?: string;
        _iiif_image_base_url?: string;
      };
    }>;
  }

  const data = await fetchJson<VamResp>(url, env);
  const items: ImageItem[] = [];

  for (const rec of data.records || []) {
    const base = ensureHttps(rec._images?._iiif_image_base_url);
    if (!base) continue;
    const normalizedBase = base.endsWith('/') ? base : `${base}/`;
    const thumb = `${normalizedBase}full/!600,600/0/default.jpg`;
    const full = `${normalizedBase}full/!1600,1600/0/default.jpg`;
    const author = rec._primaryMaker?.name || 'V&A Collection';
    const title = rec._primaryTitle || rec.objectType || rec.systemNumber;

    items.push({
      id: `vam-${rec.systemNumber}`,
      source: 'vam',
      sourceNameZh: '英国 V&A 博物馆',
      sourceNameEn: 'V&A Museum',
      title,
      description: [rec.objectType, rec._primaryDate].filter(Boolean).join(' · '),
      thumbnailUrl: thumb,
      previewUrl: thumb,
      fullUrl: full,
      pageUrl: `https://collections.vam.ac.uk/item/${encodeURIComponent(rec.systemNumber)}`,
      width: null,
      height: null,
      author,
      authorUrl: 'https://collections.vam.ac.uk/',
      licenseCategory: 'public-domain',
      licenseName: 'V&A Open Collection',
      licenseUrl: 'https://www.vam.ac.uk/info/va-websites-terms-conditions',
      attributionRequired: false,
      attributionTextZh: `馆藏来源：${author} / 英国维多利亚与艾伯特博物馆（V&A）`,
      attributionTextEn: `${title}, © Victoria and Albert Museum, London`,
    });
  }
  return items;
}

// 5. Wellcome Collection
async function searchWellcome(opts: AdapterSearchOptions, env: Env): Promise<ImageItem[]> {
  const url =
    `https://api.wellcomecollection.org/catalogue/v2/images?query=${encodeURIComponent(opts.englishQuery)}` +
    `&page=${opts.page}&pageSize=${Math.min(opts.perSource, 20)}`;

  interface WellcomeResp {
    results?: Array<{
      id: string;
      thumbnail?: { url?: string };
      source?: { id?: string; title?: string; contributors?: Array<{ agent?: { label?: string } }> };
      locations?: Array<{
        url?: string;
        credit?: string;
        license?: { id?: string; label?: string; url?: string };
      }>;
    }>;
  }

  const data = await fetchJson<WellcomeResp>(url, env);
  const items: ImageItem[] = [];

  for (const row of data.results || []) {
    const loc = row.locations?.[0];
    const iiifInfoUrl = ensureHttps(loc?.url);
    if (!iiifInfoUrl) continue;

    const iiifBase = iiifInfoUrl.replace(/\/info\.json$/i, '');
    const thumb = `${iiifBase}/full/600,/0/default.jpg`;
    const full = `${iiifBase}/full/1800,/0/default.jpg`;

    const licId = (loc?.license?.id || '').toLowerCase();
    if (licId.includes('nc') || licId.includes('nd') || licId.includes('in-copyright')) {
      continue;
    }

    let licenseCategory: LicenseCategory = 'cc-by';
    let attributionRequired = true;
    if (licId === 'cc0') {
      licenseCategory = 'cc0';
      attributionRequired = false;
    } else if (licId === 'pdm' || licId.includes('public')) {
      licenseCategory = 'public-domain';
      attributionRequired = false;
    }
    if (opts.cc0Only && attributionRequired) continue;

    const title = row.source?.title || `Wellcome Image ${row.id}`;
    const author = row.source?.contributors?.[0]?.agent?.label || loc?.credit || 'Wellcome Collection';
    const licenseName = loc?.license?.label || 'Public Domain / CC';

    items.push({
      id: `wellcome-${row.id}`,
      source: 'wellcome',
      sourceNameZh: '惠康收藏馆',
      sourceNameEn: 'Wellcome Collection',
      title,
      description: loc?.credit || 'Wellcome Collection Open Archive',
      thumbnailUrl: thumb,
      previewUrl: thumb,
      fullUrl: full,
      pageUrl: row.source?.id
        ? `https://wellcomecollection.org/works/${encodeURIComponent(row.source.id)}`
        : 'https://wellcomecollection.org/',
      width: null,
      height: null,
      author,
      authorUrl: 'https://wellcomecollection.org/',
      licenseCategory,
      licenseName,
      licenseUrl: ensureHttps(loc?.license?.url) || 'https://wellcomecollection.org/pages/Wuw19yAAACQXg5qW',
      attributionRequired,
      attributionTextZh: `图片来源：${author} / Wellcome Collection（${licenseName}）`,
      attributionTextEn: `${title} by ${author}, Wellcome Collection (${licenseName})`,
    });
  }
  return items;
}

// 6. iNaturalist (严格只请求 CC0 / CC-BY 开放授权)
async function searchINaturalist(opts: AdapterSearchOptions, env: Env): Promise<ImageItem[]> {
  const licenseParam = opts.cc0Only ? 'cc0' : 'cc0,cc-by';
  const url =
    `https://api.inaturalist.org/v1/observations?q=${encodeURIComponent(opts.englishQuery)}` +
    `&photos=true&photo_license=${licenseParam}&page=${opts.page}&per_page=${Math.min(opts.perSource, 20)}`;

  interface INatResp {
    results?: Array<{
      id: number;
      uri?: string;
      species_guess?: string;
      place_guess?: string;
      user?: { login?: string; name?: string };
      photos?: Array<{
        id: number;
        url?: string;
        license_code?: string;
        attribution?: string;
        original_dimensions?: { width?: number; height?: number };
      }>;
    }>;
  }

  const data = await fetchJson<INatResp>(url, env);
  const items: ImageItem[] = [];

  for (const obs of data.results || []) {
    const photo = obs.photos?.[0];
    if (!photo?.url) continue;

    const thumb = ensureHttps(photo.url.replace('/square.', '/medium.'));
    const full = ensureHttps(photo.url.replace('/square.', '/large.'));
    const licCode = (photo.license_code || 'cc-by').toLowerCase();
    const isCc0 = licCode === 'cc0';
    const author = obs.user?.name || obs.user?.login || 'iNaturalist Observer';
    const title = obs.species_guess || `Natural Observation #${obs.id}`;

    items.push({
      id: `inat-${obs.id}-${photo.id}`,
      source: 'inaturalist',
      sourceNameZh: 'iNaturalist 自然生态',
      sourceNameEn: 'iNaturalist',
      title,
      description: obs.place_guess || 'Wildlife & nature field photograph',
      thumbnailUrl: thumb,
      previewUrl: thumb,
      fullUrl: full,
      pageUrl: ensureHttps(obs.uri) || `https://www.inaturalist.org/observations/${obs.id}`,
      width: photo.original_dimensions?.width || null,
      height: photo.original_dimensions?.height || null,
      author,
      authorUrl: obs.user?.login ? `https://www.inaturalist.org/people/${encodeURIComponent(obs.user.login)}` : null,
      licenseCategory: isCc0 ? 'cc0' : 'cc-by',
      licenseName: isCc0 ? 'CC0 1.0' : 'CC BY 4.0',
      licenseUrl: isCc0
        ? 'https://creativecommons.org/publicdomain/zero/1.0/'
        : 'https://creativecommons.org/licenses/by/4.0/',
      attributionRequired: !isCc0,
      attributionTextZh: `摄影：${author} / iNaturalist（${isCc0 ? 'CC0' : 'CC BY 4.0'}）`,
      attributionTextEn: `Photo by ${author} via iNaturalist (${isCc0 ? 'CC0' : 'CC BY 4.0'})`,
    });
  }
  return items;
}

// 7. GBIF 全球生物多样性图库
async function searchGbif(opts: AdapterSearchOptions, env: Env): Promise<ImageItem[]> {
  const offset = (opts.page - 1) * opts.perSource;
  const url =
    `https://api.gbif.org/v1/occurrence/search?q=${encodeURIComponent(opts.englishQuery)}` +
    `&mediaType=StillImage&offset=${offset}&limit=${Math.min(opts.perSource, 20)}`;

  interface GbifResp {
    results?: Array<{
      key: number;
      species?: string;
      scientificName?: string;
      vernacularName?: string;
      country?: string;
      license?: string;
      media?: Array<{
        type?: string;
        identifier?: string;
        rightsHolder?: string;
        creator?: string;
        license?: string;
      }>;
    }>;
  }

  const data = await fetchJson<GbifResp>(url, env);
  const items: ImageItem[] = [];

  for (const row of data.results || []) {
    const media = row.media?.find((m) => m.type === 'StillImage' && m.identifier);
    if (!media?.identifier) continue;
    // 只接受 https 图片，避免混合内容导致浏览器拒载
    if (!media.identifier.startsWith('https://')) continue;

    const rawLic = (media.license || row.license || '').toLowerCase();
    if (rawLic.includes('nc') || rawLic.includes('nd')) continue;

    const isCc0 = rawLic.includes('zero') || rawLic.includes('cc0');
    if (opts.cc0Only && !isCc0) continue;

    const title = row.vernacularName || row.species || row.scientificName || `GBIF #${row.key}`;
    const author = media.creator || media.rightsHolder || 'GBIF Contributor';

    items.push({
      id: `gbif-${row.key}`,
      source: 'gbif',
      sourceNameZh: 'GBIF 生物多样性图库',
      sourceNameEn: 'GBIF Media',
      title,
      description: [row.scientificName, row.country].filter(Boolean).join(' · '),
      thumbnailUrl: media.identifier,
      previewUrl: media.identifier,
      fullUrl: media.identifier,
      pageUrl: `https://www.gbif.org/occurrence/${row.key}`,
      width: null,
      height: null,
      author,
      authorUrl: 'https://www.gbif.org/',
      licenseCategory: isCc0 ? 'cc0' : 'cc-by',
      licenseName: isCc0 ? 'CC0 1.0' : 'CC BY 4.0',
      licenseUrl: isCc0
        ? 'https://creativecommons.org/publicdomain/zero/1.0/'
        : 'https://creativecommons.org/licenses/by/4.0/',
      attributionRequired: !isCc0,
      attributionTextZh: `图片来源：${author} / GBIF（${isCc0 ? 'CC0' : 'CC BY 4.0'}）`,
      attributionTextEn: `Photo by ${author} via GBIF (${isCc0 ? 'CC0' : 'CC BY 4.0'})`,
    });
  }
  return items;
}

// 8. Pixabay Official API（配置 PIXABAY_API_KEY 自动启用）
async function searchPixabay(opts: AdapterSearchOptions, env: Env): Promise<ImageItem[]> {
  if (!env.PIXABAY_API_KEY) return [];
  const langParam = opts.lang === 'zh' ? 'zh' : 'en';
  const query = opts.lang === 'zh' ? opts.rawQuery : opts.englishQuery;
  const orientParam =
    opts.orientation === 'landscape'
      ? '&orientation=horizontal'
      : opts.orientation === 'portrait'
        ? '&orientation=vertical'
        : '';
  const url =
    `https://pixabay.com/api/?key=${encodeURIComponent(env.PIXABAY_API_KEY)}` +
    `&q=${encodeURIComponent(query)}&lang=${langParam}&image_type=photo&safesearch=true${orientParam}` +
    `&page=${opts.page}&per_page=${Math.max(3, Math.min(opts.perSource, 20))}`;

  interface PixabayResp {
    hits?: Array<{
      id: number;
      pageURL: string;
      tags?: string;
      previewURL: string;
      webformatURL: string;
      largeImageURL: string;
      imageWidth?: number;
      imageHeight?: number;
      user?: string;
      user_id?: number;
    }>;
  }

  const data = await fetchJson<PixabayResp>(url, env);
  return (data.hits || []).map((hit) => ({
    id: `pixabay-${hit.id}`,
    source: 'pixabay',
    sourceNameZh: 'Pixabay 官方图库',
    sourceNameEn: 'Pixabay',
    title: hit.tags ? hit.tags.split(',').slice(0, 3).join(' · ') : `Pixabay #${hit.id}`,
    description: hit.tags || '',
    thumbnailUrl: ensureHttps(hit.webformatURL || hit.previewURL),
    previewUrl: ensureHttps(hit.webformatURL),
    fullUrl: ensureHttps(hit.largeImageURL || hit.webformatURL),
    pageUrl: ensureHttps(hit.pageURL),
    width: hit.imageWidth || null,
    height: hit.imageHeight || null,
    author: hit.user || 'Pixabay Artist',
    authorUrl: hit.user && hit.user_id ? `https://pixabay.com/users/${encodeURIComponent(hit.user)}-${hit.user_id}/` : 'https://pixabay.com/',
    licenseCategory: 'free-commercial',
    licenseName: 'Pixabay Content License',
    licenseUrl: 'https://pixabay.com/service/license-summary/',
    attributionRequired: false,
    attributionTextZh: `图片来源：${hit.user || 'Pixabay'} / Pixabay（免费商用，免署名）`,
    attributionTextEn: `Image by ${hit.user || 'Pixabay'} from Pixabay (Free for commercial use)`,
  }));
}

// 9. Pexels Official API（配置 PEXELS_API_KEY 自动启用）
async function searchPexels(opts: AdapterSearchOptions, env: Env): Promise<ImageItem[]> {
  if (!env.PEXELS_API_KEY) return [];
  const locale = opts.lang === 'zh' ? 'zh-CN' : 'en-US';
  const query = opts.lang === 'zh' ? opts.rawQuery : opts.englishQuery;
  const orientParam = opts.orientation !== 'all' ? `&orientation=${opts.orientation}` : '';
  const url =
    `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&locale=${locale}${orientParam}` +
    `&page=${opts.page}&per_page=${Math.min(opts.perSource, 20)}`;

  interface PexelsResp {
    photos?: Array<{
      id: number;
      width: number;
      height: number;
      url: string;
      photographer: string;
      photographer_url: string;
      alt?: string;
      src: { medium: string; large: string; large2x: string; original: string };
    }>;
  }

  const data = await fetchJson<PexelsResp>(url, env, { Authorization: env.PEXELS_API_KEY });
  return (data.photos || []).map((p) => ({
    id: `pexels-${p.id}`,
    source: 'pexels',
    sourceNameZh: 'Pexels 官方图库',
    sourceNameEn: 'Pexels',
    title: p.alt || `Pexels Photo #${p.id}`,
    description: p.alt || '',
    thumbnailUrl: ensureHttps(p.src.medium),
    previewUrl: ensureHttps(p.src.large),
    fullUrl: ensureHttps(p.src.original || p.src.large2x),
    pageUrl: ensureHttps(p.url),
    width: p.width || null,
    height: p.height || null,
    author: p.photographer || 'Pexels Photographer',
    authorUrl: ensureHttps(p.photographer_url),
    licenseCategory: 'free-commercial',
    licenseName: 'Pexels License',
    licenseUrl: 'https://www.pexels.com/license/',
    attributionRequired: false,
    attributionTextZh: `摄影：${p.photographer} / Pexels（免费商用，免署名）`,
    attributionTextEn: `Photo by ${p.photographer} on Pexels (Free for commercial use)`,
  }));
}

// 10. Unsplash Official API（配置 UNSPLASH_ACCESS_KEY 自动启用）
async function searchUnsplash(opts: AdapterSearchOptions, env: Env): Promise<ImageItem[]> {
  if (!env.UNSPLASH_ACCESS_KEY) return [];
  const orientParam =
    opts.orientation === 'landscape'
      ? '&orientation=landscape'
      : opts.orientation === 'portrait'
        ? '&orientation=portrait'
        : opts.orientation === 'square'
          ? '&orientation=squarish'
          : '';
  const url =
    `https://api.unsplash.com/search/photos?query=${encodeURIComponent(opts.englishQuery)}${orientParam}` +
    `&page=${opts.page}&per_page=${Math.min(opts.perSource, 20)}&content_filter=high`;

  interface UnsplashResp {
    results?: Array<{
      id: string;
      width: number;
      height: number;
      description?: string;
      alt_description?: string;
      urls: { small: string; regular: string; full: string };
      links: { html: string };
      user: { name: string; links?: { html?: string } };
    }>;
  }

  const data = await fetchJson<UnsplashResp>(url, env, {
    Authorization: `Client-ID ${env.UNSPLASH_ACCESS_KEY}`,
    'Accept-Version': 'v1',
  });

  const utm = '?utm_source=openpichub&utm_medium=referral';
  return (data.results || []).map((p) => ({
    id: `unsplash-${p.id}`,
    source: 'unsplash',
    sourceNameZh: 'Unsplash 官方图库',
    sourceNameEn: 'Unsplash',
    title: p.alt_description || p.description || `Unsplash #${p.id}`,
    description: p.description || p.alt_description || '',
    thumbnailUrl: ensureHttps(p.urls.small),
    previewUrl: ensureHttps(p.urls.regular),
    fullUrl: ensureHttps(p.urls.full),
    pageUrl: `${ensureHttps(p.links.html)}${utm}`,
    width: p.width || null,
    height: p.height || null,
    author: p.user?.name || 'Unsplash Photographer',
    authorUrl: p.user?.links?.html ? `${ensureHttps(p.user.links.html)}${utm}` : `https://unsplash.com/${utm}`,
    licenseCategory: 'free-commercial',
    licenseName: 'Unsplash License',
    licenseUrl: 'https://unsplash.com/license',
    attributionRequired: false,
    attributionTextZh: `摄影：${p.user?.name || 'Unsplash'} / Unsplash（免费商用，建议署名）`,
    attributionTextEn: `Photo by ${p.user?.name || 'Unsplash'} on Unsplash`,
  }));
}

export async function runSourceAdapter(
  sourceId: SourceId,
  opts: AdapterSearchOptions,
  env: Env
): Promise<ImageItem[]> {
  let results: ImageItem[] = [];
  switch (sourceId) {
    case 'wikimedia':
      results = await searchWikimedia(opts, env);
      break;
    case 'nasa':
      results = await searchNasa(opts, env);
      break;
    case 'cleveland':
      results = await searchCleveland(opts, env);
      break;
    case 'vam':
      results = await searchVam(opts, env);
      break;
    case 'wellcome':
      results = await searchWellcome(opts, env);
      break;
    case 'inaturalist':
      results = await searchINaturalist(opts, env);
      break;
    case 'gbif':
      results = await searchGbif(opts, env);
      break;
    case 'pixabay':
      results = await searchPixabay(opts, env);
      break;
    case 'pexels':
      results = await searchPexels(opts, env);
      break;
    case 'unsplash':
      results = await searchUnsplash(opts, env);
      break;
    default:
      results = [];
  }
  if (opts.orientation === 'all') return results;
  return results.filter((item) => matchesOrientation(item, opts.orientation));
}
