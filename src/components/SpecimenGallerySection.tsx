import React, { useState } from 'react';
import { Search, ShieldAlert, ArrowUpRight } from 'lucide-react';
import {
  SPECIMEN_ITEMS,
  FEEDSTOCK_SLAGGING_MATRIX,
  type SpecimenItem,
  type FeedstockSlagPoint,
} from '../data/jiupaiData';
import { filterSpecimens } from '../utils/monographLogic';
import { SpecimenSvgArt } from './SpecimenSvgArt';
import { TermTooltip } from './TermTooltip';
import { playDetent } from '../utils/soundEngine';

interface SpecimenGallerySectionProps {
  highlightedStation: string | null;
  onInspectSpecimen: (specimen: SpecimenItem) => void;
}

const HALL_TABS: { id: 'all' | SpecimenItem['hall']; label: string }[] = [
  { id: 'all', label: '全馆总览' },
  { id: 'equip', label: '核心装备馆' },
  { id: 'product', label: '终端产品馆' },
  { id: 'safety', label: '防爆红线馆' },
  { id: 'lab', label: '分析检测馆' },
  { id: 'feedstock', label: '原料谱系馆' },
];

const ZONE_META: Record<FeedstockSlagPoint['zone'], { label: string; color: string }> = {
  enplus_a1: { label: 'ENplus A1 顶级颗粒优选区', color: '#5AA27D' },
  pyrolysis_opt: { label: 'U05 热解炭化 / 活性炭优选区', color: '#8FC7A9' },
  blend_watch: { label: '限比例掺配 / 控温流化床区', color: '#D8A75E' },
  slag_ban: { label: '高碱高结渣防线（严禁入出口线）', color: '#E05A47' },
};

