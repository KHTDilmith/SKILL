import React from 'react';
import type { SceneBackdropProps } from './SceneBackdrop';
import { getSkyPalette, OUTLINE } from './locationTheme';

/**
 * loc_02_nethmi_study_bedroom — නෙත්මිගේ කාමරය (Nethmi's Study Bedroom)
 * Soft pastel sky-blue walls, single bed with floral bedspread & tied mosquito net,
 * wooden study desk with lamp & books, pinned Sinhala timetable ("කාලසටහන"),
 * bedroom door on right, window overlooking palms & sky.
 * 100% Full-Bleed edge-to-edge (Anti-Border safe).
 */
export const Loc02NethmiStudyBedroom: React.FC<Omit<SceneBackdropProps, 'locationId'>> = ({
  timeOfDay = 'bright_morning',
  weather = 'clear',
  aspect = '16:9',
  frame = 0,
}) => {
  const sky = getSkyPalette(timeOfDay, weather);
  const isNight = timeOfDay === 'quiet_night' || timeOfDay === 'twilight_dusk';
  const curtainWave = Math.sin(frame / 25) * 7;
  const lampPulse = 0.88 + Math.sin(frame / 16) * 0.08;
  const starTwinkle = 0.55 + Math.sin(frame / 12) * 0.35;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={aspect === '16:9' ? '0 0 1920 1080' : '420 0 1080 1920'}
      preserveAspectRatio="xMidYMid slice"
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <defs>
        <linearGradient id="loc02-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isNight ? '#5C7691' : '#E0F2FE'} />
          <stop offset="100%" stopColor={isNight ? '#445C77' : '#BAE6FD'} />
        </linearGradient>
        <linearGradient id="loc02-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isNight ? '#5E4B3C' : '#D6B898'} />
          <stop offset="100%" stopColor={isNight ? '#46372C' : '#B89572'} />
        </linearGradient>
        <linearGradient id="loc02-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky.top} />
          <stop offset="55%" stopColor={sky.mid} />
          <stop offset="100%" stopColor={sky.horizon} />
        </linearGradient>
        <radialGradient id="loc02-desklamp" cx="25%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#FDE68A" stopOpacity={sky.lampOn ? 0.52 * lampPulse : 0.14} />
          <stop offset="65%" stopColor="#F59E0B" stopOpacity={sky.lampOn ? 0.16 : 0.03} />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="loc02-sunshaft" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={sky.sunColor} stopOpacity={isNight ? 0.12 : 0.28} />
          <stop offset="100%" stopColor={sky.sunColor} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Full-bleed Pastel Sky-Blue Bedroom Wall */}
      <rect x="0" y="0" width="1920" height="750" fill="url(#loc02-wall)" />
      {/* Top Ceiling Molding */}
      <rect x="0" y="0" width="1920" height="36" fill={isNight ? '#3B5169' : '#93C5FD'} opacity="0.6" />
      {/* Baseboard */}
      <rect x="0" y="726" width="1920" height="24" fill="#78350F" stroke={OUTLINE} strokeWidth="3" />

      {/* Warm Tile / Polished Wood Bedroom Floor (Full bleed to bottom) */}
      <rect x="0" y="750" width="1920" height="330" fill="url(#loc02-floor)" />
      {[180, 480, 780, 1080, 1380, 1680].map((x, i) => (
        <line
          key={i}
          x1={x}
          y1="750"
          x2={x + (x - 960) * 0.3}
          y2="1080"
          stroke="#451A03"
          strokeOpacity="0.18"
          strokeWidth="2.5"
        />
      ))}
      <line x1="0" y1="860" x2="1920" y2="860" stroke="#451A03" strokeOpacity="0.14" strokeWidth="2.5" />
      <line x1="0" y1="980" x2="1920" y2="980" stroke="#451A03" strokeOpacity="0.14" strokeWidth="2.5" />

      {/* Bedroom Window (Center-Left) */}
      <g>
        <rect x="220" y="135" width="380" height="330" rx="6" fill="#6B3E26" stroke={OUTLINE} strokeWidth="4" />
        <rect x="238" y="153" width="344" height="294" fill="url(#loc02-sky)" />
        {/* Moon / Stars at night OR drifting clouds by day */}
        {isNight ? (
          <g>
            <circle cx="492" cy="220" r="28" fill="#FEF9C3" opacity="0.92" />
            <circle cx="504" cy="212" r="24" fill={sky.top} />
            {[
              [285, 195],
              [345, 232],
              [420, 185],
              [535, 275],
            ].map(([sx, sy], idx) => (
              <circle key={idx} cx={sx} cy={sy} r="3.5" fill="#FFFBEB" opacity={starTwinkle} />
            ))}
          </g>
        ) : (
          <g transform={`translate(${(frame * 0.35) % 140 - 40}, 0)`}>
            <ellipse cx="330" cy="220" rx="48" ry="18" fill="#FFFFFF" opacity="0.85" />
            <ellipse cx="358" cy="212" rx="32" ry="16" fill="#FFFFFF" opacity="0.85" />
            <ellipse cx="485" cy="250" rx="42" ry="15" fill="#FFFFFF" opacity="0.75" />
          </g>
        )}
        {/* Tropical trees outside window */}
        <path d="M238 380 Q320 330 420 375 Q505 345 582 385 L582 447 L238 447 Z" fill={isNight ? '#1E3A2F' : '#16A34A'} />
        <line x1="410" y1="153" x2="410" y2="447" stroke="#6B3E26" strokeWidth="9" />
        <line x1="238" y1="300" x2="582" y2="300" stroke="#6B3E26" strokeWidth="8" />
        {/* Soft Peach Curtains */}
        <path
          d={`M230 148 L302 148 Q${286 + curtainWave} 295 266 456 L230 456 Z`}
          fill="#FED7AA"
          stroke={OUTLINE}
          strokeOpacity="0.35"
          strokeWidth="2"
        />
        <path
          d={`M590 148 L518 148 Q${534 + curtainWave} 295 554 456 L590 456 Z`}
          fill="#FED7AA"
          stroke={OUTLINE}
          strokeOpacity="0.35"
          strokeWidth="2"
        />
        <rect x="204" y="122" width="412" height="10" rx="5" fill="#451A03" stroke={OUTLINE} strokeWidth="2.5" />
      </g>

      {/* Window Light Shaft */}
      <polygon points="238,447 582,447 840,960 110,960" fill="url(#loc02-sunshaft)" />

      {/* Study Desk under Window (Left) */}
      <g transform="translate(150, 520)">
        <ellipse cx="255" cy="268" rx="265" ry="22" fill="#231B17" opacity="0.22" />
        {/* Desk Legs & Drawer Unit */}
        <rect x="20" y="34" width="24" height="224" rx="4" fill="#6B3E26" stroke={OUTLINE} strokeWidth="3.5" />
        <rect x="355" y="34" width="135" height="224" rx="6" fill="#78350F" stroke={OUTLINE} strokeWidth="3.5" />
        <rect x="372" y="54" width="100" height="54" rx="4" fill="#92400E" stroke={OUTLINE} strokeWidth="2.5" />
        <rect x="372" y="122" width="100" height="54" rx="4" fill="#92400E" stroke={OUTLINE} strokeWidth="2.5" />
        <circle cx="422" cy="81" r="5" fill="#FDE68A" />
        <circle cx="422" cy="149" r="5" fill="#FDE68A" />
        {/* Desk Top */}
        <rect x="0" y="0" width="510" height="36" rx="8" fill="#92400E" stroke={OUTLINE} strokeWidth="4" />
        {/* Warm Desk Lamp */}
        <rect x="52" y="-12" width="46" height="12" rx="4" fill="#3B82F6" stroke={OUTLINE} strokeWidth="2.5" />
        <path d="M75 -12 L62 -86 L108 -108" fill="none" stroke="#475569" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <polygon points="94,-118 144,-92 126,-68 88,-92" fill="#2563EB" stroke={OUTLINE} strokeWidth="3" />
        {sky.lampOn && <ellipse cx="122" cy="-76" rx="14" ry="8" fill="#FEF08A" />}
        {/* Stacked CR Books & Pen Cup */}
        <rect x="220" y="-22" width="102" height="22" rx="3" fill="#EF4444" stroke={OUTLINE} strokeWidth="2.5" />
        <rect x="228" y="-42" width="94" height="20" rx="3" fill="#10B981" stroke={OUTLINE} strokeWidth="2.5" />
        <rect x="234" y="-60" width="84" height="18" rx="3" fill="#3B82F6" stroke={OUTLINE} strokeWidth="2.5" />
        <rect x="366" y="-44" width="28" height="44" rx="4" fill="#F59E0B" stroke={OUTLINE} strokeWidth="2.5" />
        <line x1="374" y1="-44" x2="368" y2="-66" stroke="#1D4ED8" strokeWidth="4" strokeLinecap="round" />
        <line x1="386" y1="-44" x2="394" y2="-68" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />

        {/* Wooden Study Chair Placed Beside Desk (Permanent Reusable Feature) */}
        <g transform="translate(155, 55)">
          <ellipse cx="72" cy="212" rx="76" ry="14" fill="#231B17" opacity="0.2" />
          {/* Chair Backrest */}
          <rect x="14" y="0" width="116" height="96" rx="12" fill="#78350F" stroke={OUTLINE} strokeWidth="3.5" />
          <rect x="32" y="18" width="80" height="54" rx="6" fill="#92400E" stroke={OUTLINE} strokeWidth="2.5" />
          {/* Chair Seat */}
          <rect x="4" y="92" width="136" height="24" rx="8" fill="#B45309" stroke={OUTLINE} strokeWidth="3.5" />
          {/* Chair Legs */}
          <rect x="18" y="116" width="16" height="94" rx="4" fill="#6B3E26" stroke={OUTLINE} strokeWidth="3" />
          <rect x="110" y="116" width="16" height="94" rx="4" fill="#6B3E26" stroke={OUTLINE} strokeWidth="3" />
        </g>
      </g>

      {/* Wall Timetable ("කාලසටහන") pinned clearly on wall */}
      <g transform="translate(680, 175)">
        <rect x="0" y="0" width="225" height="215" rx="8" fill="#FFFBEB" stroke={OUTLINE} strokeWidth="3.5" />
        <circle cx="112" cy="14" r="7" fill="#EF4444" stroke={OUTLINE} strokeWidth="2" />
        <rect x="16" y="28" width="193" height="36" rx="6" fill="#2563EB" />
        <text x="112" y="53" textAnchor="middle" fill="#FFFFFF" fontSize="21" fontWeight="700" fontFamily="'Noto Sans Sinhala', sans-serif">
          කාලසටහන
        </text>
        {[0, 1, 2, 3, 4].map((r) => (
          <g key={r} transform={`translate(22, ${78 + r * 25})`}>
            <rect x="0" y="0" width="14" height="14" rx="3" fill={r < 3 ? '#10B981' : '#CBD5E1'} />
            <rect x="24" y="3" width={115 + (r % 2) * 35} height="8" rx="4" fill="#64748B" opacity="0.65" />
          </g>
        ))}
      </g>

      {/* Single Bed with Floral Bedspread & Tied Mosquito Net (Center-Right) */}
      <g transform="translate(860, 505)">
        <ellipse cx="290" cy="274" rx="305" ry="26" fill="#231B17" opacity="0.22" />
        {/* Soft Tied Mosquito Net Canopy */}
        <path d="M55 -285 Q180 -140 85 110" fill="none" stroke="#FFFFFF" strokeOpacity="0.58" strokeWidth="24" strokeLinecap="round" />
        <path d="M525 -285 Q405 -140 505 110" fill="none" stroke="#FFFFFF" strokeOpacity="0.58" strokeWidth="24" strokeLinecap="round" />
        <ellipse cx="290" cy="-290" rx="185" ry="18" fill="#E0F2FE" fillOpacity="0.6" stroke="#94A3B8" strokeWidth="2" />
        {/* Wooden Headboard */}
        <rect x="34" y="15" width="512" height="125" rx="16" fill="#78350F" stroke={OUTLINE} strokeWidth="4" />
        <rect x="56" y="34" width="468" height="84" rx="10" fill="#92400E" stroke={OUTLINE} strokeWidth="2.5" />
        {/* Pillows */}
        <rect x="78" y="84" width="185" height="62" rx="22" fill="#FFFBEB" stroke={OUTLINE} strokeWidth="3" />
        <rect x="315" y="84" width="185" height="62" rx="22" fill="#FEF3C7" stroke={OUTLINE} strokeWidth="3" />
        {/* Mattress & Pastel Peach/Blue Floral Bedspread */}
        <rect x="16" y="132" width="548" height="92" rx="16" fill="#FDBA74" stroke={OUTLINE} strokeWidth="4" />
        <rect x="16" y="132" width="548" height="36" rx="12" fill="#FED7AA" stroke={OUTLINE} strokeWidth="3" />
        {/* Subtle floral dots on bedspread */}
        {[95, 195, 295, 395, 485].map((fx) => (
          <circle key={fx} cx={fx} cy="192" r="9" fill="#FB923C" opacity="0.55" />
        ))}
        {/* Bed Frame & Legs */}
        <rect x="10" y="214" width="560" height="28" rx="6" fill="#6B3E26" stroke={OUTLINE} strokeWidth="4" />
        <rect x="26" y="242" width="24" height="36" rx="4" fill="#451A03" stroke={OUTLINE} strokeWidth="3" />
        <rect x="530" y="242" width="24" height="36" rx="4" fill="#451A03" stroke={OUTLINE} strokeWidth="3" />
      </g>

      {/* Wooden Bedroom Door (Far Right — clearly visible for Scene 1 closed door beat!) */}
      <g transform="translate(1545, 165)">
        <rect x="0" y="0" width="275" height="585" rx="6" fill="#5B331E" stroke={OUTLINE} strokeWidth="4.5" />
        <rect x="18" y="18" width="239" height="567" fill="#78350F" stroke={OUTLINE} strokeWidth="3.5" />
        <rect x="44" y="48" width="187" height="220" rx="6" fill="#92400E" stroke={OUTLINE} strokeWidth="3" />
        <rect x="44" y="302" width="187" height="240" rx="6" fill="#92400E" stroke={OUTLINE} strokeWidth="3" />
        {/* Brass door handle & lock */}
        <rect x="34" y="286" width="16" height="46" rx="6" fill="#F59E0B" stroke={OUTLINE} strokeWidth="2.5" />
        <circle cx="42" cy="306" r="10" fill="#FDE047" stroke={OUTLINE} strokeWidth="2.5" />
      </g>

      {/* Warm Desk Lamp Radial Glow */}
      <rect x="0" y="0" width="1920" height="1080" fill="url(#loc02-desklamp)" />

      {/* Soft Floating Ambient Particles (Reaching edges for anti-border) */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle
          key={i}
          cx={140 + i * 330 + Math.sin(frame / 28 + i) * 26}
          cy={140 + ((i * 170 + frame * 0.4) % 820)}
          r={3.2}
          fill="#FEF9C3"
          opacity={isNight ? 0.28 : 0.42}
        />
      ))}

      {/* Subtle Time-of-Day Ambient Wash */}
      <rect x="0" y="0" width="1920" height="1080" fill={sky.ambientOverlay} opacity={sky.ambientOpacity * 0.7} />
    </svg>
  );
};

export default Loc02NethmiStudyBedroom;
