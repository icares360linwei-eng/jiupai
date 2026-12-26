// 九派全书 V6.0 · 互动工业建筑博物馆统一数据层 (SSOT 公开洁净版)
// 严格执行公开层隐私与数据卫生边界：零敏感财务/零单价/零 T1-09/T1-10/零原始数据库枚举码

export type LangCode = 'zh' | 'en' | 'ja';
export type ThemeMode = 'auto' | 'light' | 'dark';
export type FlowLayerMode = 'mass' | 'energy' | 'carbon';
export type PhaseType = 'solid' | 'liquid' | 'gas';
export type ValueTier = 'base' | 'option';
export type SealCategory = 'all' | 'raw' | 'convert' | 'thermal' | 'resilience';
export type SlaggingZone = 'enplus_a1' | 'pyrolysis_opt' | 'blend_watch' | 'slag_ban';

export const ASSETS = {
  heroCampus: '/src/assets/images/hero_jiujiang_campus_1798210753705.jpg',
  corridorL1: '/src/assets/images/diorama_corridor_l1_1798210754960.jpg',
  basinL2: '/src/assets/images/diorama_basin_l2_1798210755597.jpg',
  weighbridge: '/src/assets/images/specimen_weighbridge_1798210757590.jpg',
  pyrolysisLab: '/src/assets/images/specimen_pyrolysis_lab_1798210759978.jpg',
  productsTray: '/src/assets/images/specimen_biomass_products_1798210758435.jpg',
} as const;

export interface GlossaryTerm {
  code: string;
  label: string;
  title: string;
  domain: string;
  plainText: string;
}

export const GLOSSARY_TERMS: Record<string, GlossaryTerm> = {
  'G0a-G4': {
    code: 'G0a–G4',
    label: 'G0a–G4 阶段门',
    title: '分期资本支出与风险止损阶段门',
    domain: '工程治理',
    plainText: '将全厂 21 个工艺单元按 12 道硬核验收门拆分：Phase A 基准线先行跑通现金流，Phase B/C 期权装置待技术与市场达标后方可放行。',
  },
  '71Bx': {
    code: '71°Bx',
    label: '71°Bx 浓缩糖浆',
    title: '锤度 71°Brix 高纯甜高粱浓缩液',
    domain: '食品级精制',
    plainText: '锤度（Brix）表示每 100 克溶液中所含可溶性固形物克数；71°Bx 达到常温长期稳定储运标准，可直接供应下游食品与生物发酵客户。',
  },
  'B2B2F': {
    code: 'B2B2F',
    label: 'B2B2F 县域协同模式',
    title: '园区—代工厂—农户三层共生供应链',
    domain: '供应链架构',
    plainText: '九江主厂区对接 13 家县域卫星代工厂（B2B），再经由 30–40 座标准防雨收储站直连林场与农户（2F），就地降容增密，降低 35% 物流能耗。',
  },
  'EUDR': {
    code: 'EUDR',
    label: 'EUDR 2026-12-30',
    title: '欧盟零毁林法案（EU Deforestation Regulation）',
    domain: '国际合规',
    plainText: '要求进入欧盟市场的木质与农林副产生物质具备地块级 GIS 多边形地理坐标及合法采伐声明，九派已于收储入厂端全量绑定地块溯源。',
  },
  'METI': {
    code: 'METI',
    label: 'METI 50%/70%',
    title: '日本经产省生物质发电生命周期减排红线',
    domain: '日本长协',
    plainText: '日本 FIT/FIP 生物质电厂要求进口燃料较化石煤电实现 ≥50%（新建/高阶标准逐步趋严至 70%）全生命周期温室气体（GHG）减排。',
  },
  'SBP': {
    code: 'SBP',
    label: 'SBP 可持续认证',
    title: '可持续生物质计划（Sustainable Biomass Program）',
    domain: '国际认证',
    plainText: '欧洲与日本大型电厂公认的木质生物质可持续性与碳足迹第三方核证体系，覆盖森林抚育合规与供应链质量平衡。',
  },
  'MVR': {
    code: '五效 MVR',
    label: '五效 MVR 蒸发',
    title: '五效降膜与机械蒸汽再压缩耦合蒸发器',
    domain: '节能精制',
    plainText: '回收二次蒸汽潜热循环做功，将甜高粱清汁由约 15°Bx 温和浓缩至 71°Bx，较传统蒸发工艺节汽 60% 以上，并配套自动 CIP 清洗。',
  },
  'GB15577': {
    code: 'GB 15577',
    label: 'GB 15577 防爆红线',
    title: '中国《粉尘防爆安全规程》强制红线',
    domain: '安全工程',
    plainText: '针对木屑、颗粒与炭粉爆炸风险，全厂固化 18 项不可削减安全工程：单向隔爆阀、无焰泄爆、火花探测熄灭与料棚 55/65℃ 无线测温联锁。',
  },
  'ZLD': {
    code: 'ZLD',
    label: 'ZLD 废水零排放',
    title: '高盐高浓工业废水零液排放闭环',
    domain: '环保公用',
    plainText: '集成反渗透浓缩与蒸发结晶系统，中水 100% 回用于循环冷却与冲洗系统，结晶杂盐规范处置，实现长江岸线零工业废水外排。',
  },
  'PKS': {
    code: 'PKS',
    label: 'PKS 棕榈仁壳',
    title: '东马沙巴与印尼高热值棕榈仁壳（Palm Kernel Shell）',
    domain: '海外原料',
    plainText: '低位发热量达 16.5–17.5 MJ/kg、硫含量极低的天然高密生物质副产，经江海联运直达城西港，作为高热值混配与热解原料。',
  },
  'AIxDT': {
    code: 'AI × DT',
    label: 'AI × DT 结渣矩阵',
    title: '碱金属指数（Alkali Index）× 灰变形温度（DT）路由准则',
    domain: '燃料化学',
    plainText: '用于判定农林原料燃烧/气化时结渣沾污风险的核心坐标：低 AI 高 DT 原料优先直供 ENplus A1 出口颗粒，高 AI 原料定向导入低温热解炭化。',
  },
};

export interface HeroAct {
  id: string;
  actNumber: string;
  level: string;
  title: string;
  subtitle: string;
  caption: string;
  image: string;
  targetAnchor: string;
  focalStat: string;
  focalLabel: string;
}

export const HERO_ACTS: HeroAct[] = [
  {
    id: 'act-1',
    actNumber: 'ACT I',
    level: 'L1 · 跨国海运走廊',
    title: '江海联运，贯通日欧清洁能源长协',
    subtitle: '以长江九江城西深水港为枢轴，向东直达日本 ≥65% 长期购销电厂，向西对接欧洲 ENplus A1 认证港，向南链接东马沙巴棕榈仁壳腹地。',
    caption: '图 01 · 欧亚与东南亚生物质跨国走廊洞石浮雕沙盘',
    image: ASSETS.corridorL1,
    targetAnchor: '#level-L1',
    focalStat: '≥ 65%',
    focalLabel: '日本长协核心出口目标',
  },
  {
    id: 'act-2',
    actNumber: 'ACT II',
    level: 'L2 · 流域与县域共生',
    title: '13 家县域卫星厂，395 个稳态岗位',
    subtitle: '依托 B2B2F 三层共生网，30–40 座防雨收储站与 13 家县域代工厂错峰谷电运行，撬动 1.38 Mt/yr 流域生物质协同潜力。',
    caption: '图 02 · 九江流域全链条暗房聚光策展沙盘',
    image: ASSETS.basinL2,
    targetAnchor: '#level-L2',
    focalStat: '1.38 Mt',
    focalLabel: '流域县域协同生物质潜力 / 年',
  },
  {
    id: 'act-3',
    actNumber: 'ACT III',
    level: 'L3 · 九江核心主厂区',
    title: '九个工艺微区，六座公用韧性岛',
    subtitle: '年处理湿基原料 191,693.4 吨（含二期扩容达 212,048.4 吨），全厂固化 18 项 GB 15577 粉尘防爆与 ZLD 废水零排放红线。',
    caption: '图 03 · 九江核心主厂区洞石微缩规划建筑模型',
    image: ASSETS.heroCampus,
    targetAnchor: '#level-L3',
    focalStat: '191,693.4 t',
    focalLabel: '一期基准湿基入厂闭环 / 年',
  },
  {
    id: 'act-4',
    actNumber: 'ACT IV',
    level: 'L4 · 多联产热解与精制',
    title: '颗粒、糖浆、活性炭与 35 t/h 蒸汽耦合',
    subtitle: '21 个耦合工艺单元与 12 道阶段门控，甜高粱五效 MVR 产出 71°Bx 浓缩糖浆，连续热解二燃室 ≥850℃ 闭路直燃焦油。',
    caption: '图 04 · CNAS 燃料与碳核证精密分析实验台微缩标本',
    image: ASSETS.pyrolysisLab,
    targetAnchor: '#process',
    focalStat: '0.0 t/yr',
    focalLabel: '全厂干基质量平衡残差校验',
  },
  {
    id: 'act-5',
    actNumber: 'ACT V',
    level: 'L5 · 工业标本与国际交付',
    title: '250 项策展标本，全批次可审计溯源',
    subtitle: '覆盖 17 类原料 AI×DT 结渣路由、核心 BOM 226 台套与 7 类零碳终端产品，面向全球买家提供全周期 MRV 碳账本。',
    caption: '图 05 · ENplus A1 颗粒、71°Bx 糖浆与物理活性炭标本盘',
    image: ASSETS.productsTray,
    targetAnchor: '#specimens',
    focalStat: '250 项',
    focalLabel: '五大展厅标本档案（BOM 226 / 视觉 236）',
  },
];

export interface CorridorNode {
  id: string;
  index: string;
  name: string;
  shortLabel: string;
  enName: string;
  roleType: 'hub' | 'export' | 'import';
  roleLabel: string;
  perspective: 'all' | 'export' | 'import' | 'compliance';
  x: number;
  y: number;
  metricLabel: string;
  metricValue: string;
  summary: string;
  routeDetail: string;
  compliance: string;
  linkedRole: string;
}

