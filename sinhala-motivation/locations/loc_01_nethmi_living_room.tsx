import React from 'react';
import type { SceneBackdropProps } from './SceneBackdrop';
import { getSkyPalette, OUTLINE } from './locationTheme';

/**
 * loc_01_nethmi_living_room — නෙත්මිගේ නිවසේ සාලය (Nethmi's Home Living Room)
 * Warm cream plastered walls, polished red-cement floor, wooden cane-back chairs,
 * teak coffee table with lace doily, Sinhala wall calendar, framed family photo,
 * wooden window with white lace curtains overlooking green palms, spinning ceiling fan.
 * 100% Full-Bleed edge-to-edge (Anti-Border safe).
 */
export const Loc01NethmiLivingRoom: React.FC<Omit<SceneBackdropProps, 'locationId'>> = ({
  timeOfDay = 'bright_morning',
  weather = 'clear',
  aspect = '16:9',
  frame = 0,
}) => {
  const sky = getSkyPalette(timeOfDay, weather);
  const isNight = timeOfDay === 'quiet_night' || timeOfDay === 'twilight_dusk';
  const fanAngle = (frame * 7.5) % 360;
  const curtainSway = Math.sin(frame / 28) * 6;
  const palmSway = Math.sin(frame / 24) * 5;
  const moteOffset = (frame * 0.45) % 160;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={aspect === '16:9' ? '0 0 1920 1080' : '420 0 1080 1920'}
      preserveAspectRatio="xMidYMid slice"
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <defs>
        <linearGradient id="loc01-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isNight ? '#D9C8A9' : '#FEF6DC'} />
          <stop offset="100%" stopColor={isNight ? '#BEA987' : '#FDE6B0'} />
        </linearGradient>
        <linearGradient id="loc01-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isNight ? '#7C2621' : '#B5382F'} />
          <stop offset="55%" stopColor={isNight ? '#681E1A' : '#9E2B24'} />
          <stop offset="100%" stopColor={isNight ? '#571915' : '#85221C'} />
        </linearGradient>
        <linearGradient id="loc01-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky.top} />
          <stop offset="55%" stopColor={sky.mid} />
          <stop offset="100%" stopColor={sky.horizon} />
        </linearGradient>
        <radialGradient id="loc01-lampglow" cx="50%" cy="22%" r="55%">
          <stop offset="0%" stopColor="#FDE68A" stopOpacity={sky.lampOn ? 0.42 : 0.16} />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="loc01-sunbeam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={sky.sunColor} stopOpacity={isNight ? 0.08 : 0.24} />
          <stop offset="100%" stopColor={sky.sunColor} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Full-bleed Cream Wall */}
      <rect x="0" y="0" width="1920" height="740" fill="url(#loc01-wall)" />

      {/* Subtle Plaster Wall Texture Lines (Edge-to-edge) */}
      <rect x="0" y="0" width="1920" height="44" fill={isNight ? '#9C8364' : '#E7CFA0'} />
      <line x1="0" y1="44" x2="1920" y2="44" stroke={OUTLINE} strokeOpacity="0.22" strokeWidth="3" />
      <rect x="0" y="698" width="1920" height="42" fill="#78350F" opacity="0.22" />
      <rect x="0" y="720" width="1920" height="22" fill="#6B3E26" stroke={OUTLINE} strokeWidth="3" />

      {/* Subtle Side Architectural Pillars (Full bleed left & right) */}
      <rect x="0" y="44" width="68" height="676" fill={isNight ? '#C2AD8D' : '#F6DFB0'} />
      <line x1="68" y1="44" x2="68" y2="720" stroke={OUTLINE} strokeOpacity="0.2" strokeWidth="3" />
      <rect x="1852" y="44" width="68" height="676" fill={isNight ? '#C2AD8D' : '#F6DFB0'} />
      <line x1="1852" y1="44" x2="1852" y2="720" stroke={OUTLINE} strokeOpacity="0.2" strokeWidth="3" />

      {/* Polished Red-Cement Floor (100% Full Bleed to bottom edge) */}
      <rect x="0" y="740" width="1920" height="340" fill="url(#loc01-floor)" />
      {/* Floor perspective cement joints & warm gloss reflections */}
      {[120, 420, 740, 1080, 1420, 1740].map((x, idx) => (
        <line
          key={idx}
          x1={x}
          y1={740}
          x2={x + (x - 960) * 0.35}
          y2={1080}
          stroke="#450A0A"
          strokeOpacity="0.26"
          strokeWidth="3"
        />
      ))}
      <line x1="0" y1="845" x2="1920" y2="845" stroke="#450A0A" strokeOpacity="0.2" strokeWidth="2.5" />
      <line x1="0" y1="965" x2="1920" y2="965" stroke="#450A0A" strokeOpacity="0.2" strokeWidth="2.5" />
      <ellipse cx="520" cy="860" rx="280" ry="38" fill="#FCA5A5" opacity={isNight ? 0.06 : 0.14} />

      {/* Open Archway / Door to Veranda on Far Left */}
      <g>
        <rect x="120" y="190" width="230" height="530" rx="8" fill="#5B331E" stroke={OUTLINE} strokeWidth="4" />
        <rect x="138" y="208" width="194" height="512" fill="url(#loc01-sky)" />
        {/* Distant tropical leaves through doorway */}
        <path
          d={`M138 560 Q210 ${490 + palmSway} 332 540 L332 720 L138 720 Z`}
          fill="#15803D"
          opacity="0.85"
        />
        <path
          d={`M138 330 Q215 ${290 + palmSway} 285 350`}
          fill="none"
          stroke="#166534"
          strokeWidth="16"
          strokeLinecap="round"
        />
        {/* Half-open wooden door leaf */}
        <polygon points="138,208 212,226 212,720 138,720" fill="#78350F" stroke={OUTLINE} strokeWidth="3.5" />
        <rect x="150" y="255" width="48" height="170" rx="4" fill="#92400E" stroke={OUTLINE} strokeWidth="2" />
        <rect x="150" y="460" width="48" height="210" rx="4" fill="#92400E" stroke={OUTLINE} strokeWidth="2" />
        <circle cx="198" cy="485" r="5" fill="#F59E0B" />
      </g>

      {/* Large Wooden Window with Lace Curtains (Center-Left) */}
      <g>
        <rect x="440" y="195" width="410" height="310" rx="6" fill="#6B3E26" stroke={OUTLINE} strokeWidth="4" />
        <rect x="458" y="213" width="374" height="274" fill="url(#loc01-sky)" />
        {/* Palm fronds outside window */}
        <path
          d={`M458 390 Q570 ${335 + palmSway} 695 380 Q760 355 832 395 L832 487 L458 487 Z`}
          fill={isNight ? '#14532D' : '#16A34A'}
        />
        <path
          d={`M640 487 Q680 ${340 + palmSway * 0.7} 785 265`}
          fill="none"
          stroke={isNight ? '#0F3D22' : '#15803D'}
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* Window wooden muntins */}
        <line x1="645" y1="213" x2="645" y2="487" stroke="#6B3E26" strokeWidth="10" />
        <line x1="458" y1="350" x2="832" y2="350" stroke="#6B3E26" strokeWidth="8" />
        {/* White Lace Curtains (animated breeze) */}
        <path
          d={`M452 206 L532 206 Q${512 + curtainSway} 345 488 492 L452 492 Z`}
          fill="#FFFBEB"
          fillOpacity="0.82"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        <path
          d={`M838 206 L758 206 Q${778 + curtainSway} 345 802 492 L838 492 Z`}
          fill="#FFFBEB"
          fillOpacity="0.82"
          stroke="#CBD5E1"
          strokeWidth="2"
        />
        {/* Curtain rod */}
        <rect x="422" y="182" width="446" height="10" rx="5" fill="#451A03" stroke={OUTLINE} strokeWidth="2.5" />
      </g>

      {/* Sunbeam / Moonlight Shaft */}
      <polygon points="458,487 832,487 1040,940 310,940" fill="url(#loc01-sunbeam)" />

      {/* Framed Family Photo (Wimalasiri & Nethmi) */}
      <g transform="translate(970, 215)">
        <rect x="0" y="0" width="165" height="195" rx="6" fill="#5B331E" stroke={OUTLINE} strokeWidth="3.5" />
        <rect x="14" y="14" width="137" height="167" fill="#FEF3C7" />
        <rect x="20" y="20" width="125" height="155" fill="#BAE6FD" />
        {/* Stylized father & daughter silhouettes inside photo */}
        <circle cx="64" cy="78" r="18" fill="#AD734E" />
        <path d="M40 165 Q64 115 88 165 Z" fill="#1D4ED8" />
        <circle cx="105" cy="96" r="15" fill="#C98E67" />
        <path d="M84 165 Q105 124 126 165 Z" fill="#60A5FA" />
        {/* Photo frame highlight */}
        <line x1="28" y1="28" x2="62" y2="28" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Sinhala Wall Calendar */}
      <g transform="translate(1220, 225)">
        <rect x="0" y="0" width="118" height="152" rx="5" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3" />
        <rect x="0" y="0" width="118" height="44" rx="4" fill="#DC2626" />
        <text x="59" y="29" textAnchor="middle" fill="#FFFBEB" fontSize="18" fontWeight="700" fontFamily="'Noto Sans Sinhala', sans-serif">
          දින දර්ශනය
        </text>
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2, 3, 4].map((col) => (
            <rect
              key={`${row}-${col}`}
              x={14 + col * 20}
              y={58 + row * 21}
              width="12"
              height="12"
              rx="2"
              fill={col === 0 ? '#EF4444' : '#94A3B8'}
              opacity="0.7"
            />
          ))
        )}
      </g>

      {/* Wooden Sideboard Cabinet on Right */}
      <g transform="translate(1430, 480)">
        <rect x="0" y="0" width="360" height="240" rx="8" fill="#6B3E26" stroke={OUTLINE} strokeWidth="4" />
        <rect x="18" y="20" width="154" height="200" rx="4" fill="#7C4A2E" stroke={OUTLINE} strokeWidth="2.5" />
        <rect x="188" y="20" width="154" height="200" rx="4" fill="#7C4A2E" stroke={OUTLINE} strokeWidth="2.5" />
        <circle cx="152" cy="120" r="6" fill="#F59E0B" />
        <circle cx="208" cy="120" r="6" fill="#F59E0B" />
        {/* Brass oil lamp & flower vase on cabinet */}
        <ellipse cx="95" cy="-6" rx="22" ry="8" fill="#D97706" stroke={OUTLINE} strokeWidth="2.5" />
        <rect x="89" y="-52" width="12" height="46" fill="#F59E0B" stroke={OUTLINE} strokeWidth="2.5" />
        <ellipse cx="95" cy="-58" rx="18" ry="8" fill="#F59E0B" stroke={OUTLINE} strokeWidth="2.5" />
        <path d="M250 0 L240 -52 L280 -52 L270 0 Z" fill="#0D9488" stroke={OUTLINE} strokeWidth="2.5" />
        <circle cx="250" cy="-64" r="10" fill="#F472B6" />
        <circle cx="268" cy="-70" r="11" fill="#FDE047" />
        <circle cx="276" cy="-58" r="9" fill="#FB7185" />
      </g>

      {/* Wooden Cane-Back Armchair (Left-Center, where Wimalasiri sits) */}
      <g transform="translate(465, 535)">
        <ellipse cx="115" cy="242" rx="125" ry="22" fill="#231B17" opacity="0.22" />
        {/* Backrest frame */}
        <rect x="24" y="0" width="182" height="135" rx="14" fill="#78350F" stroke={OUTLINE} strokeWidth="4" />
        <rect x="42" y="18" width="146" height="100" rx="8" fill="#D6A76C" stroke={OUTLINE} strokeWidth="2.5" />
        {/* Cane weave grid */}
        {[65, 92, 119, 146, 173].map((x) => (
          <line key={x} x1={x} y1="18" x2={x} y2="118" stroke="#92400E" strokeOpacity="0.45" strokeWidth="2" />
        ))}
        {[42, 68, 94].map((y) => (
          <line key={y} x1="42" y1={y} x2="188" y2={y} stroke="#92400E" strokeOpacity="0.45" strokeWidth="2" />
        ))}
        {/* Seat & legs */}
        <rect x="14" y="128" width="202" height="32" rx="10" fill="#92400E" stroke={OUTLINE} strokeWidth="4" />
        <rect x="26" y="160" width="18" height="82" rx="4" fill="#6B3E26" stroke={OUTLINE} strokeWidth="3.5" />
        <rect x="186" y="160" width="18" height="82" rx="4" fill="#6B3E26" stroke={OUTLINE} strokeWidth="3.5" />
        {/* Armrests */}
        <rect x="6" y="88" width="22" height="62" rx="8" fill="#6B3E26" stroke={OUTLINE} strokeWidth="3.5" />
        <rect x="202" y="88" width="22" height="62" rx="8" fill="#6B3E26" stroke={OUTLINE} strokeWidth="3.5" />
      </g>

      {/* Teak Coffee Table with White Lace Doily & Tea Cup */}
      <g transform="translate(800, 668)">
        <ellipse cx="155" cy="148" rx="170" ry="22" fill="#231B17" opacity="0.22" />
        <rect x="22" y="34" width="20" height="108" rx="4" fill="#5B331E" stroke={OUTLINE} strokeWidth="3.5" />
        <rect x="268" y="34" width="20" height="108" rx="4" fill="#5B331E" stroke={OUTLINE} strokeWidth="3.5" />
        <rect x="0" y="0" width="310" height="36" rx="10" fill="#78350F" stroke={OUTLINE} strokeWidth="4" />
        {/* Lace doily */}
        <ellipse cx="155" cy="14" rx="92" ry="12" fill="#FFFBEB" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="6 4" />
        {/* Ceramic Tea Cup + rising steam */}
        <rect x="136" y="-22" width="34" height="30" rx="5" fill="#F8FAFC" stroke={OUTLINE} strokeWidth="2.5" />
        <path d="M170 -16 Q184 -16 184 -7 Q184 2 170 2" fill="none" stroke={OUTLINE} strokeWidth="3" />
        <path
          d={`M147 -30 Q${143 + Math.sin(frame / 10) * 5} -46 151 -60`}
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.65"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>

      {/* Spinning Ceiling Fan (Top Center) */}
      <g transform="translate(960, 0)">
        <rect x="-7" y="0" width="14" height="72" fill="#475569" stroke={OUTLINE} strokeWidth="3" />
        <ellipse cx="0" cy="84" rx="34" ry="14" fill="#E2E8F0" stroke={OUTLINE} strokeWidth="3" />
        {/* Perspective foreshortened spinning blades */}
        <ellipse
          cx={Math.cos((fanAngle * Math.PI) / 180) * 145}
          cy={84 + Math.sin((fanAngle * Math.PI) / 180) * 14}
          rx={Math.abs(Math.cos((fanAngle * Math.PI) / 180)) * 120 + 25}
          ry="11"
          fill="#CBD5E1"
          stroke={OUTLINE}
          strokeWidth="2.5"
        />
        <ellipse
          cx={Math.cos(((fanAngle + 120) * Math.PI) / 180) * 145}
          cy={84 + Math.sin(((fanAngle + 120) * Math.PI) / 180) * 14}
          rx={Math.abs(Math.cos(((fanAngle + 120) * Math.PI) / 180)) * 120 + 25}
          ry="11"
          fill="#CBD5E1"
          stroke={OUTLINE}
          strokeWidth="2.5"
        />
        <ellipse
          cx={Math.cos(((fanAngle + 240) * Math.PI) / 180) * 145}
          cy={84 + Math.sin(((fanAngle + 240) * Math.PI) / 180) * 14}
          rx={Math.abs(Math.cos(((fanAngle + 240) * Math.PI) / 180)) * 120 + 25}
          ry="11"
          fill="#CBD5E1"
          stroke={OUTLINE}
          strokeWidth="2.5"
        />
      </g>

      {/* Warm Ceiling Lamp Glow & Floating Dust Motes */}
      <rect x="0" y="0" width="1920" height="1080" fill="url(#loc01-lampglow)" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle
          key={i}
          cx={320 + i * 260 + Math.sin(frame / 30 + i) * 24}
          cy={240 + ((i * 95 + moteOffset) % 520)}
          r={3 + (i % 3)}
          fill="#FEF9C3"
          opacity={isNight ? 0.25 : 0.45}
        />
      ))}

      {/* Subtle Time-of-Day Ambient Wash (Never crushes edges to black) */}
      <rect
        x="0"
        y="0"
        width="1920"
        height="1080"
        fill={sky.ambientOverlay}
        opacity={sky.ambientOpacity * 0.75}
      />
    </svg>
  );
};

export default Loc01NethmiLivingRoom;
