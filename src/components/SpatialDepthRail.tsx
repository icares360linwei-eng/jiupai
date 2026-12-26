import React from 'react';
import { playDetent } from '../utils/soundEngine';

interface SpatialDepthRailProps {
  activeLevel: string;
  isDarkSurface: boolean;
  onNavigate: (anchor: string) => void;
}

const LEVELS = [
  { id: 'L1', label: '跨国走廊', anchor: '#/corridors' },
  { id: 'L2', label: '流域县域', anchor: '#/basin' },
  { id: 'L3', label: '九江主厂', anchor: '#/campus' },
  { id: 'L4', label: '工艺五流', anchor: '#/process' },
  { id: 'L5', label: '标本组织', anchor: '#/specimens' },
];

export const SpatialDepthRail: React.FC<SpatialDepthRailProps> = ({
  activeLevel,
  isDarkSurface,
  onNavigate,
}) => {
  return (
    <aside
      aria-label="空间纵深标尺 L1 至 L5"
      className="fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 2xl:flex flex-col items-end gap-1.5"
    >
      {LEVELS.map((lv) => {
        const active = activeLevel === lv.id;
        return (
          <button
            key={lv.id}
            type="button"
            onClick={() => {
              playDetent('zoom');
              onNavigate(lv.anchor);
            }}
            className={`group flex items-center gap-2 py-1 pr-1 text-right transition-colors cursor-pointer ${
              isDarkSurface
                ? active
                  ? 'text-[#8FC7A9]'
                  : 'text-[#9A9386] hover:text-[#FBF9F5]'
                : active
                  ? 'text-[#2C4A3B]'
                  : 'text-[#787166] hover:text-[#1A1713]'
            }`}
          >
            <span className="text-[10px] tracking-wider opacity-0 transition-opacity group-hover:opacity-100">
              {lv.label}
            </span>
            <span className="font-mono-tabular text-[11px] font-medium">
              {lv.id}
            </span>
            <span
              aria-hidden="true"
              className={`h-[1.5px] transition-all ${
                active
                  ? 'w-5 bg-[#5AA27D]'
                  : 'w-2 bg-current opacity-35 group-hover:w-3.5'
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
};
