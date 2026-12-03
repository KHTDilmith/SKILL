import React from 'react';
import type { SceneBackdropProps } from './SceneBackdrop';
import { getSkyPalette, OUTLINE } from './locationTheme';

/**
 * loc_04_nethmi_home_garden_gate — නිවසේ මිදුල සහ ගේට්ටුව (Home Front Garden, Veranda & Gate)
 * Half-wall veranda (istoppuwa) with pillar, swept sandy courtyard, red hibiscus & jasmine,
 * swaying coconut palms, open front gate onto village lane.
 * 100% Full-Bleed edge-to-edge (Anti-Border safe).
 */
export const Loc04NethmiHomeGardenGate: React.FC<Omit<SceneBackdropProps, 'locationId'>> = ({
  timeOfDay = 'twilight_dusk',
  weather = 'clear',
  aspect = '16:9',
  frame = 0,
}) => {
  const sky = getSkyPalette(timeOfDay, weather);
  const isNight = timeOfDay === 'quiet_night' || timeOfDay === 'twilight_dusk';
  const palmSway = Math.sin(frame / 22) * 8;
  const cloudShift = (frame * 0.4) % 240;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={aspect === '16:9' ? '0 0 1920 1080' : '420 0 1080 1920'}
      preserveAspectRatio="xMidYMid slice"
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <defs>
        <linearGradient id="loc04-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky.top} />
          <stop offset="55%" stopColor={sky.mid} />
          <stop offset="100%" stopColor={sky.horizon} />
        </linearGradient>
        <linearGradient id="loc04-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isNight ? '#8A7963' : '#E7D3B0'} />
          <stop offset="58%" stopColor={isNight ? '#6E604E' : '#D5BA8E'} />
          <stop offset="100%" stopColor={isNight ? '#4F4944' : '#78716C'} />
        </linearGradient>
        <radialGradient id="loc04-verandalamp" cx="20%" cy="32%" r="36%">
          <stop offset="0%" stopColor="#FDE68A" stopOpacity={sky.lampOn ? 0.55 : 0.1} />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Full-Bleed Tropical Sky */}
      <rect x="0" y="0" width="1920" height="650" fill="url(#loc04-sky)" />

      {/* Drifting Soft Clouds (Crossing edges) */}
      <g transform={`translate(${cloudShift - 120}, 0)`} opacity={isNight ? 0.25 : 0.72}>
        <ellipse cx="420" cy="145" rx="135" ry="38" fill="#FFFBEB" />
        <ellipse cx="485" cy="132" rx="95" ry="32" fill="#FFFBEB" />
        <ellipse cx="1220" cy="115" rx="155" ry="40" fill="#FFFBEB" />
        <ellipse cx="1310" cy="128" rx="100" ry="30" fill="#FFFBEB" />
        <ellipse cx="1760" cy="175" rx="125" ry="34" fill="#FFFBEB" />
      </g>

      {/* Distant Sri Lankan Tropical Foliage Horizon */}
      <path
        d="M0 540 Q180 430 390 500 Q600 410 860 490 Q1140 420 1420 495 Q1680 435 1920 510 L1920 660 L0 660 Z"
        fill={isNight ? '#1E3A2F' : '#166534'}
      />
      <path
        d="M0 580 Q280 510 580 565 Q920 495 1290 560 Q1620 515 1920 570 L1920 680 L0 680 Z"
        fill={isNight ? '#14532D' : '#15803D'}
      />

      {/* Tall Coconut Palms Swaying in Background */}
      <g>
        <path d="M1040 620 Q1070 380 1135 190" fill="none" stroke="#5B3A29" strokeWidth="26" strokeLinecap="round" />
        <g transform={`translate(1135, 190) rotate(${palmSway * 0.4})`}>
          {[-145, -105, -45, 10, 65, 130].map((deg, idx) => (
            <path
              key={idx}
              d="M0 0 Q95 -28 195 36 Q95 8 0 12 Z"
              fill={isNight ? '#14532D' : '#15803D'}
              transform={`rotate(${deg})`}
            />
          ))}
        </g>
        {/* Foreground Corner Palm Fronds (Top Right) */}
        <g transform={`translate(1920, 40) rotate(${palmSway * 0.55})`}>
          <path d="M0 0 Q-160 15 -310 135 Q-145 55 0 28 Z" fill={isNight ? '#0F3D22' : '#166534'} />
          <path d="M0 20 Q-190 70 -330 220 Q-140 120 0 54 Z" fill={isNight ? '#14532D' : '#15803D'} />
        </g>
      </g>

      {/* Sandy Courtyard (Midula) + Village Tar Road at Bottom Edge */}
      <rect x="0" y="645" width="1920" height="435" fill="url(#loc04-ground)" />
      {/* Swept courtyard arc texture lines */}
      <path d="M120 755 Q420 790 780 748" fill="none" stroke="#B49870" strokeOpacity="0.45" strokeWidth="4" />
      <path d="M180 825 Q520 865 890 818" fill="none" stroke="#B49870" strokeOpacity="0.45" strokeWidth="4" />
      {/* Village Road Band near Bottom */}
      <polygon points="0,910 1920,890 1920,1080 0,1080" fill={isNight ? '#3B3F47' : '#64748B'} />
      <line x1="0" y1="910" x2="1920" y2="890" stroke="#94A3B8" strokeWidth="5" />
      <line x1="80" y1="995" x2="360" y2="992" stroke="#FDE68A" strokeOpacity="0.55" strokeWidth="8" strokeDasharray="70 60" />
      <line x1="620" y1="990" x2="1880" y2="980" stroke="#FDE68A" strokeOpacity="0.55" strokeWidth="8" strokeDasharray="70 60" />

      {/* Nethmi's Home Front Veranda (Istoppuwa) — Left Side */}
      <g>
        {/* Terracotta Clay Tile Roof */}
        <polygon points="0,120 730,275 730,318 0,318" fill="#B45309" stroke={OUTLINE} strokeWidth="4.5" />
        <polygon points="0,155 710,295 710,318 0,318" fill="#92400E" />
        {/* Cream House Wall & Veranda Depth */}
        <rect x="0" y="318" width="640" height="410" fill={isNight ? '#C9B896' : '#FEF3C7'} stroke={OUTLINE} strokeWidth="4" />
        {/* Front Doorway */}
        <rect x="95" y="395" width="165" height="333" rx="6" fill="#5B331E" stroke={OUTLINE} strokeWidth="4" />
        <rect x="112" y="412" width="131" height="316" fill="#78350F" />
        {/* Veranda Pillar & Half Wall */}
        <rect x="575" y="318" width="48" height="410" fill={isNight ? '#D9C9A8' : '#FFFBEB'} stroke={OUTLINE} strokeWidth="4" />
        <rect x="295" y="575" width="285" height="153" fill={isNight ? '#B8A788' : '#FDE68A'} stroke={OUTLINE} strokeWidth="4" />
        {/* Veranda Floor Steps */}
        <rect x="0" y="720" width="680" height="34" fill="#991B1B" stroke={OUTLINE} strokeWidth="3.5" />
        <rect x="20" y="754" width="680" height="24" fill="#7F1D1D" stroke={OUTLINE} strokeWidth="3.5" />
        {/* Warm Porch Bulb */}
        <circle cx="385" cy="342" r="14" fill={sky.lampOn ? '#FEF08A' : '#E2E8F0'} stroke={OUTLINE} strokeWidth="2.5" />
      </g>

      {/* Garden Parapet Wall & Open Iron Gate (Right-Center) */}
      <g>
        {/* Boundary Wall with Hibiscus Bushes */}
        <rect x="1480" y="560" width="440" height="165" fill={isNight ? '#A89A82' : '#FEF3C7'} stroke={OUTLINE} strokeWidth="4" />
        <rect x="1472" y="546" width="448" height="20" rx="4" fill="#B45309" stroke={OUTLINE} strokeWidth="3" />
        {/* Gate Pillars */}
        <rect x="935" y="485" width="62" height="245" fill={isNight ? '#B8A88E' : '#FFFBEB'} stroke={OUTLINE} strokeWidth="4" />
        <rect x="925" y="468" width="82" height="22" rx="4" fill="#92400E" stroke={OUTLINE} strokeWidth="3" />
        <rect x="1432" y="485" width="62" height="245" fill={isNight ? '#B8A88E' : '#FFFBEB'} stroke={OUTLINE} strokeWidth="4" />
        <rect x="1422" y="468" width="82" height="22" rx="4" fill="#92400E" stroke={OUTLINE} strokeWidth="3" />
        {/* Open Iron Gate Wings */}
        <g stroke={OUTLINE} strokeWidth="4" fill="none">
          <rect x="997" y="518" width="115" height="195" fill="#1E293B" fillOpacity="0.18" />
          <line x1="1032" y1="518" x2="1032" y2="713" />
          <line x1="1072" y1="518" x2="1072" y2="713" />
          <rect x="1317" y="518" width="115" height="195" fill="#1E293B" fillOpacity="0.18" />
          <line x1="1352" y1="518" x2="1352" y2="713" />
          <line x1="1392" y1="518" x2="1392" y2="713" />
        </g>
        {/* Red Hibiscus & Jasmine Garden Bushes */}
        <g transform="translate(720, 620)">
          <ellipse cx="75" cy="65" rx="95" ry="52" fill={isNight ? '#14532D' : '#15803D'} stroke={OUTLINE} strokeWidth="3" />
          <circle cx="38" cy="48" r="13" fill="#DC2626" />
          <circle cx="88" cy="36" r="14" fill="#EF4444" />
          <circle cx="122" cy="62" r="12" fill="#DC2626" />
          <circle cx="62" cy="72" r="7" fill="#FFFBEB" />
          <circle cx="106" cy="48" r="7" fill="#FFFBEB" />
        </g>
        <g transform="translate(1540, 635)">
          <ellipse cx="110" cy="58" rx="125" ry="50" fill={isNight ? '#14532D' : '#16A34A'} stroke={OUTLINE} strokeWidth="3" />
          <circle cx="52" cy="46" r="13" fill="#DC2626" />
          <circle cx="124" cy="38" r="14" fill="#EF4444" />
          <circle cx="178" cy="58" r="12" fill="#DC2626" />
        </g>
      </g>

      {/* Warm Veranda Porch Glow */}
      <rect x="0" y="0" width="1920" height="1080" fill="url(#loc04-verandalamp)" />

      {/* Subtle Ambient Time-of-Day Wash */}
      <rect x="0" y="0" width="1920" height="1080" fill={sky.ambientOverlay} opacity={sky.ambientOpacity * 0.65} />
    </svg>
  );
};

export default Loc04NethmiHomeGardenGate;
