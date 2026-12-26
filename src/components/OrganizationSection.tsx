import React, { useState } from 'react';
import { Crosshair, Search, Users } from 'lucide-react';
import {
  CAMPUS_STAFFING,
  COUNTY_STAFFING,
  FEATURED_ROLES,
  type FeaturedRole,
} from '../data/jiupaiData';
import { playDetent } from '../utils/soundEngine';

interface OrganizationSectionProps {
  onTeleportStation: (anchor: string, stationName: string) => void;
  onInspectRole: (role: FeaturedRole) => void;
  onNavigate: (anchor: string) => void;
}

const CAT_COLORS: Record<string, string> = {
  ops: '#2C4A3B',
  tech: '#4B8B71',
  safety: '#B83B2A',
  governance: '#96703B',
};

export const OrganizationSection: React.FC<OrganizationSectionProps> = ({
  onTeleportStation,
  onInspectRole,
  onNavigate,
}) => {
  const [scope, setScope] = useState<'campus' | 'county'>('campus');
  const [employeeQuery, setEmployeeQuery] = useState('');

  const list = scope === 'campus' ? CAMPUS_STAFFING : COUNTY_STAFFING;
  const totalCount = list.reduce((acc, item) => acc + item.count, 0);

  const q = employeeQuery.trim().toLowerCase();
  const filteredList = q
    ? list.filter((g) => `${g.name} ${g.shiftNote} ${g.stationLabel}`.toLowerCase().includes(q))
    : list;

  return (
    <section
      id="organization"
      data-surface="dark"
      className="darkroom-surface bg-[#0D0B08] py-14 text-[#FBF9F5] lg:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14 space-y-16">
        {/* Quiet Governance & International Wing Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#FBF9F5]/12 pb-5 text-xs text-[#9A9386]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {[
              { id: '#/organization', code: 'P07', label: '562 人组织矩阵', active: true },
              { id: '#/about', code: 'P08', label: '合作关于与指路', active: false },
              { id: '#/international', code: 'P09', label: 'International (EN)', active: false },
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
          <span className="font-mono-tabular text-[11px] opacity-70">组织与国际展区</span>
        </div>

        {/* Header + "我是员工" Quick Station Finder */}
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs tracking-[0.2em] text-[#8FC7A9]">
              P07 · 组织架构与 562 人全岗位矩阵
            </p>
            <h1 className="mt-3 font-serif-editorial text-3xl font-semibold tracking-tight sm:text-4xl">
              562 人编制矩形树图与「瞬移至驻守现场」
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#C8C1B4]">
              主园区定编 <span className="font-mono-tabular text-[#FBF9F5]">167 人</span>（常年 145 人 + G0b 榨季 22 人，含 ROLE-13/14 等 8 岗共用 18 人中控编制），联动 13 家县域代工厂 <span className="font-mono-tabular text-[#FBF9F5]">395 人</span>。点击任意岗系或岗位卡可一键跨页瞬移直飞其驻守展厅。
            </p>
          </div>

          <div className="flex w-full sm:w-auto flex-wrap items-center gap-3">
            {/* Employee Quick Role Search */}
            <div className="relative w-full sm:w-56">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9A9386]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={employeeQuery}
                onChange={(e) => setEmployeeQuery(e.target.value)}
                aria-label="我是员工：按岗位或驻守微区快速检索"
                placeholder="我是员工 · 检索岗位或微区…"
                className="w-full border border-[#FBF9F5]/18 bg-[#15120E] py-2 pl-8 pr-3 text-xs text-[#FBF9F5] placeholder:text-[#8E877B] focus:border-[#8FC7A9] focus:outline-none"
              />
            </div>

            <div
              role="group"
              aria-label="切换主园区与县域代工厂编制"
              className="flex border border-[#FBF9F5]/16 text-xs"
            >
              <button
                type="button"
                onClick={() => {
                  playDetent('switch');
                  setScope('campus');
                }}
                aria-pressed={scope === 'campus'}
                className={`px-3.5 py-2 transition-colors cursor-pointer whitespace-nowrap ${
                  scope === 'campus'
                    ? 'bg-[#2C4A3B] text-[#FBF9F5] font-medium'
                    : 'text-[#B5AEA1] hover:text-[#FBF9F5]'
                }`}
              >
                主园区 · 167 人
              </button>
              <button
                type="button"
                onClick={() => {
                  playDetent('switch');
                  setScope('county');
                }}
                aria-pressed={scope === 'county'}
                className={`px-3.5 py-2 transition-colors cursor-pointer whitespace-nowrap ${
                  scope === 'county'
                    ? 'bg-[#2C4A3B] text-[#FBF9F5] font-medium'
                    : 'text-[#B5AEA1] hover:text-[#FBF9F5]'
                }`}
              >
                13 县域厂 · 395 人
              </button>
            </div>
          </div>
        </div>

        {/* Architectural Proportional Museum Treemap */}
        <div className="border border-[#FBF9F5]/14 bg-[#15120E] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-2 font-mono-tabular text-[#8FC7A9]">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {scope === 'campus' ? '主园区 10 大岗系编制矩形树图' : '13 家县域代工厂 5 大岗系编制矩形树图'}
              </span>
            </span>
            <span className="font-mono-tabular text-[#DFDBD2]">
              本视图合计 {totalCount} 人 · 点击任意区块跨页瞬移至驻守展厅
            </span>
          </div>

          <div className="grid grid-cols-12 gap-3.5">
            {filteredList.map((g) => {
              const pct = ((g.count / totalCount) * 100).toFixed(1);
              const colSpanClass =
                g.count >= 90
                  ? 'col-span-12 sm:col-span-6 lg:col-span-5'
                  : g.count >= 30
                    ? 'col-span-12 sm:col-span-6 lg:col-span-4'
                    : g.count >= 16
                      ? 'col-span-6 sm:col-span-4 lg:col-span-3'
                      : 'col-span-6 sm:col-span-4 lg:col-span-3';

              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => {
                    playDetent('teleport');
                    onTeleportStation(g.stationAnchor, g.stationLabel);
                  }}
                  style={{ borderTopColor: CAT_COLORS[g.category] ?? '#5AA27D' }}
                  className={`${colSpanClass} group flex min-h-[132px] flex-col justify-between border border-[#FBF9F5]/12 border-t-2 bg-[#1B1712] p-5 text-left transition-colors hover:border-[#8FC7A9] hover:bg-[#221E18] cursor-pointer`}
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono-tabular text-[10px] text-[#9A9386]">
                        {g.categoryLabel}
                      </span>
                      <span className="font-mono-tabular text-lg font-semibold text-[#FBF9F5]">
                        {g.count}
                        <span className="ml-0.5 text-[10px] font-normal text-[#9A9386]">人</span>
                      </span>
                    </div>
                    <h2 className="mt-2 text-xs font-semibold leading-snug text-[#EFECE5] group-hover:text-[#8FC7A9]">
                      {g.name}
                    </h2>
                    <p className="mt-1.5 text-[11px] text-[#9A9386]">
                      {g.sharedNote ?? g.shiftNote}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-1 border-t border-[#FBF9F5]/8 pt-2.5 text-[10px] font-mono-tabular">
                    <span className="text-[#8FC7A9]">{pct}%</span>
                    <span className="inline-flex items-center gap-1 text-[#C8C1B4] group-hover:text-[#FBF9F5]">
                      <Crosshair className="h-3 w-3" aria-hidden="true" />
                      <span className="truncate">{g.stationLabel}</span>
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Corridor & Compliance Roles (Airy 2-Column Museum Plaques) */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-serif-editorial text-2xl font-semibold text-[#FBF9F5]">
              关键驻场与合规岗位（含 8 岗共用 18 人中控说明）
            </h2>
            <span className="text-xs text-[#9A9386]">
              支持一键「瞬移至驻守现场」跨页直达或展开职责档案
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {FEATURED_ROLES.map((role) => (
              <article
                key={role.code}
                className="flex flex-col justify-between border border-[#FBF9F5]/14 bg-[#15120E] p-7"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 text-[11px] font-mono-tabular">
                    <span className="text-[#8FC7A9]">{role.code}</span>
                    <span className="text-[#9A9386]">{role.headcountNote}</span>
                  </div>
                  <h4 className="mt-2 font-serif-editorial text-lg font-semibold leading-snug text-[#FBF9F5]">
                    {role.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#C8C1B4]">{role.duty}</p>
                  <p className="mt-3 text-[11px] text-[#9A9386]">
                    {role.standards.join(' · ')}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#FBF9F5]/10 pt-3 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      playDetent('teleport');
                      onTeleportStation(role.stationAnchor, role.stationName);
                    }}
                    className="inline-flex items-center gap-1.5 font-medium text-[#8FC7A9] hover:text-[#FBF9F5] cursor-pointer"
                  >
                    <Crosshair className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>瞬移至驻守现场</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playDetent('tick');
                      onInspectRole(role);
                    }}
                    className="text-[#B5AEA1] hover:text-[#FBF9F5] cursor-pointer"
                  >
                    岗位详档
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
