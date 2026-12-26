import React, { useState, useRef, useEffect } from 'react';
import { GLOSSARY_TERMS } from '../data/jiupaiData';

interface TermTooltipProps {
  termKey: keyof typeof GLOSSARY_TERMS;
  children?: React.ReactNode;
  darkSurface?: boolean;
}

export const TermTooltip: React.FC<TermTooltipProps> = ({
  termKey,
  children,
  darkSurface = false,
}) => {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const entry = GLOSSARY_TERMS[termKey];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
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

  if (!entry) {
    return <>{children ?? termKey}</>;
  }

  return (
    <span
      ref={wrapperRef}
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={`查看术语释义：${entry.label}`}
        className={`inline cursor-help border-b border-dotted transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#5AA27D] ${
          darkSurface
            ? 'border-[#8FC7A9]/70 text-[#EFECE6] hover:border-[#5AA27D] hover:text-[#8FC7A9]'
            : 'border-[#2C4A3B]/55 text-inherit hover:border-[#2C4A3B] hover:text-[#2C4A3B] dark:border-[#8FC7A9]/70 dark:hover:text-[#8FC7A9]'
        }`}
      >
        {children ?? entry.label}
      </button>

      {open && (
        <span
          role="tooltip"
          className="absolute bottom-full left-1/2 z-50 mb-2.5 block w-72 -translate-x-1/2 border border-[#2C4A3B]/35 bg-[#12100C]/98 p-3.5 text-left text-[#F4F0E8] shadow-2xl backdrop-blur-md"
        >
          <span className="flex items-baseline justify-between gap-2 border-b border-[#F4F0E8]/12 pb-1.5">
            <span className="font-mono text-[11px] font-medium tracking-wider text-[#7DC49F]">
              {entry.code}
            </span>
            <span className="text-[10px] tracking-wider text-[#A8A295]">
              {entry.domain}
            </span>
          </span>
          <span className="mt-2 block font-serif text-sm font-medium text-[#FBF9F5]">
            {entry.title}
          </span>
          <span className="mt-1.5 block text-xs leading-relaxed text-[#CFC9BC]">
            {entry.plainText}
          </span>
        </span>
      )}
    </span>
  );
};
