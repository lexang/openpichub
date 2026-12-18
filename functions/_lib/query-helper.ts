/**
 * 关键词清洗、AdSense 合规安全过滤与高频中译英检索词映射
 */

// 常见显式成人/暴力/违禁检索词拦截（保护 AdSense 广告账号合规安全）
const BLOCKED_TERMS = [
  'porn', 'nsfw', 'nude', 'naked', 'hentai', 'xxx', 'sex', 'erotic', 'fetish', 'gore',
  '色情', '裸体', '裸照', '情色', '成人', '无码', '里番', '血腥', '暴力', '赌博', '毒品',
];

// 高频中文设计/摄影/自然/艺术/办公检索词 -> 英文词典（用于提升海外公开图库的中文搜索命中率）
const ZH_TO_EN_DICT: Record<string, string> = {
  // 自然与风景
  '风景': 'landscape',
  '自然': 'nature',
  '自然风景': 'nature landscape',
  '山水': 'mountain river landscape',
  '山脉': 'mountain',
  '雪山': 'snow mountain',
  '森林': 'forest',
  '树林': 'forest trees',
  '大海': 'ocean sea',
  '海洋': 'ocean',
  '海滩': 'beach',
  '日落': 'sunset',
  '日出': 'sunrise',
  '晚霞': 'sunset sky',
  '天空': 'sky',
  '蓝天': 'blue sky',
  '白云': 'clouds',
  '湖泊': 'lake',
  '瀑布': 'waterfall',
  '沙漠': 'desert',
  '草原': 'grassland meadow',
  '极光': 'aurora northern lights',
  '春天': 'spring',
  '夏天': 'summer',
  '秋天': 'autumn fall',
  '冬天': 'winter snow',
  '樱花': 'cherry blossom',
  '鲜花': 'flower',
  '花朵': 'flower',
  '玫瑰': 'rose flower',
  '植物': 'plant botanical',
  '叶子': 'leaf',

  // 太空与科技
  '星空': 'starry sky',
  '宇宙': 'universe space',
  '太空': 'outer space',
  '星云': 'nebula',
  '银河': 'milky way galaxy',
  '地球': 'earth from space',
  '月球': 'moon',
  '火星': 'mars planet',
  '太阳': 'sun',
  '火箭': 'rocket launch',
  '宇航员': 'astronaut',
  '科技': 'technology',
  '电脑': 'computer laptop',
  '办公': 'office workspace',
  '商务': 'business office',
  '极简': 'minimalist',
  '背景': 'background texture',
  '壁纸': 'wallpaper',
  '抽象': 'abstract',

  // 动物
  '动物': 'animal wildlife',
  '猫': 'cat',
  '猫咪': 'cat',
  '小猫': 'kitten cat',
  '狗': 'dog',
  '狗狗': 'dog',
  '小狗': 'puppy dog',
  '熊猫': 'panda',
  '小熊猫': 'red panda',
  '鸟': 'bird',
  '蝴蝶': 'butterfly',
  '鱼': 'fish',
  '鲸鱼': 'whale',
  '水母': 'jellyfish',
  '老虎': 'tiger',
  '狮子': 'lion',
  '狐狸': 'fox',
  '鹿': 'deer',
  '马': 'horse',
  '昆虫': 'insect',

  // 建筑与城市
  '建筑': 'architecture',
  '城市': 'city skyline',
  '夜景': 'city night',
  '街道': 'street',
  '桥梁': 'bridge',
  '城堡': 'castle',
  '教堂': 'cathedral church',
  '宫殿': 'palace',
  '图书馆': 'library',
  '博物馆': 'museum',
  '室内': 'interior design',
  '家居': 'home interior',

  // 艺术与复古
  '油画': 'oil painting',
  '名画': 'classic painting',
  '艺术': 'fine art',
  '插画': 'illustration',
  '水彩': 'watercolor painting',
  '素描': 'drawing sketch',
  '版画': 'engraving print',
  '雕塑': 'sculpture',
  '陶瓷': 'ceramic pottery',
  '复古': 'vintage antique',
  '肖像': 'portrait painting',
  '山水画': 'chinese landscape painting',
  '浮世绘': 'ukiyo-e print',
  '地图': 'vintage map',
  '解剖': 'anatomy illustration',

  // 美食与生活
  '美食': 'food',
  '食物': 'food',
  '咖啡': 'coffee',
  '茶': 'tea',
  '甜点': 'dessert cake',
  '水果': 'fruit',
  '面包': 'bread bakery',
  '披萨': 'pizza',
  '读书': 'reading book',
  '书籍': 'books',
  '音乐': 'music instrument',
  '旅行': 'travel',
  '汽车': 'car',
  '火车': 'train',
  '船': 'ship boat',
  '飞机': 'airplane',

  // 商业、节日与常用设计素材
  '人像': 'portrait',
  '人物': 'people portrait',
  '团队': 'teamwork office',
  '会议': 'business meeting',
  '工作台': 'desk workspace',
  '手机': 'smartphone',
  '医疗': 'medical science',
  '教育': 'education classroom',
  '运动': 'sports fitness',
  '瑜伽': 'yoga wellness',
  '春节': 'chinese new year lantern',
  '圣诞': 'christmas winter',
  '万圣节': 'halloween pumpkin',
  '婚礼': 'wedding floral',
  '渐变': 'gradient abstract',
  '纹理': 'texture pattern',
  '木纹': 'wood texture',
  '大理石': 'marble texture',
  '纸张': 'paper texture',
  '水墨': 'ink wash painting',
  '国画': 'chinese painting',
  '书法': 'calligraphy',
  '京剧': 'peking opera',
  '长城': 'great wall china',
  '故宫': 'forbidden city beijing',
  '西湖': 'west lake hangzhou',
  '富士山': 'mount fuji',
  '巴黎': 'paris france',
  '伦敦': 'london architecture',
  '纽约': 'new york skyline',
  '东京': 'tokyo street',
  '星空壁纸': 'starry night sky',
  '桌面壁纸': 'landscape wallpaper',
  '手机壁纸': 'vertical nature aesthetic',
};

