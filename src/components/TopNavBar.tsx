import React, { useState } from 'react';
import { Search, Menu, X } from 'lucide-react';
import { playDetent } from '../utils/soundEngine';

interface TopNavBarProps {
  activeSection: string;
  isDarkHeader: boolean;
  overlayMode?: boolean;
  hidden?: boolean;
  onOpenCommand: () => void;
  onNavigate: (anchor: string) => void;
}

const NAV_LINKS = [
  { id: 'corridors', label: '空间走廊', anchor: '#/corridors' },
  { id: 'campus', label: '主厂工艺', anchor: '#/campus' },
  { id: 'flow', label: '五流网络', anchor: '#/flow' },
  { id: 'specimens', label: '标本矩阵', anchor: '#/specimens' },
  { id: 'international', label: '组织国际', anchor: '#/international' },
];

export const TopNavBar: React.FC<TopNavBarProps> = ({
  activeSection,
  isDarkHeader,
  overlayMode = false,
  hidden = false,
  onOpenCommand,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, anchor: string) => {
    e.preventDefault();
    playDetent('tick');
    setMobileOpen(false);
    onNavigate(anchor);
  };

  return (
    <header
      data-surface={isDarkHeader ? 'dark' : 'light'}
      aria-hidden={hidden || undefined}
      className={`${
        overlayMode ? 'fixed inset-x-0 top-0' : 'sticky top-0'
      } z-40 border-b backdrop-blur-md transition-all duration-300 ${
        hidden ? 'pointer-events-none -translate-y-full opacity-0' : 'translate-y-0 opacity-100'
      } ${
        isDarkHeader
          ? 'border-[#FBF9F5]/12 bg-[#0D0B08]/92 text-[#FBF9F5]'
          : 'border-[#1A1713]/10 bg-[#F8F7F4]/92 text-[#1A1713]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-8 px-6 sm:px-10 lg:px-14">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => handleLinkClick(e, '#/')}
          className={`font-serif-editorial text-xl font-semibold tracking-[0.14em] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#5AA27D] ${
            isDarkHeader
              ? 'text-[#FBF9F5] hover:text-[#8FC7A9]'
              : 'text-[#1A1713] hover:text-[#2C4A3B]'
          }`}
        >
          九派全书
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="主导航"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.anchor}
                onClick={(e) => handleLinkClick(e, link.anchor)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#5AA27D] ${
                  isDarkHeader
                    ? isActive
                      ? 'text-[#8FC7A9]'
                      : 'text-[#D4CEC2] hover:text-[#FBF9F5]'
                    : isActive
                      ? 'text-[#2C4A3B]'
                      : 'text-[#534E46] hover:text-[#1A1713]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-[21px] h-[2px] ${
                      isDarkHeader ? 'bg-[#5AA27D]' : 'bg-[#2C4A3B]'
                    }`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              playDetent('tick');
              onOpenCommand();
            }}
            aria-label="打开全域检索"
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5AA27D] ${
              isDarkHeader
                ? 'bg-[#FBF9F5] text-[#0D0B08] hover:bg-[#E8E3D9]'
                : 'bg-[#1A1713] text-[#FBF9F5] hover:bg-[#2C4A3B]'
            }`}
          >
            <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>全域检索</span>
            <kbd className="hidden sm:inline-block font-mono-tabular text-[10px] opacity-65">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? '关闭导航菜单' : '打开导航菜单'}
            aria-expanded={mobileOpen}
            className={`inline-flex h-10 w-10 items-center justify-center border md:hidden cursor-pointer ${
              isDarkHeader
                ? 'border-[#FBF9F5]/20 text-[#FBF9F5]'
                : 'border-[#1A1713]/15 text-[#1A1713]'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className={`border-t px-6 py-4 md:hidden ${
            isDarkHeader
              ? 'border-[#FBF9F5]/12 bg-[#0D0B08] text-[#FBF9F5]'
              : 'border-[#1A1713]/10 bg-[#F8F7F4] text-[#1A1713]'
          }`}
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.anchor}
                onClick={(e) => handleLinkClick(e, link.anchor)}
                className="py-2.5 text-sm font-medium border-b border-current/10 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
