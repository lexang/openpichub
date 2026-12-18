/**
 * 站点全局配置（优先读取构建期 PUBLIC_* 环境变量）
 */

export const SITE_CONFIG = {
  siteUrl: (import.meta.env.PUBLIC_SITE_URL || 'https://openpichub.pages.dev').replace(/\/$/, ''),
  nameZh: import.meta.env.PUBLIC_SITE_NAME_ZH || '开源图汇',
  nameEn: import.meta.env.PUBLIC_SITE_NAME_EN || 'OpenPicHub',
  contactEmail: import.meta.env.PUBLIC_CONTACT_EMAIL || 'contact@example.com',
  adsenseClient: import.meta.env.PUBLIC_ADSENSE_CLIENT || '',
  adSlots: {
    top: import.meta.env.PUBLIC_ADSENSE_SLOT_TOP || '',
    infeed: import.meta.env.PUBLIC_ADSENSE_SLOT_INFEED || '',
    footer: import.meta.env.PUBLIC_ADSENSE_SLOT_FOOTER || '',
  },
  showAdPlaceholders: import.meta.env.PUBLIC_SHOW_AD_PLACEHOLDERS === 'true',
};

export type Lang = 'zh' | 'en';

export function getSiteName(lang: Lang): string {
  return lang === 'zh' ? SITE_CONFIG.nameZh : SITE_CONFIG.nameEn;
}
