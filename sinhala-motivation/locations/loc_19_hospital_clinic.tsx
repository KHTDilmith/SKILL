import React from 'react';
import type { SceneBackdropProps } from './SceneBackdrop';
import { getSkyPalette, OUTLINE } from './locationTheme';

/**
 * loc_19_hospital_clinic — රෝහල / වාට්ටුවෙන් පිටත (Hospital Corridor & Waiting Area)
 * Clean pale-mint/white hospital corridor outside the ward, closed ward door with
 * Sinhala plaque ("වාට්ටුව 03"), rows of blue metal waiting chairs, health noticeboard,
 * overhead fluorescent lights, corridor window with night/warm light.
 * 100% Full-Bleed edge-to-edge (Anti-Border safe).
 */
export const Loc19HospitalClinic: React.FC<Omit<SceneBackdropProps, 'locationId'>> = ({
  timeOfDay = 'quiet_night',
  weather = 'clear',
  aspect = '16:9',
  frame = 0,
}) => {
  const sky = getSkyPalette(timeOfDay, weather);
  const isWarm = timeOfDay === 'golden_afternoon' || timeOfDay === 'misty_dawn';
  const blinkOn = Math.floor(frame / 28) % 2 === 0;
  const tubeShimmer = 0.92 + Math.sin(frame / 18) * 0.06;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={aspect === '16:9' ? '0 0 1920 1080' : '420 0 1080 1920'}
      preserveAspectRatio="xMidYMid slice"
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <defs>
        <linearGradient id="loc19-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isWarm ? '#F0FDF4' : '#DDF3EC'} />
          <stop offset="100%" stopColor={isWarm ? '#D1FAE5' : '#BCE3D7'} />
        </linearGradient>
        <linearGradient id="loc19-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#CBD5E1" />
          <stop offset="55%" stopColor="#B4C3D4" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
        <radialGradient id="loc19-tube" cx="50%" cy="6%" r="65%">
          <stop offset="0%" stopColor={isWarm ? '#FEF3C7' : '#F8FAFC'} stopOpacity={0.52 * tubeShimmer} />
          <stop offset="100%" stopColor="#F8FAFC" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="loc19-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky.top} />
          <stop offset="100%" stopColor={sky.horizon} />
        </linearGradient>
      </defs>

      {/* Full-Bleed Pale-Mint Hospital Corridor Wall */}
      <rect x="0" y="0" width="1920" height="745" fill="url(#loc19-wall)" />

      {/* Ceiling & Fluorescent Light Fixtures */}
      <rect x="0" y="0" width="1920" height="54" fill="#CBD5E1" />
      <rect x="240" y="18" width="360" height="20" rx="8" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.5" />
      <rect x="1320" y="18" width="360" height="20" rx="8" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.5" />

      {/* Hospital Clinical Lower Wall Dado Rail (Teal accent stripe) */}
      <rect x="0" y="540" width="1920" height="205" fill="#A7D7C5" opacity="0.65" />
      <rect x="0" y="532" width="1920" height="16" fill="#0D9488" opacity="0.55" />

      {/* Clean Tiled Hospital Corridor Floor (100% Full Bleed to bottom edge) */}
      <rect x="0" y="745" width="1920" height="335" fill="url(#loc19-floor)" />
      {[120, 420, 740, 1080, 1420, 1740].map((x, idx) => (
        <line
          key={idx}
          x1={x}
          y1="745"
          x2={x + (x - 960) * 0.35}
          y2="1080"
          stroke="#64748B"
          strokeOpacity="0.32"
          strokeWidth="2.5"
        />
      ))}
      <line x1="0" y1="848" x2="1920" y2="848" stroke="#64748B" strokeOpacity="0.24" strokeWidth="2.5" />
      <line x1="0" y1="965" x2="1920" y2="965" stroke="#64748B" strokeOpacity="0.24" strokeWidth="2.5" />
      {/* Subtle floor reflection from corridor lights */}
      <ellipse cx="960" cy="885" rx="460" ry="42" fill="#FFFFFF" opacity="0.18" />

      {/* Hospital Ward Double Door (Left-Center) */}
      <g transform="translate(150, 165)">
        {/* Door Frame */}
        <rect x="0" y="0" width="370" height="580" rx="8" fill="#475569" stroke={OUTLINE} strokeWidth="4.5" />
        {/* Left & Right Swing Leaves */}
        <rect x="16" y="16" width="166" height="564" fill="#F1F5F9" stroke={OUTLINE} strokeWidth="3" />
        <rect x="188" y="16" width="166" height="564" fill="#F1F5F9" stroke={OUTLINE} strokeWidth="3" />
        {/* Glass Observation Windows */}
        <rect x="48" y="68" width="102" height="190" rx="8" fill="#BAE6FD" stroke={OUTLINE} strokeWidth="3" />
        <rect x="220" y="68" width="102" height="190" rx="8" fill="#BAE6FD" stroke={OUTLINE} strokeWidth="3" />
        {/* Metal Push Plates */}
        <rect x="148" y="300" width="20" height="86" rx="4" fill="#94A3B8" stroke={OUTLINE} strokeWidth="2" />
        <rect x="202" y="300" width="20" height="86" rx="4" fill="#94A3B8" stroke={OUTLINE} strokeWidth="2" />
        {/* Ward Plaque Above Door */}
        <rect x="20" y="-66" width="330" height="50" rx="10" fill="#0F766E" stroke={OUTLINE} strokeWidth="3" />
        <text x="185" y="-34" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="700" fontFamily="'Noto Sans Sinhala', sans-serif">
          වාට්ටුව 03 · රෝගී අංශය
        </text>
        {/* Subtle Status Indicator Light Above Door */}
        <circle cx="364" cy="-42" r="9" fill={blinkOn ? '#10B981' : '#065F46'} stroke={OUTLINE} strokeWidth="2" />
      </g>

      {/* Red Cross Health Poster / Noticeboard (Center Wall) */}
      <g transform="translate(650, 210)">
        <rect x="0" y="0" width="230" height="235" rx="10" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="3.5" />
        <rect x="0" y="0" width="230" height="44" rx="8" fill="#0D9488" />
        <text x="115" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="700" fontFamily="'Noto Sans Sinhala', sans-serif">
          නිශ්ශබ්දතාවය රකින්න
        </text>
        {/* Clean Medical Cross Icon */}
        <rect x="92" y="72" width="30" height="86" rx="4" fill="#EF4444" />
        <rect x="64" y="100" width="86" height="30" rx="4" fill="#EF4444" />
        <rect x="28" y="180" width="159" height="10" rx="4" fill="#CBD5E1" />
        <rect x="46" y="202" width="122" height="10" rx="4" fill="#CBD5E1" />
      </g>

      {/* Corridor Exterior Window on Far Right (Shows Night Sky / Soft Dawn Glow) */}
      <g transform="translate(1480, 160)">
        <rect x="0" y="0" width="335" height="310" rx="8" fill="#475569" stroke={OUTLINE} strokeWidth="4" />
        <rect x="16" y="16" width="303" height="278" fill="url(#loc19-sky)" />
        {/* Soft distant trees outside hospital window */}
        <path d="M16 235 Q115 190 215 225 Q270 205 319 230 L319 294 L16 294 Z" fill="#1E3A2F" />
        <line x1="167" y1="16" x2="167" y2="294" stroke="#475569" strokeWidth="8" />
        <line x1="16" y1="155" x2="319" y2="155" stroke="#475569" strokeWidth="7" />
      </g>

      {/* Row of Iconic Blue Hospital Waiting Bench Chairs (Center-Right — Where Nethmi & Teacher Sit!) */}
      <g transform="translate(650, 560)">
        <ellipse cx="445" cy="222" rx="455" ry="22" fill="#1E293B" opacity="0.2" />
        {/* Metal horizontal support bar & legs */}
        <rect x="35" y="146" width="820" height="18" rx="6" fill="#475569" stroke={OUTLINE} strokeWidth="3" />
        <rect x="70" y="164" width="22" height="58" rx="4" fill="#334155" stroke={OUTLINE} strokeWidth="3" />
        <rect x="434" y="164" width="22" height="58" rx="4" fill="#334155" stroke={OUTLINE} strokeWidth="3" />
        <rect x="798" y="164" width="22" height="58" rx="4" fill="#334155" stroke={OUTLINE} strokeWidth="3" />
        {/* 4 Connected Blue Molded Chairs */}
        {[0, 1, 2, 3].map((seat) => (
          <g key={seat} transform={`translate(${24 + seat * 214}, 0)`}>
            {/* Backrest */}
            <rect x="8" y="0" width="188" height="114" rx="18" fill="#2563EB" stroke={OUTLINE} strokeWidth="3.5" />
            <rect x="26" y="18" width="152" height="74" rx="10" fill="#3B82F6" />
            {/* Seat pan */}
            <rect x="0" y="114" width="204" height="34" rx="12" fill="#1D4ED8" stroke={OUTLINE} strokeWidth="3.5" />
          </g>
        ))}
      </g>

      {/* Overhead Tube Light Wash + Subtle Atmospheric Particles */}
      <rect x="0" y="0" width="1920" height="1080" fill="url(#loc19-tube)" />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle
          key={i}
          cx={160 + i * 410 + Math.sin(frame / 30 + i) * 20}
          cy={150 + ((i * 190 + frame * 0.35) % 820)}
          r="3"
          fill={isWarm ? '#FEF08A' : '#FFFFFF'}
          opacity={isWarm ? 0.42 : 0.22}
        />
      ))}

      {/* Subtle Ambient Lighting Tint (Warms up smoothly during Teacher's advice!) */}
      <rect
        x="0"
        y="0"
        width="1920"
        height="1080"
        fill={isWarm ? '#F59E0B' : sky.ambientOverlay}
        opacity={isWarm ? 0.14 : sky.ambientOpacity * 0.42}
      />
    </svg>
  );
};

export default Loc19HospitalClinic;
