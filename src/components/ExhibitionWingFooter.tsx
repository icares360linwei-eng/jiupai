import React from 'react';
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react';
import { getAdjacentPages, getPageMeta, MUSEUM_PAGES, type PageId } from '../utils/routes';
import { playDetent } from '../utils/soundEngine';

interface ExhibitionWingFooterProps {
  currentPage: PageId;
  onNavigatePage: (page: PageId) => void;
}

export const ExhibitionWingFooter: React.FC<ExhibitionWingFooterProps> = ({
  currentPage,
  onNavigatePage,
}) => {
  if (currentPage === 'home') return null;

  const meta = getPageMeta(currentPage);
  const { prev, next } = getAdjacentPages(currentPage);
  const isDark = meta.surface === 'dark';
  const currentIdx = MUSEUM_PAGES.findIndex((p) => p.id === currentPage);

  return (
    <nav
      aria-label="展厅上下页导览"
      className={`border-t transition-colors ${
        isDark
          ? 'border-[#FBF9F5]/12 bg-[#0A0806] text-[#FBF9F5]'
          : 'border-[#1A1713]/10 bg-[#F3F1EC] text-[#1A1713] dark:border-[#FBF9F5]/12 dark:bg-[#0E0C09] dark:text-[#FBF9F5]'
      }`}
    >
      <div className="mx-auto max-w-[1320px] px-6 py-12 sm:px-10 lg:px-14">
        <div className="grid items-center gap-6 sm:grid-cols-3">
          {/* Previous Wing */}
          <div className="flex justify-start">
            {prev && (
              <button
                type="button"
                onClick={() => {
                  playDetent('tick');
                  onNavigatePage(prev.id);
                }}
                className={`group inline-flex items-center gap-3 text-left transition-colors cursor-pointer ${
                  isDark
                    ? 'text-[#C8C1B4] hover:text-[#FBF9F5]'
                    : 'text-[#534E46] hover:text-[#1A1713] dark:text-[#B5AEA1] dark:hover:text-[#FBF9F5]'
                }`}
              >
                <ArrowLeft
                  className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-x-1"
                  aria-hidden="true"
                />
                <span>
                  <span className="block font-mono-tabular text-[11px] tracking-wider opacity-70">
                    上一展厅 · {prev.code}
                  </span>
                  <span className="mt-0.5 block font-serif-editorial text-base font-semibold">
                    {prev.shortTitle}
                  </span>
                </span>
              </button>
            )}
          </div>

          {/* Center Exhibition Progress & Back to Atrium */}
          <div className="flex flex-col items-center justify-center text-center">
            <span className="font-mono-tabular text-[11px] tracking-[0.22em] opacity-65">
              {meta.code} / P09 · {meta.level}
            </span>
            <button
              type="button"
              onClick={() => {
                playDetent('zoom');
                onNavigatePage('home');
              }}
              className={`mt-2 inline-flex items-center gap-1.5 text-xs font-medium transition-colors cursor-pointer ${
                isDark
                  ? 'text-[#8FC7A9] hover:text-[#FBF9F5]'
                  : 'text-[#2C4A3B] hover:text-[#1A1713] dark:text-[#8FC7A9]'
              }`}
            >
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>返回全馆展厅总览</span>
            </button>
            <div className="mt-3 flex items-center gap-1.5" aria-hidden="true">
              {MUSEUM_PAGES.slice(1).map((p, idx) => (
                <span
                  key={p.id}
                  className={`h-[2px] transition-all ${
                    idx + 1 === currentIdx
                      ? 'w-5 bg-[#5AA27D]'
                      : isDark
                        ? 'w-2 bg-[#FBF9F5]/20'
                        : 'w-2 bg-[#1A1713]/15 dark:bg-[#FBF9F5]/20'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Next Wing */}
          <div className="flex justify-end">
            {next ? (
              <button
                type="button"
                onClick={() => {
                  playDetent('tick');
                  onNavigatePage(next.id);
                }}
                className={`group inline-flex items-center gap-3 text-right transition-colors cursor-pointer ${
                  isDark
                    ? 'text-[#C8C1B4] hover:text-[#FBF9F5]'
                    : 'text-[#534E46] hover:text-[#1A1713] dark:text-[#B5AEA1] dark:hover:text-[#FBF9F5]'
                }`}
              >
                <span>
                  <span className="block font-mono-tabular text-[11px] tracking-wider opacity-70">
                    下一展厅 · {next.code}
                  </span>
                  <span className="mt-0.5 block font-serif-editorial text-base font-semibold">
                    {next.shortTitle}
                  </span>
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  playDetent('zoom');
                  onNavigatePage('corridors');
                }}
                className={`group inline-flex items-center gap-3 text-right transition-colors cursor-pointer ${
                  isDark
                    ? 'text-[#8FC7A9] hover:text-[#FBF9F5]'
                    : 'text-[#2C4A3B] hover:text-[#1A1713] dark:text-[#8FC7A9]'
                }`}
              >
                <span>
                  <span className="block font-mono-tabular text-[11px] tracking-wider opacity-75">
                    重新巡展 · P01
                  </span>
                  <span className="mt-0.5 block font-serif-editorial text-base font-semibold">
                    回到跨国走廊
                  </span>
                </span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