const ResilientSpecimenMedia: React.FC<{ item: SpecimenItem }> = ({ item }) => {
  const [failed, setFailed] = useState(false);

  if (!item.image || failed) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1EEE7] dark:bg-[#191612]">
        <SpecimenSvgArt variant={item.svgVariant ?? 'boiler'} />
        {failed && (
          <span className="absolute bottom-2 right-2 bg-[#101C16]/85 px-2 py-0.5 font-mono-tabular text-[9px] text-[#8FC7A9]">
            STE 线框降级图谱
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFECE5] dark:bg-[#191612]">
      <img
        src={item.image}
        alt={item.name}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
};

export const SpecimenGallerySection: React.FC<SpecimenGallerySectionProps> = ({
  highlightedStation,
  onInspectSpecimen,
}) => {
  const [subHall, setSubHall] = useState<'matrix' | 'gallery'>('matrix');
  const [hall, setHall] = useState<'all' | SpecimenItem['hall']>('all');
  const [unitCode, setUnitCode] = useState<string>('all');
  const [query, setQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'default' | 'powerDesc' | 'codeAsc'>('default');
  const [activeFeedId, setActiveFeedId] = useState<string>('F01');

  const activeFeed =
    FEEDSTOCK_SLAGGING_MATRIX.find((f) => f.id === activeFeedId) ?? FEEDSTOCK_SLAGGING_MATRIX[0];

  const unitOptions = Array.from(
    new Map(SPECIMEN_ITEMS.map((item) => [item.unitCode, item.unitLabel])).entries(),
  );

  const visibleSpecimens = filterSpecimens(SPECIMEN_ITEMS, {
    hall,
    unitCode,
    query,
    sortBy,
  });

  // Scatter plot coordinate mapping: AI in [0.00, 0.75], DT in [900, 1460]
  const mapX = (ai: number) => 66 + (ai / 0.75) * 530;
  const mapY = (dt: number) => 318 - ((dt - 900) / 560) * 276;

  return (
    <section
      id="specimens"
      data-surface="light"
      className={`bg-[#F8F7F4] py-14 text-[#1A1713] transition-colors dark:bg-[#110F0C] dark:text-[#FBF9F5] lg:py-20 ${
        highlightedStation === '#specimens' || highlightedStation === 'specimens'
          ? 'station-teleported'
          : ''
      }`}
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14 space-y-12">
        {/* Clean 2-Sub-Hall Museum Switcher: Eliminates vertical crowding on P06 */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1A1713]/12 pb-5 dark:border-[#FBF9F5]/12">
          <div role="tablist" aria-label="切换 L5 原料路由矩阵与五馆标本图鉴" className="flex flex-wrap items-center gap-x-8 gap-y-2 text-xs">
            <button
              type="button"
              role="tab"
              aria-selected={subHall === 'matrix'}
              onClick={() => {
                playDetent('switch');
                setSubHall('matrix');
              }}
              className={`inline-flex items-baseline gap-2 py-1 transition-colors cursor-pointer whitespace-nowrap ${
                subHall === 'matrix'
                  ? 'border-b-2 border-[#2C4A3B] font-semibold text-[#1A1713] dark:border-[#5AA27D] dark:text-[#FBF9F5]'
                  : 'text-[#787166] hover:text-[#1A1713] dark:text-[#9A9386] dark:hover:text-[#FBF9F5]'
              }`}
            >
              <span className="font-mono-tabular text-[11px] opacity-75">L5-A</span>
              <span>17 类原料 AI×DT 结渣路由矩阵</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={subHall === 'gallery'}
              onClick={() => {
                playDetent('switch');
                setSubHall('gallery');
              }}
              className={`inline-flex items-baseline gap-2 py-1 transition-colors cursor-pointer whitespace-nowrap ${
                subHall === 'gallery'
                  ? 'border-b-2 border-[#2C4A3B] font-semibold text-[#1A1713] dark:border-[#5AA27D] dark:text-[#FBF9F5]'
                  : 'text-[#787166] hover:text-[#1A1713] dark:text-[#9A9386] dark:hover:text-[#FBF9F5]'
              }`}
            >
              <span className="font-mono-tabular text-[11px] opacity-75">L5-B</span>
              <span>五大展厅工业标本图鉴（250 项）</span>
            </button>
          </div>
          <span className="font-mono-tabular text-[11px] text-[#787166] dark:text-[#9A9386]">
            P06 · 空间纵深 L5 · 分馆专注浏览
          </span>
        </div>

        {/* ===================================================================
            PART A: L5-A 17 种原料 AI × DT 结渣指数交互散点路由矩阵 (34/66 Spread)
           =================================================================== */}
        {subHall === 'matrix' && (
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* LEFT 34%: Curatorial Narrative + Active Feedstock Chemical Card */}
          <div className="min-w-0 lg:col-span-4 space-y-7">
            <div>
              <p className="font-mono-tabular text-xs tracking-[0.2em] text-[#2C4A3B] dark:text-[#8FC7A9]">
                P06 · L5-A · 燃料化学前置分流
              </p>
              <h1 className="mt-3 font-serif-editorial text-3xl font-semibold tracking-tight sm:text-4xl">
                17 类原料 AI × DT 结渣路由矩阵
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#534E46] dark:text-[#C8C1B4]">
                点击或悬停右侧任意原料点，审视其{' '}
                <TermTooltip termKey="AIxDT">碱金属指数（AI）与灰变形温度（DT）</TermTooltip>{' '}
                坐标。通过燃料化学前置分流，杜绝日本电厂锅炉结渣并最大化每吨原料的工艺价值。
              </p>
            </div>

            {/* Active Feedstock Readout Card */}
            <div className="border border-[#1A1713]/14 bg-[#FFFFFF] p-5 dark:border-[#FBF9F5]/14 dark:bg-[#171410]">
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="font-mono-tabular text-[#787166] dark:text-[#9A9386]">
                  {activeFeed.id} · {activeFeed.category}
                </span>
                <span
                  className="font-mono-tabular font-semibold"
                  style={{ color: ZONE_META[activeFeed.zone].color }}
                >
                  {ZONE_META[activeFeed.zone].label.split('（')[0]}
                </span>
              </div>

              <h3 className="mt-2 font-serif-editorial text-xl font-semibold">
                {activeFeed.name}
              </h3>

              <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-[#1A1713]/10 py-3 text-xs dark:border-[#FBF9F5]/10">
                <div>
                  <dt className="text-[#787166] dark:text-[#9A9386]">碱金属指数 AI</dt>
                  <dd className="mt-0.5 font-mono-tabular text-base font-semibold">
                    {activeFeed.ai.toFixed(2)} <span className="text-[10px] font-normal">kg/GJ</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[#787166] dark:text-[#9A9386]">灰变形温度 DT</dt>
                  <dd className="mt-0.5 font-mono-tabular text-base font-semibold">
                    {activeFeed.dt} <span className="text-[10px] font-normal">℃</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[#787166] dark:text-[#9A9386]">干基灰分</dt>
                  <dd className="mt-0.5 font-mono-tabular font-semibold">{activeFeed.ashPct}%</dd>
                </div>
                <div>
                  <dt className="text-[#787166] dark:text-[#9A9386]">低位发热量 LHV</dt>
                  <dd className="mt-0.5 font-mono-tabular font-semibold">{activeFeed.lhvMj} MJ/kg</dd>
                </div>
              </dl>

              <p className="mt-3 text-xs leading-relaxed text-[#534E46] dark:text-[#C8C1B4]">
                <span className="font-semibold text-[#1A1713] dark:text-[#FBF9F5]">工艺分流指令：</span>
                {activeFeed.routing}
              </p>
            </div>
          </div>

          {/* RIGHT 66%: Precision Scientific Scatter Matrix (AI × DT) */}
          <div className="min-w-0 lg:col-span-8 border border-[#1A1713]/14 bg-[#101412] p-4 sm:p-5 text-[#FBF9F5] dark:border-[#FBF9F5]/14">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 text-xs">
              <span className="font-mono-tabular tracking-wider text-[#8FC7A9]">
                L5-A · BIOMASS SLAGGING INDEX (AI) × ASH DEFORMATION TEMP (DT)
              </span>
              <span className="font-mono-tabular text-[11px] text-[#9A9386]">
                17 类生物质实测分布 · 点击节点锁定交叉准星
              </span>
            </div>

            <div className="w-full overflow-x-auto scrollbar-subtle">
              <svg
                viewBox="0 0 640 365"
                role="img"
                aria-label="17种生物质原料AI结渣指数与DT灰变形温度交互散点图"
                data-testid="aixdt-scatter-svg"
                className="w-full min-w-[540px] h-auto select-none"
              >
                {/* 4 Process Routing Quadrant Regions */}
                {/* ENplus A1 zone: AI <= 0.15, DT >= 1250 */}
                <rect
                  x={mapX(0)}
                  y={mapY(1460)}
                  width={mapX(0.15) - mapX(0)}
                  height={mapY(1250) - mapY(1460)}
                  fill="rgba(90,162,125,0.16)"
                />
                {/* Pyrolysis Optimal zone */}
                <rect
                  x={mapX(0.15)}
                  y={mapY(1460)}
                  width={mapX(0.28) - mapX(0.15)}
                  height={mapY(1150) - mapY(1460)}
                  fill="rgba(143,199,169,0.08)"
                />
                {/* Slagging Danger zone: AI >= 0.44 or DT <= 1050 */}
                <rect
                  x={mapX(0.44)}
                  y={mapY(1100)}
                  width={mapX(0.75) - mapX(0.44)}
                  height={mapY(900) - mapY(1100)}
                  fill="rgba(224,90,71,0.14)"
                />

                {/* Grid Lines & Axes */}
                {[950, 1050, 1150, 1250, 1350, 1450].map((dt) => (
                  <g key={`gy-${dt}`}>
                    <line
                      x1="66"
                      y1={mapY(dt)}
                      x2="596"
                      y2={mapY(dt)}
                      stroke="rgba(251,249,245,0.10)"
                      strokeDasharray={dt === 1250 ? '4 3' : undefined}
                    />
                    <text
                      x="58"
                      y={mapY(dt) + 3}
                      textAnchor="end"
                      fill="#9A9386"
                      fontSize="9.5"
                      fontFamily="IBM Plex Mono"
                    >
                      {dt}℃
                    </text>
                  </g>
                ))}
                {[0.0, 0.15, 0.3, 0.45, 0.6, 0.75].map((ai) => (
                  <g key={`gx-${ai}`}>
                    <line
                      x1={mapX(ai)}
                      y1="42"
                      x2={mapX(ai)}
                      y2="318"
                      stroke="rgba(251,249,245,0.10)"
                      strokeDasharray={ai === 0.15 || ai === 0.45 ? '4 3' : undefined}
                    />
                    <text
                      x={mapX(ai)}
                      y="335"
                      textAnchor="middle"
                      fill="#9A9386"
                      fontSize="9.5"
                      fontFamily="IBM Plex Mono"
                    >
                      {ai.toFixed(2)}
                    </text>
                  </g>
                ))}

                {/* Axis Titles */}
                <text x="330" y="355" textAnchor="middle" fill="#C8C1B4" fontSize="10.5" fontFamily="IBM Plex Mono">
                  碱金属指数 Alkali Index AI (kg/GJ) → 结渣倾向递增
                </text>
                <text
                  x="16"
                  y="180"
                  textAnchor="middle"
                  fill="#C8C1B4"
                  fontSize="10"
                  fontFamily="IBM Plex Mono"
                  transform="rotate(-90 16 180)"
                >
                  灰变形温度 DT (℃)
                </text>

                {/* Zone Annotations — placed cleanly clear of feedstock data labels */}
                <text x={mapX(0.008)} y="33" fill="#8FC7A9" fontSize="9.5" fontWeight="600">
                  ENplus A1 出口优选
                </text>
                <text x={mapX(0.16)} y="33" fill="#DFDBD2" fontSize="9.5">
                  热解炭化优选
                </text>
                <text x={mapX(0.455)} y={mapY(1082)} fill="#E05A47" fontSize="9.5" fontWeight="600">
                  高碱结渣红线禁入区
                </text>

                {/* Active Crosshair */}
                <g aria-hidden="true">
                  <line
                    x1="66"
                    y1={mapY(activeFeed.dt)}
                    x2="596"
                    y2={mapY(activeFeed.dt)}
                    stroke={ZONE_META[activeFeed.zone].color}
                    strokeOpacity="0.45"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1={mapX(activeFeed.ai)}
                    y1="42"
                    x2={mapX(activeFeed.ai)}
                    y2="318"
                    stroke={ZONE_META[activeFeed.zone].color}
                    strokeOpacity="0.45"
                    strokeDasharray="3 3"
                  />
                </g>

                {/* 17 Interactive Feedstock Data Points */}
                {FEEDSTOCK_SLAGGING_MATRIX.map((pt) => {
                  const cx = mapX(pt.ai);
                  const cy = mapY(pt.dt);
                  const active = pt.id === activeFeedId;
                  const fill = ZONE_META[pt.zone].color;
                  return (
                    <g
                      key={pt.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`${pt.name}，AI ${pt.ai}，DT ${pt.dt}摄氏度`}
                      onClick={() => {
                        playDetent('tick');
                        setActiveFeedId(pt.id);
                      }}
                      onMouseEnter={() => setActiveFeedId(pt.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveFeedId(pt.id);
                        }
                      }}
                      style={{ cursor: 'pointer' }}
                    >
                      {active && (
                        <circle cx={cx} cy={cy} r="12" fill="none" stroke={fill} strokeWidth="1.4" />
                      )}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={active ? 6.5 : 4.8}
                        fill={fill}
                        stroke="#0D0B08"
                        strokeWidth="1.2"
                      />
                      {(active || pt.id === 'F01' || pt.id === 'F06' || pt.id === 'F11' || pt.id === 'F17') && (
                        <text
                          x={cx + (pt.ai > 0.55 ? -9 : 9)}
                          y={cy + 3}
                          textAnchor={pt.ai > 0.55 ? 'end' : 'start'}
                          fill={active ? '#FBF9F5' : '#C8C1B4'}
                          fontSize={active ? '10.5' : '9'}
                          fontWeight={active ? '600' : '400'}
                        >
                          {pt.name}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#FBF9F5]/10 pt-4 text-xs text-[#C8C1B4]">
              <span>切换至「L5-B 五大展厅标本图鉴」可查看全馆装备、产品与防爆红线 2× 光学放大档案</span>
              <button
                type="button"
                onClick={() => {
                  playDetent('zoom');
                  setSubHall('gallery');
                }}
                className="inline-flex items-center gap-1.5 font-medium text-[#8FC7A9] hover:text-[#FBF9F5] cursor-pointer whitespace-nowrap"
              >
                <span>进入五大展厅标本图鉴</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
        )}

        {/* ===================================================================
            PART B: 五馆标本图鉴（含口径说明、防裂图线框降级与 2x 放大档案抽屉）
           =================================================================== */}
        {subHall === 'gallery' && (
        <div className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono-tabular text-xs tracking-[0.2em] text-[#2C4A3B] dark:text-[#8FC7A9]">
                P06 · L5-B · 工业标本典藏
              </p>
              <h1 className="mt-2 font-serif-editorial text-3xl font-semibold sm:text-4xl">
                五大展厅工业标本图鉴
              </h1>
              <p className="mt-2.5 text-xs text-[#534E46] dark:text-[#A8A295]">
                统计口径说明：策展总目 <span className="font-mono-tabular font-semibold">250 项</span>
                （对应核心设备 BOM <span className="font-mono-tabular">226 台套</span> + 视觉标本库{' '}
                <span className="font-mono-tabular">236 件</span>交叉映射；公开版已自动隐藏采购单价，点开标本支持 2× 光学放大）。
              </p>
            </div>

            {/* 5-Hall Filter Tabs */}
            <div
              role="group"
              aria-label="按展厅筛选标本"
              className="flex flex-wrap border border-[#1A1713]/14 bg-[#FFFFFF] text-xs dark:border-[#FBF9F5]/14 dark:bg-[#171410]"
            >
              {HALL_TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    playDetent('tick');
                    setHall(t.id);
                  }}
                  aria-pressed={hall === t.id}
                  className={`px-3 py-2 transition-colors cursor-pointer whitespace-nowrap ${
                    hall === t.id
                      ? 'bg-[#2C4A3B] text-[#FBF9F5] font-medium'
                      : 'text-[#534E46] hover:text-[#1A1713] dark:text-[#B5AEA1] dark:hover:text-[#FBF9F5]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Search & Clean Chinese Unit Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-0 sm:min-w-[240px] max-w-md w-full">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#787166]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="检索标本名称、编号或国际标准"
                placeholder="检索标本名称、标准（如 ICP、ENplus、GB 15577、35 t/h）"
                className="w-full border border-[#1A1713]/16 bg-[#FFFFFF] py-2 pl-9 pr-3 text-xs text-[#1A1713] placeholder:text-[#8E877B] focus:border-[#2C4A3B] focus:outline-none dark:border-[#FBF9F5]/16 dark:bg-[#171410] dark:text-[#FBF9F5]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <label htmlFor="specimen-unit-select" className="sr-only">按工艺归属筛选</label>
              <select
                id="specimen-unit-select"
                value={unitCode}
                onChange={(e) => setUnitCode(e.target.value)}
                className="border border-[#1A1713]/16 bg-[#FFFFFF] px-3 py-2 text-xs text-[#1A1713] dark:border-[#FBF9F5]/16 dark:bg-[#171410] dark:text-[#FBF9F5]"
              >
                <option value="all">全部工艺归属</option>
                {unitOptions.map(([code, label]) => (
                  <option key={code} value={code}>
                    {label}
                  </option>
                ))}
              </select>

              <label htmlFor="specimen-sort-select" className="sr-only">排序方式</label>
              <select
                id="specimen-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="border border-[#1A1713]/16 bg-[#FFFFFF] px-3 py-2 text-xs text-[#1A1713] dark:border-[#FBF9F5]/16 dark:bg-[#171410] dark:text-[#FBF9F5]"
              >
                <option value="default">策展默认排序</option>
                <option value="powerDesc">装机功率降序</option>
                <option value="codeAsc">档案编号升序</option>
              </select>
            </div>
          </div>

          {/* Specimen Cards Grid */}
          {visibleSpecimens.length === 0 ? (
            <div className="border border-[#1A1713]/12 bg-[#FFFFFF] p-10 text-center text-sm text-[#787166] dark:border-[#FBF9F5]/12 dark:bg-[#171410]">
              当前筛选条件下暂无匹配标本，可清空关键词或切换展厅查看全馆档案。
            </div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {visibleSpecimens.map((item) => (
                <article
                  key={item.id}
                  className="group border border-[#1A1713]/12 bg-[#FFFFFF] transition-colors hover:border-[#2C4A3B] dark:border-[#FBF9F5]/12 dark:bg-[#171410] dark:hover:border-[#8FC7A9]"
                >
                  <button
                    type="button"
                    onClick={() => {
                      playDetent('zoom');
                      onInspectSpecimen(item);
                    }}
                    className="flex h-full w-full flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5AA27D]"
                  >
                    <ResilientSpecimenMedia item={item} />

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex items-baseline justify-between gap-2 text-[10px]">
                          <span className="font-mono-tabular text-[#787166] dark:text-[#9A9386] truncate">
                            {item.code}
                          </span>
                          <span className="shrink-0 text-[#2C4A3B] dark:text-[#8FC7A9]">
                            {item.unitLabel}
                          </span>
                        </div>
                        <h4 className="mt-2.5 font-serif-editorial text-lg font-semibold leading-snug group-hover:text-[#2C4A3B] dark:group-hover:text-[#8FC7A9]">
                          {item.name}
                        </h4>
                        {item.highlightRedline && (
                          <p className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-[#B83B2A] dark:text-[#E05A47]">
                            <ShieldAlert className="h-3 w-3 shrink-0" aria-hidden="true" />
                            <span>GB 15577 安全红线硬控项</span>
                          </p>
                        )}
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-[#1A1713]/10 pt-3 text-[11px] text-[#787166] dark:border-[#FBF9F5]/10 dark:text-[#9A9386]">
                        <span className="font-mono-tabular">
                          {item.quantityText}
                          {item.powerKw !== null ? ` · ${item.powerKw} kW` : ''}
                        </span>
                        <span className="inline-flex items-center gap-0.5 font-medium text-[#1A1713] dark:text-[#DFDBD2]">
                          <span>2× 档案</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
        )}
      </div>
    </section>
  );
};
