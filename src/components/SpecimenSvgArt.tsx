import React from 'react';
import type { SpecimenItem } from '../data/jiupaiData';

interface SpecimenSvgArtProps {
  variant: NonNullable<SpecimenItem['svgVariant']>;
}

export const SpecimenSvgArt: React.FC<SpecimenSvgArtProps> = ({ variant }) => {
  return (
    <svg
      viewBox="0 0 320 240"
      role="img"
      aria-label="九派 STE 工业标本等轴测线框图谱"
      className="h-full w-full select-none"
    >
      {/* Subtle architectural travertine backdrop */}
      <rect width="320" height="240" fill="#F1EEE7" />
      <defs>
        <pattern id={`grid-${variant}`} width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(44,74,59,0.06)" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="320" height="240" fill={`url(#grid-${variant})`} />

      {/* Travertine Plinth Base */}
      <polygon points="160,122 254,166 160,210 66,166" fill="#E3DDD0" stroke="#C8C0AF" strokeWidth="1" />
      <polygon points="66,166 160,210 160,220 66,176" fill="#CFC6B4" />
      <polygon points="254,166 160,210 160,220 254,176" fill="#BDB3A0" />

      {variant === 'pyrolysis' && (
        <g stroke="#2C4A3B" strokeWidth="1.5" fill="#FBF9F5">
          {/* Rotary Pyrolysis Kiln */}
          <path d="M 104 146 L 182 110 L 194 134 L 116 170 Z" />
          <ellipse cx="110" cy="158" rx="9" ry="13" fill="#2C4A3B" />
          {/* Secondary Combustion Tower >=850C */}
          <rect x="184" y="64" width="28" height="92" fill="#FBF9F5" />
          <line x1="198" y1="64" x2="198" y2="42" stroke="#B83B2A" strokeWidth="1.6" />
          <circle cx="198" cy="38" r="4" fill="#B83B2A" stroke="none" />
          <text x="160" y="26" textAnchor="middle" fill="#2C4A3B" stroke="none" fontSize="9.5" fontFamily="IBM Plex Mono">
            U05 · ≥850℃/≥2s PYROLYSIS
          </text>
        </g>
      )}

      {variant === 'pellet' && (
        <g stroke="#2C4A3B" strokeWidth="1.5" fill="#FBF9F5">
          {/* Heavy Ring-Die Pellet Mill */}
          <polygon points="134,54 186,54 174,84 146,84" fill="#EAE4D8" />
          <rect x="122" y="84" width="76" height="72" />
          <circle cx="160" cy="120" r="22" fill="#F4F0E8" />
          <circle cx="160" cy="120" r="9" fill="#2C4A3B" />
          <text x="160" y="26" textAnchor="middle" fill="#2C4A3B" stroke="none" fontSize="9.5" fontFamily="IBM Plex Mono">
            U03A · RING-DIE ENplus A1
          </text>
        </g>
      )}

      {variant === 'boiler' && (
        <g stroke="#2C4A3B" strokeWidth="1.5" fill="#FBF9F5">
          {/* 35 t/h 1.6 MPa CFB Boiler & Steam Header */}
          <rect x="108" y="68" width="64" height="92" />
          <line x1="120" y1="90" x2="160" y2="90" stroke="#B83B2A" strokeWidth="1.5" />
          <line x1="120" y1="104" x2="160" y2="104" stroke="#B83B2A" strokeWidth="1.5" />
          <rect x="184" y="84" width="32" height="76" fill="#E6EFEA" />
          <path d="M 172 96 L 184 96 M 200 84 L 200 46" stroke="#2C4A3B" strokeWidth="1.8" />
          <text x="160" y="26" textAnchor="middle" fill="#2C4A3B" stroke="none" fontSize="9.5" fontFamily="IBM Plex Mono">
            U11 · 35 t/h @ 1.6 MPa STEAM
          </text>
        </g>
      )}

      {variant === 'safety' && (
        <g stroke="#B83B2A" strokeWidth="1.6" fill="#FBF9F5">
          {/* GB 15577 Isolation Valve & Flameless Vent */}
          <rect x="116" y="102" width="88" height="36" />
          <polygon points="160,54 190,102 130,102" fill="#FDEEEB" />
          <circle cx="160" cy="120" r="10" fill="#B83B2A" />
          <text x="160" y="26" textAnchor="middle" fill="#B83B2A" stroke="none" fontSize="9.5" fontFamily="IBM Plex Mono">
            GB 15577 · EXPLOSION ISOLATION
          </text>
        </g>
      )}

      {variant === 'thermal' && (
        <g stroke="#2C4A3B" strokeWidth="1.5" fill="#FBF9F5">
          {/* Dual-Spectrum IR Camera & Deep Core Probes */}
          <rect x="128" y="66" width="64" height="34" />
          <circle cx="148" cy="83" r="8" fill="#B83B2A" stroke="none" />
          <circle cx="174" cy="83" r="6" fill="#2C4A3B" stroke="none" />
          <line x1="160" y1="100" x2="160" y2="164" stroke="#B83B2A" strokeDasharray="3 3" />
          <line x1="130" y1="118" x2="130" y2="158" stroke="#5AA27D" />
          <line x1="190" y1="118" x2="190" y2="158" stroke="#5AA27D" />
          <text x="160" y="26" textAnchor="middle" fill="#B83B2A" stroke="none" fontSize="9.5" fontFamily="IBM Plex Mono">
            55/65℃ · IR + 240 PROBES
          </text>
        </g>
      )}

      {variant === 'feedstock' && (
        <g stroke="#2C4A3B" strokeWidth="1.4">
          {/* 4-Compartment Biomass Spectrum Sample Tray */}
          <rect x="104" y="88" width="112" height="68" fill="#FBF9F5" />
          <line x1="160" y1="88" x2="160" y2="156" />
          <line x1="104" y1="122" x2="216" y2="122" />
          <circle cx="132" cy="105" r="10" fill="#5AA27D" stroke="none" />
          <circle cx="188" cy="105" r="10" fill="#8C652D" stroke="none" />
          <circle cx="132" cy="139" r="10" fill="#2C4A3B" stroke="none" />
          <circle cx="188" cy="139" r="10" fill="#B88B4A" stroke="none" />
          <text x="160" y="26" textAnchor="middle" fill="#2C4A3B" stroke="none" fontSize="9.5" fontFamily="IBM Plex Mono">
            L5-A · 17 FEEDSTOCK AI×DT
          </text>
        </g>
      )}
    </svg>
  );
};
