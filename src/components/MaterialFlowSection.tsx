import React, { useState } from 'react';
import { Maximize2, ZoomIn, ZoomOut, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import {
  PROCESS_UNITS,
  FLOW_EDGES,
  MASS_BALANCE_TABLE,
  type FlowLayerMode,
  type PhaseType,
  type ValueTier,
  type ProcessUnit,
} from '../data/jiupaiData';
import { getSpotlightGraph } from '../utils/monographLogic';
import { playDetent } from '../utils/soundEngine';

interface MaterialFlowSectionProps {
  highlightedStation: string | null;
  selectedNodeCode: string | null;
  onSelectNodeCode: (code: string | null) => void;
  onInspectUnit: (unit: ProcessUnit) => void;
  onNavigate: (anchor: string) => void;
}

const NODE_W = 196;
const NODE_H = 74;
const COL_X = [44, 344, 644, 948];
const ROW_Y = [66, 158, 250, 342, 434];

const COL_HEADERS = [
  '01 · 原料预处理',
  '02 · 核心转化成型',
  '03 · 精制与期权',
  '04 · 热电与环保闭环',
];

function getNodePos(unit: ProcessUnit): { x: number; y: number } {
  const col = unit.flowCol ?? 0;
  const row = unit.flowRow ?? 0;
  return { x: COL_X[col], y: ROW_Y[row] };
}

function buildOrthogonalPath(
  from: ProcessUnit,
  to: ProcessUnit,
  edgeIdx: number,
): { d: string; labelX: number; labelY: number } {
  const p1 = getNodePos(from);
  const p2 = getNodePos(to);
  const c1 = from.flowCol ?? 0;
  const c2 = to.flowCol ?? 0;
  const r1 = from.flowRow ?? 0;
  const r2 = to.flowRow ?? 0;

  const startX = p1.x + NODE_W;
  const startY = p1.y + NODE_H / 2 + ((edgeIdx % 3) - 1) * 7;
  const endX = p2.x;
  const endY = p2.y + NODE_H / 2 + ((edgeIdx % 3) - 1) * 6;

  // Adjacent left-to-right column
  if (c2 === c1 + 1) {
    const midX = startX + 34 + (edgeIdx % 4) * 14;
    return {
      d: `M ${startX} ${startY} L ${midX} ${startY} L ${midX} ${endY} L ${endX} ${endY}`,
      labelX: midX,
      labelY: (startY + endY) / 2 - 5,
    };
  }

  // Same-column downward transfer (e.g. U02A -> U02B)
  if (c2 === c1) {
    const loopX = startX + 26 + (edgeIdx % 2) * 14;
    return {
      d: `M ${startX} ${startY} L ${loopX} ${startY} L ${loopX} ${endY} L ${startX} ${endY}`,
      labelX: loopX + 4,
      labelY: (startY + endY) / 2,
    };
  }

  // Reverse feedback loop (e.g. U11 -> U06A)
  if (c2 < c1) {
    const channelY = 524;
    const dropX = p1.x + NODE_W / 2;
    const riseX = p2.x + NODE_W / 2;
    return {
      d: `M ${dropX} ${p1.y + NODE_H} L ${dropX} ${channelY} L ${riseX} ${channelY} L ${riseX} ${p2.y + NODE_H}`,
      labelX: (dropX + riseX) / 2,
      labelY: channelY - 6,
    };
  }

  // Multi-column jump (c2 >= c1 + 2): route cleanly through inter-row horizontal highways
  const corridorY = r2 <= 1 ? 236 : 514;
  const exitX = startX + 24 + (edgeIdx % 3) * 10;
  const enterX = endX - 24 - (edgeIdx % 3) * 10;
  return {
    d: `M ${startX} ${startY} L ${exitX} ${startY} L ${exitX} ${corridorY} L ${enterX} ${corridorY} L ${enterX} ${endY} L ${endX} ${endY}`,
    labelX: (exitX + enterX) / 2,
    labelY: corridorY - 6,
  };
}

export const MaterialFlowSection: React.FC<MaterialFlowSectionProps> = ({
  highlightedStation,
  selectedNodeCode,
  onSelectNodeCode,
  onInspectUnit,
  onNavigate,
}) => {
  const [flowLayer, setFlowLayer] = useState<FlowLayerMode>('mass');
  const [phaseFilter, setPhaseFilter] = useState<'all' | PhaseType>('all');
  const [tierFilter, setTierFilter] = useState<'all' | ValueTier>('all');
  const [zoom, setZoom] = useState<number>(1);

  const flowNodes = PROCESS_UNITS.filter((u) => u.flowCol !== undefined && u.status !== 'superseded');
  const nodeMap = new Map(flowNodes.map((u) => [u.code, u]));
  const spotlight = getSpotlightGraph(selectedNodeCode, phaseFilter, tierFilter);
  const focusedUnit = selectedNodeCode ? nodeMap.get(selectedNodeCode) ?? null : null;

  const getEdgeMetricText = (edge: (typeof FLOW_EDGES)[number]) => {
    if (flowLayer === 'mass') return edge.massFlow;
    if (flowLayer === 'energy') return edge.energyFlow;
    return edge.carbonFlow;
  };

  const getEdgeColor = (edge: (typeof FLOW_EDGES)[number]) => {
    if (flowLayer === 'energy') return '#D8A75E';
    if (flowLayer === 'carbon') return '#5AA27D';
    if (edge.phase === 'solid') return '#B88B4A';
    if (edge.phase === 'liquid') return '#5AA27D';
    return '#E09A4F';
  };

  return (
    <section
      id="flow"
      data-surface="light"
      className={`bg-[#F8F7F4] py-14 text-[#1A1713] transition-colors dark:bg-[#110F0C] dark:text-[#FBF9F5] lg:py-20 ${
        highlightedStation === '#flow' || highlightedStation === 'flow' ? 'station-teleported' : ''
      }`}
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14 space-y-12">
        {/* Quiet Engineering Wing Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1A1713]/10 pb-5 text-xs text-[#787166] dark:border-[#FBF9F5]/12 dark:text-[#9A9386]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {[
              { id: '#/campus', code: 'P03 · L3', label: '九江主厂拉幕', active: false },
              { id: '#/process', code: 'P04 · L4', label: '工艺长卷与实验台', active: false },
              { id: '#/flow', code: 'P05 · L4', label: '全厂五流耦合拓扑', active: true },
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
                    ? 'border-b-2 border-[#2C4A3B] font-semibold text-[#1A1713] dark:border-[#5AA27D] dark:text-[#FBF9F5]'
                    : 'hover:text-[#1A1713] dark:hover:text-[#FBF9F5]'
                }`}
              >
                <span className="font-mono-tabular text-[11px] opacity-75">{sw.code}</span>
                <span>{sw.label}</span>
              </button>
            ))}
          </div>
          <span className="font-mono-tabular text-[11px] opacity-70">SSOT 质量能量碳排平衡</span>
        </div>

        {/* Section Header + Flow Layer & Phase Controls */}
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs tracking-[0.2em] text-[#2C4A3B] dark:text-[#8FC7A9]">
              P05 · 全厂五流耦合拓扑与带量桑基
            </p>
            <h1 className="mt-3 font-serif-editorial text-3xl font-semibold tracking-tight sm:text-4xl">
              物流 · 能量流 · 碳排核证三层切换
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#534E46] dark:text-[#C8C1B4]">
              完整展示 4 列正交耦合拓扑（U11 / U14 右缘零裁切），支持一键适配全屏、缩放与微缩 Minimap；点击任意单元触发「聚光灯聚焦模式」，按已锁定 SSOT 流量审视上下游平衡。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Flow Layer Switcher: Mass / Energy / Carbon */}
            <div
              role="group"
              aria-label="切换物理流层（物流、能量流、碳排流）"
              className="flex flex-wrap border border-[#1A1713]/15 bg-[#FFFFFF] text-xs dark:border-[#FBF9F5]/15 dark:bg-[#171410]"
            >
              {(
                [
                  { id: 'mass', label: '物流 Mass (t/yr)' },
                  { id: 'energy', label: '能量流 Energy (TJ)' },
                  { id: 'carbon', label: '碳核证 Carbon (tCO₂e)' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    playDetent('switch');
                    setFlowLayer(m.id);
                  }}
                  aria-pressed={flowLayer === m.id}
                  className={`px-3 py-2 font-mono-tabular transition-colors cursor-pointer whitespace-nowrap ${
                    flowLayer === m.id
                      ? 'bg-[#2C4A3B] text-[#FBF9F5] font-medium'
                      : 'text-[#534E46] hover:text-[#1A1713] dark:text-[#B5AEA1] dark:hover:text-[#FBF9F5]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sub-Toolbar: Phase Filter + Tier Filter + Fit-to-View & Zoom */}
        <div className="flex flex-wrap items-center justify-between gap-3 border border-[#1A1713]/12 bg-[#14110D] px-4 py-3 text-xs text-[#DFDBD2] dark:border-[#FBF9F5]/14">
          <div className="flex flex-wrap items-center gap-3">
            <div role="group" aria-label="相态筛选" className="flex flex-wrap border border-[#FBF9F5]/14">
              {(
                [
                  { id: 'all', label: '全部相态' },
                  { id: 'solid', label: '固态' },
                  { id: 'liquid', label: '液态' },
                  { id: 'gas', label: '气态蒸汽' },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    playDetent('tick');
                    setPhaseFilter(p.id);
                  }}
                  aria-pressed={phaseFilter === p.id}
                  className={`px-2.5 py-1 transition-colors cursor-pointer whitespace-nowrap ${
                    phaseFilter === p.id ? 'bg-[#FBF9F5] text-[#0D0B08] font-medium' : 'text-[#B5AEA1] hover:text-[#FBF9F5]'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div role="group" aria-label="价值层筛选" className="flex flex-wrap border border-[#FBF9F5]/14">
              {(
                [
                  { id: 'all', label: '全层级' },
                  { id: 'base', label: '基准一期' },
                  { id: 'option', label: '远期期权' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    playDetent('tick');
                    setTierFilter(t.id);
                  }}
                  aria-pressed={tierFilter === t.id}
                  className={`px-2.5 py-1 transition-colors cursor-pointer whitespace-nowrap ${
                    tierFilter === t.id ? 'bg-[#5AA27D] text-[#0D0B08] font-medium' : 'text-[#B5AEA1] hover:text-[#FBF9F5]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {selectedNodeCode && (
              <button
                type="button"
                onClick={() => {
                  playDetent('tick');
                  onSelectNodeCode(null);
                }}
                className="border border-[#8FC7A9]/45 px-2.5 py-1 text-[#8FC7A9] hover:bg-[#8FC7A9]/15 cursor-pointer whitespace-nowrap"
              >
                清除聚焦 ({selectedNodeCode})
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                playDetent('tick');
                setZoom((z) => Math.max(0.8, Number((z - 0.15).toFixed(2))));
              }}
              aria-label="缩小物流拓扑图"
              className="border border-[#FBF9F5]/15 p-1.5 hover:border-[#8FC7A9] cursor-pointer"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                playDetent('zoom');
                setZoom(1);
              }}
              aria-label="一键适配全屏 Fit to View"
              className="inline-flex items-center gap-1 border border-[#FBF9F5]/15 px-2.5 py-1 font-mono-tabular hover:border-[#8FC7A9] cursor-pointer whitespace-nowrap"
            >
              <Maximize2 className="h-3 w-3" />
              <span>适配全屏 ({Math.round(zoom * 100)}%)</span>
            </button>
            <button
              type="button"
              onClick={() => {
                playDetent('tick');
                setZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))));
              }}
              aria-label="放大物流拓扑图"
              className="border border-[#FBF9F5]/15 p-1.5 hover:border-[#8FC7A9] cursor-pointer"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Main SVG Stage + Corner Minimap (Zero Right-Edge Clipping of U11 / U14) */}
        <div className="relative min-w-0 w-full overflow-hidden border border-[#1A1713]/14 bg-[#0D0B08] text-[#FBF9F5] dark:border-[#FBF9F5]/14">
          <div className="w-full overflow-x-auto scrollbar-subtle p-4 sm:p-6">
            <div
              style={{
                width: `${Math.round(zoom * 100)}%`,
                minWidth: '960px',
                transition: 'width 200ms ease',
              }}
            >
              <svg
                viewBox="0 0 1190 554"
                role="img"
                aria-label="九派四列分层五流耦合带量拓扑图"
                data-testid="material-flow-svg"
                className="h-auto w-full select-none"
              >
                <defs>
                  <marker id="arrow-ste" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#8FC7A9" />
                  </marker>
                  <marker id="arrow-brass" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#D8A75E" />
                  </marker>
                </defs>

                {/* Column Header Guides */}
                {COL_HEADERS.map((title, idx) => (
                  <g key={title}>
                    <text
                      x={COL_X[idx]}
                      y={32}
                      fill="#9A9386"
                      fontSize="11.5"
                      fontFamily="IBM Plex Mono, Noto Sans SC"
                    >
                      {title}
                    </text>
                    <line
                      x1={COL_X[idx]}
                      y1={44}
                      x2={COL_X[idx] + NODE_W}
                      y2={44}
                      stroke="rgba(251,249,245,0.14)"
                    />
                  </g>
                ))}

                {/* Sankey-Weighted Orthogonal Edges */}
                {FLOW_EDGES.map((edge, idx) => {
                  if (!spotlight.visibleEdgeIds.has(edge.id)) return null;
                  const fromU = nodeMap.get(edge.from);
                  const toU = nodeMap.get(edge.to);
                  if (!fromU || !toU) return null;

                  const { d, labelX, labelY } = buildOrthogonalPath(fromU, toU, idx);
                  const hasFocus = selectedNodeCode !== null;
                  const isHi = spotlight.highlightedEdgeIds.has(edge.id);
                  const color = getEdgeColor(edge);
                  const opacity = !hasFocus ? 0.52 : isHi ? 0.96 : 0.08;
                  const strokeWidth = isHi
                    ? Math.max(2.6, edge.massWeight * 1.15)
                    : Math.max(1.3, edge.massWeight * 0.72);

                  return (
                    <g key={edge.id} style={{ transition: 'opacity 200ms ease' }} opacity={opacity}>
                      <path
                        d={d}
                        fill="none"
                        stroke={color}
                        strokeWidth={strokeWidth}
                        strokeDasharray={edge.tier === 'option' ? '6 4' : undefined}
                        markerEnd={flowLayer === 'energy' || edge.phase !== 'liquid' ? 'url(#arrow-brass)' : 'url(#arrow-ste)'}
                      />
                      {/* Show SSOT quantitative badge on highlighted edges or primary trunks */}
                      {(isHi || (!hasFocus && edge.massWeight >= 3.0)) && (
                        <g>
                          <rect
                            x={labelX - 42}
                            y={labelY - 10}
                            width="84"
                            height="15"
                            rx="1"
                            fill="#0D0B08"
                            fillOpacity="0.9"
                            stroke={color}
                            strokeOpacity="0.45"
                            strokeWidth="0.7"
                          />
                          <text
                            x={labelX}
                            y={labelY + 1}
                            textAnchor="middle"
                            fill="#FBF9F5"
                            fontSize="9"
                            fontFamily="IBM Plex Mono"
                          >
                            {getEdgeMetricText(edge)}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* Process Unit Nodes */}
                {flowNodes.map((unit) => {
                  const pos = getNodePos(unit);
                  const hasFocus = selectedNodeCode !== null;
                  const isSelected = selectedNodeCode === unit.code;
                  const isNeighbor = spotlight.highlightedNodeCodes.has(unit.code);
                  const dimmed = hasFocus && !isNeighbor;

                  return (
                    <g
                      key={unit.code}
                      data-testid={`flow-node-${unit.code}`}
                      role="button"
                      tabIndex={0}
                      aria-label={`${unit.code} ${unit.shortName}`}
                      onClick={() => {
                        playDetent('tick');
                        onSelectNodeCode(isSelected ? null : unit.code);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectNodeCode(isSelected ? null : unit.code);
                        }
                      }}
                      style={{ cursor: 'pointer', transition: 'opacity 200ms ease' }}
                      opacity={dimmed ? 0.24 : 1}
                    >
                      <rect
                        x={pos.x}
                        y={pos.y}
                        width={NODE_W}
                        height={NODE_H}
                        fill={isSelected ? '#233B2F' : '#16130F'}
                        stroke={
                          isSelected
                            ? '#8FC7A9'
                            : isNeighbor
                              ? '#B5AEA1'
                              : 'rgba(251,249,245,0.2)'
                        }
                        strokeWidth={isSelected ? 2 : 1}
                        strokeDasharray={unit.tier === 'option' ? '4 3' : undefined}
                      />
                      <text
                        x={pos.x + 12}
                        y={pos.y + 20}
                        fill={isSelected ? '#8FC7A9' : '#A8A295'}
                        fontSize="10.5"
                        fontWeight="600"
                        fontFamily="IBM Plex Mono"
                      >
                        {unit.code}
                      </text>
                      <text
                        x={pos.x + NODE_W - 12}
                        y={pos.y + 20}
                        textAnchor="end"
                        fill="#787166"
                        fontSize="9.5"
                      >
                        {unit.tier === 'base' ? '基准' : '期权'}
                      </text>
                      <text
                        x={pos.x + 12}
                        y={pos.y + 42}
                        fill="#FBF9F5"
                        fontSize="13.5"
                        fontWeight="600"
                      >
                        {unit.shortName}
                      </text>
                      <text
                        x={pos.x + 12}
                        y={pos.y + 61}
                        fill="#9A9386"
                        fontSize="10"
                      >
                        {unit.extOut ? `产出：${unit.extOut}` : unit.stageGate.split('·')[1]?.trim() ?? unit.stageGate}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Corner Minimap (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute bottom-4 right-4 w-36 border border-[#FBF9F5]/20 bg-[#0D0B08]/92 p-2 shadow-xl"
          >
            <div className="flex items-center justify-between text-[9px] font-mono-tabular text-[#8FC7A9]">
              <span>MINIMAP</span>
              <span>{Math.round(zoom * 100)}%</span>
            </div>
            <svg viewBox="0 0 1190 554" className="mt-1 h-14 w-full">
              {flowNodes.map((u) => {
                const pos = getNodePos(u);
                const active = selectedNodeCode === u.code;
                return (
                  <rect
                    key={`mm-${u.code}`}
                    x={pos.x}
                    y={pos.y}
                    width={NODE_W}
                    height={NODE_H}
                    fill={active ? '#8FC7A9' : 'rgba(251,249,245,0.28)'}
                  />
                );
              })}
            </svg>
          </div>

          {/* Spotlight Bottom Inspector Strip */}
          {focusedUnit && (
            <div className="grid gap-6 border-t border-[#FBF9F5]/14 bg-[#14110D] p-5 md:grid-cols-12">
              <div className="md:col-span-4">
                <p className="font-mono-tabular text-xs text-[#8FC7A9]">
                  {focusedUnit.code} · {focusedUnit.tier === 'base' ? '基准层核心单元' : '远期期权单元'}
                </p>
                <h3 className="mt-1 font-serif-editorial text-xl font-semibold text-[#FBF9F5]">
                  {focusedUnit.name}
                </h3>
                <button
                  type="button"
                  onClick={() => onInspectUnit(focusedUnit)}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#8FC7A9] hover:underline cursor-pointer"
                >
                  <span>打开完整单元档案</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="md:col-span-4 space-y-1.5 text-xs">
                <p className="font-mono-tabular text-[#9A9386]">
                  上游输入流 ({spotlight.inboundEdges.length})
                </p>
                {spotlight.inboundEdges.length === 0 ? (
                  <p className="text-[#787166]">主厂边界进料端</p>
                ) : (
                  spotlight.inboundEdges.map((e) => (
                    <div key={e.id} className="flex justify-between gap-2 border-b border-[#FBF9F5]/8 pb-1">
                      <span className="text-[#DFDBD2]">{e.from} → {e.label}</span>
                      <span className="font-mono-tabular text-[#8FC7A9]">{getEdgeMetricText(e)}</span>
                    </div>
                  ))
                )}
              </div>
              <div className="md:col-span-4 space-y-1.5 text-xs">
                <p className="font-mono-tabular text-[#9A9386]">
                  下游输出流 ({spotlight.outboundEdges.length})
                </p>
                {spotlight.outboundEdges.length === 0 ? (
                  <p className="text-[#787166]">最终产品 / 零排闭环出口</p>
                ) : (
                  spotlight.outboundEdges.map((e) => (
                    <div key={e.id} className="flex justify-between gap-2 border-b border-[#FBF9F5]/8 pb-1">
                      <span className="text-[#DFDBD2]">{e.label} → {e.to}</span>
                      <span className="font-mono-tabular text-[#F4C67A]">{getEdgeMetricText(e)}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Dry-Basis Mass Balance Residual Verification Table (0.0 t/yr) */}
        <div className="border border-[#1A1713]/12 bg-[#FFFFFF] p-5 dark:border-[#FBF9F5]/12 dark:bg-[#171410]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1A1713]/10 pb-3 dark:border-[#FBF9F5]/10">
            <span className="inline-flex items-center gap-2 text-xs font-semibold">
              <CheckCircle2 className="h-4 w-4 text-[#2C4A3B] dark:text-[#8FC7A9]" aria-hidden="true" />
              <span>全厂干基质量守恒校验表（SSOT 审计基准）</span>
            </span>
            <span className="font-mono-tabular text-xs font-semibold text-[#2C4A3B] dark:text-[#8FC7A9]">
              全链条干基残差 = 0.0 t/yr
            </span>
          </div>
          <div className="mt-3 w-full overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-xs">
              <thead>
                <tr className="border-b border-[#1A1713]/10 text-[#787166] dark:border-[#FBF9F5]/10 dark:text-[#9A9386]">
                  <th className="py-2 font-medium">核算流股</th>
                  <th className="py-2 font-medium text-right">干基流量</th>
                  <th className="py-2 font-medium text-right">湿基流量</th>
                  <th className="py-2 font-medium text-right">干基平衡残差</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A1713]/8 dark:divide-[#FBF9F5]/8">
                {MASS_BALANCE_TABLE.map((row) => (
                  <tr key={row.stream}>
                    <td className="py-2.5 text-[#1A1713] dark:text-[#DFDBD2]">{row.stream}</td>
                    <td className="py-2.5 text-right font-mono-tabular">{row.dryBasis}</td>
                    <td className="py-2.5 text-right font-mono-tabular">{row.wetBasis}</td>
                    <td className="py-2.5 text-right font-mono-tabular font-semibold text-[#2C4A3B] dark:text-[#8FC7A9]">
                      {row.residual}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
