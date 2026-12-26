export type PageId =
  | 'home'
  | 'corridors'
  | 'basin'
  | 'campus'
  | 'process'
  | 'flow'
  | 'specimens'
  | 'organization'
  | 'about'
  | 'international';

export interface PageMeta {
  id: PageId;
  code: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  level: string;
  surface: 'dark' | 'light';
  navGroup: 'home' | 'corridors' | 'campus' | 'flow' | 'specimens' | 'international';
  hashPath: string;
}

export const MUSEUM_PAGES: PageMeta[] = [
  {
    id: 'home',
    code: 'P00',
    title: '九派全书 · 策展序厅',
    shortTitle: '策展序厅',
    subtitle: '五幕动态展陈与全馆九大展厅导览入口',
    level: 'L1–L5',
    surface: 'dark',
    navGroup: 'home',
    hashPath: '#/',
  },
  {
    id: 'corridors',
    code: 'P01',
    title: '跨国海运走廊与合规闸门',
    shortTitle: '跨国走廊',
    subtitle: '江海联运动态航线与日欧韩三地合规准入',
    level: 'L1',
    surface: 'light',
    navGroup: 'corridors',
    hashPath: '#/corridors',
  },
  {
    id: 'basin',
    code: 'P02',
    title: '流域水文与县域峰谷共生',
    shortTitle: '流域水文',
    subtitle: '长江枯丰季运价模拟、10 处流域热区与 13 厂峰谷时钟',
    level: 'L2',
    surface: 'dark',
    navGroup: 'corridors',
    hashPath: '#/basin',
  },
  {
    id: 'campus',
    code: 'P03',
    title: '九江核心主厂区光学拉幕',
    shortTitle: '九江主厂',
    subtitle: '建筑微缩沙盘 ⇄ STE 工程蓝图无极透视与防爆红线',
    level: 'L3',
    surface: 'light',
    navGroup: 'campus',
    hashPath: '#/campus',
  },
  {
    id: 'process',
    code: 'P04',
    title: '工艺长卷、阶段门与实验台',
    shortTitle: '工艺长卷',
    subtitle: 'G0b 22 人止损机械开关、热解/MVR/锅炉物理方程',
    level: 'L4',
    surface: 'dark',
    navGroup: 'campus',
    hashPath: '#/process',
  },
  {
    id: 'flow',
    code: 'P05',
    title: '全厂五流耦合拓扑与桑基',
    shortTitle: '五流网络',
    subtitle: '物流、能量流与碳排核证三层切换及干基 0.0 残差校验',
    level: 'L4',
    surface: 'light',
    navGroup: 'flow',
    hashPath: '#/flow',
  },
  {
    id: 'specimens',
    code: 'P06',
    title: '原料结渣矩阵与五馆标本',
    shortTitle: '标本矩阵',
    subtitle: '17 类生物质 AI×DT 结渣路由与 250 项工业标本档案',
    level: 'L5',
    surface: 'light',
    navGroup: 'specimens',
    hashPath: '#/specimens',
  },
  {
    id: 'organization',
    code: 'P07',
    title: '562 人组织树图与驻守现场',
    shortTitle: '组织矩阵',
    subtitle: '主园区 167 人与县域 395 人编制全景，支持跨页瞬移',
    level: 'L5',
    surface: 'dark',
    navGroup: 'international',
    hashPath: '#/organization',
  },
  {
    id: 'about',
    code: 'P08',
    title: '合作动线与公开隔离声明',
    shortTitle: '合作关于',
    subtitle: '四类读者定制动线与 P10–P12 内部审议门禁说明',
    level: 'L5',
    surface: 'light',
    navGroup: 'international',
    hashPath: '#/about',
  },
  {
    id: 'international',
    code: 'P09',
    title: 'International Overview',
    shortTitle: 'International',
    subtitle: 'English-first portal for Japan / EU / Korea off-take partners',
    level: 'L1–L5',
    surface: 'light',
    navGroup: 'international',
    hashPath: '#/international',
  },
];

const LEGACY_ANCHOR_TO_PAGE: Record<string, PageId> = {
  '#cover': 'home',
  '#home': 'home',
  '#/': 'home',
  '#corridors': 'corridors',
  '#level-l1': 'corridors',
  '#/corridors': 'corridors',
  '#basin': 'basin',
  '#level-l2': 'basin',
  '#/basin': 'basin',
  '#campus': 'campus',
  '#level-l3': 'campus',
  '#/campus': 'campus',
  '#process': 'process',
  '#/process': 'process',
  '#flow': 'flow',
  '#/flow': 'flow',
  '#specimens': 'specimens',
  '#/specimens': 'specimens',
  '#organization': 'organization',
  '#/organization': 'organization',
  '#about': 'about',
  '#/about': 'about',
  '#international': 'international',
  '#/international': 'international',
};

export function resolveTargetToPage(target: string): PageId {
  const clean = target.trim().toLowerCase();
  if (LEGACY_ANCHOR_TO_PAGE[clean]) {
    return LEGACY_ANCHOR_TO_PAGE[clean];
  }
  const stripped = clean.replace(/^#\/?/, '');
  const match = MUSEUM_PAGES.find((p) => p.id === stripped);
  return match ? match.id : 'home';
}

export function parseRouteFromHash(hash: string): PageId {
  if (!hash || hash === '#' || hash === '#/') return 'home';
  return resolveTargetToPage(hash);
}

export function getPageMeta(id: PageId): PageMeta {
  return MUSEUM_PAGES.find((p) => p.id === id) ?? MUSEUM_PAGES[0];
}

export function getAdjacentPages(id: PageId): { prev: PageMeta | null; next: PageMeta | null } {
  const idx = MUSEUM_PAGES.findIndex((p) => p.id === id);
  if (idx < 0) return { prev: null, next: MUSEUM_PAGES[1] };
  return {
    prev: idx > 0 ? MUSEUM_PAGES[idx - 1] : null,
    next: idx < MUSEUM_PAGES.length - 1 ? MUSEUM_PAGES[idx + 1] : null,
  };
}