export const CORRIDOR_NODES: CorridorNode[] = [
  {
    id: 'T1-01',
    index: '01',
    name: '九江核心主厂区（城西深水港）',
    shortLabel: '九江枢纽',
    enName: 'Jiujiang Deep-Water Hub',
    roleType: 'hub',
    roleLabel: '长江中游枢纽原点',
    perspective: 'all',
    x: 61,
    y: 50,
    metricLabel: '主厂区清洁颗粒产能',
    metricValue: '112,917.1 t/yr',
    summary: '项目总枢纽，坐落九江沿江深水港区，汇聚县域林木农余与东南亚进口 PKS，实现颗粒、71°Bx 糖浆、物理活性炭与 1.6 MPa 工业蒸汽多联产。',
    routeDetail: '5,000–10,000 吨级长江深水泊位直连江海联运干线，全年可通航并具备枯水期分驳预案。',
    compliance: 'ISO 17225-2 / ENplus A1 · GB 15577 · ZLD 零排放',
    linkedRole: '总控调度与中控工程师团队（18 人）',
  },
  {
    id: 'T1-02',
    index: '02',
    name: '日本生物质电厂长协港',
    shortLabel: '日本长协',
    enName: 'Japan FIT/FIP Ports',
    roleType: 'export',
    roleLabel: '主力出口市场',
    perspective: 'export',
    x: 78,
    y: 47,
    metricLabel: '出口目标占比',
    metricValue: '≥ 65%',
    summary: '核心长协（Off-take）去向，直供日本大型综合商社与 FIT/FIP 生物质专烧及混烧电厂，对灰熔点（DT）与氯钾碱金属指标要求极严。',
    routeDetail: '九江城西港 → 长江口太仓/舟山外贸换装 → 九州/濑户内海/东北电厂专用卸煤码头。',
    compliance: 'METI 生命周期 GHG 减排 ≥50%（进阶 70%）· SBP 可持续认证',
    linkedRole: '日欧韩出口大客户与国际能源贸易总监',
  },
  {
    id: 'T1-03',
    index: '03',
    name: '韩国工业清洁燃料港',
    shortLabel: '韩国调剂',
    enName: 'South Korea RPS Ports',
    roleType: 'export',
    roleLabel: '机动调剂出口',
    perspective: 'export',
    x: 70,
    y: 38,
    metricLabel: '出口目标上限',
    metricValue: '≤ 15%',
    summary: '作为东亚近洋弹性调剂通道，承接工业级木质颗粒与压块成型燃料，平衡海运船期波动与现货窗口收益。',
    routeDetail: '近洋高频班轮，九江港出江后 4–6 天即可抵达釜山、光阳与仁川散杂货港。',
    compliance: '韩国 RPS 可再生能源配额标准 · 产地与含水批次核证',
    linkedRole: '供应链统筹与国际贸易合规官',
  },
  {
    id: 'T1-04',
    index: '04',
    name: '欧洲散货颗粒进口港',
    shortLabel: '欧洲认证',
    enName: 'Europe ARA / Baltic',
    roleType: 'export',
    roleLabel: '高端认证市场',
    perspective: 'compliance',
    x: 20,
    y: 43,
    metricLabel: '出口目标占比',
    metricValue: '≥ 20%',
    summary: '对接鹿特丹、安特卫普与北欧供热集团高端民用及热电清洁颗粒市场，主打超低灰分 ENplus A1 与地块级 GIS 防毁林可追溯体系。',
    routeDetail: '长江口超灵便型散货船远洋直航或苏伊士/好望角航线长协交付。',
    compliance: 'EU EUDR (2026-12-30) 地块 GIS 溯源 · ENplus A1 · SBP',
    linkedRole: '碳计量 MRV 与 EUDR / SBP 合规审计师',
  },
  {
    id: 'T1-05',
    index: '05',
    name: '东马沙巴棕榈仁壳基地',
    shortLabel: '东马沙巴',
    enName: 'Sabah Malaysia PKS',
    roleType: 'import',
    roleLabel: '海外高热值原料源',
    perspective: 'import',
    x: 64,
    y: 67,
    metricLabel: '设计热值区间',
    metricValue: '16.5–17.5 MJ/kg',
    summary: '东南亚核心高热值、低硫棕榈仁壳（PKS）稳定货源地，装港前置筛分除杂与含水复检，直输九江用于热解炭化与高热值混配。',
    routeDetail: '山打根 / 拿笃散货装船 → 南海北上 → 长江口江海直达九江城西港。',
    compliance: 'MSPO 可持续棕榈链 · 装港第三方 SGS 复检',
    linkedRole: '东马沙巴 PKS 贸易驻场质检与船务代理',
  },
  {
    id: 'T1-06',
    index: '06',
    name: '印尼棕榈副产协同港',
    shortLabel: '印尼备选',
    enName: 'Indonesia Biomass Belt',
    roleType: 'import',
    roleLabel: '备选原料走廊',
    perspective: 'import',
    x: 52,
    y: 77,
    metricLabel: '战略冗余角色',
    metricValue: '跨季平抑补库',
    summary: '作为东南亚第二原料走廊，与东马沙巴形成跨季互补，在台风季或区域运价高企时平抑海外原料到岸成本波动。',
    routeDetail: '加里曼丹 / 苏门答腊散货泊位 → 长江口转驳或 10,000 吨级江海直达。',
    compliance: 'ISPO / GGL 可持续合规追踪 · 海运全周期碳足迹核算',
    linkedRole: '供应链统筹与国际贸易合规官',
  },
];

export interface ComplianceGate {
  id: 'japan' | 'eu' | 'korea';
  market: string;
  shortCode: string;
  shareTarget: string;
  headline: string;
  deadlineOrThreshold: string;
  statusLabel: string;
  checks: { item: string; spec: string; verification: string }[];
}

export const COMPLIANCE_GATES: ComplianceGate[] = [
  {
    id: 'japan',
    market: '日本电力长协闸门',
    shortCode: 'JP · METI',
    shareTarget: '≥ 65%',
    headline: 'FIT / FIP 生物质发电生命周期碳减排硬门槛',
    deadlineOrThreshold: 'GHG 减排 ≥ 50%（进阶 70%）',
    statusLabel: '核心长协主力通道',
    checks: [
      { item: '全生命周期碳强度', spec: '≤ 50% 煤电基准（冲刺 70% 减排）', verification: 'ISO 14067 第三方 MRV 审计' },
      { item: '合法性与可持续性', spec: 'SBP / FSC / 县域林木采伐证全量闭环', verification: '进厂地磅地块编码绑定' },
      { item: '燃料灰熔点与氯含量', spec: 'DT ≥ 1,200℃ · Cl ≤ 0.02%', verification: 'CNAS 实验室批次 ICP 复检' },
    ],
  },
  {
    id: 'eu',
    market: '欧洲高端认证闸门',
    shortCode: 'EU · EUDR',
    shareTarget: '≥ 20%',
    headline: '欧盟零毁林法案（EUDR）与 ENplus A1 双认证',
    deadlineOrThreshold: 'EUDR 强制生效日：2026-12-30',
    statusLabel: '高溢价洁净燃料通道',
    checks: [
      { item: '地块级 GIS 地理围栏', spec: '2020-12-31 后零毁林卫星遥感核验', verification: '收储站 GeoJSON 多边形入账' },
      { item: 'ENplus A1 颗粒指标', spec: '灰分 ≤ 0.7% · 机械耐久性 ≥ 98.0%', verification: 'ISO 17225-2 批次抽检留样' },
      { item: 'SBP 质量平衡链', spec: '林场→代工厂→主厂→散货舱全链路审计', verification: 'SBP 链式监管证书' },
    ],
  },
  {
    id: 'korea',
    market: '韩国工业燃料闸门',
    shortCode: 'KR · RPS',
    shareTarget: '≤ 15%',
    headline: '近洋弹性调剂与工业级燃料自主配额管控',
    deadlineOrThreshold: '出口占比自主上限 ≤ 15%',
    statusLabel: '机动调剂与溢价缓冲',
    checks: [
      { item: 'RPS 工业颗粒等级', spec: '低位发热量 ≥ 16.5 MJ/kg · 水分 ≤ 10%', verification: '装船前第三方商检证书' },
      { item: '海运窗口响应周期', spec: '城西港至釜山/仁川 4–6 天高频班轮', verification: '动态船期与库容联锁调度' },
      { item: '多市场收益对冲', spec: '锁定现货窗口并严控单一市场依赖风险', verification: '季度出口结构平衡审查' },
    ],
  },
];

export interface BasinHotspot {
  id: string;
  code: string;
  name: string;
  group: 'county' | 'river';
  x: number;
  y: number;
  metric: string;
  radius: string;
  description: string;
}

export const BASIN_HOTSPOTS: BasinHotspot[] = [
  { id: 'L2-01', code: 'M02-A', name: '周边木材加工厂锯沫直供群', group: 'county', x: 24, y: 34, metric: '低灰 ≤0.7%', radius: '0–45 km', description: '定向收集环九江木业园区洁净木屑锯沫，直供 ENplus A1 顶级颗粒生产线。' },
  { id: 'L2-02', code: 'M02-B', name: '环庐山国有林场抚育间伐源', group: 'county', x: 42, y: 26, metric: 'GIS 地块溯源', radius: '30–80 km', description: '森林抚育清理枝丫材，经移动削片后汇入主厂，全程纳入 EUDR 零毁林地理围栏。' },
  { id: 'L2-03', code: 'M03-A', name: '一级防雨标准收储站矩阵', group: 'county', x: 20, y: 60, metric: '30–40 座', radius: '乡镇网格', description: '标配防雨钢棚、地磅快检与堆芯 55/65℃ 深层无线测温，杜绝霉变自燃。' },
  { id: 'L2-04', code: 'M03-B', name: '修水—武宁县域代工厂集群', group: 'county', x: 35, y: 74, metric: '6 家卫星厂', radius: '65–110 km', description: '就地粉碎初成型，堆密度提升 3.2 倍，夜间谷电错峰生产降本增效。' },
  { id: 'L2-05', code: 'M04-A', name: '都昌—湖口农业秸秆代工群', group: 'county', x: 64, y: 72, metric: '7 家卫星厂', radius: '35–75 km', description: '覆盖鄱阳湖畔稻壳、棉秆与甜高粱产区，与修水集群合计构成 13 家县域代工厂（395 人）。' },
  { id: 'L2-06', code: 'M04-B', name: '甜高粱万亩协同种植带', group: 'county', x: 50, y: 58, metric: '249,870 t/yr 鲜秆', radius: '20–60 km', description: '每年 9–11 月榨季集中采收鲜秆，48 小时内送达主厂压榨，防止糖分发酵流失。' },
  { id: 'L2-07', code: 'M05-A', name: '城西港 5,000–10,000t 深水泊位', group: 'river', x: 52, y: 36, metric: '江海联运原点', radius: '主厂区临江', description: '外贸散货颗粒装船与东马沙巴 PKS 卸船枢纽，受长江水位枯丰季动态调度影响。' },
  { id: 'L2-08', code: 'M05-B', name: '九江核心主厂区（L3 入口）', group: 'river', x: 58, y: 44, metric: '167 人定编', radius: '核心枢纽', description: '点击可直接下钻至 L3 主厂区无极光学拉幕总图，审视 9 大微区与 6 座韧性岛。' },
  { id: 'L2-09', code: 'M05-C', name: '沿江精细化工与食品蒸汽管网', group: 'river', x: 76, y: 38, metric: '35 t/h · 1.6 MPa', radius: '园区管网 5 km', description: '向相邻工业园区稳定输送 1.6 MPa 过热清洁蒸汽，替代化石燃煤小锅炉。' },
  { id: 'L2-10', code: 'M05-D', name: '鄱阳湖生态农业生物炭消纳区', group: 'river', x: 78, y: 60, metric: '炭基肥改良', radius: '沿江 150 km', description: '将热解原生生物炭转化为土壤固碳改良剂与炭基缓释肥，形成负碳农业闭环。' },
];

export interface CampusHotspot {
  id: string;
  code: string;
  name: string;
  kind: 'microzone' | 'island';
  seal: Exclude<SealCategory, 'all'>;
  sealLabel: string;
  x: number;
  y: number;
  highlight: string;
  summary: string;
  units: string[];
  isExplosionRedline: boolean;
  redlineSpec?: string;
}

