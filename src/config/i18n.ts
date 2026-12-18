import type { Lang } from './site';

export const UI_TEXT = {
  zh: {
    htmlLang: 'zh-CN',
    brandTagline: '免版权与公有领域高清图聚合搜索',
    nav: {
      home: '图片搜索',
      topics: '精选专题',
      sources: '图源目录',
      licenses: '商用协议指南',
      about: '关于我们',
      switchLang: 'English',
    },
    hero: {
      badge: '100% 官方开放 API · 清晰标注版权协议',
      title: '一站式搜索全球免版权与公有领域高清图库',
      subtitle:
        '聚合维基共享资源、NASA、世界顶级博物馆 Open Access 与主流开源图库。直达原站高清大图，自动标注 CC0 / 公有领域 / 商用协议，并支持一键复制标准归属文案。',
      placeholder: '输入中英文关键词，例如：雪山、星云、猫咪、油画、architecture...',
      searchBtn: '搜索素材',
      cc0OnlyLabel: '仅看免署名素材（CC0 / 公有领域 / 免费商用）',
      hotLabel: '热门搜索：',
      hotKeywords: ['自然风景', '星云', '猫咪', '油画', '花朵', '建筑', '蝴蝶', '极光'],
    },
    workspace: {
      sourcesTitle: '数据来源',
      selectAll: '全选可用',
      searching: '正在并发检索多个开放图库...',
      emptyPrompt: '输入任意中英文关键词开始搜索，或点击上方热门标签快速体验。',
      noResults: '未找到匹配的图片，建议尝试更通用的关键词或勾选更多图源。',
      loadMore: '加载更多图片',
      loadingMore: '正在加载下一页...',
      cachedTag: '边缘缓存加速',
      translatedTip: '已自动为国际英文图库补充检索词：',
      resultSummary: (count: number, okCount: number, totalCount: number) =>
        `共聚合 ${count} 张合规素材（${okCount}/${totalCount} 个图源返回成功）`,
      keyHint: '未配置官方 API Key 的商业图库（Pixabay / Pexels / Unsplash）可在 Cloudflare Pages 环境变量中免费配置后自动激活。',
      modal: {
        source: '来源图库',
        author: '作者 / 机构',
        license: '授权协议',
        dimensions: '原始分辨率',
        unknownSize: '以原站页面为准',
        attribution: '推荐归属署名文案',
        copyAttribution: '复制署名文案',
        copyUrl: '复制原图链接',
        copied: '已复制',
        openOriginal: '查看高清原图',
        visitSource: '前往原站页面',
        close: '关闭',
        noAttrNeeded: '无需强制署名，但保留来源标注是良好习惯',
        attrNeeded: '商业或公开使用建议按下方文案标注作者与协议',
      },
      licenseLabels: {
        cc0: 'CC0 免署名',
        'public-domain': '公有领域',
        'cc-by': 'CC BY 需署名',
        'free-commercial': '免费可商用',
      },
    },
    homeSections: {
      topicsTitle: '热门免版权专题合集',
      topicsDesc: '按场景整理的公有领域与开源高清素材入口，适合自媒体配图、PPT、网页设计与独立开发。',
      viewAllTopics: '浏览全部 12 个专题 →',
      whyTitle: '为什么选择开放 API 免版权聚合搜索？',
      whyCards: [
        {
          title: '官方接口直连，版权来源清晰',
          desc: '摒弃来源不明的网页爬虫，所有图片均来自官方公开 API，附带原始详情页链接与协议说明，降低商用侵权风险。',
        },
        {
          title: '中英文双语检索优化',
          desc: '内置高频设计/自然/艺术中文词到英文检索词映射，国内用户直接搜中文也能高效命中 NASA、博物馆等国际图库。',
        },
        {
          title: '直连原站，无水印、不压缩',
          desc: '仅聚合元数据与高清地址，不二次转码加水印；点击即可查看原图或跳转官方页面核实协议后下载。',
        },
      ],
      faqTitle: '常见问题（FAQ）',
      faqs: [
        {
          q: '这里搜索到的图片都可以免费用于商业项目吗？',
          a: '本站仅接入公开声明支持 CC0、公有领域（Public Domain）、CC-BY 或官方免费商用协议的图库，并在搜索阶段自动过滤带 NC（非商业）或 ND（禁止演绎）限制的条目。但在正式用于商业出版、商标或广告前，仍建议点击“前往原站页面”二次核对具体协议及肖像权/商标权限制。',
        },
        {
          q: '为什么部分图源显示“需配置 API Key”？',
          a: 'Wikimedia、NASA、克利夫兰艺术博物馆、V&A 博物馆、惠康收藏馆、iNaturalist 和 GBIF 均无需任何 Key 即可直接使用。而 Pixabay、Pexels、Unsplash 的官方免费 API 要求站点管理员申请免费开发者 Key，配置在 Cloudflare Pages 环境变量后会自动解锁。',
        },
        {
          q: '为什么有些图片打开较慢或需要稍等？',
          a: '本站不中转存储第三方版权图片，所有高清图由原始图库或博物馆 CDN 直接返回。我们已启用边缘搜索缓存，但具体图片加载速度仍取决于用户当前网络与原站 CDN 的连通性。',
        },
      ],
    },
    footer: {
      desc: '面向设计师、创作者与开发者的免版权与公有领域高清图片聚合搜索工具。所有图片版权归原作者及来源平台所有，本站仅提供开放 API 元数据检索与跳转服务。',
      colExplore: '探索素材',
      colLegal: '协议与合规',
      privacy: '隐私政策',
      terms: '服务条款与免责声明',
      licenses: '商用版权指南',
      about: '关于与联系',
      copyright: (name: string) => `© ${new Date().getFullYear()} ${name}. 保留所有权利。`,
    },
  },
  en: {
    htmlLang: 'en',
    brandTagline: 'Royalty-Free & Public Domain Image Meta-Search',
    nav: {
      home: 'Search',
      topics: 'Collections',
      sources: 'Sources',
      licenses: 'License Guide',
      about: 'About',
      switchLang: '中文',
    },
    hero: {
      badge: '100% Official Open APIs · Verified License Labels',
      title: 'Search Public Domain & Royalty-Free Stock Photos in One Place',
      subtitle:
        'Aggregate high-resolution open-licensed images from Wikimedia Commons, NASA, world-class open-access museums, and curated stock APIs — with clear license labels and one-click attribution copy.',
      placeholder: 'Search keywords, e.g., mountain, nebula, cat, oil painting, architecture...',
      searchBtn: 'Search',
      cc0OnlyLabel: 'No-attribution only (CC0 / Public Domain / Free Commercial)',
      hotLabel: 'Popular:',
      hotKeywords: ['landscape', 'nebula', 'cat', 'oil painting', 'flower', 'architecture', 'butterfly', 'aurora'],
    },
    workspace: {
      sourcesTitle: 'Image Sources',
      selectAll: 'Select All Active',
      searching: 'Searching open image libraries concurrently...',
      emptyPrompt: 'Enter any keyword above or pick a popular tag to explore royalty-free images.',
      noResults: 'No matching images found. Try broader keywords or enable more sources.',
      loadMore: 'Load More Results',
      loadingMore: 'Loading next page...',
      cachedTag: 'Edge Cached',
      translatedTip: 'Also queried international libraries with:',
      resultSummary: (count: number, okCount: number, totalCount: number) =>
        `Found ${count} open-licensed images (${okCount}/${totalCount} sources succeeded)`,
      keyHint: 'Optional commercial photo APIs (Pixabay / Pexels / Unsplash) activate automatically once free official API keys are added in Cloudflare Pages.',
      modal: {
        source: 'Source',
        author: 'Creator / Institution',
        license: 'License',
        dimensions: 'Resolution',
        unknownSize: 'See source page',
        attribution: 'Suggested Attribution',
        copyAttribution: 'Copy Credit',
        copyUrl: 'Copy Image URL',
        copied: 'Copied',
        openOriginal: 'Open Full Image',
        visitSource: 'Visit Source Page',
        close: 'Close',
        noAttrNeeded: 'Attribution is optional, though crediting the creator is appreciated.',
        attrNeeded: 'Please credit the author and license when publishing.',
      },
      licenseLabels: {
        cc0: 'CC0 · No Credit',
        'public-domain': 'Public Domain',
        'cc-by': 'CC BY · Credit',
        'free-commercial': 'Free Commercial',
      },
    },
    homeSections: {
      topicsTitle: 'Curated Public Domain & Free Photo Collections',
      topicsDesc: 'Topic-focused landing pages for blogs, presentations, UI mockups, and creative projects.',
      viewAllTopics: 'Explore all 12 collections →',
      whyTitle: 'Why Use an Open-API Image Meta-Search?',
      whyCards: [
        {
          title: 'Official APIs & Transparent Licensing',
          desc: 'No sketchy scraped pages. Every asset is fetched through official open APIs with source links and license tags so you can verify rights quickly.',
        },
        {
          title: 'Built for Both Global & Chinese Creators',
          desc: 'Bilingual interface with smart Chinese-to-English query mapping so international museum and science archives are effortless to discover.',
        },
        {
          title: 'Direct Original Assets, Zero Watermarks',
          desc: 'We never re-compress or watermark third-party media. Preview quickly, copy clean attribution text, and open full-resolution files directly from source.',
        },
      ],
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        {
          q: 'Are all images shown here free for commercial use?',
          a: 'We only integrate libraries offering CC0, Public Domain, CC-BY, or official royalty-free commercial licenses, and automatically exclude NC (Non-Commercial) and ND (No-Derivatives) entries. Always double-check the source page for trademark or model release considerations before commercial campaigns.',
        },
        {
          q: 'Why do Pixabay, Pexels, and Unsplash show as optional?',
          a: 'Seven open archives (Wikimedia, NASA, Cleveland Museum of Art, V&A, Wellcome, iNaturalist, and GBIF) work immediately with zero keys. Pixabay, Pexels, and Unsplash require free official developer API keys configured via Cloudflare Pages environment variables.',
        },
        {
          q: 'Do you host or re-distribute copyrighted images?',
          a: 'No. We act strictly as a real-time metadata search index over public APIs and link directly back to each official host page and original media URL.',
        },
      ],
    },
    footer: {
      desc: 'A fast bilingual meta-search engine for royalty-free and public domain images. All copyrights remain with original creators and source institutions; we index public API metadata only.',
      colExplore: 'Explore',
      colLegal: 'Legal & Licensing',
      privacy: 'Privacy Policy',
      terms: 'Terms & Disclaimer',
      licenses: 'License Guide',
      about: 'About & Contact',
      copyright: (name: string) => `© ${new Date().getFullYear()} ${name}. All rights reserved.`,
    },
  },
} as const;

export function getText(lang: Lang) {
  return UI_TEXT[lang];
}
