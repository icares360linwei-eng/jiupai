import React, { useState } from 'react';
import { ArrowUpRight, Flame, Droplets, Gauge, Power } from 'lucide-react';
import { PROCESS_UNITS, SPECIMEN_ITEMS, type ProcessUnit, type SpecimenItem } from '../data/jiupaiData';
import {
  simulateG0bStage,
  simulatePyrolysis,
  simulateBoiler,
  simulateMvr,
} from '../utils/monographLogic';
import { TermTooltip } from './TermTooltip';
import { playDetent } from '../utils/soundEngine';

interface ProcessStageGatesSectionProps {
  highlightedStation: string | null;
  onInspectUnit: (unit: ProcessUnit) => void;
  onInspectSpecimen: (specimen: SpecimenItem) => void;
  onNavigate: (anchor: string) => void;
}

export const ProcessStageGatesSection: React.FC<ProcessStageGatesSectionProps> = ({
  highlightedStation,
  onInspectUnit,
  onInspectSpecimen,
  onNavigate,
}) => {
  const [g0bEnabled, setG0bEnabled] = useState<boolean>(true);
  const [activePhase, setActivePhase] = useState<'all' | 'A' | 'B' | 'C'>('all');
  const [activeLab, setActiveLab] = useState<'U05' | 'U04A' | 'U11'>('U05');

  // Physics Micro-Lab Sliders
  const [pyroMoisture, setPyroMoisture] = useState<number>(12);
  const [mvrBrix, setMvrBrix] = useState<number>(71);
  const [mvrHours, setMvrHours] = useState<number>(64);
  const [boilerSteam, setBoilerSteam] = useState<number>(30);

  const g0b = simulateG0bStage(g0bEnabled);
  const pyro = simulatePyrolysis(pyroMoisture);
  const mvr = simulateMvr(mvrBrix, mvrHours);
  const boiler = simulateBoiler(boilerSteam);

  const visibleUnits = PROCESS_UNITS.filter((u) => {
    if (activePhase === 'all') return true;
    return u.phase === activePhase;
  });

  const handleOpenSpecimenById = (specimenId: string) => {
    const found = SPECIMEN_ITEMS.find((s) => s.id === specimenId);
    if (found) {
      playDetent('zoom');
      onInspectSpecimen(found);
    }
  };

  return (
    <section
      id="process"
      data-surface="dark"
      className={`darkroom-surface bg-[#0D0B08] py-14 text-[#FBF9F5] lg:py-20 ${
        highlightedStation === '#process' || highlightedStation === 'process'
          ? 'station-teleported'
          : ''
      }`}
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14 space-y-20">
        {/* Quiet Engineering Wing Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#FBF9F5]/12 pb-5 text-xs text-[#9A9386]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {[
              { id: '#/campus', code: 'P03 · L3', label: '九江主厂拉幕', active: false },
              { id: '#/process', code: 'P04 · L4', label: '工艺长卷与实验台', active: true },
              { id: '#/flow', code: 'P05 · L4', label: '全厂五流耦合拓扑', active: false },
            ].map((sw) => (
              <button
                key={sw.id}
                type="button"
                onClick={() => {
                  playDetent('tick');
                  onNavigate(sw.id);
                }}
                aria-current={sw.active ? 'page' : undefined}
                className={`inline-flex items-baseline gap-2 py-1 transition-colors cursor-pointer whitespace-nowrap ${
                  sw.active
                    ? 'border-b-2 border-[#5AA27D] font-semibold text-[#FBF9F5]'
                    : 'hover:text-[#FBF9F5]'
                }`}
              >
                <span className="font-mono-tabular text-[11px] opacity-75">{sw.code}</span>
                <span>{sw.label}</span>
              </button>
            ))}
          </div>
          <span className="font-mono-tabular text-[11px] opacity-70">工程核心展区 · L3 → L4</span>
        </div>

        {/* TOP 34/66 SPREAD: G0b Mechanical Stop-Loss Switch + Phased Capacity Step Chart */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* LEFT 34%: Curatorial Narrative + Physical G0b Mechanical Toggle Switch */}
          <div className="min-w-0 lg:col-span-4 space-y-8">
            <div>
              <p className="font-mono-tabular text-xs tracking-[0.2em] text-[#8FC7A9]">
                P04 · 空间纵深 L4 · 工艺长卷与阶段门
              </p>
              <h1 className="mt-3 font-serif-editorial text-3xl font-semibold tracking-tight sm:text-4xl">
                12 道阶段门与物理方程实验台
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#C8C1B4]">
                全厂 21 个工艺单元依 <TermTooltip termKey="G0a-G4" darkSurface>G0a–G4 阶段门</TermTooltip>{' '}
                分期放行。亲手拨动下方 <span className="font-mono-tabular text-[#FBF9F5]">G0b</span>{' '}
                机械止损开关，实测甜高粱榨季 22 人专班与{' '}
                <TermTooltip termKey="71Bx" darkSurface>71°Bx</TermTooltip> 糖浆线的刚性止损切换。
              </p>
            </div>

            {/* Tactile Mechanical Toggle Switch: G0b Stop-Loss */}
            <div className="border border-[#FBF9F5]/16 bg-[#15120E] p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono-tabular text-[11px] tracking-wider text-[#D8A75E]">
                    STAGE GATE G0b · 机械止损开关
                  </p>
                  <p className="mt-1 font-serif-editorial text-lg font-semibold text-[#FBF9F5]">
                    甜高粱 22 人榨季专班
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={g0bEnabled}
                  aria-label="切换 G0b 甜高粱 22 季节工止损机械开关"
                  onClick={() => {
                    playDetent('switch');
                    setG0bEnabled((prev) => !prev);
                  }}
                  className={`relative inline-flex h-12 w-24 items-center border p-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8FC7A9] ${
                    g0bEnabled
                      ? 'border-[#5AA27D] bg-[#2C4A3B]/45'
                      : 'border-[#E05A47]/60 bg-[#2A1715]'
                  }`}
                >
                  <span
                    className={`flex h-9 w-10 items-center justify-center border font-mono-tabular text-[10px] font-semibold shadow-md transition-transform duration-200 ${
                      g0bEnabled
                        ? 'translate-x-11 border-[#8FC7A9] bg-[#5AA27D] text-[#0D0B08]'
                        : 'translate-x-0 border-[#E05A47] bg-[#B83B2A] text-[#FBF9F5]'
                    }`}
                  >
                    <Power className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[#C8C1B4]">
                {g0b.operatingModeLabel}
              </p>

              {/* Live G0b Impact Metrics */}
              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#FBF9F5]/12 pt-3">
                <div>
                  <p className="text-[10px] text-[#9A9386]">71°Bx 糖浆</p>
                  <p
                    data-testid="g0b-syrup-output"
                    className="mt-0.5 font-mono-tabular text-sm font-semibold text-[#FBF9F5]"
                  >
                    {g0b.syrupOutputTons.toLocaleString()} <span className="text-[10px] text-[#9A9386]">t</span>
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-[#9A9386]">主园区定编</p>
                  <p
                    data-testid="g0b-campus-headcount"
                    className="mt-0.5 font-mono-tabular text-sm font-semibold text-[#8FC7A9]"
                  >
                    {g0b.campusHeadcount} <span className="text-[10px] text-[#9A9386]">人</span>
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-[#9A9386]">总编制</p>
                  <p className="mt-0.5 font-mono-tabular text-sm font-semibold text-[#D8A75E]">
                    {g0b.totalHeadcount} <span className="text-[10px] text-[#9A9386]">人</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Phased Capacity Step Visualization */}
            <div className="border border-[#FBF9F5]/12 bg-[#15120E] p-4 space-y-3">
              <p className="font-mono-tabular text-[11px] tracking-wider text-[#9A9386]">
                分期产能叠加阶梯（湿基 / 衍生产出）
              </p>
              <div className="space-y-2.5 text-xs">
                <div>
                  <div className="flex justify-between font-mono-tabular">
                    <span className="text-[#DFDBD2]">Phase A · 一期湿基闭环</span>
                    <span className="text-[#8FC7A9]">191,693.4 t/yr</span>
                  </div>
                  <div className="mt-1 h-2 w-full bg-[#24201A]">
                    <div className="h-full bg-[#2C4A3B]" style={{ width: '78%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between font-mono-tabular">
                    <span className="text-[#DFDBD2]">Phase A+ · 含二期颗粒扩容</span>
                    <span className="text-[#8FC7A9]">212,048.4 t/yr</span>
                  </div>
                  <div className="mt-1 h-2 w-full bg-[#24201A]">
                    <div className="h-full bg-[#5AA27D]" style={{ width: '88%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between font-mono-tabular">
                    <span className="text-[#DFDBD2]">G0b · 甜高粱鲜秆压榨</span>
                    <span className={g0bEnabled ? 'text-[#F4C67A]' : 'text-[#787166]'}>
                      {g0b.freshStalkTons.toLocaleString()} t/yr
                    </span>
                  </div>
                  <div className="mt-1 h-2 w-full bg-[#24201A]">
                    <div
                      className="h-full bg-[#B88B4A] transition-all duration-300"
                      style={{ width: g0bEnabled ? '100%' : '0%' }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT 66%: T04 L4 Interactive Cross-Section + Unit Physics Micro-Lab */}
          <div className="min-w-0 lg:col-span-8 border border-[#FBF9F5]/14 bg-[#15120E]">
            {/* Lab Switcher Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#FBF9F5]/12 px-5 py-4">
              <div>
                <p className="font-mono-tabular text-[11px] tracking-wider text-[#8FC7A9]">
                  T04 · L4 车间剖切热区与物理方程微型实验器
                </p>
                <p className="mt-0.5 text-xs text-[#9A9386]">
                  调节工艺变量实时计算热力学与排放指标；点击剖切图热区直达 L5 装备标本
                </p>
              </div>
              <div
                role="tablist"
                aria-label="选择 L4 物理方程实验单元"
                className="flex flex-wrap border border-[#FBF9F5]/14 text-xs"
              >
                {(
                  [
                    { id: 'U05', label: 'U05 连续热解', icon: Flame },
                    { id: 'U04A', label: 'U04A 五效MVR', icon: Droplets },
                    { id: 'U11', label: 'U11 35t/h锅炉', icon: Gauge },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  const active = activeLab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        playDetent('switch');
                        setActiveLab(tab.id);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 font-mono-tabular transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#2C4A3B] text-[#FBF9F5] font-medium'
                          : 'text-[#B5AEA1] hover:text-[#FBF9F5]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive L4 Architectural Cutaway Diagram + Live Equation Controls */}
            <div className="grid gap-6 p-5 lg:grid-cols-12">
              {/* Cutaway Schematic with Clickable L5 Hotspots */}
              <div className="min-w-0 lg:col-span-7 relative border border-[#FBF9F5]/10 bg-[#0F1813] p-4">
                {activeLab === 'U05' && (
                  <>
                    <svg viewBox="0 0 460 250" className="w-full h-auto" role="img" aria-label="U05 连续回转热解与二燃室剖切示意图">
                      <defs>
                        <pattern id="u05-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(143,199,169,0.08)" strokeWidth="0.6" />
                        </pattern>
                      </defs>
                      <rect width="460" height="250" fill="url(#u05-grid)" />
                      {/* Feed Hopper */}
                      <polygon points="34,75 88,75 74,118 48,118" fill="rgba(143,199,169,0.16)" stroke="#8FC7A9" strokeWidth="1.5" />
                      <text x="61" y="64" textAnchor="middle" fill="#DFDBD2" fontSize="10" fontFamily="IBM Plex Mono">干料含水 {pyroMoisture}%</text>
                      {/* Rotary Pyrolysis Drum */}
                      <rect x="78" y="102" width="185" height="58" fill="rgba(44,74,59,0.38)" stroke="#8FC7A9" strokeWidth="1.8" />
                      <line x1="92" y1="131" x2="248" y2="131" stroke="#5AA27D" strokeDasharray="6 4" />
                      <text x="170" y="126" textAnchor="middle" fill="#FBF9F5" fontSize="11" fontFamily="IBM Plex Mono">500–620℃ 连续回转热解炉</text>
                      <text x="170" y="146" textAnchor="middle" fill="#8FC7A9" fontSize="10" fontFamily="IBM Plex Mono">炭产率 {pyro.biocharYieldPct}%</text>
                      {/* Secondary Combustion Chamber */}
                      <rect x="295" y="42" width="120" height="148" fill="rgba(224,90,71,0.15)" stroke="#E05A47" strokeWidth="1.8" />
                      <text x="355" y="72" textAnchor="middle" fill="#FBF9F5" fontSize="11" fontFamily="IBM Plex Mono">二燃室直燃</text>
                      <text x="355" y="96" textAnchor="middle" fill="#F4C67A" fontSize="15" fontWeight="600" fontFamily="IBM Plex Mono">{pyro.secondChamberTempC}℃</text>
                      <text x="355" y="116" textAnchor="middle" fill="#E05A47" fontSize="9.5" fontFamily="IBM Plex Mono">停留 ≥ 2.0 s · 零焦油</text>
                      <text x="355" y="168" textAnchor="middle" fill="#DFDBD2" fontSize="9.5" fontFamily="IBM Plex Mono">合成气 {pyro.syngasLhvMj} MJ/Nm³</text>
                      {/* Gas duct */}
                      <path d="M 263 118 L 295 118" stroke="#F4C67A" strokeWidth="2.5" />
                      {/* Biochar outlet */}
                      <path d="M 218 160 L 218 214 L 310 214" fill="none" stroke="#8FC7A9" strokeWidth="2" />
                      <text x="265" y="232" textAnchor="middle" fill="#8FC7A9" fontSize="10" fontFamily="IBM Plex Mono">原生生物炭 → U06A 物理活化</text>
                    </svg>
                    {/* Clickable L4 -> L5 Specimen Hotspots */}
                    <button
                      type="button"
                      onClick={() => handleOpenSpecimenById('SP-08')}
                      className="absolute top-[42%] left-[34%] border border-[#8FC7A9] bg-[#0D0B08]/90 px-2 py-0.5 font-mono-tabular text-[10px] text-[#8FC7A9] hover:bg-[#5AA27D] hover:text-[#0D0B08] cursor-pointer"
                    >
                      EQP_00141 热解炉 ↗
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenSpecimenById('SP-06')}
                      className="absolute bottom-3 right-3 border border-[#D8A75E] bg-[#0D0B08]/90 px-2 py-0.5 font-mono-tabular text-[10px] text-[#F4C67A] hover:bg-[#D8A75E] hover:text-[#0D0B08] cursor-pointer"
                    >
                      PROD_05 活性炭 ↗
                    </button>
                  </>
                )}

                {activeLab === 'U04A' && (
                  <>
                    <svg viewBox="0 0 460 250" className="w-full h-auto" role="img" aria-label="U04A 五效 MVR 洁净浓缩糖浆剖切示意图">
                      <rect width="460" height="250" fill="#0F1813" />
                      {[0, 1, 2, 3, 4].map((idx) => (
                        <g key={idx}>
                          <rect
                            x={28 + idx * 62}
                            y={52}
                            width="44"
                            height="126"
                            fill={idx === 4 ? 'rgba(216,167,94,0.22)' : 'rgba(90,162,125,0.14)'}
                            stroke={idx === 4 ? '#F4C67A' : '#8FC7A9'}
                            strokeWidth="1.4"
                          />
                          <text x={50 + idx * 62} y={42} textAnchor="middle" fill="#DFDBD2" fontSize="9.5" fontFamily="IBM Plex Mono">
                            {idx + 1}效
                          </text>
                          <text x={50 + idx * 62} y={120} textAnchor="middle" fill="#8FC7A9" fontSize="9" fontFamily="IBM Plex Mono">
                            {Math.round(15 + ((mvrBrix - 15) * (idx + 1)) / 5)}°Bx
                          </text>
                        </g>
                      ))}
                      {/* MVR Compressor */}
                      <circle cx="388" cy="115" r="36" fill="rgba(44,74,59,0.45)" stroke="#8FC7A9" strokeWidth="1.8" />
                      <text x="388" y="112" textAnchor="middle" fill="#FBF9F5" fontSize="11" fontFamily="IBM Plex Mono">MVR</text>
                      <text x="388" y="128" textAnchor="middle" fill="#8FC7A9" fontSize="9.5" fontFamily="IBM Plex Mono">二次蒸汽压缩</text>
                      <text x="230" y="216" textAnchor="middle" fill={mvr.needsCip ? '#E05A47' : '#8FC7A9'} fontSize="10.5" fontFamily="IBM Plex Mono">
                        连续运行 {mvrHours}h · 换热结垢指数 {mvr.foulingIndexPct}% · 目标 {mvrBrix}°Bx
                      </text>
                    </svg>
                    <button
                      type="button"
                      onClick={() => handleOpenSpecimenById('SP-05')}
                      className="absolute bottom-3 right-3 border border-[#D8A75E] bg-[#0D0B08]/90 px-2 py-0.5 font-mono-tabular text-[10px] text-[#F4C67A] hover:bg-[#D8A75E] hover:text-[#0D0B08] cursor-pointer"
                    >
                      PROD_04 71°Bx 糖浆 ↗
                    </button>
                  </>
                )}

                {activeLab === 'U11' && (
                  <>
                    <svg viewBox="0 0 460 250" className="w-full h-auto" role="img" aria-label="U11 35 t/h 1.6 MPa 生物质循环流化床锅炉剖切示意图">
                      <rect width="460" height="250" fill="#0F1813" />
                      {/* CFB Furnace */}
                      <rect x="44" y="42" width="128" height="156" fill="rgba(224,90,71,0.14)" stroke="#E05A47" strokeWidth="1.8" />
                      <text x="108" y="80" textAnchor="middle" fill="#FBF9F5" fontSize="11" fontFamily="IBM Plex Mono">循环流化床炉膛</text>
                      <text x="108" y="112" textAnchor="middle" fill="#F4C67A" fontSize="18" fontWeight="600" fontFamily="IBM Plex Mono">
                        {boiler.steamLoadTph} t/h
                      </text>
                      <text x="108" y="134" textAnchor="middle" fill="#DFDBD2" fontSize="10" fontFamily="IBM Plex Mono">1.6 MPa 过热蒸汽</text>
                      <text x="108" y="176" textAnchor="middle" fill="#8FC7A9" fontSize="9.5" fontFamily="IBM Plex Mono">热效率 {boiler.boilerEffPct}%</text>

                      {/* Cyclone + SNCR + Baghouse */}
                      <rect x="206" y="64" width="96" height="122" fill="rgba(90,162,125,0.14)" stroke="#8FC7A9" strokeWidth="1.5" />
                      <text x="254" y="102" textAnchor="middle" fill="#FBF9F5" fontSize="10.5" fontFamily="IBM Plex Mono">SNCR + 布袋除尘</text>
                      <text x="254" y="128" textAnchor="middle" fill="#8FC7A9" fontSize="10" fontFamily="IBM Plex Mono">PM {boiler.pmMgNm3} ≤10</text>
                      <text x="254" y="146" textAnchor="middle" fill="#8FC7A9" fontSize="10" fontFamily="IBM Plex Mono">NOx {boiler.noxMgNm3} ≤50</text>

                      {/* Stack + Steam Header */}
                      <rect x="336" y="42" width="84" height="156" fill="rgba(44,74,59,0.25)" stroke="#8FC7A9" strokeWidth="1.4" />
                      <text x="378" y="88" textAnchor="middle" fill="#FBF9F5" fontSize="10" fontFamily="IBM Plex Mono">纯供热稳态</text>
                      <text x="378" y="114" textAnchor="middle" fill="#9A9386" fontSize="9.5" fontFamily="IBM Plex Mono">汽轮机配置：</text>
                      <text x="378" y="130" textAnchor="middle" fill="#DFDBD2" fontSize="9.5" fontFamily="IBM Plex Mono">一期未配</text>
                      <text x="378" y="146" textAnchor="middle" fill="#8FC7A9" fontSize="9.5" fontFamily="IBM Plex Mono">二期预留背压</text>

                      <path d="M 172 115 L 206 115 M 302 115 L 336 115" stroke="#8FC7A9" strokeWidth="2" />
                    </svg>
                    <button
                      type="button"
                      onClick={() => handleOpenSpecimenById('SP-07')}
                      className="absolute bottom-3 right-3 border border-[#8FC7A9] bg-[#0D0B08]/90 px-2 py-0.5 font-mono-tabular text-[10px] text-[#8FC7A9] hover:bg-[#5AA27D] hover:text-[#0D0B08] cursor-pointer"
                    >
                      PROD_08 1.6 MPa 蒸汽 ↗
                    </button>
                  </>
                )}
              </div>

              {/* Right Equation Sliders & Live Engineering Readouts */}
              <div className="min-w-0 lg:col-span-5 flex flex-col justify-between space-y-4">
                {activeLab === 'U05' && (
                  <>
                    <div className="space-y-3">
                      <p className="font-mono-tabular text-xs text-[#8FC7A9]">
                        U05 方程 · 入炉含水率对热解气热值影响
                      </p>
                      <div>
                        <div className="flex justify-between text-xs">
                          <label htmlFor="lab-pyro-m" className="text-[#C8C1B4]">热解原料入炉含水率</label>
                          <span className="font-mono-tabular font-semibold text-[#FBF9F5]">{pyroMoisture}%</span>
                        </div>
                        <input
                          id="lab-pyro-m"
                          type="range"
                          min={8}
                          max={35}
                          value={pyroMoisture}
                          onChange={(e) => {
                            playDetent('tick');
                            setPyroMoisture(Number(e.target.value));
                          }}
                          className="museum-slider mt-2 w-full text-[#8FC7A9]"
                        />
                      </div>
                      <dl className="grid grid-cols-2 gap-3 border-y border-[#FBF9F5]/12 py-3 text-xs">
                        <div>
                          <dt className="text-[#9A9386]">系统综合热效率</dt>
                          <dd className="mt-0.5 font-mono-tabular text-lg font-semibold text-[#8FC7A9]">
                            {pyro.thermalEfficiencyPct}%
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[#9A9386]">热解气低位热值</dt>
                          <dd className="mt-0.5 font-mono-tabular text-lg font-semibold text-[#F4C67A]">
                            {pyro.syngasLhvMj} <span className="text-[10px] font-normal">MJ/Nm³</span>
                          </dd>
                        </div>
                      </dl>
                    </div>
                    <p className="text-xs leading-relaxed text-[#C8C1B4]">{pyro.statusNote}</p>
                  </>
                )}

                {activeLab === 'U04A' && (
                  <>
                    <div className="space-y-3">
                      <p className="font-mono-tabular text-xs text-[#8FC7A9]">
                        U04A 方程 · <TermTooltip termKey="MVR" darkSurface>五效 MVR</TermTooltip> 锤度与 CIP 清洗周期
                      </p>
                      <div>
                        <div className="flex justify-between text-xs">
                          <label htmlFor="lab-mvr-bx" className="text-[#C8C1B4]">目标浓缩锤度 (°Bx)</label>
                          <span className="font-mono-tabular font-semibold text-[#FBF9F5]">{mvrBrix}°Bx</span>
                        </div>
                        <input
                          id="lab-mvr-bx"
                          type="range"
                          min={65}
                          max={74}
                          value={mvrBrix}
                          onChange={(e) => {
                            playDetent('tick');
                            setMvrBrix(Number(e.target.value));
                          }}
                          className="museum-slider mt-2 w-full text-[#8FC7A9]"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between text-xs">
                          <label htmlFor="lab-mvr-hr" className="text-[#C8C1B4]">连续运行时长（小时）</label>
                          <span className="font-mono-tabular font-semibold text-[#FBF9F5]">{mvrHours} h</span>
                        </div>
                        <input
                          id="lab-mvr-hr"
                          type="range"
                          min={24}
                          max={168}
                          step={4}
                          value={mvrHours}
                          onChange={(e) => {
                            playDetent('tick');
                            setMvrHours(Number(e.target.value));
                          }}
                          className="museum-slider mt-2 w-full text-[#8FC7A9]"
                        />
                      </div>
                      <dl className="grid grid-cols-2 gap-3 border-y border-[#FBF9F5]/12 py-3 text-xs">
                        <div>
                          <dt className="text-[#9A9386]">吨水蒸发汽耗</dt>
                          <dd className="mt-0.5 font-mono-tabular text-lg font-semibold text-[#8FC7A9]">
                            {mvr.specificSteamKgPerTon} <span className="text-[10px] font-normal">kg/t</span>
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[#9A9386]">CIP 清洗状态</dt>
                          <dd
                            className={`mt-0.5 font-mono-tabular text-base font-semibold ${
                              mvr.needsCip ? 'text-[#E05A47]' : 'text-[#8FC7A9]'
                            }`}
                          >
                            {mvr.needsCip ? '需立即 CIP' : '洁净运行'}
                          </dd>
                        </div>
                      </dl>
                    </div>
                    <p className="text-xs leading-relaxed text-[#C8C1B4]">{mvr.statusNote}</p>
                  </>
                )}

                {activeLab === 'U11' && (
                  <>
                    <div className="space-y-3">
                      <p className="font-mono-tabular text-xs text-[#8FC7A9]">
                        U11 方程 · 35 t/h 1.6 MPa 锅炉负荷与超低排放
                      </p>
                      <div>
                        <div className="flex justify-between text-xs">
                          <label htmlFor="lab-boiler-tph" className="text-[#C8C1B4]">蒸汽输出负荷（额定 35 t/h）</label>
                          <span className="font-mono-tabular font-semibold text-[#FBF9F5]">
                            {boilerSteam} t/h ({boiler.loadRatioPct}%)
                          </span>
                        </div>
                        <input
                          id="lab-boiler-tph"
                          type="range"
                          min={12}
                          max={35}
                          value={boilerSteam}
                          onChange={(e) => {
                            playDetent('tick');
                            setBoilerSteam(Number(e.target.value));
                          }}
                          className="museum-slider mt-2 w-full text-[#8FC7A9]"
                        />
                      </div>
                      <dl className="grid grid-cols-2 gap-3 border-y border-[#FBF9F5]/12 py-3 text-xs">
                        <div>
                          <dt className="text-[#9A9386]">生物质耗燃料量</dt>
                          <dd className="mt-0.5 font-mono-tabular text-lg font-semibold text-[#F4C67A]">
                            {boiler.biomassFuelTph} <span className="text-[10px] font-normal">t/h</span>
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[#9A9386]">运行方式 / 汽轮机</dt>
                          <dd className="mt-0.5 text-xs font-medium text-[#DFDBD2]">
                            连续稳态 · 一期未配（二期预留）
                          </dd>
                        </div>
                      </dl>
                    </div>
                    <p className="text-xs leading-relaxed text-[#C8C1B4]">{boiler.statusNote}</p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM: 21 Process Units Swimlane Index (Airy 3-Column Museum Plaques) */}
        <div className="border-t border-[#FBF9F5]/12 pt-16">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="font-serif-editorial text-2xl font-semibold text-[#FBF9F5] sm:text-3xl">
                全厂工艺单元名录（按 Phase A / B / C 阶段门控）
              </h2>
              <p className="mt-2 text-xs text-[#9A9386]">
                点击任意单元展开完整设计参数与安全联锁；原 U03D 已演进整合至 U03C/U05
              </p>
            </div>
            <div role="group" aria-label="按建设分期筛选工艺单元" className="flex flex-wrap border border-[#FBF9F5]/14 text-xs">
              {(
                [
                  { id: 'all', label: '全部单元' },
                  { id: 'A', label: 'Phase A 基准' },
                  { id: 'B', label: 'Phase B 精制期权' },
                  { id: 'C', label: 'Phase C 绿醇期权' },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    playDetent('tick');
                    setActivePhase(p.id);
                  }}
                  aria-pressed={activePhase === p.id}
                  className={`px-3.5 py-2 transition-colors cursor-pointer whitespace-nowrap ${
                    activePhase === p.id
                      ? 'bg-[#2C4A3B] text-[#FBF9F5] font-medium'
                      : 'text-[#B5AEA1] hover:text-[#FBF9F5]'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleUnits.map((unit) => {
              const isG0bPaused = !g0bEnabled && (unit.code === 'U02A' || unit.code === 'U04A');
              return (
                <button
                  key={unit.code}
                  type="button"
                  onClick={() => {
                    playDetent('tick');
                    onInspectUnit(unit);
                  }}
                  className={`group flex flex-col justify-between border border-[#FBF9F5]/12 bg-[#15120E] p-6 text-left transition-colors hover:border-[#8FC7A9] hover:bg-[#1D1914] cursor-pointer ${
                    unit.status === 'superseded' || isG0bPaused ? 'opacity-55' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2 text-[11px] font-mono-tabular">
                      <span className="font-semibold text-[#8FC7A9]">{unit.code}</span>
                      <span className="text-[#9A9386]">
                        {isG0bPaused
                          ? 'G0b 已止损暂停'
                          : unit.status === 'superseded'
                            ? '已演进整合'
                            : `Phase ${unit.phase} · ${unit.tier === 'base' ? '基准' : '期权'}`}
                      </span>
                    </div>
                    <h4 className="mt-2 font-serif-editorial text-base font-semibold text-[#FBF9F5] group-hover:text-[#8FC7A9]">
                      {unit.name}
                    </h4>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#A8A295]">
                      {unit.keyOutputs}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-[#FBF9F5]/8 pt-2.5 text-[11px] text-[#8E877B]">
                    <span className="truncate">{unit.stageGate}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60 group-hover:opacity-100" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
