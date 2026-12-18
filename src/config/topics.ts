/**
 * 12 个精选高搜索量 SEO 专题配置（静态预渲染，兼具自然搜索流量与 AdSense 原创内容价值）
 */

export interface TopicItem {
  slug: string;
  queryZh: string;
  queryEn: string;
  recommendedSources: string[];
  titleZh: string;
  titleEn: string;
  summaryZh: string;
  summaryEn: string;
  guideZh: string[];
  guideEn: string[];
  useCasesZh: string[];
  useCasesEn: string[];
}

export const TOPICS: TopicItem[] = [
  {
    slug: 'nature-landscape',
    queryZh: '自然风景',
    queryEn: 'nature landscape',
    recommendedSources: ['wikimedia', 'inaturalist', 'nasa', 'pixabay', 'pexels', 'unsplash'],
    titleZh: '免费自然风景高清图库',
    titleEn: 'Free Nature & Landscape Photos',
    summaryZh: '精选山川、森林、湖泊与四季风光开源高清素材，适合网页头图、PPT 背景与文章配图。',
    summaryEn: 'Discover public domain and open-licensed mountain, forest, lake, and seasonal landscape imagery.',
    guideZh: [
      '自然风景类素材是使用频率最高的视觉元素之一，尤其适合博客封面、企业官网 Hero 区和桌面壁纸。',
      '通过本页默认组合的开放图库，你可以同时检索维基共享资源的地理摄影、NASA 地球卫星视角的壮阔地貌，以及真实自然生态照片。',
      '若用于无署名的商业海报，建议开启搜索框下方的“仅看免署名素材”开关，优先筛选 CC0 或公有领域作品。',
    ],
    guideEn: [
      'Nature and landscape imagery remains the most versatile visual category for landing pages, editorial headers, and presentations.',
      'This curated search combines geographic photography from Wikimedia Commons, Earth observation imagery from NASA, and real field photographs.',
      'Toggle the No-Attribution filter whenever you need CC0 or Public Domain assets for commercial banners.',
    ],
    useCasesZh: ['公众号/博客文章头图', '网站 Hero 背景大图', 'PPT 演示封面与过渡页'],
    useCasesEn: ['Blog & editorial hero banners', 'Website landing page backgrounds', 'Slide decks and keynote themes'],
  },
  {
    slug: 'space-astronomy',
    queryZh: '星云',
    queryEn: 'nebula galaxy space',
    recommendedSources: ['nasa', 'wikimedia'],
    titleZh: 'NASA 太空、星云与宇宙公有领域图库',
    titleEn: 'NASA Space, Nebula & Astronomy Public Domain Images',
    summaryZh: '直连 NASA 官方开放图库，免费获取星云、银河、行星、火箭与地球实拍高清大图。',
    summaryEn: 'Search official NASA astronomy, deep-space nebulae, planets, and Earth photography in the public domain.',
    guideZh: [
      'NASA（美国国家航空航天局）官方发布的绝大部分太空观测照片与任务影像属于公有领域（Public Domain），通常无需支付版权费用即可用于教育、媒体与商业设计。',
      '你可以尝试搜索“nebula（星云）”、“mars（火星）”、“james webb（韦伯望远镜）”、“apollo（阿波罗）”或“earth（地球）”来发现令人震撼的高分辨率宇宙素材。',
      '注意：使用 NASA 素材时不得暗示 NASA 对某商业产品进行官方背书，且避免直接商用 NASA 徽标（Logo）。',
    ],
    guideEn: [
      'Most imagery released by NASA is in the public domain and freely usable for editorial, educational, and commercial creative work.',
      'Try keywords like "nebula", "James Webb", "Mars", "Saturn", or "Earth from space" to explore ultra-high-resolution missions and telescope captures.',
      'Keep in mind NASA media guidelines: do not imply official NASA endorsement of commercial products or misuse official agency logos.',
    ],
    useCasesZh: ['科技产品官网深色背景', '科普视频与播客封面', 'AI 与前沿科技主题海报'],
    useCasesEn: ['Dark-mode tech hero visuals', 'Science & STEM video thumbnails', 'Futuristic posters and book covers'],
  },
  {
    slug: 'classic-paintings',
    queryZh: '油画',
    queryEn: 'oil painting',
    recommendedSources: ['cleveland', 'vam', 'wellcome', 'wikimedia'],
    titleZh: '世界顶级博物馆 CC0 古典名画与油画',
    titleEn: 'Museum Open Access Classical Paintings (CC0)',
    summaryZh: '聚合克利夫兰艺术博物馆、V&A 与惠康收藏馆开放馆藏，高清无水印古典油画免费下载。',
    summaryEn: 'Browse high-resolution classical oil paintings and museum masterpieces released under CC0 & Public Domain.',
    guideZh: [
      '欧美多家顶级博物馆已将超过数以十万计的公有领域馆藏以高分辨率扫描并遵循 CC0 协议开放给全世界创作者免费使用。',
      '克利夫兰艺术博物馆提供最高印刷级（Print JPG）清晰度，细节连油画笔触与画布纹理都清晰可见，非常适合做文创衍生、书封设计、艺术公众号配图与情绪板。',
      '建议配合艺术家姓名或画派英文关键词（如 impressionism、portrait、still life、landscape）进一步缩小范围。',
    ],
    guideEn: [
      'Leading museums worldwide have digitized hundreds of thousands of public-domain masterpieces under CC0 Open Access licenses.',
      'Cleveland Museum of Art and V&A provide print-grade scans where brushwork and canvas texture remain crisp — ideal for book covers, editorial layouts, and packaging.',
      'Refine queries with terms like "portrait", "still life", "impressionism", or specific historical periods.',
    ],
    useCasesZh: ['书籍封面与杂志排版', '文创周边与装饰画参考', '人文艺术类自媒体配图'],
    useCasesEn: ['Book covers & editorial spreads', 'Print-on-demand & poster inspiration', 'Art history articles and essays'],
  },
  {
    slug: 'vintage-botanical',
    queryZh: '植物插画',
    queryEn: 'botanical illustration flower',
    recommendedSources: ['wellcome', 'cleveland', 'vam', 'wikimedia'],
    titleZh: '复古植物手绘、版画与博物学插画',
    titleEn: 'Vintage Botanical & Natural History Illustrations',
    summaryZh: '惠康收藏馆与博物馆珍藏的复古手绘植物图谱、博物学铜版画与古典花卉插画素材。',
    summaryEn: 'Explore antique botanical prints, hand-colored plates, and vintage natural history drawings.',
    guideZh: [
      '18 至 19 世纪的博物学手绘植物与动物图谱是包装设计、花艺品牌、手账贴纸和复古海报的宝藏素材库。',
      '惠康收藏馆（Wellcome Collection）和 V&A 博物馆收录了海量高清扫描图谱，绝大多数为 Public Domain Mark 或 CC0 协议。',
      '你可以继续搜索“herbarium（植物标本）”、“rose illustration”、“bird engraving（鸟类版画）”等拓展同类视觉风格。',
    ],
    guideEn: [
      '18th- and 19th-century botanical plates and natural history engravings are timeless assets for packaging, stationery, and editorial design.',
      'Wellcome Collection and V&A host thousands of crisp archival scans clearly marked as Public Domain or CC0.',
      'Try related keywords such as "herbarium", "flora", "bird print", or "engraving" for more cohesive sets.',
    ],
    useCasesZh: ['茶饮/护肤/香氛包装设计', '手账贴纸与复古海报', '品牌视觉情绪板'],
    useCasesEn: ['Tea, skincare & fragrance packaging', 'Vintage posters & journaling kits', 'Brand moodboards and pattern design'],
  },
  {
    slug: 'wildlife-animals',
    queryZh: '动物',
    queryEn: 'wildlife animal',
    recommendedSources: ['inaturalist', 'gbif', 'wikimedia', 'pixabay', 'pexels'],
    titleZh: '真实野生动物与萌宠开放摄影',
    titleEn: 'Free Wildlife & Animal Photography',
    summaryZh: '来自 iNaturalist、GBIF 与维基共享资源的真实生态摄影，涵盖鸟类、猫科、海洋生物等。',
    summaryEn: 'Authentic wildlife, birds, marine life, and animal photography filtered to open CC0 and CC-BY licenses.',
    guideZh: [
      '相比过度精修的棚拍图库，iNaturalist 和 GBIF 汇聚了全球自然摄影师与科研爱好者的真实野外记录，物种准确、形态生动。',
      '本站在请求阶段已自动过滤掉含 NC/ND 限制的照片，仅保留 CC0 与 CC-BY 授权条目，并在详情页自动生成可直接粘贴的规范署名文案。',
      '你可以直接输入具体物种名称（如 猫咪、小熊猫、水母、蝴蝶、狐狸）获取精准生态图。',
    ],
    guideEn: [
      'Unlike overly staged studio shots, iNaturalist and GBIF provide authentic field photography contributed by naturalists worldwide.',
      'Our edge API automatically restricts queries to commercial-friendly CC0 and CC-BY photos and generates ready-to-paste credits.',
      'Search specific species such as "red panda", "jellyfish", "owl", or "fox" for razor-sharp matches.',
    ],
    useCasesZh: ['自然科普与儿童读物插图', '宠物主题博客与社群配图', '生态环保主题宣传'],
    useCasesEn: ['Educational guides & wildlife blogs', 'Pet content and social graphics', 'Environmental campaigns'],
  },
  {
    slug: 'architecture-design',
    queryZh: '建筑',
    queryEn: 'architecture building',
    recommendedSources: ['wikimedia', 'vam', 'cleveland', 'unsplash', 'pexels'],
    titleZh: '建筑空间、古迹与工业设计高清素材',
    titleEn: 'Architecture, Landmarks & Design Photography',
    summaryZh: '覆盖古典城堡、现代几何建筑、室内空间与 V&A 设计馆藏的开放视觉资源。',
    summaryEn: 'Free architectural photography, historic landmarks, interiors, and decorative design archives.',
    guideZh: [
      '建筑与几何空间照片在作品集展示、SaaS 官网背景和地产/文旅类文章中需求极高。',
      '结合维基共享资源的全球真实建筑摄影与 V&A 博物馆的建筑手稿、装饰艺术，可以快速获得跨时代的设计灵感。',
      '请注意：部分现代地标建筑本身可能受当地建筑著作权或商标权限制，如用于大型商业广告请额外核实原站提示。',
    ],
    guideEn: [
      'Architectural photography and geometric lines bring structure and clarity to portfolios, corporate websites, and travel articles.',
      'Combine real-world landmarks from Wikimedia Commons with historic design drawings from the V&A collection.',
      'Note: Some modern iconic buildings carry trademark or freedom-of-panorama restrictions; verify before large commercial ad runs.',
    ],
    useCasesZh: ['建筑与室内设计灵感集', '商业官网首屏大图', '旅行攻略与城市专题文章'],
    useCasesEn: ['Architecture & interior moodboards', 'Corporate website headers', 'Travel guides and city features'],
  },
  {
    slug: 'ocean-sea',
    queryZh: '海洋',
    queryEn: 'ocean sea coast',
    recommendedSources: ['wikimedia', 'nasa', 'inaturalist', 'pixabay', 'pexels'],
    titleZh: '蔚蓝海洋、海岸线与海洋生物图库',
    titleEn: 'Ocean, Coastline & Marine Life Free Images',
    summaryZh: '汇集海浪、海岸风光、珊瑚礁与卫星俯瞰大洋的高清免版权视觉素材。',
    summaryEn: 'Waves, dramatic coastlines, coral reefs, and orbital views of Earth oceans under open licenses.',
    guideZh: [
      '海洋题材自带清透与治愈视觉氛围，适合夏日营销页、冥想与环保类产品、旅行专题页面。',
      '配合 NASA 地球观测视角与自然生态实拍，你可以同时拥有宏观海岸地貌和微观海洋生物素材。',
    ],
    guideEn: [
      'Ocean imagery evokes calm, clarity, and movement — ideal for summer campaigns, wellness apps, and climate stories.',
      'Mix orbital coastline views from NASA with underwater wildlife captures for rich visual storytelling.',
    ],
    useCasesZh: ['文旅与夏日专题页', '环保公益与科普内容', '放松冥想类 App 背景'],
    useCasesEn: ['Travel & summer landing pages', 'Marine conservation articles', 'Wellness and meditation backgrounds'],
  },
  {
    slug: 'mountains-snow',
    queryZh: '雪山',
    queryEn: 'snow mountain peak',
    recommendedSources: ['wikimedia', 'nasa', 'cleveland', 'unsplash', 'pexels'],
    titleZh: '壮丽山脉、雪峰与徒步风光高清图',
    titleEn: 'Majestic Mountains & Snow Peaks Free Photos',
    summaryZh: '高海拔雪山、日照金山、山谷云海与古典山水画作聚合检索。',
    summaryEn: 'High-altitude peaks, alpine valleys, cloud seas, and historic mountain paintings.',
    guideZh: [
      '山脉素材常见于品牌愿景页、户外装备专题、励志海报和极简桌面壁纸。',
      '如需更具东方美学或艺术气息的山景，可在结果中留意克利夫兰艺术博物馆的传统山水画与版画藏品。',
    ],
    guideEn: [
      'Mountain visuals communicate ambition, serenity, and endurance across brand storytelling and outdoor blogs.',
      'Explore both contemporary alpine photography and classical mountain paintings from open museum archives.',
    ],
    useCasesZh: ['户外运动与旅行专题', '桌面壁纸与励志海报', '品牌官网关于我们配图'],
    useCasesEn: ['Outdoor gear & adventure sites', 'Desktop wallpapers', 'Brand mission and About pages'],
  },
  {
    slug: 'flowers-flora',
    queryZh: '花朵',
    queryEn: 'flower blossom',
    recommendedSources: ['inaturalist', 'wikimedia', 'wellcome', 'vam', 'pixabay'],
    titleZh: '高清花卉摄影与古典花草图谱',
    titleEn: 'Free Flower Photography & Floral Art',
    summaryZh: '樱花、玫瑰、野花微距实拍与古典花卉装饰画，适合节气海报与精致排版。',
    summaryEn: 'Macro blossoms, seasonal wildflowers, and decorative floral artworks free to explore.',
    guideZh: [
      '花卉素材在节气海报、婚礼请柬、美妆与生活方式内容中常年位居搜索前列。',
      '通过同时检索自然生态摄影与博物馆花卉纹样，你可以轻松搭配“实拍背景 + 古典线描装饰”的组合风格。',
    ],
    guideEn: [
      'Floral visuals are perennial favorites for seasonal greetings, invitations, beauty blogs, and pattern design.',
      'Pair authentic macro flower photos with historic botanical illustrations for layered editorial compositions.',
    ],
    useCasesZh: ['节气与节日问候海报', '美妆、花艺与生活方式配图', '平面装饰纹样参考'],
    useCasesEn: ['Seasonal greeting cards', 'Beauty & lifestyle editorials', 'Surface pattern inspiration'],
  },
  {
    slug: 'cats-pets',
    queryZh: '猫咪',
    queryEn: 'cat kitten',
    recommendedSources: ['wikimedia', 'cleveland', 'inaturalist', 'pixabay', 'pexels'],
    titleZh: '可爱猫咪、萌宠摄影与古典名画中的猫',
    titleEn: 'Cute Cats & Historic Cat Artworks',
    summaryZh: '不仅有真实猫咪萌照，还能一键搜出世界博物馆名画、浮世绘和插画里的古典猫咪。',
    summaryEn: 'From candid cat photos to charming felines in classical museum paintings and historic prints.',
    guideZh: [
      '猫咪是中英文互联网搜索热度最高的素材主题之一，适合宠物用品、治愈系内容、社群表情与文章插图。',
      '这里有一个独特亮点：除现代摄影外，克利夫兰博物馆与维基共享资源中还藏有大量历史绘画与雕塑中的猫咪，非常出片！',
    ],
    guideEn: [
      'Cats top search charts globally for pet blogs, cozy newsletters, social cards, and playful UI empty states.',
      'Beyond everyday photography, open museum collections reveal delightful historic paintings and sculptures featuring cats.',
    ],
    useCasesZh: ['宠物博主与社群配图', 'App 空状态与治愈系卡片', '趣味文创与文章配图'],
    useCasesEn: ['Pet blogs & newsletters', 'Friendly UI empty states', 'Playful merch and editorial art'],
  },
  {
    slug: 'sculpture-artifacts',
    queryZh: '雕塑',
    queryEn: 'sculpture ceramic art',
    recommendedSources: ['cleveland', 'vam', 'wellcome', 'wikimedia'],
    titleZh: '雕塑、陶瓷与古代艺术器物开放图库',
    titleEn: 'Sculpture, Ceramics & Historical Artifacts',
    summaryZh: '古希腊罗马雕塑、东方青铜器与精美陶瓷馆藏高清图，CC0 与公有领域为主。',
    summaryEn: 'High-resolution marble sculptures, ceramics, and historical craft objects from world museums.',
    guideZh: [
      '古典雕塑与器物摄影在潮流平面设计（如酸性设计、复古拼贴、蒸汽波）和播客封面中极具辨识度。',
      '克利夫兰博物馆与 V&A 的专业棚拍馆藏图光线考究、背景干净，扣图与二次创作非常省心。',
    ],
    guideEn: [
      'Classical marble busts and ceramic vessels are staples in modern collage art, podcast covers, and editorial graphics.',
      'Studio-lit museum photography with clean backdrops makes masking and remixing remarkably fast.',
    ],
    useCasesZh: ['复古拼贴与潮流海报', '播客/音乐专辑封面', '美术素描与 3D 建模参考'],
    useCasesEn: ['Collage & poster design', 'Podcast and album art', 'Drawing and 3D sculpting references'],
  },
  {
    slug: 'aurora-night-sky',
    queryZh: '极光',
    queryEn: 'aurora night sky stars',
    recommendedSources: ['nasa', 'wikimedia', 'unsplash', 'pexels'],
    titleZh: '极光、银河与深邃夜空高清素材',
    titleEn: 'Aurora, Milky Way & Night Sky Photos',
    summaryZh: '绚丽北极光、璀璨星空与国际空间站视角夜空实拍，高对比度暗色美学首选。',
    summaryEn: 'Northern lights, starry horizons, and orbital aurora views — built for dark-mode aesthetics.',
    guideZh: [
      '极光与夜空素材非常适合暗黑模式网站、音乐电台封面、年度报告封面与科技发布会 PPT。',
      'NASA 国际空间站宇航员拍摄的太空极光视角独一无二，且属于公有领域可放心引用。',
    ],
    guideEn: [
      'Aurora and starry night imagery shine on dark-mode websites, annual reports, and ambient music playlists.',
      'Look for ISS orbital aurora captures from NASA — dramatic perspectives freely available in the public domain.',
    ],
    useCasesZh: ['暗黑模式网站 Hero 背景', '音乐歌单与视频封面', '科技/年度总结 PPT'],
    useCasesEn: ['Dark-mode web headers', 'Music playlists & YouTube covers', 'Annual reports and keynotes'],
  },
];

export function getTopicBySlug(slug: string): TopicItem | undefined {
  return TOPICS.find((t) => t.slug === slug);
}