export const CAMPUS_HOTSPOTS: CampusHotspot[] = [
  { id: 'Z01', code: 'Z01', name: '无人值守地磅与近红外快检区', kind: 'microzone', seal: 'raw', sealLabel: '原料接卸', x: 16, y: 74, highlight: '2 座无人主地磅', summary: '自动识别车牌与地块 GIS 编码，近红外水分仪 30 秒判定扣水与分垛路径。', units: ['U02C', 'U02B'], isExplosionRedline: false },
  { id: 'Z02', code: 'Z02', name: '双拱形防雨大料棚（主储库）', kind: 'microzone', seal: 'raw', sealLabel: '原料接卸', x: 26, y: 50, highlight: '55/65℃ 无线测温', summary: '全封闭大跨度储料棚，内置 8 套双光谱红外热成像云台与 240 支深层测温探针。', units: ['U02B', 'U14'], isExplosionRedline: true, redlineSpec: '55℃ 预警 / 65℃ 消防水炮联锁' },
  { id: 'Z03', code: 'Z03', name: '破碎精细筛分与除铁车间', kind: 'microzone', seal: 'raw', sealLabel: '原料接卸', x: 35, y: 63, highlight: '多级磁选除杂', summary: '分级清理金属、砂石与高灰泥土，保障环模制粒寿命与 ENplus A1 灰分红线。', units: ['U02C'], isExplosionRedline: true, redlineSpec: 'GB 15577 火花探测 + 隔爆阀' },
  { id: 'Z04', code: 'Z04', name: '颗粒与压块联合主车间', kind: 'microzone', seal: 'convert', sealLabel: '转化成型', x: 48, y: 46, highlight: '112,917.1 t/yr', summary: '集成一期/二期环模颗粒线与工业压块线，配备全封闭负压除尘与无焰泄爆装置。', units: ['U03A', 'U03B', 'U03C'], isExplosionRedline: true, redlineSpec: '30 套泄爆片 + 单向隔爆联锁' },
  { id: 'Z05', code: 'Z05', name: '低温滚筒干燥与尾气冷凝区', kind: 'microzone', seal: 'convert', sealLabel: '转化成型', x: 41, y: 34, highlight: '蒸发水 50,654 t/yr', summary: '利用锅炉及热解余热实现低能耗精准控水，含水率稳定降至 10–12%。', units: ['U02B'], isExplosionRedline: true, redlineSpec: '干燥滚筒氮气惰化防燃爆' },
  { id: 'Z06', code: 'Z06', name: '甜高粱压榨与五效 MVR 糖浆岛', kind: 'microzone', seal: 'convert', sealLabel: '转化成型', x: 59, y: 68, highlight: '33,849 t/yr · 71°Bx', summary: '榨季 22 人专班连续压榨与食品级洁净浓缩，湿渣直输干燥与锅炉热电中心。', units: ['U02A', 'U04A', 'U04B'], isExplosionRedline: false },
  { id: 'Z07', code: 'Z07', name: '连续回转热解炭化装置区', kind: 'microzone', seal: 'thermal', sealLabel: '炭汽联产', x: 64, y: 40, highlight: '≥850℃/≥2s 焦油直燃', summary: '23 项核心热解设备集成，无焦油外排，产出高孔隙原生生物炭与热解可燃气。', units: ['U05', 'U07'], isExplosionRedline: true, redlineSpec: '可燃气正压防回火水封联锁' },
  { id: 'Z08', code: 'Z08', name: '物理法水蒸气活性炭精制车间', kind: 'microzone', seal: 'thermal', sealLabel: '炭汽联产', x: 75, y: 49, highlight: '高附加值碳材', summary: '以纯水蒸气物理活化造孔，无化学酸洗废水，面向水处理与储能硬炭前驱体。', units: ['U06A', 'U06B'], isExplosionRedline: true, redlineSpec: '炭粉密闭输送防静电接地' },
  { id: 'Z09', code: 'Z09', name: '成品筒仓与城西港封闭装船栈桥', kind: 'microzone', seal: 'thermal', sealLabel: '炭汽联产', x: 84, y: 24, highlight: '直连深水泊位', summary: '全封闭廊道直输码头散货装船机，配置微正压防潮与料仓一氧化碳在线监测。', units: ['U03A', 'U03B'], isExplosionRedline: true, redlineSpec: '筒仓 CO/温度双冗余联锁' },
  { id: 'I01', code: 'I01', name: '1.6 MPa 生物质热电与超低排放岛', kind: 'island', seal: 'thermal', sealLabel: '炭汽联产', x: 69, y: 26, highlight: '35 t/h 蒸发量', summary: '循环流化床锅炉耦合余热利用，颗粒物 ≤10、NOx ≤50 mg/Nm³ 稳定达标。', units: ['U11'], isExplosionRedline: false },
  { id: 'I02', code: 'I02', name: 'ZLD 废水零排放与中水回用岛', kind: 'island', seal: 'resilience', sealLabel: '韧性公用', x: 79, y: 69, highlight: '零液外排闭环', summary: '膜浓缩与蒸发结晶处理榨糖清洗水与冷却排污水，回用率近 100%。', units: ['U14'], isExplosionRedline: false },
  { id: 'I03', code: 'I03', name: '1,800 m³ 消防水池与智能水炮泵房', kind: 'island', seal: 'resilience', sealLabel: '韧性公用', x: 24, y: 26, highlight: '12 门自动水炮', summary: '双电源柴电互备消防泵组，20 秒内锁定料棚与筒仓异常热点。', units: ['U14'], isExplosionRedline: true, redlineSpec: '独立双回路应急供电' },
  { id: 'I04', code: 'I04', name: 'CNAS 燃料与碳计量检测研发中心', kind: 'island', seal: 'resilience', sealLabel: '韧性公用', x: 43, y: 77, highlight: 'GC/HPLC + ICP', summary: '执行全批次灰分、热值、碱金属结渣与 MRV 碳核证，出具国际买家权威质检单。', units: ['U14'], isExplosionRedline: false },
  { id: 'I05', code: 'I05', name: '屋顶分布式光伏与 10 kV 变配电岛', kind: 'island', seal: 'resilience', sealLabel: '韧性公用', x: 54, y: 20, highlight: '绿电自发自用', summary: '利用大跨度车间屋面铺设光伏阵列，进一步压低产品生命周期碳足迹。', units: ['U11', 'U14'], isExplosionRedline: false },
  { id: 'I06', code: 'I06', name: 'DCS 全厂中控与应急指挥中心', kind: 'island', seal: 'resilience', sealLabel: '韧性公用', x: 31, y: 82, highlight: '18 人总控中枢', summary: '集工艺连锁、能源平衡、防爆报警与城西港调度于一体的全厂神经中枢。', units: ['U11', 'U14'], isExplosionRedline: false },
];

export interface ProcessUnit {
  code: string;
  name: string;
  shortName: string;
  phase: 'A' | 'B' | 'C';
  tier: ValueTier;
  stageGate: string;
  status: 'active' | 'superseded' | 'option';
  summary: string;
  keyOutputs: string;
  safetyNote: string;
  specs: { label: string; value: string }[];
  flowCol?: 0 | 1 | 2 | 3;
  flowRow?: number;
  extOut?: string;
}

