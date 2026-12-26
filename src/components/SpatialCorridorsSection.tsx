import React, { useState } from 'react';
import {
  ArrowUpRight,
  ZoomIn,
  ZoomOut,
  ShieldAlert,
  SlidersHorizontal,
  Waves,
  Clock,
  Layers,
} from 'lucide-react';
import {
  ASSETS,
  CORRIDOR_NODES,
  COMPLIANCE_GATES,
  BASIN_HOTSPOTS,
  CAMPUS_HOTSPOTS,
  type CorridorNode,
  type SealCategory,
} from '../data/jiupaiData';
import { simulateHydrology, simulateDeadband } from '../utils/monographLogic';
import { CorridorCanvasOverlay } from './CorridorCanvasOverlay';
import { TermTooltip } from './TermTooltip';
import { playDetent } from '../utils/soundEngine';
import type { PageId } from '../utils/routes';

interface SpatialCorridorsSectionProps {
  wing: 'corridors' | 'basin' | 'campus';
  highlightedStation: string | null;
  onInspectNode: (node: CorridorNode) => void;
  onSelectUnit: (unitCode: string) => void;
  onNavigate: (anchor: string) => void;
}

const HYDRO_MONTHS = [9.2, 9.6, 11.4, 13.8, 16.2, 18.6, 19.8, 18.4, 15.9, 13.5, 11.1, 9.5];

const SPATIAL_SUBWINGS: { id: PageId; code: string; label: string }[] = [
  { id: 'corridors', code: 'P01 · L1', label: '跨国海运走廊' },
  { id: 'basin', code: 'P02 · L2', label: '流域水文共生' },
  { id: 'campus', code: 'P03 · L3', label: '九江主厂拉幕' },
];

