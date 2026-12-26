import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { searchGlobalIndex } from '../utils/monographLogic';
import { playDetent } from '../utils/soundEngine';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (anchor: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const results = searchGlobalIndex(query);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="九派全书全域检索面板"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0D0B08]/75 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl border border-[#FBF9F5]/18 bg-[#14110D] text-[#FBF9F5] shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-[#FBF9F5]/12 px-4 py-3.5">
          <Search className="h-4 w-4 text-[#8FC7A9]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="检索工艺单元、原料 AIxDT、装备标本、走廊节点或岗位"
            placeholder="检索走廊、工艺单元（U05/U11）、原料（PKS/木屑）、标本或岗位…"
            className="flex-1 bg-transparent text-sm text-[#FBF9F5] placeholder:text-[#8E877B] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭全域检索"
            className="p-1 text-[#9A9386] hover:text-[#FBF9F5] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto scrollbar-subtle divide-y divide-[#FBF9F5]/8">
          {results.length === 0 ? (
            <p className="p-8 text-center text-xs text-[#9A9386]">
              未找到匹配条目，请尝试输入「ENplus」「U11」「PKS」「35 t/h」或「总控」。
            </p>
          ) : (
            results.map((hit) => (
              <button
                key={hit.id}
                type="button"
                onClick={() => {
                  playDetent('zoom');
                  onClose();
                  onNavigate(hit.targetSection);
                }}
                className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition-colors hover:bg-[#FBF9F5]/6 cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="font-mono-tabular text-[#8FC7A9]">{hit.code}</span>
                    <span className="text-[#787166]">·</span>
                    <span className="text-[#9A9386]">{hit.category}</span>
                  </div>
                  <p className="mt-0.5 truncate text-sm font-medium text-[#FBF9F5]">{hit.title}</p>
                  <p className="truncate text-xs text-[#A8A295]">{hit.subtitle}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8FC7A9]" aria-hidden="true" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
