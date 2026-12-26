import React, { useState, useRef, useEffect } from 'react';
import { Compass, X, Volume2, VolumeX, Lock, RotateCcw } from 'lucide-react';
import type { ThemeMode } from '../data/jiupaiData';
import { playDetent } from '../utils/soundEngine';

import type { PageId } from '../utils/routes';

interface CuratorialNavigatorProps {
  currentPage: PageId;
  themeMode: ThemeMode;
  onChangeThemeMode: (mode: ThemeMode) => void;
  soundOn: boolean;
  onToggleSound: () => void;
  onNavigate: (anchor: string) => void;
  onReplayBoot: () => void;
  onOpenReviewGate: () => void;
}

const CHAPTERS: { id: PageId; code: string; label: string; anchor: string }[] = [
  { id: 'home', code: 'P00', label: '五幕卷首序厅', anchor: '#/' },
  { id: 'corridors', code: 'P01', label: '跨国走廊 · 动态航线', anchor: '#/corridors' },
  { id: 'basin', code: 'P02', label: '流域共生 · 水文与峰谷钟', anchor: '#/basin' },
  { id: 'campus', code: 'P03', label: '九江主厂 · 无极光学拉幕', anchor: '#/campus' },
  { id: 'process', code: 'P04', label: '工艺长卷 · G0b 与方程实验', anchor: '#/process' },
  { id: 'flow', code: 'P05', label: '五流网络 · 桑基与微缩图', anchor: '#/flow' },
  { id: 'specimens', code: 'P06', label: '五馆标本 · AI×DT 结渣矩阵', anchor: '#/specimens' },
  { id: 'organization', code: 'P07', label: '562人树图 · 瞬移驻守现场', anchor: '#/organization' },
  { id: 'about', code: 'P08', label: '受众指路 · 合作与关于', anchor: '#/about' },
  { id: 'international', code: 'P09', label: 'International (EN/ZH/JA)', anchor: '#/international' },
];

export const CuratorialNavigator: React.FC<CuratorialNavigatorProps> = ({
  currentPage,
  themeMode,
  onChangeThemeMode,
  soundOn,
  onToggleSound,
  onNavigate,
  onReplayBoot,
  onOpenReviewGate,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close cleanly when clicking outside or pressing Escape (never blocks interaction)
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="fixed bottom-5 right-5 z-40">
      {open && (
        <div
          role="dialog"
          aria-label="全卷策展导览器"
          className="mb-3 w-80 border border-[#FBF9F5]/16 bg-[#12100C]/96 p-4 text-[#FBF9F5] shadow-2xl backdrop-blur-md"
        >
          <div className="flex items-center justify-between border-b border-[#FBF9F5]/12 pb-3">
            <span className="font-serif-editorial text-sm font-semibold tracking-wider">
              九派全书 · 策展导览
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="收起导览器"
              className="p-1 text-[#A8A295] hover:text-[#FBF9F5] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Lighting / Theme Mode */}
          <div className="mt-3">
            <p className="text-[11px] tracking-wider text-[#9A9386]">展厅照明模式</p>
            <div className="mt-1.5 grid grid-cols-3 border border-[#FBF9F5]/14 text-xs">
              {(
                [
                  { id: 'auto', label: '随段落' },
                  { id: 'light', label: '锁浅宣纸' },
                  { id: 'dark', label: '锁深暗房' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    playDetent('switch');
                    onChangeThemeMode(m.id);
                  }}
                  aria-pressed={themeMode === m.id}
                  className={`py-1.5 text-center transition-colors cursor-pointer ${
                    themeMode === m.id
                      ? 'bg-[#2C4A3B] text-[#FBF9F5] font-medium'
                      : 'text-[#C8C1B4] hover:text-[#FBF9F5]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tactile Audio Toggle */}
          <div className="mt-3 flex items-center justify-between border-b border-[#FBF9F5]/12 pb-3 text-xs">
            <span className="text-[#9A9386]">精密棘轮阻尼声景</span>
            <button
              type="button"
              onClick={onToggleSound}
              className="inline-flex items-center gap-1.5 text-[#DFDBD2] hover:text-[#8FC7A9] cursor-pointer"
            >
              {soundOn ? <Volume2 className="h-3.5 w-3.5 text-[#8FC7A9]" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span>{soundOn ? '已开启' : '静音'}</span>
            </button>
          </div>

          {/* P00-P09 Multi-Page Directory */}
          <div className="mt-2.5 max-h-64 overflow-y-auto scrollbar-subtle space-y-0.5">
            {CHAPTERS.map((ch) => {
              const active = ch.id === currentPage;
              return (
                <button
                  key={ch.code}
                  type="button"
                  onClick={() => {
                    playDetent('tick');
                    setOpen(false);
                    onNavigate(ch.anchor);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`flex w-full items-center gap-3 px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#2C4A3B] text-[#FBF9F5] font-medium'
                      : 'text-[#DFDBD2] hover:bg-[#FBF9F5]/8 hover:text-[#8FC7A9]'
                  }`}
                >
                  <span className="font-mono-tabular text-[11px] text-[#8FC7A9]">{ch.code}</span>
                  <span className="truncate">{ch.label}</span>
                </button>
              );
            })}
          </div>

          {/* Replay Boot + Review Layer Entry */}
          <div className="mt-3 space-y-1 border-t border-[#FBF9F5]/12 pt-3">
            <button
              type="button"
              onClick={() => {
                playDetent('switch');
                setOpen(false);
                onReplayBoot();
              }}
              className="flex w-full items-center justify-between px-2 py-1.5 text-xs text-[#DFDBD2] hover:bg-[#FBF9F5]/8 hover:text-[#8FC7A9] cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5">
                <RotateCcw className="h-3.5 w-3.5 text-[#8FC7A9]" aria-hidden="true" />
                <span>重播开机序幕</span>
              </span>
              <span className="font-mono-tabular text-[10px] text-[#9A9386]">Stage 0</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playDetent('switch');
                setOpen(false);
                onOpenReviewGate();
              }}
              className="flex w-full items-center justify-between px-2 py-1.5 text-xs text-[#C8C1B4] hover:bg-[#FBF9F5]/8 hover:text-[#FBF9F5] cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-[#B88B4A]" aria-hidden="true" />
                <span>P10–P12 审议与运营入口</span>
              </span>
              <span className="font-mono-tabular text-[10px] text-[#9A9386]">门禁</span>
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          playDetent('tick');
          setOpen((prev) => !prev);
        }}
        aria-expanded={open}
        aria-label="打开全卷策展导览器"
        className="inline-flex items-center gap-2 border border-[#FBF9F5]/20 bg-[#15120E]/92 px-4 py-2.5 text-xs font-medium tracking-wider text-[#FBF9F5] shadow-xl backdrop-blur-md transition-colors hover:border-[#5AA27D] hover:bg-[#2C4A3B] cursor-pointer"
      >
        <Compass className="h-4 w-4 text-[#8FC7A9]" aria-hidden="true" />
        <span>导览</span>
      </button>
    </div>
  );
};
