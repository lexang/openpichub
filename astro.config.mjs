import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 站点主域名，建议在 Cloudflare Pages 构建环境变量中配置 PUBLIC_SITE_URL（例如 https://openpichub.com）
const siteUrl = process.env.PUBLIC_SITE_URL || 'https://openpichub.pages.dev';

export default defineConfig({
  site: siteUrl,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'zh',
        locales: {
          zh: 'zh-CN',
          en: 'en-US',
        },
      },
    }),
  ],
  build: {
    assets: '_astro',
  },
});