export const PROCESS_UNITS: ProcessUnit[] = [
  {
    code: 'U02A',
    name: '甜高粱鲜秆压榨预处理',
    shortName: '压榨提汁',
    phase: 'A',
    tier: 'base',
    stageGate: 'G0b · 榨季专班启停门',
    status: 'active',
    summary: '每年 9–11 月榨季集中接收 249,870 t/yr 甜高粱鲜秆，高效固液分离提汁，湿渣直供干燥与热电锅炉。',
    keyOutputs: '甜高粱清汁 → U04A；高粱湿渣 → U02B / U11',
    safetyNote: '榨季 22 人专班受 G0b 止损门控管理，收储不达标可柔性关闭零闲置成本',
    specs: [
      { label: '鲜秆处理能力', value: '249,870 t/yr（榨季 90 天）' },
      { label: '出汁率设计值', value: '≥ 68%' },
      { label: '门控机制', value: 'G0b 甜高粱止损机械开关' },
    ],
    flowCol: 0,
    flowRow: 0,
  },
  {
    code: 'U02C',
    name: '生物质多源破碎与精细筛分',
    shortName: '破碎筛分',
    phase: 'A',
    tier: 'base',
    stageGate: 'G0a · 原料入厂准入门',
    status: 'active',
    summary: '面向木材锯沫、林木枝丫材与东马沙巴 PKS 执行除铁、除砂石与精准粒径分级，决定颗粒与热解品控上限。',
    keyOutputs: '洁净木屑分级料 → U03A / U03B；粗料 → U02B',
    safetyNote: '配置火花探测熄灭与单向隔爆阀（GB 15577）',
    specs: [
      { label: '湿基入厂闭环', value: '191,693.4 t/yr（一期基准）' },
      { label: '除杂分级精度', value: '磁选 + 滚筒多级筛分' },
      { label: '防爆联锁', value: 'GB 15577 火花捕捉与泄爆' },
    ],
    flowCol: 0,
    flowRow: 1,
  },
  {
    code: 'U02B',
    name: '低温滚筒干燥与含水精准控制',
    shortName: '生物质干燥',
    phase: 'A',
    tier: 'base',
    stageGate: 'G1 · 干燥热平衡门',
    status: 'active',
    summary: '耦合热电与热解余热将原料含水率稳定控制在 10–12%，年蒸发水量 50,654 吨。',
    keyOutputs: '定型干料 → U03A / U03B / U03C / U05',
    safetyNote: '滚筒尾气温度联锁与氮气惰化防燃爆',
    specs: [
      { label: '年蒸发水量', value: '50,654 t/yr' },
      { label: '出口含水控制', value: '10.0% – 12.0%' },
      { label: '热源耦合', value: 'U11 余热蒸汽 + U05 二燃余热' },
    ],
    flowCol: 0,
    flowRow: 2,
    extOut: '蒸发水 50,654 t/yr',
  },
  {
    code: 'U04A',
    name: '五效 MVR 洁净浓缩糖浆线',
    shortName: '五效 MVR',
    phase: 'A',
    tier: 'base',
    stageGate: 'G0b · 榨季专班启停门',
    status: 'active',
    summary: '采用食品级澄清过滤与五效降膜 MVR 蒸发，将甜高粱清汁高效浓缩至 71°Bx 稳定糖浆。',
    keyOutputs: '71°Bx 食品级浓缩糖浆 33,849 t/yr',
    safetyNote: '全自动 CIP 在线清洗与凝结水回用至 ZLD',
    specs: [
      { label: '浓缩糖浆年产', value: '33,849 t/yr（71°Bx）' },
      { label: '蒸发工艺路线', value: '五效降膜 + MVR 机械蒸汽再压缩' },
      { label: '蒸汽能耗节降', value: '较传统单效节能 ≥ 60%' },
    ],
    flowCol: 1,
    flowRow: 0,
    extOut: '33,849 t/yr · 71°Bx',
  },
  {
    code: 'U03A',
    name: '一期清洁木质颗粒主线',
    shortName: '颗粒一期线',
    phase: 'A',
    tier: 'base',
    stageGate: 'G1 · 出口认证达标门',
    status: 'active',
    summary: '面向日本 FIT/FIP 长协与欧洲 ENplus A1 市场的重型环模清洁制粒产线。',
    keyOutputs: 'ENplus A1 出口清洁颗粒',
    safetyNote: '全封闭负压除尘 + 冷却器 CO 在线监控',
    specs: [
      { label: '颗粒质量等级', value: 'ISO 17225-2 / ENplus A1' },
      { label: '灰分控制红线', value: '≤ 0.7%（干基）' },
      { label: '主厂区总颗粒产能', value: '112,917.1 t/yr（含扩容）' },
    ],
    flowCol: 1,
    flowRow: 1,
    extOut: 'ENplus A1 出口颗粒',
  },
  {
    code: 'U03B',
    name: '二期颗粒扩容产线',
    shortName: '颗粒二期线',
    phase: 'A',
    tier: 'base',
    stageGate: 'G2 · 达产爬坡扩容门',
    status: 'active',
    summary: '在一期稳产后释放二期产能，将全厂湿基处理量由 191,693.4 吨推升至 212,048.4 吨。',
    keyOutputs: '工业级与出口级双轨颗粒',
    safetyNote: '与一期共享筒仓隔爆泄爆联锁体系',
    specs: [
      { label: '扩容后总入厂量', value: '212,048.4 t/yr（湿基）' },
      { label: '目标市场', value: '日欧长协扩容与韩国 RPS 调剂' },
      { label: '联动条件', value: '一期达产率 ≥ 85% 触发' },
    ],
    flowCol: 1,
    flowRow: 2,
    extOut: '二期扩容颗粒',
  },
  {
    code: 'U03C',
    name: '生物质成型压块产线',
    shortName: '成型压块线',
    phase: 'A',
    tier: 'base',
    stageGate: 'G1 · 区域工业供热门',
    status: 'active',
    summary: '消纳粗纤维与农林混合副产，产出高密度工业成型压块燃料，服务沿江园区锅炉。',
    keyOutputs: '工业成型压块燃料',
    safetyNote: '低粉尘挤压成型与成品防潮托盘码垛',
    specs: [
      { label: '适用原料谱系', value: '农林混合粗纤维与副产料' },
      { label: '成型密度', value: '≥ 1.05 g/cm³' },
      { label: '区域覆盖半径', value: '沿江 150 km 工业供热群' },
    ],
    flowCol: 1,
    flowRow: 3,
    extOut: '工业成型压块',
  },
  {
    code: 'U05',
    name: '连续回转热解与炭汽联产系统',
    shortName: '连续热解',
    phase: 'A',
    tier: 'base',
    stageGate: 'G2 · 热解连续稳态门',
    status: 'active',
    summary: '23 项核心主设备集成，中温连续无氧炭化，二燃室 ≥850℃/≥2s 闭路直燃裂解焦油，零焦油外排。',
    keyOutputs: '原生生物炭 → U06A / U06B；高温烟气 → U11',
    safetyNote: '可燃气正压密封与二燃室超温自动泄压联锁',
    specs: [
      { label: '热解炭化温度', value: '500 – 620℃ 连续回转' },
      { label: '焦油闭路直燃', value: '二燃室 ≥ 850℃ / 停留 ≥ 2.0 s' },
      { label: '核心主机配置', value: '23 项专有热解设备成套' },
    ],
    flowCol: 1,
    flowRow: 4,
    extOut: '农用炭基肥生物炭',
  },
  {
    code: 'U04B',
    name: '高纯白砂糖结晶精制',
    shortName: '白砂糖结晶',
    phase: 'B',
    tier: 'option',
    stageGate: 'G3 · 食品精制期权门',
    status: 'option',
    summary: '依托 U04A 浓缩糖浆在市场价差有利时向食品级白砂糖延伸的模块化期权。',
    keyOutputs: '食品级结晶糖',
    safetyNote: 'GMP 洁净车间独立隔离',
    specs: [
      { label: '阶段定位', value: 'Phase B 增值期权' },
      { label: '上游衔接', value: '承接 U04A 71°Bx 浓缩液' },
      { label: '触发门槛', value: '糖价溢价与长协订单锁定' },
    ],
    flowCol: 2,
    flowRow: 0,
    extOut: '精制白砂糖',
  },
  {
    code: 'U10',
    name: '生物发酵与高值有机酸',
    shortName: '生物发酵',
    phase: 'B',
    tier: 'option',
    stageGate: 'G3 · 生物化工期权门',
    status: 'option',
    summary: '利用甜高粱糖浆探索生物基化学品与有机酸合成的远期研发接口。',
    keyOutputs: '生物基有机酸 / 醇类',
    safetyNote: '全密闭发酵尾气除臭与 ZLD 联锁',
    specs: [
      { label: '阶段定位', value: 'Phase B/C 生物炼制期权' },
      { label: '核心原料', value: '甜高粱糖浆及纤维素水解液' },
      { label: '环保衔接', value: '排污水直入 U14 ZLD 结晶岛' },
    ],
    flowCol: 2,
    flowRow: 1,
    extOut: '生物基化学品',
  },
  {
    code: 'U06A',
    name: '物理法水蒸气活性炭分级活化',
    shortName: '物理活性炭',
    phase: 'A',
    tier: 'base',
    stageGate: 'G2 · 炭材高值化门',
    status: 'active',
    summary: '以 U11 过热蒸汽对热解炭进行纯物理活化造孔，无化学药剂酸洗废水，产出净水与气相高碘值活性炭。',
    keyOutputs: '物理法水蒸气活性炭（高附加值碳材）',
    safetyNote: '炭粉密闭氮气降温防阴燃',
    specs: [
      { label: '活化工艺', value: '纯水蒸气物理造孔（零酸洗）' },
      { label: '碘吸附值目标', value: '≥ 950 mg/g' },
      { label: '原料衔接', value: 'U05 连续热解原生炭直输' },
    ],
    flowCol: 2,
    flowRow: 2,
    extOut: '物理水蒸气活性炭',
  },
  {
    code: 'U06B',
    name: '钠离子电池硬炭负极前驱体',
    shortName: '储能硬炭',
    phase: 'B',
    tier: 'option',
    stageGate: 'G3 · 储能材料期权门',
    status: 'option',
    summary: '精选低灰高密林木及 PKS 热解炭，经深度提纯与高温炭化制备新能源储能硬炭材料。',
    keyOutputs: '钠电硬炭负极前驱体',
    safetyNote: '高纯惰性气氛烧结窑联锁控制',
    specs: [
      { label: '阶段定位', value: 'Phase B 新材料跃升期权' },
      { label: '原料优选', value: '东马沙巴 PKS 与低灰阔叶木炭' },
      { label: '性能方向', value: '高首效、高克容量钠电负极' },
    ],
    flowCol: 2,
    flowRow: 3,
    extOut: '钠电负极硬炭',
  },
  {
    code: 'U07',
    name: '富氧气化与绿色甲醇 / SAF 航煤',
    shortName: '气化与绿醇',
    phase: 'C',
    tier: 'option',
    stageGate: 'G4 · 远期绿醇航煤门',
    status: 'option',
    summary: '在长远期衔接绿电电解氢，将生物质合成气升级为绿色船用甲醇与可持续航空燃料（SAF）。',
    keyOutputs: '绿色甲醇 / SAF 航煤',
    safetyNote: '预留独立化工用地与安全防护距离',
    specs: [
      { label: '阶段定位', value: 'Phase C 远期战略期权' },
      { label: '技术路径', value: '生物质气化 + 绿氢耦合合成' },
      { label: '出口方向', value: '国际航运与航空零碳燃料' },
    ],
    flowCol: 2,
    flowRow: 4,
    extOut: '绿醇 / SAF 航煤',
  },
  {
    code: 'U11',
    name: '1.6 MPa 生物质循环流化床锅炉与热电中心',
    shortName: '燃烧与热电',
    phase: 'A',
    tier: 'base',
    stageGate: 'G1 · 超低排放并网门',
    status: 'active',
    summary: '消化高粱湿渣、筛余副产与热解二燃余热，稳定输出 35 t/h（1.6 MPa）清洁工业蒸汽并覆盖全厂烘干与外供热网。',
    keyOutputs: '35 t/h 1.6 MPa 过热蒸汽 + 厂区余热平衡',
    safetyNote: 'SNCR + 布袋除尘，PM ≤ 10 / NOx ≤ 50 mg/Nm³ 超低排放',
    specs: [
      { label: '锅炉额定蒸发量', value: '35 t/h（1.6 MPa 过热蒸汽）' },
      { label: '运行方式', value: '连续稳态运行（年运行 ≥ 7,800 h）' },
      { label: '汽轮机配置', value: '一期未配（纯供热高效模式）/ 二期预留背压机接口' },
      { label: '烟气排放红线', value: '颗粒物 ≤ 10 · SO₂ ≤ 35 · NOx ≤ 50 mg/Nm³' },
    ],
    flowCol: 3,
    flowRow: 1,
    extOut: '35 t/h · 1.6 MPa 蒸汽',
  },
  {
    code: 'U14',
    name: 'ZLD 废水零排放、防爆安环与公用工程岛',
    shortName: '环保与公用',
    phase: 'A',
    tier: 'base',
    stageGate: 'G0a · 环评安评前置门',
    status: 'active',
    summary: '全厂环境与安全底盘：含 ZLD 膜浓缩结晶、草木灰还田资源化、1,800 m³ 消防水池与 CNAS 实验室。',
    keyOutputs: '回用中水 100% 闭环 + 钾肥草木灰资源化',
    safetyNote: '18 项 GB 15577 安全红线硬控项，一票否决不可削减',
    specs: [
      { label: '废水排放指标', value: 'ZLD 零液排放（全量回用）' },
      { label: '消防储水韧性', value: '1,800 m³ 独立水池 + 12 门水炮' },
      { label: '干基质量残差', value: '0.0 t/yr（全链条质量守恒核对）' },
    ],
    flowCol: 3,
    flowRow: 3,
    extOut: 'ZLD 回用水 + 固废闭环',
  },
  {
    code: 'U03D',
    name: '原规划独立炭化压块分支（已演进整合）',
    shortName: '已演进整合',
    phase: 'A',
    tier: 'base',
    stageGate: '设计演进归档',
    status: 'superseded',
    summary: '经多轮热力学与投资效率复核，原 U03D 功能已无缝合并至 U03C 成型压块线与 U05 连续热解炭汽联产装置，提升系统集成度。',
    keyOutputs: '功能已由 U03C + U05 全面承接',
    safetyNote: '保留历史编号轨迹以确保全生命周期审计可追溯',
    specs: [
      { label: '当前状态', value: '已演进整合（非缺失项）' },
      { label: '承接单元', value: 'U03C 压块线 + U05 连续热解' },
    ],
  },
];

export interface FlowEdge {
  id: string;
  from: string;
  to: string;
  label: string;
  phase: PhaseType;
  tier: ValueTier;
  massFlow: string;
  energyFlow: string;
  carbonFlow: string;
  massWeight: number; // 1 to 4 stroke width weight
}

