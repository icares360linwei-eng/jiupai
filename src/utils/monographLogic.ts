import {
  CORRIDOR_NODES,
  PROCESS_UNITS,
  FLOW_EDGES,
  SPECIMEN_ITEMS,
  CAMPUS_STAFFING,
  COUNTY_STAFFING,
  FEEDSTOCK_SLAGGING_MATRIX,
  type PhaseType,
  type ValueTier,
  type SpecimenItem,
  type SlaggingZone,
} from '../data/jiupaiData';

export interface SpecimenFilterState {
  hall: 'all' | SpecimenItem['hall'];
  unitCode: string;
  query: string;
  sortBy: 'default' | 'powerDesc' | 'codeAsc';
}

export function filterSpecimens(
  items: SpecimenItem[],
  state: SpecimenFilterState,
): SpecimenItem[] {
  const q = state.query.trim().toLowerCase();
  const filtered = items.filter((item) => {
    if (state.hall !== 'all' && item.hall !== state.hall) return false;
    if (state.unitCode !== 'all' && item.unitCode !== state.unitCode) return false;
    if (q) {
      const hay = `${item.code} ${item.name} ${item.subtitle} ${item.unitLabel} ${item.standard} ${item.summary}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (state.sortBy === 'powerDesc') {
    return [...filtered].sort((a, b) => (b.powerKw ?? -1) - (a.powerKw ?? -1));
  }
  if (state.sortBy === 'codeAsc') {
    return [...filtered].sort((a, b) => a.code.localeCompare(b.code));
  }
  return filtered;
}

export interface HydrologyReading {
  month: number;
  monthLabel: string;
  waterLevelM: number; // Jiujiang hydrological station (m)
  regime: '枯水期' | '平水期' | '丰水期';
  maxVesselTon: number;
  freightYuanPerTon: number;
  isSorghumHarvest: boolean;
  advisory: string;
}

const JIUJIANG_WATER_LEVELS = [9.2, 9.6, 11.4, 13.8, 16.2, 18.6, 19.8, 18.4, 15.9, 13.5, 11.1, 9.5];

export function simulateHydrology(month: number): HydrologyReading {
  const m = Math.max(1, Math.min(12, Math.round(month)));
  const waterLevelM = JIUJIANG_WATER_LEVELS[m - 1];
  const isSorghumHarvest = m >= 9 && m <= 11;

  if (waterLevelM < 11.5) {
    return {
      month: m,
      monthLabel: `${m} 月`,
      waterLevelM,
      regime: '枯水期',
      maxVesselTon: 5000,
      freightYuanPerTon: Math.round(58 + (11.5 - waterLevelM) * 4.5),
      isSorghumHarvest,
      advisory: '城西深水泊位维持 5,000 吨级减载通航；提前启用双拱大料棚 45 天缓冲库存，平抑冬季江运溢价。',
    };
  }
  if (waterLevelM < 16.0) {
    return {
      month: m,
      monthLabel: `${m} 月`,
      waterLevelM,
      regime: '平水期',
      maxVesselTon: 8000,
      freightYuanPerTon: Math.round(46 + (16.0 - waterLevelM) * 2.0),
      isSorghumHarvest,
      advisory: isSorghumHarvest
        ? '黄金水文与甜高粱榨季叠加：8,000 吨级江海直达畅行，同步开启 22 人榨季专班抢收压榨。'
        : '8,000 吨级江海直达稳态运行，适合集中发运日本与欧洲长协清洁颗粒批次。',
    };
  }
  return {
    month: m,
    monthLabel: `${m} 月`,
    waterLevelM,
    regime: '丰水期',
    maxVesselTon: 10000,
    freightYuanPerTon: Math.round(39 + (20.0 - waterLevelM) * 1.1),
    isSorghumHarvest,
    advisory: '10,000 吨级散货船满载直达城西港，海运与江运综合吨运费降至全年低谷，集中拉运东马沙巴 PKS 补库。',
  };
}

export interface DeadbandResult {
  marginDeltaPct: number;
  inDeadband: boolean;
  unitCostYuan: number;
  statusLabel: string;
  guidance: string;
}

/**
 * 13 County Satellite Factories ±5% 3-Factor Stability Deadband Simulation.
 * Baseline: moisture=28%, valleyPowerShare=70%, radius=45km -> 0.0% delta.
 */
export function simulateDeadband(
  moisturePct: number,
  valleyPowerSharePct: number,
  haulRadiusKm: number,
): DeadbandResult {
  const moistureEffect = (moisturePct - 28) * 0.28; // higher moisture increases drying cost
  const powerEffect = (70 - valleyPowerSharePct) * 0.14; // higher valley share reduces power cost
  const radiusEffect = (haulRadiusKm - 45) * 0.07; // longer haul increases transport cost

  const rawDelta = Number((-(moistureEffect + powerEffect + radiusEffect)).toFixed(1));
  const inDeadband = Math.abs(rawDelta) <= 5.0;
  const unitCostYuan = Math.round(315 * (1 - rawDelta / 100));

  let statusLabel = '处于 ±5% 稳态死区内';
  let guidance = '当前三因子组合维持在目标收益死区之内，13 家县域代工厂保持标准夜间谷电错峰排程。';
  if (rawDelta < -5.0) {
    statusLabel = '跌破 -5% 收益下限 · 触发纠偏';
    guidance = '建议提高 00:00–08:00 谷电排班占比，并强制收储站自然预晾降至 28% 以下含水率。';
  } else if (rawDelta > 5.0) {
    statusLabel = '突破 +5% 超额增效区间';
    guidance = '高谷电占比与低水短运形成显著成本优势，可优先承接欧洲 ENplus A1 现货溢价订单。';
  }

  return {
    marginDeltaPct: rawDelta,
    inDeadband,
    unitCostYuan,
    statusLabel,
    guidance,
  };
}

export interface G0bSimulation {
  g0bEnabled: boolean;
  syrupOutputTons: number;
  freshStalkTons: number;
  campusHeadcount: number;
  seasonalCrew: number;
  totalHeadcount: number;
  phaseACapacityTons: number;
  phaseFullCapacityTons: number;
  operatingModeLabel: string;
}

export function simulateG0bStage(g0bEnabled: boolean): G0bSimulation {
  const seasonalCrew = g0bEnabled ? 22 : 0;
  const campusHeadcount = 145 + seasonalCrew;
  return {
    g0bEnabled,
    syrupOutputTons: g0bEnabled ? 33849 : 0,
    freshStalkTons: g0bEnabled ? 249870 : 0,
    campusHeadcount,
    seasonalCrew,
    totalHeadcount: campusHeadcount + 395,
    phaseACapacityTons: 191693.4,
    phaseFullCapacityTons: 212048.4,
    operatingModeLabel: g0bEnabled
      ? 'G0b 放行态：榨季 22 人专班全速运行，产出 33,849 t/yr 71°Bx 糖浆'
      : 'G0b 止损态：已机械切断榨季专班与糖浆线，常年 145 人稳态保障颗粒与热解主业',
  };
}

export interface PyrolysisLabResult {
  moisturePct: number;
  thermalEfficiencyPct: number;
  syngasLhvMj: number;
  biocharYieldPct: number;
  secondChamberTempC: number;
  statusNote: string;
}

export function simulatePyrolysis(moisturePct: number): PyrolysisLabResult {
  const m = Math.max(8, Math.min(35, moisturePct));
  const thermalEfficiencyPct = Number((84.2 - (m - 10) * 0.85).toFixed(1));
  const syngasLhvMj = Number((14.6 - (m - 10) * 0.21).toFixed(2));
  const biocharYieldPct = Number((30.4 - (m - 10) * 0.22).toFixed(1));
  const secondChamberTempC = Math.round(920 - Math.max(0, m - 15) * 4.5);

  const statusNote =
    m <= 14
      ? '最佳连续炭化窗口：二燃室 ≥850℃ 富余热能充沛，焦油完全闭路直燃。'
      : m <= 22
        ? '可运行但烘干负荷上升：建议先经 U02B 低温滚筒干燥至 10–12% 再入炉。'
        : '超出高效热解水分上限：二燃室温度逼近 850℃ 红线，必须先强制预干！';

  return {
    moisturePct: m,
    thermalEfficiencyPct,
    syngasLhvMj,
    biocharYieldPct,
    secondChamberTempC,
    statusNote,
  };
}

export interface BoilerLabResult {
  steamLoadTph: number;
  loadRatioPct: number;
  boilerEffPct: number;
  biomassFuelTph: number;
  pmMgNm3: number;
  noxMgNm3: number;
  statusNote: string;
}

export function simulateBoiler(steamLoadTph: number): BoilerLabResult {
  const load = Math.max(12, Math.min(35, steamLoadTph));
  const loadRatioPct = Math.round((load / 35) * 100);
  // Peak boiler thermal efficiency around 80-95% rated load
  const offPeakPenalty = Math.abs(load - 30) * 0.24;
  const boilerEffPct = Number((89.4 - offPeakPenalty).toFixed(1));
  const biomassFuelTph = Number(((load * 2.78) / (16.2 * (boilerEffPct / 100))).toFixed(2));
  const pmMgNm3 = Number((5.2 + (load / 35) * 2.6).toFixed(1));
  const noxMgNm3 = Number((31.0 + (load / 35) * 12.5).toFixed(1));

  return {
    steamLoadTph: load,
    loadRatioPct,
    boilerEffPct,
    biomassFuelTph,
    pmMgNm3,
    noxMgNm3,
    statusNote:
      load >= 24
        ? '高效经济负荷区间：1.6 MPa 过热蒸汽稳定覆盖主厂干燥、活性炭活化与园区外供。'
        : '低负荷调峰区间：维持连续稳态运行，超低排放裕度充足。',
  };
}

export interface MvrLabResult {
  brixTarget: number;
  runHours: number;
  specificSteamKgPerTon: number;
  foulingIndexPct: number;
  needsCip: boolean;
  statusNote: string;
}

export function simulateMvr(brixTarget: number, runHours: number): MvrLabResult {
  const bx = Math.max(65, Math.min(74, brixTarget));
  const hrs = Math.max(24, Math.min(168, runHours));
  const foulingIndexPct = Math.min(100, Math.round((hrs / 140) * 75 + Math.max(0, bx - 70) * 6));
  const specificSteamKgPerTon = Math.round(142 + (bx - 68) * 6.5 + foulingIndexPct * 0.45);
  const needsCip = foulingIndexPct >= 75;

  return {
    brixTarget: bx,
    runHours: hrs,
    specificSteamKgPerTon,
    foulingIndexPct,
    needsCip,
    statusNote: needsCip
      ? '结垢系数 ≥75%：建议启动自动 CIP 碱酸清洗程序，恢复五效 MVR 换热效率。'
      : '传热系数处于最佳洁净窗口，五效 MVR 节汽率保持 60% 以上。',
  };
}

export function classifySlaggingZone(ai: number, dt: number): SlaggingZone {
  if (ai <= 0.15 && dt >= 1250) return 'enplus_a1';
  if (ai <= 0.28 && dt >= 1150) return 'pyrolysis_opt';
  if (ai <= 0.44 && dt >= 1050) return 'blend_watch';
  return 'slag_ban';
}

export interface SpotlightResult {
  visibleEdgeIds: Set<string>;
  highlightedEdgeIds: Set<string>;
  highlightedNodeCodes: Set<string>;
  inboundEdges: typeof FLOW_EDGES;
  outboundEdges: typeof FLOW_EDGES;
}

export function getSpotlightGraph(
  selectedNodeCode: string | null,
  phaseFilter: 'all' | PhaseType,
  tierFilter: 'all' | ValueTier,
): SpotlightResult {
  const filteredEdges = FLOW_EDGES.filter((edge) => {
    if (phaseFilter !== 'all' && edge.phase !== phaseFilter) return false;
    if (tierFilter !== 'all' && edge.tier !== tierFilter) return false;
    return true;
  });

  const visibleEdgeIds = new Set(filteredEdges.map((e) => e.id));
  const highlightedEdgeIds = new Set<string>();
  const highlightedNodeCodes = new Set<string>();

  if (!selectedNodeCode) {
    return {
      visibleEdgeIds,
      highlightedEdgeIds,
      highlightedNodeCodes,
      inboundEdges: [],
      outboundEdges: [],
    };
  }

  highlightedNodeCodes.add(selectedNodeCode);
  const inboundEdges = filteredEdges.filter((e) => e.to === selectedNodeCode);
  const outboundEdges = filteredEdges.filter((e) => e.from === selectedNodeCode);

  for (const edge of [...inboundEdges, ...outboundEdges]) {
    highlightedEdgeIds.add(edge.id);
    highlightedNodeCodes.add(edge.from);
    highlightedNodeCodes.add(edge.to);
  }

  return {
    visibleEdgeIds,
    highlightedEdgeIds,
    highlightedNodeCodes,
    inboundEdges,
    outboundEdges,
  };
}

export interface SearchHit {
  id: string;
  category: '走廊节点' | '工艺单元' | '工业标本' | '组织岗系' | '原料谱系';
  code: string;
  title: string;
  subtitle: string;
  targetSection: string;
}

export function searchGlobalIndex(query: string): SearchHit[] {
  const q = query.trim().toLowerCase();
  const indexed: (SearchHit & { keywords: string })[] = [
    ...CORRIDOR_NODES.map((n) => ({
      id: `node-${n.id}`,
      category: '走廊节点' as const,
      code: n.id,
      title: n.name,
      subtitle: `${n.roleLabel} · ${n.metricValue}`,
      targetSection: '#level-L1',
      keywords: `${n.enName} ${n.summary} ${n.compliance}`,
    })),
    ...PROCESS_UNITS.map((u) => ({
      id: `unit-${u.code}`,
      category: '工艺单元' as const,
      code: u.code,
      title: u.name,
      subtitle: `${u.stageGate} · ${u.keyOutputs}`,
      targetSection: u.flowCol !== undefined ? '#flow' : '#process',
      keywords: `${u.summary} ${u.safetyNote}`,
    })),
    ...SPECIMEN_ITEMS.map((s) => ({
      id: `specimen-${s.id}`,
      category: '工业标本' as const,
      code: s.code,
      title: s.name,
      subtitle: `${s.hallLabel} · ${s.quantityText}`,
      targetSection: '#specimens',
      keywords: `${s.standard} ${s.summary} ${s.unitLabel}`,
    })),
    ...FEEDSTOCK_SLAGGING_MATRIX.map((f) => ({
      id: `feed-${f.id}`,
      category: '原料谱系' as const,
      code: f.id,
      title: f.name,
      subtitle: `AI ${f.ai} · DT ${f.dt}℃ · ${f.routing}`,
      targetSection: '#specimens',
      keywords: `${f.category} ${f.routing}`,
    })),
    ...[...CAMPUS_STAFFING, ...COUNTY_STAFFING].map((g) => ({
      id: `staff-${g.id}`,
      category: '组织岗系' as const,
      code: `${g.count}人`,
      title: g.name,
      subtitle: `${g.categoryLabel} · ${g.shiftNote}`,
      targetSection: '#organization',
      keywords: `${g.stationLabel}`,
    })),
  ];

  const strip = ({ keywords: _k, ...rest }: SearchHit & { keywords: string }): SearchHit => rest;
  if (!q) return indexed.slice(0, 8).map(strip);

  return indexed
    .filter((item) => `${item.code} ${item.title} ${item.subtitle} ${item.category} ${item.keywords}`.toLowerCase().includes(q))
    .slice(0, 12)
    .map(strip);
}

const BANNED_PUBLIC_TOKENS = [
  '待核',
  '初表',
  '图上未标',
  '阶段四接入',
  '对话：设',
  '未对到清单条目',
  '数量 0 台',
  '锅炉运行方式 1',
  'U11 汽轮机 0',
  'T1-09',
  'T1-10',
  '俄远东',
  '朝鲜',
  '01A_Core_Pellet',
  '07B_Gasification',
];

export function validatePublicHygiene(serializedPublicText: string): string[] {
  return BANNED_PUBLIC_TOKENS.filter((token) => serializedPublicText.includes(token));
}

export function getStaffingTotals() {
  const campus = CAMPUS_STAFFING.reduce((sum, g) => sum + g.count, 0);
  const county = COUNTY_STAFFING.reduce((sum, g) => sum + g.count, 0);
  return { campus, county, total: campus + county };
}

export interface GlobalCarbonBaseline {
  maunaLoaPpm: number;
  ytdTonnes: number;
  ytdGt: number;
  tonnesPerSec: number;
  formattedTonnes: string;
  formattedGt: string;
  sourceLabel: string;
}

const GCB_ANNUAL_TONNES = 43.3e9; // 43.3 GtCO2/yr (38.2 Gt fossil + 5.1 Gt land-use)
const GCB_TONNES_PER_SEC = GCB_ANNUAL_TONNES / (365 * 86400); // ~1,373.03 tCO2/s

/**
 * Pure linear extrapolation of YTD global CO2 emissions (GCB 2026 + NOAA Mauna Loa baseline).
 */
export function computeGlobalCarbonBaseline(now: Date = new Date()): GlobalCarbonBaseline {
  const yearStartMs = Date.UTC(now.getUTCFullYear(), 0, 1, 0, 0, 0);
  const elapsedSec = Math.max(0, (now.getTime() - yearStartMs) / 1000);
  const ytdTonnes = Math.floor(elapsedSec * GCB_TONNES_PER_SEC);
  const ytdGt = Number((ytdTonnes / 1e9).toFixed(4));

  return {
    maunaLoaPpm: 430.85,
    ytdTonnes,
    ytdGt,
    tonnesPerSec: Number(GCB_TONNES_PER_SEC.toFixed(2)),
    formattedTonnes: `${ytdTonnes.toLocaleString('en-US')} tCO₂`,
    formattedGt: `${ytdGt.toFixed(4)} GtCO₂`,
    sourceLabel: '口径：GCB 2026 (43.3 GtCO₂/yr · +1,373 t/s) / NOAA Mauna Loa 实测',
  };
}