export const SpatialCorridorsSection: React.FC<SpatialCorridorsSectionProps> = ({
  wing,
  highlightedStation,
  onInspectNode,
  onSelectUnit,
  onNavigate,
}) => {
  // P01 L1 State
  const [selectedCorridorId, setSelectedCorridorId] = useState<string>('T1-01');
  const [perspective, setPerspective] = useState<'all' | 'export' | 'import' | 'compliance'>('all');
  const [mapZoomed, setMapZoomed] = useState(false);
  const [activeGateId, setActiveGateId] = useState<'japan' | 'eu' | 'korea'>('japan');

  // P02 L2 State
  const [hydroMonth, setHydroMonth] = useState<number>(10);
  const [selectedBasinId, setSelectedBasinId] = useState<string>('L2-07');
  const [moisturePct, setMoisturePct] = useState<number>(28);
  const [valleySharePct, setValleySharePct] = useState<number>(72);
  const [haulRadiusKm, setHaulRadiusKm] = useState<number>(45);

  // P03 L3 State
  const [curtainPct, setCurtainPct] = useState<number>(54);
  const [isDraggingCurtain, setIsDraggingCurtain] = useState<boolean>(false);
  const [sealFilter, setSealFilter] = useState<SealCategory>('all');
  const [showExplosionOverlay, setShowExplosionOverlay] = useState<boolean>(true);
  const [selectedCampusId, setSelectedCampusId] = useState<string>('Z04');

  const updateCurtainFromClientX = (clientX: number, rect: DOMRect) => {
    if (rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    setCurtainPct(Math.round(Math.max(8, Math.min(92, rawPct))));
  };

  const activeNode = CORRIDOR_NODES.find((n) => n.id === selectedCorridorId) ?? CORRIDOR_NODES[0];
  const activeGate = COMPLIANCE_GATES.find((g) => g.id === activeGateId) ?? COMPLIANCE_GATES[0];
  const hydro = simulateHydrology(hydroMonth);
  const deadband = simulateDeadband(moisturePct, valleySharePct, haulRadiusKm);
  const activeBasin = BASIN_HOTSPOTS.find((b) => b.id === selectedBasinId) ?? BASIN_HOTSPOTS[0];
  const activeCampus = CAMPUS_HOTSPOTS.find((c) => c.id === selectedCampusId) ?? CAMPUS_HOTSPOTS[0];

  const visibleCampusHotspots = CAMPUS_HOTSPOTS.filter(
    (h) => sealFilter === 'all' || h.seal === sealFilter,
  );

  const renderSubWingBar = (dark: boolean) => (
    <div
      className={`mb-12 flex flex-wrap items-center justify-between gap-4 border-b pb-5 text-xs ${
        dark
          ? 'border-[#FBF9F5]/12 text-[#9A9386]'
          : 'border-[#1A1713]/10 text-[#787166] dark:border-[#FBF9F5]/12 dark:text-[#9A9386]'
      }`}
    >
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        {SPATIAL_SUBWINGS.map((sw) => {
          const active = sw.id === wing;
          return (
            <button
              key={sw.id}
              type="button"
              onClick={() => {
                playDetent('tick');
                onNavigate(`#/${sw.id}`);
              }}
              aria-current={active ? 'page' : undefined}
              className={`inline-flex items-baseline gap-2 py-1 transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? dark
                    ? 'font-semibold text-[#FBF9F5] border-b-2 border-[#5AA27D]'
                    : 'font-semibold text-[#1A1713] border-b-2 border-[#2C4A3B] dark:text-[#FBF9F5] dark:border-[#5AA27D]'
                  : dark
                    ? 'hover:text-[#FBF9F5]'
                    : 'hover:text-[#1A1713] dark:hover:text-[#FBF9F5]'
              }`}
            >
              <span className="font-mono-tabular text-[11px] opacity-75">{sw.code}</span>
              <span>{sw.label}</span>
            </button>
          );
        })}
      </div>
      <span className="font-mono-tabular text-[11px] opacity-70">
        空间纵深展区 · L1 → L3 逐级下钻
      </span>
    </div>
  );

  /* =========================================================================
     PAGE P01 · L1 跨国走廊 — GALLERY WHITE (#F8F7F4)
     ========================================================================= */
  if (wing === 'corridors') {
    return (
      <section
        id="level-L1"
        data-surface="light"
        className={`bg-[#F8F7F4] py-14 text-[#1A1713] transition-colors dark:bg-[#110F0C] dark:text-[#FBF9F5] lg:py-20 ${
          highlightedStation === '#level-L1' || highlightedStation === 'corridors'
            ? 'station-teleported'
            : ''
        }`}
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
          {renderSubWingBar(false)}

          {/* BAND 1: Spacious 34/66 Spread — Narrative & Node Dossier + Monumental Corridor Map */}
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            <div className="min-w-0 lg:col-span-4 space-y-8">
              <div>
                <p className="font-mono-tabular text-xs tracking-[0.2em] text-[#2C4A3B] dark:text-[#8FC7A9]">
                  P01 · 空间纵深 L1 · 跨国走廊
                </p>
                <h1 className="mt-3 font-serif-editorial text-3xl font-semibold tracking-tight sm:text-4xl">
                  江海联运与跨国贸易走廊
                </h1>
                <p className="mt-5 text-sm leading-relaxed text-[#534E46] dark:text-[#C8C1B4]">
                  以九江城西深水港为枢轴，向东直连日本{' '}
                  <TermTooltip termKey="METI">METI 50%/70%</TermTooltip> 长协电厂，向西对标欧盟{' '}
                  <TermTooltip termKey="EUDR">EUDR 2026-12-30</TermTooltip> 与{' '}
                  <TermTooltip termKey="SBP">SBP</TermTooltip>，向南链接东马沙巴高热值{' '}
                  <TermTooltip termKey="PKS">PKS</TermTooltip> 原料腹地。
                </p>
              </div>

              {/* Active Corridor Node Dossier (Calm, spacious single card) */}
              <div className="border-t border-[#1A1713]/15 pt-7 dark:border-[#FBF9F5]/15">
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <span className="font-mono-tabular text-[#787166] dark:text-[#9A9386]">
                    NODE {activeNode.index} · {activeNode.enName}
                  </span>
                  <span
                    className={`font-medium ${
                      activeNode.roleType === 'hub'
                        ? 'text-[#B83B2A] dark:text-[#E05A47]'
                        : activeNode.roleType === 'export'
                          ? 'text-[#2C4A3B] dark:text-[#8FC7A9]'
                          : 'text-[#8C652D] dark:text-[#D8A75E]'
                    }`}
                  >
                    {activeNode.roleLabel}
                  </span>
                </div>
                <h2 className="mt-3 font-serif-editorial text-2xl font-semibold">
                  {activeNode.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#534E46] dark:text-[#C8C1B4]">
                  {activeNode.summary}
                </p>

                <dl className="mt-6 space-y-3 border-y border-[#1A1713]/10 py-4 text-xs dark:border-[#FBF9F5]/10">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#787166] dark:text-[#9A9386]">{activeNode.metricLabel}</dt>
                    <dd className="font-mono-tabular font-semibold">{activeNode.metricValue}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#787166] dark:text-[#9A9386]">合规准入基准</dt>
                    <dd className="text-right font-medium">{activeNode.compliance}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => {
                    playDetent('tick');
                    onInspectNode(activeNode);
                  }}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#2C4A3B] hover:underline dark:text-[#8FC7A9] cursor-pointer"
                >
                  <span>展开该节点完整航线与岗位详档</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* RIGHT 66%: Monumental Canvas Bézier Maritime Corridor Stage */}
            <div className="min-w-0 lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1A1713]/12 pb-3.5 dark:border-[#FBF9F5]/12">
                <div
                  role="group"
                  aria-label="走廊航线视角筛选"
                  className="flex flex-wrap items-center gap-1 text-xs"
                >
                  {(
                    [
                      { id: 'all', label: '全局走廊' },
                      { id: 'export', label: '日欧韩出口流' },
                      { id: 'import', label: '东南亚 PKS 原料' },
                      { id: 'compliance', label: 'METI / EUDR 专线' },
                    ] as const
                  ).map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        playDetent('tick');
                        setPerspective(p.id);
                      }}
                      aria-pressed={perspective === p.id}
                      className={`px-3 py-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                        perspective === p.id
                          ? 'bg-[#1A1713] text-[#FBF9F5] dark:bg-[#FBF9F5] dark:text-[#0D0B08] font-medium'
                          : 'text-[#534E46] hover:bg-[#1A1713]/6 dark:text-[#C8C1B4] dark:hover:bg-[#FBF9F5]/8'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    playDetent('zoom');
                    setMapZoomed((prev) => !prev);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#534E46] hover:text-[#1A1713] dark:text-[#C8C1B4] dark:hover:text-[#FBF9F5] cursor-pointer"
                >
                  {mapZoomed ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
                  <span>{mapZoomed ? '还原全图' : '光学推近'}</span>
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#1A1713]/12 bg-[#161410] dark:border-[#FBF9F5]/14">
                <div
                  className="relative h-full w-full transition-transform duration-700 ease-out"
                  style={{
                    transform: mapZoomed
                      ? `scale(1.38) translate(${(50 - activeNode.x) * 0.45}%, ${(50 - activeNode.y) * 0.45}%)`
                      : 'scale(1)',
                  }}
                >
                  <img
                    src={ASSETS.corridorL1}
                    alt="欧亚与东南亚生物质跨国贸易走廊浮雕洞石沙盘"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover brightness-[0.88] contrast-[1.06]"
                  />

                  <CorridorCanvasOverlay
                    activeNodeId={selectedCorridorId}
                    perspective={perspective}
                  />

                  {CORRIDOR_NODES.map((node) => {
                    const active = node.id === selectedCorridorId;
                    const pinTone =
                      node.roleType === 'hub'
                        ? 'bg-[#B83B2A] text-[#FBF9F5] border-[#FBF9F5]'
                        : node.roleType === 'export'
                          ? 'bg-[#2C4A3B] text-[#FBF9F5] border-[#8FC7A9]'
                          : 'bg-[#8C652D] text-[#FBF9F5] border-[#F4C67A]';

                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => {
                          playDetent('tick');
                          setSelectedCorridorId(node.id);
                        }}
                        aria-pressed={active}
                        aria-label={`${node.index}. ${node.name}`}
                        style={{ left: `${node.x}%`, top: `${node.y}%` }}
                        className={`group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FC7A9] ${
                          active ? 'z-20 scale-110' : 'z-10 hover:scale-105'
                        }`}
                      >
                        <span
                          className={`inline-flex items-center gap-1.5 border px-1.5 py-0.5 shadow-lg sm:px-2.5 sm:py-1 ${pinTone}`}
                        >
                          <span className="font-mono-tabular text-[10px] font-semibold">
                            {node.index}
                          </span>
                          <span className="hidden sm:inline text-[11px] font-medium whitespace-nowrap">
                            {node.shortLabel}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="pointer-events-none absolute bottom-3 left-3 flex flex-wrap items-center gap-4 bg-[#0D0B08]/82 px-3.5 py-2 text-[11px] text-[#DFDBD2] backdrop-blur-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-[2px] w-4 bg-[#8FC7A9]" />
                    <span>清洁能源出口航线（日/欧/韩）</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-[2px] w-4 border-t-2 border-dashed border-[#D8A75E]" />
                    <span>东南亚 PKS 高热原料走廊</span>
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-px bg-[#1A1713]/10 sm:grid-cols-3 lg:grid-cols-6 dark:bg-[#FBF9F5]/12">
                {CORRIDOR_NODES.map((node) => {
                  const active = node.id === selectedCorridorId;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => {
                        playDetent('tick');
                        setSelectedCorridorId(node.id);
                      }}
                      className={`p-3.5 text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#2C4A3B] text-[#FBF9F5]'
                          : 'bg-[#FFFFFF] text-[#1A1713] hover:bg-[#EFECE5] dark:bg-[#171410] dark:text-[#DFDBD2] dark:hover:bg-[#1F1B16]'
                      }`}
                    >
                      <span className="font-mono-tabular text-[10px] opacity-70">{node.index}</span>
                      <p className="mt-1 truncate text-xs font-medium">{node.shortLabel}</p>
                      <p className="mt-1 font-mono-tabular text-[10px] opacity-80 truncate">
                        {node.metricValue}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* BAND 2: Airy Dedicated Compliance Gate Instrument Band (Never Crowds Sidebar) */}
          <div className="mt-20 border-t border-[#1A1713]/12 pt-16 dark:border-[#FBF9F5]/12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="min-w-0 lg:col-span-4 space-y-5">
                <p className="font-mono-tabular text-[11px] tracking-[0.2em] text-[#787166] dark:text-[#9A9386]">
                  COMPLIANCE GATE DIAL · 日欧韩合规闸门仪
                </p>
                <div
                  role="group"
                  aria-label="切换日欧韩合规闸门"
                  className="grid grid-cols-3 border border-[#1A1713]/14 bg-[#FFFFFF] text-xs dark:border-[#FBF9F5]/14 dark:bg-[#171410]"
                >
                  {COMPLIANCE_GATES.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => {
                        playDetent('switch');
                        setActiveGateId(g.id);
                      }}
                      aria-pressed={activeGateId === g.id}
                      className={`py-2.5 text-center font-mono-tabular transition-colors cursor-pointer ${
                        activeGateId === g.id
                          ? 'bg-[#2C4A3B] text-[#FBF9F5] font-medium'
                          : 'text-[#534E46] hover:text-[#1A1713] dark:text-[#B5AEA1] dark:hover:text-[#FBF9F5]'
                      }`}
                    >
                      {g.shortCode}
                    </button>
                  ))}
                </div>
                <div className="flex items-baseline justify-between gap-4 pt-1">
                  <h2 className="font-serif-editorial text-2xl font-semibold">
                    {activeGate.deadlineOrThreshold}
                  </h2>
                  <span className="font-mono-tabular text-lg font-semibold text-[#2C4A3B] dark:text-[#8FC7A9]">
                    {activeGate.shareTarget}
                  </span>
                </div>
              </div>

              <div className="min-w-0 lg:col-span-8 grid gap-6 md:grid-cols-3">
                {activeGate.checks.map((c, idx) => (
                  <div
                    key={c.item}
                    className="border border-[#1A1713]/12 bg-[#FFFFFF] p-6 dark:border-[#FBF9F5]/12 dark:bg-[#171410]"
                  >
                    <span className="font-mono-tabular text-[11px] text-[#787166] dark:text-[#9A9386]">
                      0{idx + 1} · {c.item}
                    </span>
                    <p className="mt-3 font-mono-tabular text-sm font-semibold text-[#2C4A3B] dark:text-[#8FC7A9]">
                      {c.spec}
                    </p>
                    <p className="mt-4 border-t border-[#1A1713]/10 pt-3 text-xs leading-relaxed text-[#534E46] dark:border-[#FBF9F5]/10 dark:text-[#B5AEA1]">
                      核证机制：{c.verification}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* =========================================================================
     PAGE P02 · L2 流域与县域共生网 — DARKROOM OBSIDIAN (#0D0B08)
     ========================================================================= */
  if (wing === 'basin') {
    return (
      <section
        id="level-L2"
        data-surface="dark"
        className={`darkroom-surface bg-[#0D0B08] py-14 text-[#FBF9F5] lg:py-20 ${
          highlightedStation === '#level-L2' || highlightedStation === 'basin'
            ? 'station-teleported'
            : ''
        }`}
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
          {renderSubWingBar(true)}

          {/* BAND 1: Spacious 34/66 Spread — Hydrology Vernier + 10-Hotspot Darkroom Basin Diorama */}
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            <div className="min-w-0 lg:col-span-4 space-y-8">
              <div>
                <p className="font-mono-tabular text-xs tracking-[0.2em] text-[#8FC7A9]">
                  P02 · 空间纵深 L2 · 暗房展厅
                </p>
                <h1 className="mt-3 font-serif-editorial text-3xl font-semibold tracking-tight sm:text-4xl">
                  流域水文与县域峰谷共生
                </h1>
                <p className="mt-4 text-sm leading-relaxed text-[#C8C1B4]">
                  向内扎根九江与鄱阳湖流域 <span className="font-mono-tabular text-[#FBF9F5]">1.38 Mt/yr</span>{' '}
                  生物质潜力：通过 <TermTooltip termKey="B2B2F" darkSurface>B2B2F</TermTooltip>{' '}
                  模式链接 30–40 座防雨收储站与 13 家县域代工厂（395 人就业），动态联动长江枯丰水船期。
                </p>
              </div>

              {/* Yangtze 1–12 Month Hydrology Vernier Instrument */}
              <div className="border border-[#FBF9F5]/14 bg-[#15120E] p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono-tabular text-[11px] tracking-wider text-[#8FC7A9]">
                    <Waves className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>长江九江站 1–12 月水文运价仪</span>
                  </span>
                  <span className="font-mono-tabular text-xs font-semibold text-[#FBF9F5]">
                    {hydro.monthLabel} · {hydro.regime}
                  </span>
                </div>

                <svg
                  viewBox="0 0 320 96"
                  role="img"
                  aria-label="长江九江站1至12月水位与枯丰季曲线"
                  className="mt-5 h-24 w-full"
                >
                  <line x1="12" y1="68" x2="308" y2="68" stroke="rgba(216,167,94,0.28)" strokeDasharray="3 3" />
                  <text x="308" y="64" textAnchor="end" fill="#D8A75E" fontSize="8" fontFamily="IBM Plex Mono">
                    枯水警戒 11.5m
                  </text>
                  <rect x={12 + (8 / 11) * 296 - 6} y="8" width={(2 / 11) * 296 + 12} height="76" fill="rgba(90,162,125,0.12)" />
                  <text x={12 + (9 / 11) * 296} y="18" textAnchor="middle" fill="#8FC7A9" fontSize="8">
                    榨季 9–11月
                  </text>
                  <polyline
                    fill="none"
                    stroke="#8FC7A9"
                    strokeWidth="2"
                    points={HYDRO_MONTHS.map((lvl, i) => {
                      const x = 12 + (i / 11) * 296;
                      const y = 84 - ((lvl - 8) / 13) * 68;
                      return `${x.toFixed(1)},${y.toFixed(1)}`;
                    }).join(' ')}
                  />
                  {(() => {
                    const x = 12 + ((hydro.month - 1) / 11) * 296;
                    const y = 84 - ((hydro.waterLevelM - 8) / 13) * 68;
                    return (
                      <g>
                        <line x1={x} y1="8" x2={x} y2="86" stroke="#FBF9F5" strokeOpacity="0.45" />
                        <circle cx={x} cy={y} r="4.5" fill="#FBF9F5" stroke="#2C4A3B" strokeWidth="2" />
                      </g>
                    );
                  })()}
                </svg>

                <div className="mt-3">
                  <label htmlFor="hydro-month-slider" className="sr-only">
                    拖动选择长江水文月份（1至12月）
                  </label>
                  <input
                    id="hydro-month-slider"
                    type="range"
                    min={1}
                    max={12}
                    step={1}
                    value={hydroMonth}
                    onChange={(e) => {
                      playDetent('tick');
                      setHydroMonth(Number(e.target.value));
                    }}
                    className="museum-slider w-full text-[#8FC7A9]"
                  />
                  <div className="mt-1.5 flex justify-between font-mono-tabular text-[10px] text-[#9A9386]">
                    <span>1月 枯水</span>
                    <span>4月 平水</span>
                    <span>7月 丰水</span>
                    <span>10月 榨季</span>
                    <span>12月</span>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[#FBF9F5]/12 pt-4">
                  <div>
                    <p className="text-[10px] text-[#9A9386]">九江站水位</p>
                    <p className="mt-1 font-mono-tabular text-base font-semibold text-[#FBF9F5]">
                      {hydro.waterLevelM.toFixed(1)} <span className="text-[10px] font-normal text-[#9A9386]">m</span>
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-[#9A9386]">直达最大船型</p>
                    <p className="mt-1 font-mono-tabular text-base font-semibold text-[#8FC7A9]">
                      {(hydro.maxVesselTon / 1000).toFixed(0)}k <span className="text-[10px] font-normal text-[#9A9386]">t</span>
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-[#9A9386]">江运估算运价</p>
                    <p className="mt-1 font-mono-tabular text-base font-semibold text-[#D8A75E]">
                      ¥{hydro.freightYuanPerTon} <span className="text-[10px] font-normal text-[#9A9386]">/t</span>
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#C8C1B4]">{hydro.advisory}</p>
              </div>
            </div>

            {/* RIGHT 66%: Dark-Gallery Basin Diorama (10 Hotspots) + Clean Hotspot Plaque Below */}
            <div className="min-w-0 lg:col-span-8 space-y-5">
              <figure className="relative overflow-hidden border border-[#FBF9F5]/14 bg-[#15120E]">
                <div className="relative aspect-[16/10] w-full">
                  <img
                    src={ASSETS.basinL2}
                    alt="九江地区与长江中下游流域暗房聚光沙盘（含10处县域与沿江交互热区）"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0B08]/70 via-transparent to-[#0D0B08]/25"
                  />

                  {BASIN_HOTSPOTS.map((spot, idx) => {
                    const active = spot.id === selectedBasinId;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => {
                          playDetent('tick');
                          setSelectedBasinId(spot.id);
                        }}
                        aria-pressed={active}
                        aria-label={`${spot.code} ${spot.name}`}
                        style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FC7A9] ${
                          active ? 'z-20 scale-110' : 'z-10 hover:scale-105'
                        }`}
                      >
                        <span
                          className={`inline-flex h-6 w-6 items-center justify-center border font-mono-tabular text-[10px] font-semibold shadow-lg ${
                            active
                              ? 'border-[#FBF9F5] bg-[#5AA27D] text-[#0D0B08]'
                              : spot.group === 'river'
                                ? 'border-[#D8A75E]/80 bg-[#0D0B08]/85 text-[#F4C67A]'
                                : 'border-[#8FC7A9]/75 bg-[#0D0B08]/85 text-[#8FC7A9]'
                          }`}
                        >
                          {idx + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Integrated Active Hotspot Plaque */}
                <figcaption className="flex flex-col gap-3 border-t border-[#FBF9F5]/12 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3 text-xs font-mono-tabular">
                      <span className="text-[#8FC7A9]">{activeBasin.code}</span>
                      <span className="text-[#9A9386]">{activeBasin.radius}</span>
                      <span className="text-[#DFDBD2]">{activeBasin.metric}</span>
                    </div>
                    <h2 className="font-serif-editorial text-lg font-semibold text-[#FBF9F5]">
                      {activeBasin.name}
                    </h2>
                    <p className="text-xs leading-relaxed text-[#C8C1B4] max-w-2xl">
                      {activeBasin.description}
                    </p>
                  </div>

                  {activeBasin.id === 'L2-08' && (
                    <button
                      type="button"
                      onClick={() => {
                        playDetent('zoom');
                        onNavigate('#/campus');
                      }}
                      className="shrink-0 inline-flex items-center gap-1.5 border border-[#8FC7A9]/45 px-4 py-2 text-xs font-medium text-[#8FC7A9] hover:bg-[#5AA27D] hover:text-[#0D0B08] cursor-pointer whitespace-nowrap"
                    >
                      <span>进入 L3 九江主厂</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </figcaption>
              </figure>
            </div>
          </div>

          {/* BAND 2: Spacious Full-Width 24h Peak-Valley Clock & ±5% Deadband Sandbox */}
          <div className="mt-20 border-t border-[#FBF9F5]/12 pt-16">
            <div className="grid gap-10 border border-[#FBF9F5]/14 bg-[#15120E] p-7 sm:p-10 md:grid-cols-12">
              <div className="min-w-0 md:col-span-5 flex flex-col items-center justify-between border-b border-[#FBF9F5]/10 pb-8 md:border-b-0 md:border-r md:pb-0 md:pr-10">
                <div className="w-full flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono-tabular text-xs tracking-wider text-[#8FC7A9]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>13 县域厂 24h 峰谷时钟</span>
                  </span>
                </div>

                <svg
                  viewBox="0 0 200 200"
                  role="img"
                  aria-label="13家县域卫星代工厂24小时谷电错峰排产时钟"
                  className="my-5 h-48 w-48"
                >
                  <circle cx="100" cy="100" r="76" fill="none" stroke="rgba(251,249,245,0.12)" strokeWidth="14" />
                  <circle
                    cx="100"
                    cy="100"
                    r="76"
                    fill="none"
                    stroke="#5AA27D"
                    strokeWidth="14"
                    strokeDasharray={`${(valleySharePct / 100) * 238} 478`}
                    transform="rotate(-90 100 100)"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="76"
                    fill="none"
                    stroke="#B83B2A"
                    strokeWidth="14"
                    strokeDasharray="78 478"
                    transform="rotate(180 100 100)"
                  />
                  {[0, 6, 12, 18].map((hr) => {
                    const angle = ((hr / 24) * 360 - 90) * (Math.PI / 180);
                    const tx = 100 + Math.cos(angle) * 56;
                    const ty = 100 + Math.sin(angle) * 56;
                    return (
                      <text
                        key={hr}
                        x={tx}
                        y={ty + 3}
                        textAnchor="middle"
                        fill="#9A9386"
                        fontSize="9"
                        fontFamily="IBM Plex Mono"
                      >
                        {String(hr).padStart(2, '0')}h
                      </text>
                    );
                  })}
                  <text x="100" y="96" textAnchor="middle" fill="#FBF9F5" fontSize="22" fontWeight="600" fontFamily="IBM Plex Mono">
                    {valleySharePct}%
                  </text>
                  <text x="100" y="114" textAnchor="middle" fill="#8FC7A9" fontSize="9">
                    夜间谷电排班占比
                  </text>
                </svg>

                <div className="flex w-full justify-between text-xs text-[#9A9386]">
                  <span className="text-[#8FC7A9]">■ 00–08h 谷电全速</span>
                  <span className="text-[#E05A47]">■ 18–22h 峰电停磨</span>
                </div>
              </div>

              <div className="min-w-0 md:col-span-7 flex flex-col justify-between space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono-tabular text-xs tracking-wider text-[#DFDBD2]">
                    <SlidersHorizontal className="h-4 w-4 text-[#8FC7A9]" aria-hidden="true" />
                    <span>±5% 三因子成本稳态死区沙盒</span>
                  </span>
                  <span
                    className={`font-mono-tabular text-sm font-semibold ${
                      deadband.marginDeltaPct < -5
                        ? 'text-[#E05A47]'
                        : deadband.inDeadband
                          ? 'text-[#8FC7A9]'
                          : 'text-[#F4C67A]'
                    }`}
                  >
                    {deadband.marginDeltaPct >= 0 ? '+' : ''}
                    {deadband.marginDeltaPct}% · ¥{deadband.unitCostYuan}/t
                  </span>
                </div>

                <div>
                  <div className="relative h-5 w-full bg-[#24201A]">
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 border-x border-[#8FC7A9]/60 bg-[#5AA27D]/20"
                      style={{ left: '29%', width: '42%' }}
                    />
                    <div aria-hidden="true" className="absolute inset-y-0 left-1/2 w-px bg-[#FBF9F5]/40" />
                    <div
                      aria-hidden="true"
                      className={`absolute top-0.5 bottom-0.5 w-1.5 -translate-x-1/2 transition-all duration-150 ${
                        deadband.marginDeltaPct < -5 ? 'bg-[#E05A47]' : 'bg-[#FBF9F5]'
                      }`}
                      style={{
                        left: `${Math.max(4, Math.min(96, 50 + (deadband.marginDeltaPct / 12) * 48))}%`,
                      }}
                    />
                  </div>
                  <div className="mt-1.5 flex justify-between font-mono-tabular text-[10px] text-[#9A9386]">
                    <span>-12%</span>
                    <span className="text-[#8FC7A9]">-5% 死区下限</span>
                    <span>0%</span>
                    <span className="text-[#8FC7A9]">+5%</span>
                    <span>+12%</span>
                  </div>
                </div>

                <div className="space-y-4 text-xs">
                  <div>
                    <div className="flex justify-between">
                      <label htmlFor="db-moisture" className="text-[#C8C1B4]">入厂平均含水率</label>
                      <span className="font-mono-tabular text-[#FBF9F5]">{moisturePct}%</span>
                    </div>
                    <input
                      id="db-moisture"
                      type="range"
                      min={16}
                      max={45}
                      value={moisturePct}
                      onChange={(e) => {
                        playDetent('tick');
                        setMoisturePct(Number(e.target.value));
                      }}
                      className="museum-slider mt-1.5 w-full text-[#8FC7A9]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between">
                      <label htmlFor="db-valley" className="text-[#C8C1B4]">谷电错峰排产占比</label>
                      <span className="font-mono-tabular text-[#FBF9F5]">{valleySharePct}%</span>
                    </div>
                    <input
                      id="db-valley"
                      type="range"
                      min={30}
                      max={90}
                      value={valleySharePct}
                      onChange={(e) => {
                        playDetent('tick');
                        setValleySharePct(Number(e.target.value));
                      }}
                      className="museum-slider mt-1.5 w-full text-[#8FC7A9]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between">
                      <label htmlFor="db-radius" className="text-[#C8C1B4]">县域收储加权运距</label>
                      <span className="font-mono-tabular text-[#FBF9F5]">{haulRadiusKm} km</span>
                    </div>
                    <input
                      id="db-radius"
                      type="range"
                      min={20}
                      max={100}
                      value={haulRadiusKm}
                      onChange={(e) => {
                        playDetent('tick');
                        setHaulRadiusKm(Number(e.target.value));
                      }}
                      className="museum-slider mt-1.5 w-full text-[#8FC7A9]"
                    />
                  </div>
                </div>

                <p className="border-t border-[#FBF9F5]/10 pt-3.5 text-xs leading-relaxed text-[#C8C1B4]">
                  <span className="font-semibold text-[#FBF9F5]">{deadband.statusLabel}：</span>
                  {deadband.guidance}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* =========================================================================
     PAGE P03 · L3 九江核心主厂区 — GALLERY WHITE (#F8F7F4)
     ========================================================================= */
  return (
    <section
      id="level-L3"
      data-surface="light"
      className={`bg-[#F8F7F4] py-14 text-[#1A1713] transition-colors dark:bg-[#110F0C] dark:text-[#FBF9F5] lg:py-20 ${
        highlightedStation === '#level-L3' || highlightedStation === 'campus'
          ? 'station-teleported'
          : ''
      }`}
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
        {renderSubWingBar(false)}

        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* LEFT 34%: Curatorial Narrative + 4-Direction Seal Filter + Active Hotspot */}
          <div className="min-w-0 lg:col-span-4 space-y-7">
            <div>
              <p className="font-mono-tabular text-xs tracking-[0.2em] text-[#2C4A3B] dark:text-[#8FC7A9]">
                P03 · 空间纵深 L3 · 九江核心主厂区
              </p>
              <h1 className="mt-3 font-serif-editorial text-3xl font-semibold tracking-tight sm:text-4xl">
                无极光学拉幕与九区六岛总图
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#534E46] dark:text-[#C8C1B4]">
                直接拖拽右侧画幅或拉幕滑轨，在「九江主厂区建筑微缩沙盘」与「STE 工程平面蓝图及{' '}
                <TermTooltip termKey="GB15577">GB 15577 防爆红线</TermTooltip>
                图层」间自由透视，点击图面 15 处热区直达工艺详档。
              </p>
            </div>

            <div className="space-y-3">
              <p className="font-mono-tabular text-[11px] tracking-wider text-[#787166] dark:text-[#9A9386]">
                四向功能印章滤镜 · 9 微区 + 6 韧性岛
              </p>
              <div
                role="group"
                aria-label="主厂区四向印章筛选"
                className="flex flex-wrap gap-1.5 text-xs"
              >
                {(
                  [
                    { id: 'all', label: '全图 (15)' },
                    { id: 'raw', label: '原料接卸' },
                    { id: 'convert', label: '转化成型' },
                    { id: 'thermal', label: '炭汽联产' },
                    { id: 'resilience', label: '韧性公用' },
                  ] as const
                ).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      playDetent('tick');
                      setSealFilter(s.id);
                    }}
                    aria-pressed={sealFilter === s.id}
                    className={`border px-3 py-1.5 transition-colors cursor-pointer ${
                      sealFilter === s.id
                        ? 'border-[#2C4A3B] bg-[#2C4A3B] text-[#FBF9F5] font-medium'
                        : 'border-[#1A1713]/14 bg-[#FFFFFF] text-[#534E46] hover:border-[#2C4A3B] dark:border-[#FBF9F5]/14 dark:bg-[#171410] dark:text-[#C8C1B4]'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  playDetent('switch');
                  setShowExplosionOverlay((prev) => !prev);
                }}
                aria-pressed={showExplosionOverlay}
                className={`flex w-full items-center justify-between border px-4 py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                  showExplosionOverlay
                    ? 'border-[#B83B2A] bg-[#B83B2A]/8 text-[#B83B2A] dark:border-[#E05A47] dark:bg-[#E05A47]/12 dark:text-[#E05A47]'
                    : 'border-[#1A1713]/14 bg-[#FFFFFF] text-[#534E46] dark:border-[#FBF9F5]/14 dark:bg-[#171410] dark:text-[#C8C1B4]'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                  <span>GB 15577 粉尘防爆红线图层</span>
                </span>
                <span className="font-mono-tabular">
                  {showExplosionOverlay ? '已叠加 (8处)' : '已隐藏'}
                </span>
              </button>
            </div>

            <div className="border border-[#1A1713]/12 bg-[#FFFFFF] p-6 dark:border-[#FBF9F5]/12 dark:bg-[#171410]">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono-tabular text-[#2C4A3B] dark:text-[#8FC7A9]">
                  {activeCampus.code} · {activeCampus.kind === 'microzone' ? '工艺微区' : '公用韧性岛'}
                </span>
                <span className="text-[#787166] dark:text-[#9A9386]">{activeCampus.sealLabel}</span>
              </div>
              <h2 className="mt-2.5 font-serif-editorial text-xl font-semibold">
                {activeCampus.name}
              </h2>
              <p className="mt-1.5 font-mono-tabular text-xs font-medium text-[#2C4A3B] dark:text-[#8FC7A9]">
                {activeCampus.highlight}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#534E46] dark:text-[#C8C1B4]">
                {activeCampus.summary}
              </p>

              {activeCampus.isExplosionRedline && activeCampus.redlineSpec && (
                <p className="mt-4 border-t border-[#B83B2A]/25 pt-3 text-xs font-medium text-[#B83B2A] dark:text-[#E05A47]">
                  防爆红线联锁：{activeCampus.redlineSpec}
                </p>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#1A1713]/10 pt-4 dark:border-[#FBF9F5]/10">
                <span className="text-xs text-[#787166] dark:text-[#9A9386]">直达工艺单元：</span>
                {activeCampus.units.map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => {
                      playDetent('tick');
                      onSelectUnit(u);
                    }}
                    className="border border-[#2C4A3B]/35 px-2.5 py-1 font-mono-tabular text-xs font-medium text-[#2C4A3B] hover:bg-[#2C4A3B] hover:text-[#FBF9F5] dark:border-[#8FC7A9]/40 dark:text-[#8FC7A9] cursor-pointer"
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT 66%: Infinite Optical Curtain Comparator */}
          <div className="min-w-0 lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#534E46] dark:text-[#C8C1B4]">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Layers className="h-3.5 w-3.5 text-[#2C4A3B] dark:text-[#8FC7A9]" aria-hidden="true" />
                <span>直接拖拽画幅或滑轨透视：左 · 洞石建筑沙盘 ⇄ 右 · STE 工程蓝图与防爆分区</span>
              </span>
              <span className="font-mono-tabular">透视比例 {curtainPct}%</span>
            </div>

            <div
              data-testid="optical-curtain-stage"
              onPointerDown={(e) => {
                if ((e.target as HTMLElement).closest('button')) return;
                e.currentTarget.setPointerCapture(e.pointerId);
                setIsDraggingCurtain(true);
                updateCurtainFromClientX(e.clientX, e.currentTarget.getBoundingClientRect());
              }}
              onPointerMove={(e) => {
                if (!isDraggingCurtain) return;
                updateCurtainFromClientX(e.clientX, e.currentTarget.getBoundingClientRect());
              }}
              onPointerUp={(e) => {
                if (!isDraggingCurtain) return;
                if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                  e.currentTarget.releasePointerCapture(e.pointerId);
                }
                setIsDraggingCurtain(false);
                playDetent('tick');
              }}
              onPointerCancel={() => setIsDraggingCurtain(false)}
              className={`relative aspect-[16/10] w-full select-none overflow-hidden border border-[#1A1713]/15 bg-[#121D17] touch-none dark:border-[#FBF9F5]/15 ${
                isDraggingCurtain ? 'cursor-grabbing' : 'cursor-ew-resize'
              }`}
            >
              <div className="absolute inset-0 bg-[#101C16]">
                <svg
                  viewBox="0 0 1000 625"
                  className="h-full w-full"
                  role="img"
                  aria-label="九江主厂区STE松绿工程总图与GB 15577防爆蓝图"
                >
                  <defs>
                    <pattern id="bp-grid" width="25" height="25" patternUnits="userSpaceOnUse">
                      <path
                        d="M 25 0 L 0 0 0 25"
                        fill="none"
                        stroke="rgba(143,199,169,0.11)"
                        strokeWidth="0.7"
                      />
                    </pattern>
                  </defs>
                  <rect width="1000" height="625" fill="url(#bp-grid)" />

                  <path
                    d="M 0 105 Q 320 72 640 120 T 1000 95 L 1000 0 L 0 0 Z"
                    fill="rgba(75,139,113,0.18)"
                    stroke="#5AA27D"
                    strokeWidth="1.2"
                  />
                  <text x="976" y="64" textAnchor="end" fill="#8FC7A9" fontSize="13" fontFamily="IBM Plex Mono">
                    YANGTZE DEEP-WATER BERTH (5k–10k t)
                  </text>

                  <rect x="175" y="245" width="165" height="125" fill="rgba(90,162,125,0.12)" stroke="#8FC7A9" strokeWidth="1.5" />
                  <line x1="257" y1="245" x2="257" y2="370" stroke="#8FC7A9" strokeDasharray="4 3" />
                  <text x="184" y="264" fill="#8FC7A9" fontSize="11" fontFamily="IBM Plex Mono">Z02 DOUBLE-ARCH SHED</text>

                  <rect x="395" y="235" width="170" height="110" fill="rgba(90,162,125,0.16)" stroke="#8FC7A9" strokeWidth="1.5" />
                  <text x="405" y="255" fill="#FBF9F5" fontSize="11" fontFamily="IBM Plex Mono">Z04 PELLET HALL 112.9k t</text>

                  <rect x="510" y="385" width="155" height="90" fill="rgba(216,167,94,0.12)" stroke="#D8A75E" strokeWidth="1.5" />
                  <text x="520" y="405" fill="#F4C67A" fontSize="11" fontFamily="IBM Plex Mono">Z06 5-EFFECT MVR 71°Bx</text>

                  <rect x="590" y="205" width="215" height="135" fill="rgba(90,162,125,0.12)" stroke="#8FC7A9" strokeWidth="1.5" />
                  <text x="600" y="225" fill="#8FC7A9" fontSize="11" fontFamily="IBM Plex Mono">Z07/Z08 PYROLYSIS + AC</text>

                  <rect x="645" y="132" width="105" height="58" fill="rgba(224,90,71,0.12)" stroke="#E05A47" strokeWidth="1.2" />
                  <text x="652" y="152" fill="#FBF9F5" fontSize="10" fontFamily="IBM Plex Mono">I01 35 t/h CFB</text>

                  <path d="M 565 260 L 840 150 L 840 90" fill="none" stroke="#8FC7A9" strokeWidth="2.5" strokeDasharray="6 4" />

                  {showExplosionOverlay &&
                    CAMPUS_HOTSPOTS.filter((h) => h.isExplosionRedline).map((h) => (
                      <g key={`bp-exp-${h.id}`}>
                        <circle
                          cx={(h.x / 100) * 1000}
                          cy={(h.y / 100) * 625}
                          r="36"
                          fill="rgba(224,90,71,0.14)"
                          stroke="#E05A47"
                          strokeWidth="1.2"
                          strokeDasharray="4 3"
                        />
                      </g>
                    ))}

                  <text x="24" y="602" fill="#8FC7A9" fontSize="11" fontFamily="IBM Plex Mono">
                    STE ARCHITECTURAL SCHEMATIC · SCALE 1:1500 · GB 15577 EXPLOSION ISOLATION OVERLAY
                  </text>
                </svg>
              </div>

              <div
                className="pointer-events-none absolute inset-0"
                style={{ clipPath: `inset(0 ${100 - curtainPct}% 0 0)` }}
              >
                <img
                  src={ASSETS.heroCampus}
                  alt="九江核心主厂区洞石底座微缩建筑沙盘"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                {showExplosionOverlay && (
                  <svg viewBox="0 0 1000 625" className="absolute inset-0 h-full w-full">
                    {CAMPUS_HOTSPOTS.filter((h) => h.isExplosionRedline).map((h) => (
                      <circle
                        key={`dio-exp-${h.id}`}
                        cx={(h.x / 100) * 1000}
                        cy={(h.y / 100) * 625}
                        r="30"
                        fill="rgba(184,59,42,0.18)"
                        stroke="#E05A47"
                        strokeWidth="1.6"
                        strokeDasharray="4 3"
                      />
                    ))}
                  </svg>
                )}
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-[#FBF9F5] shadow-[0_0_12px_rgba(0,0,0,0.65)]"
                style={{ left: `${curtainPct}%` }}
              >
                <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-[#FBF9F5] bg-[#12100C]/90 font-mono-tabular text-[11px] text-[#FBF9F5] shadow-lg">
                  ⇄
                </div>
              </div>

              {visibleCampusHotspots.map((spot) => {
                const active = spot.id === selectedCampusId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => {
                      playDetent('tick');
                      setSelectedCampusId(spot.id);
                    }}
                    aria-pressed={active}
                    aria-label={`${spot.code} ${spot.name}`}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    className={`absolute z-30 -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FC7A9] ${
                      active ? 'scale-115' : 'hover:scale-105'
                    }`}
                  >
                    <span
                      className={`inline-flex items-center px-1.5 py-0.5 font-mono-tabular text-[10px] font-semibold border shadow-md ${
                        active
                          ? 'border-[#FBF9F5] bg-[#2C4A3B] text-[#FBF9F5]'
                          : spot.isExplosionRedline && showExplosionOverlay
                            ? 'border-[#E05A47] bg-[#0D0B08]/88 text-[#FBF9F5]'
                            : 'border-[#8FC7A9]/75 bg-[#0D0B08]/82 text-[#DFDBD2]'
                      }`}
                    >
                      {spot.code}
                    </span>
                  </button>
                );
              })}

              <div className="pointer-events-none absolute top-3 left-3 z-20 bg-[#0D0B08]/78 px-2.5 py-1 text-[10px] tracking-wider text-[#FBF9F5]">
                洞石微缩实景沙盘
              </div>
              <div className="pointer-events-none absolute top-3 right-3 z-20 bg-[#101C16]/90 px-2.5 py-1 text-[10px] tracking-wider text-[#8FC7A9]">
                STE 工程蓝图 · GB 15577
              </div>
            </div>

            <div className="flex items-center gap-4 border border-[#1A1713]/12 bg-[#FFFFFF] px-5 py-3.5 dark:border-[#FBF9F5]/12 dark:bg-[#171410]">
              <label
                htmlFor="optical-curtain-slider"
                className="text-xs font-medium text-[#534E46] dark:text-[#C8C1B4] whitespace-nowrap"
              >
                光学拉幕微调
              </label>
              <input
                id="optical-curtain-slider"
                type="range"
                min={8}
                max={92}
                value={curtainPct}
                onChange={(e) => setCurtainPct(Number(e.target.value))}
                className="museum-slider flex-1 text-[#2C4A3B] dark:text-[#8FC7A9]"
              />
              <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-mono-tabular">
                <button
                  type="button"
                  onClick={() => {
                    playDetent('tick');
                    setCurtainPct(88);
                  }}
                  className="px-2 py-0.5 hover:text-[#2C4A3B] dark:hover:text-[#8FC7A9] cursor-pointer"
                >
                  全实景
                </button>
                <span className="opacity-30">/</span>
                <button
                  type="button"
                  onClick={() => {
                    playDetent('tick');
                    setCurtainPct(50);
                  }}
                  className="px-2 py-0.5 hover:text-[#2C4A3B] dark:hover:text-[#8FC7A9] cursor-pointer"
                >
                  对半
                </button>
                <span className="opacity-30">/</span>
                <button
                  type="button"
                  onClick={() => {
                    playDetent('tick');
                    setCurtainPct(12);
                  }}
                  className="px-2 py-0.5 hover:text-[#2C4A3B] dark:hover:text-[#8FC7A9] cursor-pointer"
                >
                  全蓝图
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