export const FLOW_EDGES: FlowEdge[] = [
  { id: 'E01', from: 'U02A', to: 'U04A', label: '甜高粱清汁', phase: 'liquid', tier: 'base', massFlow: '169,912 t/yr', energyFlow: '112 TJ/yr', carbonFlow: '-18,400 tCO₂e', massWeight: 3.4 },
  { id: 'E02', from: 'U02A', to: 'U02B', label: '高粱湿渣干化', phase: 'solid', tier: 'base', massFlow: '79,958 t/yr', energyFlow: '428 TJ/yr', carbonFlow: '-31,200 tCO₂e', massWeight: 2.8 },
  { id: 'E03', from: 'U02C', to: 'U03A', label: '洁净木屑直供', phase: 'solid', tier: 'base', massFlow: '82,400 t/yr', energyFlow: '1,390 TJ/yr', carbonFlow: '-96,500 tCO₂e', massWeight: 3.6 },
  { id: 'E04', from: 'U02C', to: 'U02B', label: '高湿林木原料', phase: 'solid', tier: 'base', massFlow: '109,293 t/yr', energyFlow: '1,210 TJ/yr', carbonFlow: '-74,100 tCO₂e', massWeight: 3.4 },
  { id: 'E05', from: 'U02B', to: 'U03A', label: '低灰定型干料', phase: 'solid', tier: 'base', massFlow: '34,200 t/yr', energyFlow: '598 TJ/yr', carbonFlow: '-41,000 tCO₂e', massWeight: 2.6 },
  { id: 'E06', from: 'U02B', to: 'U03B', label: '二期扩容干料', phase: 'solid', tier: 'base', massFlow: '28,500 t/yr', energyFlow: '492 TJ/yr', carbonFlow: '-33,800 tCO₂e', massWeight: 2.4 },
  { id: 'E07', from: 'U02B', to: 'U03C', label: '粗纤维成型料', phase: 'solid', tier: 'base', massFlow: '24,600 t/yr', energyFlow: '405 TJ/yr', carbonFlow: '-27,400 tCO₂e', massWeight: 2.2 },
  { id: 'E08', from: 'U02B', to: 'U05', label: '热解定型干料', phase: 'solid', tier: 'base', massFlow: '46,800 t/yr', energyFlow: '815 TJ/yr', carbonFlow: '-58,600 tCO₂e', massWeight: 3.0 },
  { id: 'E09', from: 'U02B', to: 'U14', label: '干燥冷凝回水', phase: 'liquid', tier: 'base', massFlow: '50,654 t/yr', energyFlow: '28 TJ/yr', carbonFlow: '0 tCO₂e', massWeight: 2.0 },
  { id: 'E10', from: 'U04A', to: 'U04B', label: '71°Bx 精制接口', phase: 'liquid', tier: 'option', massFlow: '33,849 t/yr', energyFlow: '410 TJ/yr', carbonFlow: '-12,600 tCO₂e', massWeight: 2.0 },
  { id: 'E11', from: 'U04A', to: 'U10', label: '发酵糖基母液', phase: 'liquid', tier: 'option', massFlow: '12,000 t/yr', energyFlow: '145 TJ/yr', carbonFlow: '-6,200 tCO₂e', massWeight: 1.6 },
  { id: 'E12', from: 'U04A', to: 'U14', label: 'CIP 清洗排液', phase: 'liquid', tier: 'base', massFlow: '8,420 t/yr', energyFlow: '9 TJ/yr', carbonFlow: '0 tCO₂e', massWeight: 1.5 },
  { id: 'E13', from: 'U03A', to: 'U11', label: '筛余碎屑回燃', phase: 'solid', tier: 'base', massFlow: '4,820 t/yr', energyFlow: '82 TJ/yr', carbonFlow: '-5,100 tCO₂e', massWeight: 1.6 },
  { id: 'E14', from: 'U03C', to: 'U11', label: '副产碎料直供', phase: 'solid', tier: 'base', massFlow: '3,950 t/yr', energyFlow: '64 TJ/yr', carbonFlow: '-4,200 tCO₂e', massWeight: 1.6 },
  { id: 'E15', from: 'U05', to: 'U06A', label: '热解原生基炭', phase: 'solid', tier: 'base', massFlow: '14,040 t/yr', energyFlow: '392 TJ/yr', carbonFlow: '-42,100 tCO₂e', massWeight: 2.8 },
  { id: 'E16', from: 'U05', to: 'U06B', label: '低灰精选硬炭料', phase: 'solid', tier: 'option', massFlow: '3,200 t/yr', energyFlow: '91 TJ/yr', carbonFlow: '-9,600 tCO₂e', massWeight: 1.6 },
  { id: 'E17', from: 'U05', to: 'U07', label: '合成气升级接口', phase: 'gas', tier: 'option', massFlow: '18,600 t/yr', energyFlow: '264 TJ/yr', carbonFlow: '-19,800 tCO₂e', massWeight: 1.8 },
  { id: 'E18', from: 'U05', to: 'U11', label: '≥850℃ 洁净烟气余热', phase: 'gas', tier: 'base', massFlow: '29,400 t/yr', energyFlow: '368 TJ/yr', carbonFlow: '-26,500 tCO₂e', massWeight: 3.0 },
  { id: 'E19', from: 'U11', to: 'U06A', label: '活化过热蒸汽', phase: 'gas', tier: 'base', massFlow: '22,400 t/yr', energyFlow: '64 TJ/yr', carbonFlow: '-3,800 tCO₂e', massWeight: 2.2 },
  { id: 'E20', from: 'U11', to: 'U14', label: '锅炉排污与草木灰', phase: 'solid', tier: 'base', massFlow: '6,180 t/yr', energyFlow: '14 TJ/yr', carbonFlow: '-1,900 tCO₂e', massWeight: 1.8 },
];

export const MASS_BALANCE_TABLE = [
  { stream: '一期基准湿基入厂总量（林木锯沫 + PKS + 县域料）', dryBasis: '141,039.4 t/yr', wetBasis: '191,693.4 t/yr', residual: '0.0 t/yr' },
  { stream: '甜高粱榨季鲜秆入厂量（G0b 启停受控）', dryBasis: '64,966.2 t/yr', wetBasis: '249,870.0 t/yr', residual: '0.0 t/yr' },
  { stream: '干燥蒸发水分 + MVR 冷凝回水闭环', dryBasis: '0.0 t/yr', wetBasis: '50,654.0 t/yr', residual: '0.0 t/yr' },
  { stream: '清洁颗粒 + 71°Bx 糖浆 + 活性炭 + 压块 + 灰渣外运', dryBasis: '206,005.6 t/yr', wetBasis: '390,909.4 t/yr', residual: '0.0 t/yr' },
];

export interface FeedstockSlagPoint {
  id: string;
  name: string;
  category: '林木洁净料' | '海外高热料' | '农林混合料' | '高碱草本料';
  ai: number; // Alkali Index kg/GJ (0.04 to 0.72)
  dt: number; // Ash Deformation Temp °C (920 to 1440)
  ashPct: number;
  lhvMj: number;
  routing: string;
  zone: SlaggingZone;
}

export const FEEDSTOCK_SLAGGING_MATRIX: FeedstockSlagPoint[] = [
  { id: 'F01', name: '杉木去皮纯木屑', category: '林木洁净料', ai: 0.05, dt: 1420, ashPct: 0.4, lhvMj: 17.6, routing: '直供 U03A ENplus A1 顶级颗粒', zone: 'enplus_a1' },
  { id: 'F02', name: '马尾松刨花锯沫', category: '林木洁净料', ai: 0.07, dt: 1380, ashPct: 0.5, lhvMj: 17.8, routing: '直供 U03A ENplus A1 顶级颗粒', zone: 'enplus_a1' },
  { id: 'F03', name: '人造板厂洁净木粉', category: '林木洁净料', ai: 0.09, dt: 1340, ashPct: 0.6, lhvMj: 17.4, routing: '直供 U03A ENplus A1 顶级颗粒', zone: 'enplus_a1' },
  { id: 'F04', name: '樟树与阔叶抚育枝丫', category: '林木洁净料', ai: 0.12, dt: 1310, ashPct: 0.9, lhvMj: 16.9, routing: '去皮筛分后供 U03A / U03B', zone: 'enplus_a1' },
  { id: 'F05', name: '毛竹加工竹屑', category: '林木洁净料', ai: 0.14, dt: 1270, ashPct: 1.2, lhvMj: 17.1, routing: 'U03B 出口工业颗粒 / U05 热解', zone: 'enplus_a1' },
  { id: 'F06', name: '东马沙巴 PKS 棕榈仁壳', category: '海外高热料', ai: 0.16, dt: 1260, ashPct: 2.6, lhvMj: 17.3, routing: 'U05 连续热解炭化 + 硬炭优选', zone: 'pyrolysis_opt' },
  { id: 'F07', name: '印尼苏门答腊 PKS', category: '海外高热料', ai: 0.19, dt: 1230, ashPct: 3.0, lhvMj: 16.9, routing: 'U05 连续热解 + 高热混配', zone: 'pyrolysis_opt' },
  { id: 'F08', name: '油茶果壳（赣北特产）', category: '农林混合料', ai: 0.21, dt: 1210, ashPct: 2.1, lhvMj: 16.4, routing: 'U05 物理活性炭高孔隙优选料', zone: 'pyrolysis_opt' },
  { id: 'F09', name: '带皮桉木枝丫片', category: '林木洁净料', ai: 0.23, dt: 1185, ashPct: 2.4, lhvMj: 16.2, routing: 'U03B 工业颗粒 / U05 热解', zone: 'pyrolysis_opt' },
  { id: 'F10', name: '果园修剪果木枝', category: '农林混合料', ai: 0.26, dt: 1170, ashPct: 2.8, lhvMj: 16.0, routing: 'U05 热解炭汽联产优选区', zone: 'pyrolysis_opt' },
  { id: 'F11', name: '甜高粱压榨湿渣（干化后）', category: '农林混合料', ai: 0.29, dt: 1130, ashPct: 4.1, lhvMj: 15.6, routing: '控温掺烧入 U11 流化床 / U03C', zone: 'blend_watch' },
  { id: 'F12', name: '鄱阳湖棉秆切段', category: '农林混合料', ai: 0.34, dt: 1110, ashPct: 4.5, lhvMj: 15.4, routing: '限比例掺配 U03C 成型压块', zone: 'blend_watch' },
  { id: 'F13', name: '油菜籽秆（县域代工料）', category: '农林混合料', ai: 0.38, dt: 1085, ashPct: 5.2, lhvMj: 15.1, routing: '限比例 ≤20% 掺配 U11 锅炉', zone: 'blend_watch' },
  { id: 'F14', name: '花生壳与杂豆荚', category: '农林混合料', ai: 0.41, dt: 1060, ashPct: 4.8, lhvMj: 15.8, routing: '低温热解 U05（规避高温结渣）', zone: 'blend_watch' },
  { id: 'F15', name: '鄱阳湖稻壳', category: '高碱草本料', ai: 0.47, dt: 1020, ashPct: 14.5, lhvMj: 13.8, routing: '严禁入出口颗粒；定向低温炭化提硅炭', zone: 'slag_ban' },
  { id: 'F16', name: '未水洗水稻秸秆', category: '高碱草本料', ai: 0.59, dt: 960, ashPct: 11.2, lhvMj: 13.9, routing: '高结渣禁入高温炉；仅限县域低温压块', zone: 'slag_ban' },
  { id: 'F17', name: '高氯杂草与盐碱芦苇', category: '高碱草本料', ai: 0.68, dt: 930, ashPct: 9.6, lhvMj: 14.1, routing: '防结渣红线拒收（不进入核心主线）', zone: 'slag_ban' },
];

export interface SpecimenItem {
  id: string;
  code: string;
  hall: 'equip' | 'product' | 'feedstock' | 'safety' | 'lab';
  hallLabel: string;
  unitCode: string;
  unitLabel: string;
  name: string;
  subtitle: string;
  quantityText: string;
  powerKw: number | null;
  image?: string;
  svgVariant?: 'pyrolysis' | 'pellet' | 'boiler' | 'safety' | 'thermal' | 'feedstock';
  standard: string;
  summary: string;
  highlightRedline?: boolean;
  confidentialNote: string;
}

