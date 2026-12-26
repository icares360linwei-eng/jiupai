import React from 'react';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { MUSEUM_PAGES, type PageId } from '../utils/routes';
import { AUDIENCE_PATHWAYS, type LangCode } from '../data/jiupaiData';
import { playDetent } from '../utils/soundEngine';

interface HomeDirectorySectionProps {
  onNavigatePage: (page: PageId) => void;
  onJumpInternational: (lang: LangCode) => void;
  onNavigateLegacy: (anchor: string) => void;
  onReplayBoot: () => void;
}

export const HomeDirectorySection: React.FC<HomeDirectorySectionProps> = ({
  onNavigatePage,
  onJumpInternational,
  onNavigateLegacy,
  onReplayBoot,
}) => {
  const wings = MUSEUM_PAGES.filter((p) => p.id !== 'home');

  return (
    <section
      id="home-directory"
      data-surface="light"
      className="bg-[#F8F7F4] py-24 text-[#1A1713] dark:bg-[#110F0C] dark:text-[#FBF9F5] lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14 space-y-24">
        {/* Part 1: Nine Dedicated Exhibition Wings Directory */}
        <div className="space-y-12">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#1A1713]/12 pb-8 dark:border-[#FBF9F5]/12">
            <div className="max-w-2xl">
              <p className="font-mono-tabular text-xs tracking-[0.22em] text-[#2C4A3B] dark:text-[#8FC7A9]">
                MUSEUM DIRECTORY · 全馆九大独立展厅
              </p>
              <h2 className="mt-3 font-serif-editorial text-3xl font-semibold tracking-tight sm:text-4xl">
                一厅一器，分卷步入九派工业全貌
              </h2>
            </div>
            <div className="flex flex-col items-start gap-3 sm:items-end">
              <p className="max-w-md text-sm leading-relaxed text-[#534E46] dark:text-[#B5AEA1]">
                九大专题展厅以独立页面呈现，从 L1 跨国海运走廊逐级下钻至 L5 工业标本与组织现场，保持每座展厅充裕的视觉留白与专注操作空间。
              </p>
              <button
                type="button"
                onClick={() => {
                  playDetent('switch');
                  onReplayBoot();
                }}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2C4A3B] hover:underline dark:text-[#8FC7A9] cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>重播开机序幕</span>
              </button>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {wings.map((wing) => (
              <button
                key={wing.id}
                type="button"
                onClick={() => {
                  playDetent('zoom');
                  if (wing.id === 'international') {
                    onJumpInternational('en');
                  } else {
                    onNavigatePage(wing.id);
                  }
                }}
                className="group flex flex-col justify-between border border-[#1A1713]/12 bg-[#FFFFFF] p-7 text-left transition-colors hover:border-[#2C4A3B] dark:border-[#FBF9F5]/12 dark:bg-[#171410] dark:hover:border-[#8FC7A9] cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs font-mono-tabular">
                    <span className="font-semibold text-[#2C4A3B] dark:text-[#8FC7A9]">
                      {wing.code} · {wing.level}
                    </span>
                    <span className="text-[#8E877B]">
                      {wing.surface === 'dark' ? '暗房展厅' : '白盒展厅'}
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif-editorial text-xl font-semibold leading-snug group-hover:text-[#2C4A3B] dark:group-hover:text-[#8FC7A9]">
                    {wing.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#534E46] dark:text-[#B5AEA1]">
                    {wing.subtitle}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#1A1713]/10 pt-4 text-xs font-medium text-[#1A1713] dark:border-[#FBF9F5]/10 dark:text-[#DFDBD2]">
                  <span>进入该展厅</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#2C4A3B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-[#8FC7A9]"
                    aria-hidden="true"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Part 2: Four Curated Visitor Journeys (Calm Editorial Band) */}
        <div className="border-t border-[#1A1713]/12 pt-16 dark:border-[#FBF9F5]/12 space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono-tabular text-xs tracking-[0.22em] text-[#787166] dark:text-[#9A9386]">
                CURATED ROUTES · 按来访身份推荐首站
              </p>
              <h2 className="mt-2 font-serif-editorial text-2xl font-semibold sm:text-3xl">
                您从哪一方来？
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                playDetent('tick');
                onNavigatePage('about');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2C4A3B] hover:underline dark:text-[#8FC7A9] cursor-pointer"
            >
              <span>查看完整合作指引与隔离声明 (P08)</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCE_PATHWAYS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  playDetent('zoom');
                  if (p.autoLang) {
                    onJumpInternational(p.autoLang);
                  } else {
                    onNavigateLegacy(p.targetAnchor);
                  }
                }}
                className="group flex flex-col justify-between border border-[#1A1713]/10 bg-transparent p-6 text-left transition-colors hover:border-[#2C4A3B] hover:bg-[#FFFFFF] dark:border-[#FBF9F5]/12 dark:hover:border-[#8FC7A9] dark:hover:bg-[#171410] cursor-pointer"
              >
                <div>
                  <span className="font-mono-tabular text-[11px] font-semibold text-[#2C4A3B] dark:text-[#8FC7A9]">
                    PATH {p.code}
                  </span>
                  <h3 className="mt-2.5 font-serif-editorial text-lg font-semibold">
                    {p.role}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#534E46] dark:text-[#B5AEA1]">
                    {p.need}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1 text-xs font-medium text-[#2C4A3B] dark:text-[#8FC7A9]">
                  <span>由此启程</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
