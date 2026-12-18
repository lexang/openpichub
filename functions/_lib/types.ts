/**
 * 边缘 API 公共类型定义
 */

export type SourceId =
  | 'wikimedia'
  | 'nasa'
  | 'cleveland'
  | 'vam'
  | 'wellcome'
  | 'inaturalist'
  | 'gbif'
  | 'pixabay'
  | 'pexels'
  | 'unsplash';

export type LicenseCategory = 'cc0' | 'public-domain' | 'cc-by' | 'free-commercial';

export type OrientationFilter = 'all' | 'landscape' | 'portrait' | 'square';

export type SourceCategory = 'photography' | 'museum' | 'nature' | 'space' | 'general';

export interface Env {
  PIXABAY_API_KEY?: string;
  PEXELS_API_KEY?: string;
  UNSPLASH_ACCESS_KEY?: string;
  UPSTREAM_USER_AGENT?: string;
}

export interface SourceDescriptor {
  id: SourceId;
  nameZh: string;
  nameEn: string;
  category: SourceCategory;
  requiresKey: boolean;
  enabled: boolean;
  supportsChinese: boolean;
  defaultLicense: LicenseCategory;
  website: string;
  descriptionZh: string;
  descriptionEn: string;
}

export interface ImageItem {
  id: string;
  source: SourceId;
  sourceNameZh: string;
  sourceNameEn: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  previewUrl: string;
  fullUrl: string;
  pageUrl: string;
  width: number | null;
  height: number | null;
  author: string;
  authorUrl: string | null;
  licenseCategory: LicenseCategory;
  licenseName: string;
  licenseUrl: string;
  attributionRequired: boolean;
  attributionTextZh: string;
  attributionTextEn: string;
}

export interface SourceRunStat {
  source: SourceId;
  nameZh: string;
  nameEn: string;
  ok: boolean;
  count: number;
  durationMs: number;
  error?: string;
}

export interface SearchResponse {
  query: string;
  englishQuery: string;
  translated: boolean;
  lang: 'zh' | 'en';
  page: number;
  cc0Only: boolean;
  orientation: OrientationFilter;
  cached: boolean;
  totalReturned: number;
  items: ImageItem[];
  sourceStats: SourceRunStat[];
  blockedReason?: string;
}