export const SPECIMEN_ITEMS: SpecimenItem[] = [
  {
    id: 'SP-01',
    code: 'JP.BOM.GEN.EQP_00062',
    hall: 'equip',
    hallLabel: '核心工艺装备馆',
    unitCode: 'GEN',
    unitLabel: '全厂公用与智能收储',
    name: '进出厂无人值守主地磅与智能装载组',
    subtitle: '双通道 120 吨级无人地磅 · 近红外水分联锁',
    quantityText: '2 套',
    powerKw: 2,
    image: ASSETS.weighbridge,
    standard: 'JJG 539 · 欧盟 EUDR 进厂溯源接口',
    summary: '实现原料车牌识别、自动称重、地块 GIS 编码绑定与近红外含水快检一体化，日均接卸 650+ 吨。',
    confidentialNote: '公开展示版已自动隐藏 BOM 采购单价与供应商底价。',
  },
  {
    id: 'SP-02',
    code: 'JP.BOM.LAB.EQP_00079',
    hall: 'lab',
    hallLabel: '分析检测与研发馆',
    unitCode: 'U14',
    unitLabel: 'CNAS 检测研发中心',
    name: '气相与液相色谱精密分析系统（GC/HPLC）',
    subtitle: '糖浆纯度、热解合成气组分与微量杂质定性定量',
    quantityText: '1 套',
    powerKw: 5,
    image: ASSETS.pyrolysisLab,
    standard: 'CNAS-CL01 · ISO/IEC 17025',
    summary: '实时监测甜高粱糖浆糖分构成、热解气热值及环保尾气 VOCs 痕量指标。',
    confidentialNote: '公开展示版仅展示技术规格，隐去单品采购造价。',
  },
  {
    id: 'SP-03',
    code: 'JP.BOM.LAB.EQP_00080',
    hall: 'lab',
    hallLabel: '分析检测与研发馆',
    unitCode: 'U14',
    unitLabel: 'CNAS 检测研发中心',
    name: 'ICP 发射光谱与灰熔点结渣分析仪',
    subtitle: '钾钠氯碱金属含量测定 · AI × DT 结渣红线哨兵',
    quantityText: '1 套',
    powerKw: 5,
    image: ASSETS.pyrolysisLab,
    standard: 'ISO 16967 · ENplus A1 强制检测项',
    summary: '直接测定原料与出口颗粒的 K/Na/Cl/Si 含量与灰变形温度 DT，确保日本电厂零结渣交付。',
    confidentialNote: '公开展示版仅展示技术规格，隐去单品采购造价。',
  },
  {
    id: 'SP-04',
    code: 'VIS.PROD.01',
    hall: 'product',
    hallLabel: '零碳终端产品馆',
    unitCode: 'U03A',
    unitLabel: '颗粒成型一期主线',
    name: 'ENplus A1 出口级清洁木质颗粒',
    subtitle: '灰分 ≤ 0.7% · 低位热值 ≥ 16.5 MJ/kg · 机械耐久性 ≥ 98%',
    quantityText: '112,917.1 t/yr',
    powerKw: null,
    image: ASSETS.productsTray,
    standard: 'ISO 17225-2 A1 · METI · SBP',
    summary: '主力出口产品，定向长协供应日本 FIT/FIP 电厂（≥65%）与欧洲认证热电市场（≥20%）。',
    confidentialNote: '离岸定价与长协折扣条款仅在授权商务包提供。',
  },
  {
    id: 'SP-05',
    code: 'VIS.PROD.04',
    hall: 'product',
    hallLabel: '零碳终端产品馆',
    unitCode: 'U04A',
    unitLabel: '五效 MVR 浓缩糖浆线',
    name: '甜高粱 71°Bx 食品级浓缩糖浆',
    subtitle: '五效降膜 MVR 低温浓缩 · 常温稳态储运',
    quantityText: '33,849 t/yr',
    powerKw: null,
    image: ASSETS.productsTray,
    standard: 'GB 13104 · 食品级洁净产线规范',
    summary: '榨季 90 天高效产出的高值生物基糖源，可直供食品酿造与远期 U10 生物发酵。',
    confidentialNote: '公开版不披露出厂结算底价。',
  },
  {
    id: 'SP-06',
    code: 'VIS.PROD.05',
    hall: 'product',
    hallLabel: '零碳终端产品馆',
    unitCode: 'U06A',
    unitLabel: '物理法水蒸气活性炭线',
    name: '物理法水蒸气高碘值活性炭',
    subtitle: '零酸洗物理造孔 · 碘吸附值 ≥ 950 mg/g',
    quantityText: '高附加值碳材',
    powerKw: null,
    image: ASSETS.productsTray,
    standard: 'GB/T 13803.2 · NSF 水处理级方向',
    summary: '由 U05 连续热解炭经 U11 过热蒸汽物理活化而成，无化学废液，附加值显著高于燃料炭。',
    confidentialNote: '公开版不披露毛利拆解。',
  },
  {
    id: 'SP-07',
    code: 'VIS.PROD.08',
    hall: 'product',
    hallLabel: '零碳终端产品馆',
    unitCode: 'U11',
    unitLabel: '1.6 MPa 热电与蒸汽中心',
    name: '1.6 MPa 工业清洁过热蒸汽管网输出',
    subtitle: '额定蒸发量 35 t/h · 园区精细化工与食品直供',
    quantityText: '35 t/h 额定能力',
    powerKw: 420,
    svgVariant: 'boiler',
    standard: 'TSG 11 · 超低排放 PM≤10 / NOx≤50',
    summary: '替代园区分散化石煤炉，采用 STE 松绿工程矢量线框图谱彻底杜绝外部资源裂图风险。',
    confidentialNote: '工业供汽阶梯协议价归档于审议层。',
  },
  {
    id: 'SP-08',
    code: 'JP.BOM.U05.EQP_00141',
    hall: 'equip',
    hallLabel: '核心工艺装备馆',
    unitCode: 'U05',
    unitLabel: '连续热解炭化系统',
    name: '连续回转热解炉与 ≥850℃ 二燃室直燃成套',
    subtitle: '焦油闭路完全焚毁 · 热解炭气联产心脏',
    quantityText: '2 套',
    powerKw: 185,
    svgVariant: 'pyrolysis',
    standard: 'NB/T 47003 · ≥850℃/≥2s 二燃规范',
    summary: '中温无氧热解将生物质转化为高孔隙生物炭与热解气，焦油在二燃室高温彻底燃尽转化为清洁热能。',
    confidentialNote: '核心主机造价已于公开版物理脱敏。',
  },
  {
    id: 'SP-09',
    code: 'JP.BOM.U03A.EQP_00108',
    hall: 'equip',
    hallLabel: '核心工艺装备馆',
    unitCode: 'U03A',
    unitLabel: '颗粒成型一期主线',
    name: '重型环模清洁木质颗粒制粒机组',
    subtitle: '高合金淬火环模 · 自动稀油润滑与过载保护',
    quantityText: '6 台',
    powerKw: 250,
    svgVariant: 'pellet',
    standard: 'ISO 17225-2 · GB 15577 防爆配套',
    summary: '主厂区制粒核心矩阵，配备蒸汽调质与智能负荷变频控制，兼顾高产与环模长寿命。',
    confidentialNote: '公开版已自动隐藏单台采购金额。',
  },
  {
    id: 'SP-10',
    code: 'SAF.REDLINE.03',
    hall: 'safety',
    hallLabel: '防爆与安全红线馆',
    unitCode: 'U14',
    unitLabel: 'GB 15577 安全红线体系',
    name: '防爆泄爆片、单向隔爆阀与火花探测联锁矩阵',
    subtitle: '18 项不可削减安全红线硬控核心',
    quantityText: '30 套',
    powerKw: 12,
    svgVariant: 'safety',
    standard: 'GB 15577-2018 · NFPA 652',
    summary: '覆盖破碎、干燥、除尘与制粒全线，毫秒级捕捉火星并物理隔断爆炸传播链。',
    highlightRedline: true,
    confidentialNote: '安全红线投资属于刚性不可削减项。',
  },
  {
    id: 'SP-11',
    code: 'SAF.REDLINE.07',
    hall: 'safety',
    hallLabel: '防爆与安全红线馆',
    unitCode: 'U02B',
    unitLabel: 'GB 15577 安全红线体系',
    name: '双光谱红外热成像云台与 240 支堆芯测温探针',
    subtitle: '55℃ 预警 / 65℃ 自动水炮联锁',
    quantityText: '8 云台 + 240 探针',
    powerKw: 8,
    svgVariant: 'thermal',
    standard: 'GB 50016 · 生物质堆场防自燃规范',
    summary: '7×24 小时实时扫描双拱料棚表层与堆芯深处温升趋势，将阴燃风险消灭在萌芽阶段。',
    highlightRedline: true,
    confidentialNote: '全厂安环红线配置全量公开接受监管核查。',
  },
  {
    id: 'SP-12',
    code: 'FEED.SPECTRUM.17',
    hall: 'feedstock',
    hallLabel: '多源原料谱系馆',
    unitCode: 'U02C',
    unitLabel: '破碎与精细筛分',
    name: '17 类多源生物质原料谱系与 AI×DT 分级档案',
    subtitle: '林木锯沫 · 抚育枝丫 · 甜高粱 · 东马沙巴 PKS',
    quantityText: '17 类多源原料',
    powerKw: null,
    svgVariant: 'feedstock',
    standard: 'EUDR GIS 溯源 · AI×DT 结渣判据',
    summary: '通过碱金属指数与灰变形温度二维矩阵，为每类原料分配最优经济与零结渣工艺路线。',
    confidentialNote: '县域收储指导价仅在授权运营台可见。',
  },
];

export interface StaffingGroup {
  id: string;
  name: string;
  shortName: string;
  count: number;
  category: 'ops' | 'tech' | 'safety' | 'governance';
  categoryLabel: string;
  shiftNote: string;
  stationAnchor: string;
  stationLabel: string;
  sharedNote?: string;
}

export const CAMPUS_STAFFING: StaffingGroup[] = [
  { id: 'ST-01', name: '颗粒 / 压块成型主操与换模技师', shortName: '成型主操', count: 32, category: 'ops', categoryLabel: '运营核心', shiftNote: '常年三班倒主力班组', stationAnchor: '#level-L3', stationLabel: 'Z04 颗粒压块车间' },
  { id: 'ST-02', name: '甜高粱压榨与五效 MVR 洁净班组', shortName: '榨季糖浆', count: 22, category: 'ops', categoryLabel: '运营核心', shiftNote: '榨季专项定编（受 G0b 门控）', stationAnchor: '#process', stationLabel: 'Z06 糖浆岛 / G0b' },
  { id: 'ST-03', name: '连续热解与活性炭活化操作工程师', shortName: '热解炭化', count: 18, category: 'ops', categoryLabel: '运营核心', shiftNote: '常年连续工艺操控', stationAnchor: '#level-L3', stationLabel: 'Z07/Z08 热解活化区' },
  { id: 'ST-04', name: '总控调度与中控工程师（ROLE-13/14 等）', shortName: '总控中控', count: 18, category: 'tech', categoryLabel: '技术质检', shiftNote: '18 人（8 岗共用编制）', stationAnchor: '#flow', stationLabel: 'I06 DCS 中控中心', sharedNote: '18 人（8 岗共用编制）' },
  { id: 'ST-05', name: '供应链统筹与国际贸易合规官', shortName: '供应链贸易', count: 16, category: 'governance', categoryLabel: '治理贸易', shiftNote: '跨国航运与长协履约', stationAnchor: '#level-L1', stationLabel: 'L1 跨国贸易走廊' },
  { id: 'ST-06', name: '1.6 MPa 锅炉司炉与 ZLD 环保工程师', shortName: '热电环保', count: 16, category: 'safety', categoryLabel: '安全公用', shiftNote: '持证特种设备与零排运行', stationAnchor: '#process', stationLabel: 'I01/I02 热电零排岛' },
  { id: 'ST-07', name: 'CNAS 燃料与碳检测化验师', shortName: 'CNAS 质检', count: 15, category: 'tech', categoryLabel: '技术质检', shiftNote: '批次质检与 MRV 碳核证', stationAnchor: '#specimens', stationLabel: 'I04 CNAS 检测中心' },
  { id: 'ST-08', name: '高压电工、仪控与 GB 15577 EHS 巡检官', shortName: '防爆 EHS', count: 14, category: 'safety', categoryLabel: '安全公用', shiftNote: '18 项安全红线刚性巡检', stationAnchor: '#level-L3', stationLabel: 'Z02/I03 防爆消防区' },
  { id: 'ST-09', name: '无人地磅、原料质检与城西港调度员', shortName: '地磅港口', count: 10, category: 'governance', categoryLabel: '治理贸易', shiftNote: '港口泊位与进出厂计量', stationAnchor: '#level-L2', stationLabel: 'Z01 地磅与城西港' },
  { id: 'ST-10', name: '经营管理、财务法务与行政治理专班', shortName: '综合治理', count: 6, category: 'governance', categoryLabel: '治理贸易', shiftNote: '园区综合治理与对外协调', stationAnchor: '#international', stationLabel: '综合治理办公室' },
];