export interface PreparedQuery {
  rawQuery: string;
  englishQuery: string;
  translated: boolean;
  hasChinese: boolean;
  blocked: boolean;
}

export function prepareQuery(input: string): PreparedQuery {
  const rawQuery = input.trim().replace(/\s+/g, ' ').slice(0, 80);
  const lower = rawQuery.toLowerCase();

  // 检查违禁词
  const blocked = BLOCKED_TERMS.some((term) => {
    if (/^[a-z]+$/.test(term)) {
      const reg = new RegExp(`(^|[^a-z])${term}([^a-z]|$)`, 'i');
      return reg.test(lower);
    }
    return lower.includes(term);
  });

  const hasChinese = /[\u4e00-\u9fff]/.test(rawQuery);
  if (!hasChinese) {
    return {
      rawQuery,
      englishQuery: rawQuery,
      translated: false,
      hasChinese: false,
      blocked,
    };
  }

  // 1) 整词直接命中
  if (ZH_TO_EN_DICT[rawQuery]) {
    return {
      rawQuery,
      englishQuery: ZH_TO_EN_DICT[rawQuery],
      translated: true,
      hasChinese: true,
      blocked,
    };
  }

  // 2) 按空格或子串匹配拆分常见词
  const tokens = rawQuery.split(/[\s,，、/]+/).filter(Boolean);
  const matchedEnglish: string[] = [];

  for (const token of tokens) {
    if (ZH_TO_EN_DICT[token]) {
      matchedEnglish.push(ZH_TO_EN_DICT[token]);
      continue;
    }
    // 尝试匹配长词在前
    const keys = Object.keys(ZH_TO_EN_DICT).sort((a, b) => b.length - a.length);
    let found = false;
    for (const k of keys) {
      if (token.includes(k)) {
        matchedEnglish.push(ZH_TO_EN_DICT[k]);
        found = true;
        break;
      }
    }
    if (!found && /[a-zA-Z0-9]/.test(token)) {
      matchedEnglish.push(token.replace(/[\u4e00-\u9fff]+/g, ' ').trim());
    }
  }

  const dedup = Array.from(new Set(matchedEnglish.filter(Boolean))).join(' ').trim();
  if (dedup) {
    return {
      rawQuery,
      englishQuery: dedup,
      translated: true,
      hasChinese: true,
      blocked,
    };
  }

  return {
    rawQuery,
    englishQuery: rawQuery,
    translated: false,
    hasChinese: true,
    blocked,
  };
}
