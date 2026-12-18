# OpenPicHub / 开源图汇（路线 A：0 支出双语 SEO + 广告变现架构）

本目录是面向**国内与海外用户、可投放 Google AdSense 广告变现**的独立生产级 Web 应用，采用 **Astro 静态生成（SSG） + Cloudflare Pages Functions（边缘无服务器 API）** 一体化架构，无需独立后端服务器、无冷启动、无需数据库。

## 核心特点

- **完全 0 支出部署**：前端静态资源、全球 CDN、边缘 API、边缘搜索缓存全部托管在 Cloudflare Pages 免费额度内（每天 10 万次 Workers 请求免费、静态带宽不限）。
- **国内与海外双语 SEO**：
  - 完整对称的 `/zh/` 与 `/en/` 路由，带 `canonical`、`hreflang`、JSON-LD 结构化数据、自动生成 `sitemap-index.xml` 与 `robots.txt`；
  - 不依赖会被国内屏蔽的外部字体 CDN；
  - 内置 120+ 高频中文设计/摄影/自然/艺术关键词到英文检索词自动映射，国内用户搜中文也能高效命中海外公开馆藏。
- **100% 官方开放 API，版权清晰合规**：
  - **7 个免 API Key 源（零配置开箱即用）**：Wikimedia Commons、NASA Image Library、Cleveland Museum of Art（CC0）、V&A Museum、Wellcome Collection、iNaturalist（过滤 CC0/CC-BY）、GBIF Media。
  - **3 个可选免费商业图库（配置官方 Key 后自动激活）**：Pixabay、Pexels、Unsplash。
  - 自动过滤非商业（NC）/禁止演绎（ND）和常见违禁关键词，保护广告账号安全；不代下载图片流，零带宽成本。
- **AdSense 变现与过审友好**：
  - 内置 12 个中英双语长文 SEO 专题落地页（共 24 个静态专题页）+ 商用协议指南页，避免被判定为“内容单薄的工具页”；
  - 配备完整的双语隐私政策、服务条款、关于页、`ads.txt` 模板；
  - `<AdSlot />` 组件带最小占位高度防 CLS 抖动，未配置 `PUBLIC_ADSENSE_CLIENT` 时生产环境自动隐藏。

---

## 本地开发与联调（含边缘 API）

要求：Node.js 20+、`pnpm`。

```bash
cd web
pnpm install

# 1. 类型检查（前端 Astro + 边缘 Cloudflare Functions）
pnpm run typecheck

# 2. 构建静态页面与 sitemap
pnpm run build

# 3. 使用 Wrangler 同时启动静态站点 + /api/* Cloudflare Pages Functions
pnpm run preview:cf
```

访问 `http://127.0.0.1:8788/` 即可进行完整的端到端测试（包含 `/api/health`、`/api/sources`、`/api/search`）。

如需本地测试可选的 Pixabay / Pexels / Unsplash 商业图源：

```bash
cp .dev.vars.example .dev.vars
# 编辑 .dev.vars 填入免费申请的官方 API Key 后重新运行 pnpm run preview:cf
```

---

## 0 支出部署到 Cloudflare Pages（推荐）

1. 将当前分支推送到 GitHub / GitLab。
2. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
3. 构建设置填写：
   - **Root directory（根目录）**：`web`
   - **Build command（构建命令）**：`pnpm install --frozen-lockfile && pnpm run build`（或 `pnpm build`）
   - **Build output directory（输出目录）**：`dist`
   - **Environment variables（构建环境变量）**：
     - `NODE_VERSION` = `20`
     - `PUBLIC_SITE_URL` = `https://你的正式域名`（前期测试可留空或填 `*.pages.dev`）
     - `PUBLIC_SITE_NAME_ZH` / `PUBLIC_SITE_NAME_EN` / `PUBLIC_CONTACT_EMAIL`（按需自定义）
4. Cloudflare 会自动识别 `web/functions/` 目录并部署为边缘 API，无需任何额外配置。

### 免费申请 3 个主流商业图库官方 API Key（强烈建议上线前配置）

配置在 Cloudflare Pages → **Settings → Environment variables（Production）** 作为加密 Secret：

| 环境变量名 | 免费申请地址 | 说明 |
|---|---|---|
| `PIXABAY_API_KEY` | https://pixabay.com/api/docs/ | 支持中文直搜，免费商用免署名，注册即可看到 Key |
| `PEXELS_API_KEY` | https://www.pexels.com/api/ | 高质量现代商业摄影，免费申请 |
| `UNSPLASH_ACCESS_KEY` | https://unsplash.com/developers | 全球顶级摄影图库，免费创建 Demo/Production App |

---

## 接入 Google AdSense 广告变现清单

1. **绑定独立域名**：在 Cloudflare Pages → Custom domains 绑定独立域名（如 `.com`），更新 `PUBLIC_SITE_URL`。
2. **完善站点信息**：修改 `PUBLIC_CONTACT_EMAIL` 和品牌名称，检查 `/zh/privacy/`、`/en/privacy/`、`/zh/terms/`、`/en/terms/` 内容无占位信息。
3. **提交收录**：将 `https://你的域名/sitemap-index.xml` 提交到 Google Search Console、Bing Webmaster Tools 和百度搜索资源平台。
4. **申请并配置 AdSense**：
   - 将审核通过后的 Publisher ID 写入构建环境变量 `PUBLIC_ADSENSE_CLIENT=ca-pub-xxxxxxxxxxxxxxxx`；
   - 创建 3 个自适应展示广告单元，填入 `PUBLIC_ADSENSE_SLOT_TOP`、`PUBLIC_ADSENSE_SLOT_INFEED`、`PUBLIC_ADSENSE_SLOT_FOOTER`；
   - 更新 `web/public/ads.txt` 中的 `pub-xxxxxxxxxxxxxxxx` 并重新构建部署。