export const COUNTY_STAFFING: StaffingGroup[] = [
  { id: 'CT-01', name: '13 家县域代工厂粉碎成型主操', shortName: '县域成型', count: 156, category: 'ops', categoryLabel: '县域运营', shiftNote: '每厂约 12 人 · 谷电错峰班次', stationAnchor: '#level-L2', stationLabel: 'L2 13 家县域代工厂' },
  { id: 'CT-02', name: '30–40 座一级防雨收储站站长与司磅员', shortName: '收储站长', count: 96, category: 'governance', categoryLabel: '收储网络', shiftNote: '乡镇网格化收储与测温值守', stationAnchor: '#level-L2', stationLabel: 'L2 防雨收储站矩阵' },
  { id: 'CT-03', name: '林木移动削片与甜高粱农机作业班', shortName: '田间削片', count: 78, category: 'ops', categoryLabel: '县域运营', shiftNote: '林场抚育清理与鲜秆抢收', stationAnchor: '#level-L2', stationLabel: 'L2 环庐山林场与种植带' },
  { id: 'CT-04', name: '县域短途驳运与防尘转运车队', shortName: '短途转运', count: 45, category: 'safety', categoryLabel: '物流安全', shiftNote: '压块高密度低耗集运', stationAnchor: '#level-L2', stationLabel: 'L2 县域驳运干线' },
  { id: 'CT-05', name: '县域驻点品控、GIS 溯源与安全督导', shortName: '溯源督导', count: 20, category: 'tech', categoryLabel: '技术质检', shiftNote: 'EUDR 地块建档与防自燃核查', stationAnchor: '#level-L2', stationLabel: 'L2 县域品控网格' },
];

export interface FeaturedRole {
  code: string;
  title: string;
  department: string;
  headcountNote: string;
  duty: string;
  standards: string[];
  accentTone: 'ste' | 'bi' | 'brass' | 'zhu';
  stationAnchor: string;
  stationName: string;
  hotspotId?: string;
}

export const FEATURED_ROLES: FeaturedRole[] = [
  {
    code: 'ROLE-09',
    title: '供应链统筹与国际贸易合规官',
    department: '供应链治理中心',
    headcountNote: '主园区治理贸易岗系（16 人）',
    duty: '统筹县域 13 家代工厂与海外 PKS 双轨原料排程、城西港江海联运船期与多国海关进出口单证。',
    standards: ['国际散货租船', 'B2B2F 排产平衡', '多源原料保供'],
    accentTone: 'ste',
    stationAnchor: '#level-L1',
    stationName: 'L1 跨国海运走廊 · 九江枢纽',
  },
  {
    code: 'ROLE-13 / ROLE-14',
    title: '全厂 DCS 总控调度与热能平衡工程师',
    department: '中央控制室（I06）',
    headcountNote: '18 人（8 岗共用编制）',
    duty: '7×24 小时监控 21 个工艺单元、1.6 MPa 蒸汽管网与干基质量平衡，联动防爆预警与谷电错峰指令。',
    standards: ['DCS 联锁调度', '干基 0.0 残差控制', '应急一键停车'],
    accentTone: 'bi',
    stationAnchor: '#flow',
    stationName: 'P05 五流耦合网络 · 中控视图',
  },
  {
    code: 'ROLE-20',
    title: '碳计量 MRV 与 EUDR / SBP 合规审计师',
    department: 'CNAS 标准与计量中心',
    headcountNote: '技术质检中心（15 人）',
    duty: '维护地块级 GIS 森林防毁林数据库，签发面向日本 METI 与欧洲买家的全生命周期碳足迹核查报告。',
    standards: ['EUDR 2026-12-30', 'METI 50%/70%', 'ISO 14067 LCA'],
    accentTone: 'brass',
    stationAnchor: '#specimens',
    stationName: 'P06 标本馆 · AI×DT 与 CNAS 实验室',
  },
  {
    code: 'ROLE-36 / ROLE-37',
    title: '东马沙巴 PKS 驻场质检与日欧韩长协总监',
    department: '海外港口与国际贸易部',
    headcountNote: '跨境驻场专班',
    duty: '在东马装港复核 PKS 含水灰分与 MSPO 产地证，同步推进日本 ≥65% 与欧洲 ≥20% 长协履约闭环。',
    standards: ['日本长协 ≥65%', 'ENplus A1 交付', '东马装港 SGS 复检'],
    accentTone: 'zhu',
    stationAnchor: '#level-L1',
    stationName: 'L1 跨国走廊 · 东马与日本航线',
  },
];

export const AUDIENCE_PATHWAYS = [
  {
    id: 'buyer',
    code: '01',
    role: '国际出口买家（日 / 欧 / 韩）',
    need: '核验 ENplus A1 指标、METI 50%/70%、EUDR 2026-12-30 地块溯源与长协稳供能力',
    recommendedRoute: 'P09 英文概览 → P01 合规闸门 → P06 AI×DT 矩阵',
    targetAnchor: '#international',
    autoLang: 'en' as LangCode,
  },
  {
    id: 'gov',
    code: '02',
    role: '国企决策与政企投委',
    need: '审阅长江九江战略格局、12 道阶段门控止损纪律、县域 395 就业带动与安全零排红线',
    recommendedRoute: 'P01 走廊 → P03 光学拉幕 → P04 G0b 止损门',
    targetAnchor: '#level-L3',
  },
  {
    id: 'county',
    code: '03',
    role: '县域代工与林农原料伙伴',
    need: '了解 13 家代工厂谷电错峰收益模型、±5% 死区抗波动能力与 30–40 座收储站标准',
    recommendedRoute: 'P02 水文与峰谷时钟 → P07 县域 395 人编制',
    targetAnchor: '#level-L2',
  },
  {
    id: 'expert',
    code: '04',
    role: '工艺专家、教授与员工研学',
    need: '操作热解/MVR/35 t/h 锅炉物理方程实验器，审视五流带量网络、干基 0.0 残差与 250 项标本',
    recommendedRoute: 'P04 物理实验器 → P05 五流网络 → P06 标本矩阵',
    targetAnchor: '#process',
  },
];

export const INTL_COPY: Record<
  LangCode,
  {
    kicker: string;
    title: string;
    subtitle: string;
    sponsorLabel: string;
    sponsorValue: string;
    operatorLabel: string;
    operatorValue: string;
    metrics: { label: string; value: string; note: string }[];
    exportTitle: string;
    exportDesc: string;
    exports: { market: string; share: string; detail: string }[];
    productsTitle: string;
    products: { code: string; name: string; spec: string }[];
    pillarsTitle: string;
    pillars: { code: string; title: string; body: string }[];
    formTitle: string;
    formDesc: string;
    emailLabel: string;
    officialEmail: string;
    copyBtn: string;
    copiedBtn: string;
    submitText: string;
    submittedMsg: string;
    disclaimer: string;
  }
