import React from 'react';
import type { SceneBackdropProps } from './SceneBackdrop';
import { getSkyPalette, OUTLINE } from './locationTheme';

/**
 * loc_17_office_workplace — කාර්යාලය (Sri Lankan Government / Private Office)
 * Clean office interior with light gray-cream walls, frosted glass manager cabin in back,
 * wooden/metal desks stacked with manila file folders, desktop monitor, wall clock,
 * spinning ceiling fan, sunlit office window.
 * 100% Full-Bleed edge-to-edge (Anti-Border safe).
 */
export const Loc17OfficeWorkplace: React.FC<Omit<SceneBackdropProps, 'locationId'>> = ({
  timeOfDay = 'hot_midday',
  weather = 'clear',
  aspect = '16:9',
  frame = 0,
}) => {
  const sky = getSkyPalette(timeOfDay, weather);
  const fanAngle = (frame * 8) % 360;
  const clockMinAngle = (frame * 0.9) % 360;
  const screenGlow = 0.85 + Math.sin(frame / 14) * 0.12;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={aspect === '16:9' ? '0 0 1920 1080' : '420 0 1080 1920'}
      preserveAspectRatio="xMidYMid slice"
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <defs>
        <linearGradient id="loc17-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>
        <linearGradient id="loc17-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
        <linearGradient id="loc17-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky.top} />
          <stop offset="100%" stopColor={sky.horizon} />
        </linearGradient>
      </defs>

      {/* Full-Bleed Office Wall */}
      <rect x="0" y="0" width="1920" height="740" fill="url(#loc17-wall)" />
      {/* Ceiling Beam & Tube Lights */}
      <rect x="0" y="0" width="1920" height="46" fill="#CBD5E1" />
      <rect x="260" y="16" width="320" height="16" rx="8" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
      <rect x="1340" y="16" width="320" height="16" rx="8" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
      {/* Lower Wall Dado Band */}
      <rect x="0" y="580" width="1920" height="160" fill="#CBD5E1" opacity="0.55" />
      <line x1="0" y1="580" x2="1920" y2="580" stroke="#94A3B8" strokeWidth="4" />

      {/* Tiled Office Floor (100% Full Bleed to bottom edge) */}
      <rect x="0" y="740" width="1920" height="340" fill="url(#loc17-floor)" />
      {[120, 380, 660, 960, 1260, 1540, 1800].map((x, idx) => (
        <line
          key={idx}
          x1={x}
          y1="740"
          x2={x + (x - 960) * 0.34}
          y2="1080"
          stroke="#64748B"
          strokeOpacity="0.35"
          strokeWidth="2.5"
        />
      ))}
      <line x1="0" y1="848" x2="1920" y2="848" stroke="#64748B" strokeOpacity="0.28" strokeWidth="2.5" />
      <line x1="0" y1="965" x2="1920" y2="965" stroke="#64748B" strokeOpacity="0.28" strokeWidth="2.5" />

      {/* Frosted Glass Office Partition / Manager Cabin (Back Left) */}
      <g transform="translate(80, 130)">
        <rect x="0" y="0" width="520" height="610" fill="#E0F2FE" fillOpacity="0.55" stroke="#475569" strokeWidth="6" />
        <line x1="175" y1="0" x2="175" y2="610" stroke="#475569" strokeWidth="5" />
        <line x1="350" y1="0" x2="350" y2="610" stroke="#475569" strokeWidth="5" />
        {/* Frosted Privacy Horizontal Band */}
        <rect x="4" y="210" width="512" height="165" fill="#FFFFFF" fillOpacity="0.58" />
        <text x="260" y="302" textAnchor="middle" fill="#334155" fontSize="26" fontWeight="700" fontFamily="'Noto Sans Sinhala', sans-serif">
          ප්‍රධාන කාර්යාලය
        </text>
      </g>

      {/* Large Aluminum Office Window with Blinds (Center-Right) */}
      <g transform="translate(1220, 145)">
        <rect x="0" y="0" width="580" height="340" rx="6" fill="#475569" stroke={OUTLINE} strokeWidth="4" />
        <rect x="16" y="16" width="548" height="308" fill="url(#loc17-sky)" />
        {/* Distant town skyline & trees */}
        <rect x="45" y="210" width="95" height="114" fill="#94A3B8" />
        <rect x="165" y="180" width="110" height="144" fill="#64748B" />
        <path d="M16 285 Q180 245 360 278 Q475 255 564 285 L564 324 L16 324 Z" fill="#15803D" />
        {/* Subtle Horizontal Venetian Blinds at top */}
        {[24, 42, 60, 78, 96].map((by) => (
          <line key={by} x1="16" y1={by} x2="564" y2={by} stroke="#E2E8F0" strokeWidth="6" opacity="0.85" />
        ))}
        <line x1="290" y1="16" x2="290" y2="324" stroke="#475569" strokeWidth="8" />
      </g>

      {/* Wall Clock (Center Back Wall — Animated Ticking Hands!) */}
      <g transform="translate(940, 215)">
        <circle cx="0" cy="0" r="64" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="5" />
        <circle cx="0" cy="0" r="54" fill="none" stroke="#CBD5E1" strokeWidth="2" />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
          <line
            key={deg}
            x1={Math.cos((deg * Math.PI) / 180) * 42}
            y1={Math.sin((deg * Math.PI) / 180) * 42}
            x2={Math.cos((deg * Math.PI) / 180) * 50}
            y2={Math.sin((deg * Math.PI) / 180) * 50}
            stroke={OUTLINE}
            strokeWidth={deg % 90 === 0 ? 4 : 2}
          />
        ))}
        {/* Hour & Minute hands */}
        <line
          x1="0"
          y1="0"
          x2={Math.cos(((clockMinAngle / 12 - 90) * Math.PI) / 180) * 28}
          y2={Math.sin(((clockMinAngle / 12 - 90) * Math.PI) / 180) * 28}
          stroke={OUTLINE}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <line
          x1="0"
          y1="0"
          x2={Math.cos(((clockMinAngle - 90) * Math.PI) / 180) * 42}
          y2={Math.sin(((clockMinAngle - 90) * Math.PI) / 180) * 42}
          stroke="#DC2626"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="0" cy="0" r="5" fill={OUTLINE} />
      </g>

      {/* Tall Steel Filing Cabinet (Center-Back Left of Window) */}
      <g transform="translate(680, 365)">
        <rect x="0" y="0" width="165" height="375" rx="6" fill="#64748B" stroke={OUTLINE} strokeWidth="4" />
        {[20, 108, 196, 284].map((y, idx) => (
          <g key={idx} transform={`translate(14, ${y})`}>
            <rect x="0" y="0" width="137" height="74" rx="4" fill="#94A3B8" stroke={OUTLINE} strokeWidth="2.5" />
            <rect x="46" y="14" width="45" height="16" rx="2" fill="#FFFBEB" stroke={OUTLINE} strokeWidth="1.5" />
            <rect x="52" y="42" width="33" height="8" rx="4" fill="#334155" />
          </g>
        ))}
      </g>

      {/* Main Sri Lankan Office Desk (Foreground Center-Left) */}
      <g transform="translate(340, 625)">
        <ellipse cx="350" cy="242" rx="365" ry="26" fill="#1E293B" opacity="0.2" />

        {/* Ergonomic Office Swivel Chair Seated Behind Computer Desk (Permanent Reusable Feature) */}
        <g transform="translate(115, -52)">
          <rect x="18" y="0" width="144" height="128" rx="22" fill="#1E293B" stroke={OUTLINE} strokeWidth="4" />
          <rect x="34" y="18" width="112" height="84" rx="14" fill="#334155" />
          <rect x="8" y="124" width="164" height="24" rx="10" fill="#1E293B" stroke={OUTLINE} strokeWidth="3.5" />
          <rect x="82" y="148" width="16" height="86" fill="#475569" stroke={OUTLINE} strokeWidth="3" />
          <line x1="36" y1="236" x2="144" y2="236" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
        </g>

        {/* Desk Body */}
        <rect x="18" y="34" width="664" height="200" rx="6" fill="#6B3E26" stroke={OUTLINE} strokeWidth="4" />
        <rect x="488" y="54" width="174" height="166" rx="4" fill="#78350F" stroke={OUTLINE} strokeWidth="3" />
        <rect x="506" y="72" width="138" height="40" rx="4" fill="#92400E" stroke={OUTLINE} strokeWidth="2" />
        <rect x="506" y="126" width="138" height="40" rx="4" fill="#92400E" stroke={OUTLINE} strokeWidth="2" />
        {/* Desk Top */}
        <rect x="0" y="0" width="700" height="38" rx="8" fill="#92400E" stroke={OUTLINE} strokeWidth="4" />
        {/* Desktop Computer Monitor */}
        <rect x="95" y="-128" width="190" height="114" rx="8" fill="#1E293B" stroke={OUTLINE} strokeWidth="4" />
        <rect x="107" y="-116" width="166" height="90" rx="4" fill="#38BDF8" opacity={screenGlow} />
        <rect x="120" y="-102" width="110" height="10" rx="3" fill="#FFFFFF" opacity="0.85" />
        <rect x="120" y="-82" width="136" height="8" rx="3" fill="#E0F2FE" opacity="0.8" />
        <rect x="120" y="-66" width="95" height="8" rx="3" fill="#E0F2FE" opacity="0.8" />
        <rect x="176" y="-14" width="28" height="14" fill="#334155" stroke={OUTLINE} strokeWidth="2.5" />
        <rect x="148" y="-4" width="84" height="8" rx="3" fill="#334155" />
        {/* Tall Stack of Manila Office File Folders (Symbol of Nethmi's Heavy Workload!) */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i} transform={`translate(${445 + (i % 2) * 5}, ${-18 - i * 17})`}>
            <rect
              x="0"
              y="0"
              width="148"
              height="18"
              rx="3"
              fill={i % 3 === 0 ? '#F59E0B' : i % 3 === 1 ? '#D97706' : '#FDE68A'}
              stroke={OUTLINE}
              strokeWidth="2.5"
            />
            <rect x="18" y="5" width="44" height="6" rx="2" fill="#FFFBEB" opacity="0.8" />
          </g>
        ))}
        {/* Coffee/Tea Mug & Pen Holder */}
        <rect x="335" y="-34" width="30" height="34" rx="5" fill="#F8FAFC" stroke={OUTLINE} strokeWidth="2.5" />
      </g>

      {/* Spinning Office Ceiling Fan */}
      <g transform="translate(960, 0)">
        <rect x="-7" y="0" width="14" height="64" fill="#475569" stroke={OUTLINE} strokeWidth="3" />
        <ellipse cx="0" cy="76" rx="32" ry="13" fill="#F8FAFC" stroke={OUTLINE} strokeWidth="3" />
        {[0, 120, 240].map((offset) => {
          const rad = ((fanAngle + offset) * Math.PI) / 180;
          return (
            <ellipse
              key={offset}
              cx={Math.cos(rad) * 140}
              cy={76 + Math.sin(rad) * 12}
              rx={Math.abs(Math.cos(rad)) * 115 + 24}
              ry="10"
              fill="#CBD5E1"
              stroke={OUTLINE}
              strokeWidth="2.5"
            />
          );
        })}
      </g>

      {/* Subtle Ambient Lighting Tint */}
      <rect x="0" y="0" width="1920" height="1080" fill={sky.ambientOverlay} opacity={sky.ambientOpacity * 0.65} />
    </svg>
  );
};

export default Loc17OfficeWorkplace;