> = {
  en: {
    kicker: 'P09 · INTERNATIONAL OVERVIEW · ENGLISH EDITION',
    title: 'JiuPai Biomass Polygeneration Project',
    subtitle:
      'Anchored at Jiujiang Chengxi Deep-Water Port on the Yangtze River, JiuPai integrates a 191,693.4 t/yr wet-basis closed-loop biorefinery (1.38 Mt/yr regional county biomass synergy) to deliver ENplus A1 pellets, 71°Bx syrup, steam-activated carbon, and 1.6 MPa industrial steam with full lifecycle traceability.',
    sponsorLabel: 'Project Investor',
    sponsorValue: 'Jiujiang Jiupai Urban-Rural Development Group',
    operatorLabel: 'Operating Partner',
    operatorValue: 'Sino-Tao Energy (STE)',
    metrics: [
      { label: 'Wet-Basis Closed Loop', value: '191,693.4 t/yr', note: 'Phase A Base · 212,048.4 t/yr w/ Phase II' },
      { label: 'County Synergy Potential', value: '1.38 Mt/yr', note: '13 Satellite Plants · 30–40 Covered Yards' },
      { label: 'Clean Wood Pellets', value: '112,917.1 t/yr', note: 'ISO 17225-2 / ENplus A1 & Industrial' },
      { label: 'Boiler Steam Capacity', value: '35 t/h @ 1.6 MPa', note: 'Ultra-low emission PM≤10 / NOx≤50 mg/Nm³' },
    ],
    exportTitle: 'Voluntary Export Allocation Targets',
    exportDesc: 'Self-directed commercial portfolio allocation across East Asia and Europe (non-quota planning basis).',
    exports: [
      { market: 'Japan Long-Term Utility Off-take', share: '≥ 65%', detail: 'METI ≥50% (advancing to 70%) lifecycle GHG reduction for FIT/FIP biomass plants.' },
      { market: 'Europe Certified Heating & CHP', share: '≥ 20%', detail: 'ENplus A1 ash ≤0.7% with polygon-level GIS deforestation-free compliance (EUDR 2026-12-30).' },
      { market: 'South Korea Industrial Fuel', share: '≤ 15%', detail: 'Flexible short-sea RPS industrial wood pellets & briquettes via 4–6 day voyages.' },
    ],
    productsTitle: '7 Verified Metric Product Streams',
    products: [
      { code: 'P-01', name: 'ENplus A1 Clean Wood Pellets', spec: 'Ash ≤ 0.7% · LHV ≥ 16.5 MJ/kg · Durability ≥ 98.0%' },
      { code: 'P-02', name: 'Industrial Biomass Pellets (Phase II)', spec: 'Ash ≤ 2.0% · Moisture ≤ 10% · Bulk Vessel Ready' },
      { code: 'P-03', name: 'High-Density Industrial Briquettes', spec: 'Density ≥ 1.05 g/cm³ · Regional Yangtze CHP Supply' },
      { code: 'P-04', name: 'Sweet Sorghum Concentrated Syrup', spec: '33,849 t/yr · 71°Bx · 5-Effect MVR Food-Grade Line' },
      { code: 'P-05', name: 'Steam-Activated Carbon (Physical)', spec: 'Iodine ≥ 950 mg/g · Zero Acid-Wash Wastewater' },
      { code: 'P-06', name: 'Agricultural Soil Biochar', spec: 'Fixed Carbon ≥ 75% · Poyang Lake Carbon-Sink Farming' },
      { code: 'P-07', name: '1.6 MPa Superheated Industrial Steam', spec: '35 t/h Rated · Pipeline Delivery to Adjacent Parks' },
    ],
    pillarsTitle: 'International Compliance & Carbon Assurance',
    pillars: [
      { code: 'METI 50/70', title: 'Japan FIT/FIP GHG Threshold', body: 'Audited cradle-to-port lifecycle carbon accounting from county forestry to deep-water bulk loading.' },
      { code: 'EUDR 2026', title: 'Polygon GIS Deforestation-Free', body: 'Prepared ahead of the 2026-12-30 EU deadline with automated weighbridge GeoJSON harvest binding.' },
      { code: 'SBP / ENplus', title: 'Chain-of-Custody & CNAS Lab', body: 'Every shipment backed by in-house ICP alkali-index (AI×DT) & ash fusion verification.' },
      { code: 'GB 15577 / ZLD', title: '18 Explosion Redlines & Zero Discharge', body: 'Uncompromised dust-explosion isolation and zero-liquid-discharge water recycling guarantee continuity.' },
    ],
    formTitle: 'Request English Technical Dossier or Off-take Briefing',
    formDesc: 'Connect directly with the STE JiuPai International Trade Desk for COA samples, SBP/EUDR documentation, or port inspection.',
    emailLabel: 'Official International Desk',
    officialEmail: 'intl.trade@ste-jiupai.sino-tao.net',
    copyBtn: 'Copy Email',
    copiedBtn: 'Copied',
    submitText: 'Submit Inquiry',
    submittedMsg: 'Inquiry recorded for demonstration. Our STE International Trade Desk will follow up with the selected specification package.',
    disclaimer: 'Planning engineering dataset for informational presentation; does not constitute a formal commercial offer.',
  },
  zh: {
    kicker: 'P09 · 国际门户与合作概览 · 中文对照',
    title: '九派生物质多联产国际交付体系',
    subtitle:
      '以长江九江城西深水港为支点，九派项目由九江市九派城乡发展集团投资、源裕兴能源 STE 合作运营，构建 191,693.4 t/yr 湿基闭环主厂与 1.38 Mt/yr 县域协同网络，向日欧韩提供全周期可追溯的零碳生物质燃料与衍生碳材。',
    sponsorLabel: '项目投资主体',
    sponsorValue: '九江市九派城乡发展集团',
    operatorLabel: '合作运营方',
    operatorValue: '源裕兴能源 STE',
    metrics: [
      { label: '一期湿基闭环规模', value: '191,693.4 t/yr', note: '含二期扩容达 212,048.4 t/yr' },
      { label: '流域县域协同潜力', value: '1.38 Mt/yr', note: '13 家县域代工厂 · 30–40 座收储站' },
      { label: '主厂区清洁颗粒', value: '112,917.1 t/yr', note: 'ISO 17225-2 / ENplus A1 双轨标准' },
      { label: '工业蒸汽额定能力', value: '35 t/h @ 1.6 MPa', note: '超低排放 PM≤10 / NOx≤50 mg/Nm³' },
    ],
    exportTitle: '出口去向自主结构目标',
    exportDesc: '占总出口量之项目自主商业规划结构，非行政配额限制。',
    exports: [
      { market: '日本长协电力市场', share: '≥ 65%', detail: '满足 METI 生命周期碳减排 ≥50%（进阶 70%）要求，直供 FIT/FIP 生物质电厂。' },
      { market: '欧洲高端认证市场', share: '≥ 20%', detail: '满足 ENplus A1（灰分 ≤0.7%）与 EUDR（2026-12-30 生效）地块级 GIS 防毁林溯源。' },
      { market: '韩国工业燃料市场', share: '≤ 15%', detail: '4–6 天近洋高频班轮，服务 RPS 工业级颗粒与成型燃料机动调剂。' },
    ],
    productsTitle: '7 类公制零碳终端产品谱系',
    products: [
      { code: 'P-01', name: 'ENplus A1 出口清洁木质颗粒', spec: '灰分 ≤ 0.7% · 热值 ≥ 16.5 MJ/kg · 耐久性 ≥ 98%' },
      { code: 'P-02', name: '工业级生物质颗粒（二期）', spec: '灰分 ≤ 2.0% · 水分 ≤ 10% · 散货直装' },
      { code: 'P-03', name: '高密度工业成型压块', spec: '密度 ≥ 1.05 g/cm³ · 沿江工业供热直供' },
      { code: 'P-04', name: '甜高粱 71°Bx 食品级浓缩糖浆', spec: '33,849 t/yr · 五效 MVR 洁净浓缩产线' },
      { code: 'P-05', name: '物理法水蒸气活性炭', spec: '碘值 ≥ 950 mg/g · 零化学酸洗废水' },
      { code: 'P-06', name: '农用炭基肥原生生物炭', spec: '固定碳 ≥ 75% · 鄱阳湖生态固碳改良' },
      { code: 'P-07', name: '1.6 MPa 工业过热蒸汽', spec: '35 t/h 额定蒸发量 · 园区管网稳定直供' },
    ],
    pillarsTitle: '国际认证与碳合规基石',
    pillars: [
      { code: 'METI 50/70', title: '日本电力碳减排红线', body: '覆盖林场采伐、县域加工、主厂绿电至远洋散货装船的可审计 LCA 碳账本。' },
      { code: 'EUDR 2026', title: '地块级 GIS 防毁林溯源', body: '对标 2026-12-30 欧盟法规截止日，无人地磅入厂自动绑定 GeoJSON 地块多边形。' },
      { code: 'SBP / ENplus', title: '产销监管链与 CNAS 复检', body: '自建 CNAS 实验室执行每批次 ICP 碱金属与灰熔点（AI×DT）结渣检测。' },
      { code: 'GB 15577 / ZLD', title: '18 项防爆红线与零液排放', body: '不可削减的粉尘防爆隔爆联锁与 ZLD 废水零排闭环，保障全年高可靠交付。' },
    ],
    formTitle: '预约商务对接或索取英/日文技术规格书',
    formDesc: '支持国际长协买家、政企投资方、县域合作社与装备伙伴定向索取公开技术资料包。',
    emailLabel: '官方商务与国际贸易邮箱',
    officialEmail: 'intl.trade@ste-jiupai.sino-tao.net',
    copyBtn: '一键复制邮箱',
    copiedBtn: '已复制',
    submitText: '提交合作与资料申请',
    submittedMsg: '已登记您的对接需求（演示模式），源裕兴能源 STE 国际业务与合作团队将按所选角色对接规格资料。',
    disclaimer: '规划测算数据，不构成正式商业要约；微缩沙盘与标本图像为规划概念示意。',
  },
  ja: {
    kicker: 'P09 · INTERNATIONAL OVERVIEW · 日本語ブリーフ',
    title: '九派（JiuPai）バイオマス多聯産プロジェクト',
    subtitle:
      '長江・九江城西深水港を拠点に、湿基 191,693.4 t/年 の閉ループ主工場と県域 1.38 Mt/年 協調網を統合。日本の FIT/FIP 発電所および欧州市場へ、完全トレーサブルな ENplus A1 ペレットと脱炭素素材を安定供給します。',
    sponsorLabel: '事業投資主体',
    sponsorValue: '九江市九派城郷発展集団',
    operatorLabel: '運営パートナー',
    operatorValue: '源裕興エネルギー（STE）',
    metrics: [
      { label: '湿基クローズドループ規模', value: '191,693.4 t/年', note: '第2期拡張含め 212,048.4 t/年' },
      { label: '流域・県域原料ポテンシャル', value: '1.38 Mt/年', note: '県域衛星工場 13拠点・集荷基地 30–40箇所' },
      { label: 'クリーン木質ペレット年産', value: '112,917.1 t/年', note: 'ISO 17225-2 / ENplus A1 対応' },
      { label: 'ボイラー蒸気供給能力', value: '35 t/h @ 1.6 MPa', note: '超低排出 PM≤10 / NOx≤50 mg/Nm³' },
    ],
    exportTitle: '輸出市場ポートフォリオ目標',
    exportDesc: '総輸出量に対する自主的な長期供給配分目標です。',
    exports: [
      { market: '日本 長期電力オフテイク', share: '≥ 65%', detail: 'METI ライフサイクル GHG 削減 50%（将来 70%）要件および SBP 認証に準拠。' },
      { market: '欧州 ENplus A1 認証市場', share: '≥ 20%', detail: '灰分 ≤0.7%・EUDR（2026-12-30施行）区画別 GIS 森林破壊防止トレーサビリティ。' },
      { market: '韓国 産業用バイオマス市場', share: '≤ 15%', detail: '4〜6日の近海航路を活用した RPS 産業用燃料の機動的な需給調整。' },
    ],
    productsTitle: '7 種類の脱炭素製品ラインアップ',
    products: [
      { code: 'P-01', name: 'ENplus A1 輸出クリーンペレット', spec: '灰分 ≤ 0.7%・低位発熱量 ≥ 16.5 MJ/kg' },
      { code: 'P-02', name: '産業用木質ペレット（第2期）', spec: '灰分 ≤ 2.0%・バルク船直積み対応' },
      { code: 'P-03', name: '高密度バイオマスブリケット', spec: '密度 ≥ 1.05 g/cm³・長江沿線産業熱源' },
      { code: 'P-04', name: 'スイートソルガム濃縮シロップ', spec: '33,849 t/年・71°Bx・5重効用 MVR' },
      { code: 'P-05', name: '水蒸気賦活・物理活性炭', spec: 'ヨウ素吸着 ≥ 950 mg/g・無酸洗プロセス' },
      { code: 'P-06', name: '土壌炭素貯留バイオ炭', spec: '固定炭素 ≥ 75%・鄱陽湖生態農業向け' },
      { code: 'P-07', name: '1.6 MPa 過熱産業蒸気', spec: '定格 35 t/h・隣接工業団地パイプライン供給' },
    ],
    pillarsTitle: '国際認証・カーボン保証基盤',
    pillars: [
      { code: 'METI 50/70', title: '経済産業省 GHG 削減基準', body: '林地伐採から海上輸送まで全工程の LCA 炭素フットプリントを第三者検証。' },
      { code: 'EUDR 2026', title: 'GIS ポリゴン森林破壊防止証明', body: '2026-12-30 施行に向け、無人計量ゲートで全搬入ロットの地理座標を自動紐付け。' },
      { code: 'SBP / ENplus', title: '自社 CNAS 試験所による全ロット検査', body: 'ICP アルカリ指数（AI×DT）と灰融点検査でボイラーのスラッギングを未然防止。' },
      { code: 'GB 15577 / ZLD', title: '18項目の防爆基準と排水ゼロ', body: '粉塵爆発隔離システムと ZLD 排水完全循環により年間安定操業を担保します。' },
    ],
    formTitle: '日本語仕様書・長期供給（Off-take）のお問い合わせ',
    formDesc: '発電事業者・商社様向けの品質分析表（COA）や SBP/METI 資料をご案内いたします。',
    emailLabel: '国際トレード窓口（公式）',
    officialEmail: 'intl.trade@ste-jiupai.sino-tao.net',
    copyBtn: 'メールをコピー',
    copiedBtn: 'コピー済',
    submitText: 'お問い合わせを送信',
    submittedMsg: 'お問い合わせを受け付けました（デモ表示）。STE 国際トレードチームより資料をご案内いたします。',
    disclaimer: '本データは計画段階の試算値であり、正式な契約申込を構成するものではありません。',
  },
};
