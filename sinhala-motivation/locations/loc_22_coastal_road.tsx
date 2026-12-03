import React from 'react';
import type { SceneBackdropProps } from './SceneBackdrop';
import { getSkyPalette, OUTLINE } from './locationTheme';

/**
 * loc_22_coastal_road — වෙරළබඩ සුන්දර මාවත (Scenic Sri Lankan Coastal Road)
 * Lush tropical trees, coconut palms, shimmering blue sea along the horizon,
 * warm morning sunlight, and a peaceful paved coastal road heading home.
 * 100% Full-Bleed edge-to-edge (Anti-Border safe).
 */
export const Loc22CoastalRoad: React.FC<Omit<SceneBackdropProps, 'locationId'>> = ({
  timeOfDay = 'bright_morning',
  weather = 'clear',
  aspect = '16:9',
  frame = 0,
}) => {
  const sky = getSkyPalette(timeOfDay, weather);
  const cloudDrift = (frame * 0.45) % 240;
  const waveShift = Math.sin(frame / 16) * 14;
  const palmSway = Math.sin(frame / 22) * 5;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={aspect === '16:9' ? '0 0 1920 1080' : '420 0 1080 1920'}
      preserveAspectRatio="xMidYMid slice"
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <defs>
        <linearGradient id="loc22-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky.top} />
          <stop offset="58%" stopColor={sky.mid} />
          <stop offset="100%" stopColor={sky.horizon} />
        </linearGradient>
        <linearGradient id="loc22-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="55%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient id="loc22-road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#64748B" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id="loc22-grass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22C55E" />
          <stop offset="100%" stopColor="#15803D" />
        </linearGradient>
      </defs>

      {/* Bright Sri Lankan Sky */}
      <rect x="0" y="0" width="1920" height="540" fill="url(#loc22-sky)" />

      {/* Warm Morning Sun */}
      <circle cx="1520" cy="175" r="92" fill="#FEF08A" opacity="0.32" />
      <circle cx="1520" cy="175" r="54" fill="#FEF9C3" opacity="0.92" />

      {/* Drifting Soft Clouds */}
      <g transform={`translate(${cloudDrift - 120}, 0)`} opacity="0.86">
        <ellipse cx="320" cy="155" rx="95" ry="28" fill="#FFFFFF" />
        <ellipse cx="375" cy="142" rx="64" ry="24" fill="#FFFFFF" />
        <ellipse cx="960" cy="128" rx="115" ry="30" fill="#FFFFFF" />
        <ellipse cx="1025" cy="116" rx="72" ry="26" fill="#FFFFFF" />
        <ellipse cx="1640" cy="210" rx="88" ry="24" fill="#FFFFFF" />
      </g>

      {/* Shimmering Blue Sea Along the Coastal Horizon */}
      <rect x="0" y="455" width="1920" height="190" fill="url(#loc22-sea)" />
      {/* Gentle Ocean Shimmer & Waves */}
      {[
        [180, 495, 160],
        [540, 520, 210],
        [980, 490, 185],
        [1360, 530, 220],
        [1680, 502, 150],
        [340, 575, 190],
        [820, 588, 230],
        [1240, 578, 175],
      ].map(([wx, wy, ww], idx) => (
        <line
          key={idx}
          x1={wx + waveShift * (idx % 2 === 0 ? 1 : -1)}
          y1={wy}
          x2={wx + ww + waveShift * (idx % 2 === 0 ? 1 : -1)}
          y2={wy}
          stroke="#E0F2FE"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.58"
        />
      ))}

      {/* Sandy Beach Strip & Coastal Guardrail */}
      <rect x="0" y="625" width="1920" height="45" fill="#FDE68A" />
      <line x1="0" y1="625" x2="1920" y2="625" stroke="#FFFFFF" strokeWidth="6" opacity="0.72" />

      {/* Lush Roadside Grass & Tropical Bushes */}
      <rect x="0" y="658" width="1920" height="92" fill="url(#loc22-grass)" />
      {[80, 310, 620, 940, 1280, 1590, 1840].map((bx, i) => (
        <g key={i}>
          <ellipse cx={bx} cy={664} rx={95 + (i % 3) * 20} ry={42 + (i % 2) * 14} fill="#16A34A" stroke={OUTLINE} strokeWidth="2.5" />
          <ellipse cx={bx + 42} cy={672} rx={68} ry={30} fill="#22C55E" />
        </g>
      ))}

      {/* Tall Tropical Trees & Coconut Palms Lining the Coastal Road */}
      {[160, 470, 1440, 1760].map((px, idx) => {
        const lean = idx % 2 === 0 ? 28 : -24;
        const topX = px + lean + palmSway;
        const topY = idx % 2 === 0 ? 230 : 255;
        return (
          <g key={idx}>
            <path
              d={`M${px} 675 Q${px + lean * 0.45} 450 ${topX} ${topY}`}
              fill="none"
              stroke="#78350F"
              strokeWidth="20"
              strokeLinecap="round"
            />
            {/* Coconut Palm Fronds */}
            {[-75, -35, 10, 55, 95].map((ang, fi) => {
              const rad = (ang * Math.PI) / 180;
              const fx = topX + Math.cos(rad) * 135;
              const fy = topY + Math.sin(rad) * 72 + 28;
              return (
                <path
                  key={fi}
                  d={`M${topX} ${topY} Q${(topX + fx) / 2} ${topY - 38} ${fx} ${fy}`}
                  fill="none"
                  stroke={fi % 2 === 0 ? '#15803D' : '#16A34A'}
                  strokeWidth="15"
                  strokeLinecap="round"
                />
              );
            })}
            <circle cx={topX - 8} cy={topY + 12} r="9" fill="#92400E" />
            <circle cx={topX + 8} cy={topY + 14} r="9" fill="#78350F" />
          </g>
        );
      })}

      {/* Leafy Roadside Canopy Trees (Left & Right Foreground Framing) */}
      <g>
        <rect x="65" y="420" width="28" height="260" rx="8" fill="#6B3E26" stroke={OUTLINE} strokeWidth="3" />
        <circle cx="80" cy="365" r="118" fill="#15803D" stroke={OUTLINE} strokeWidth="3.5" />
        <circle cx="155" cy="405" r="84" fill="#16A34A" stroke={OUTLINE} strokeWidth="3" />
        <circle cx="25" cy="410" r="78" fill="#22C55E" />
      </g>
      <g>
        <rect x="1820" y="405" width="30" height="275" rx="8" fill="#6B3E26" stroke={OUTLINE} strokeWidth="3" />
        <circle cx="1835" cy="350" r="122" fill="#15803D" stroke={OUTLINE} strokeWidth="3.5" />
        <circle cx="1760" cy="395" r="88" fill="#16A34A" stroke={OUTLINE} strokeWidth="3" />
      </g>

      {/* Clean Paved Coastal Road (Full-bleed to bottom) */}
      <rect x="0" y="730" width="1920" height="350" fill="url(#loc22-road)" />
      <rect x="0" y="730" width="1920" height="12" fill="#CBD5E1" stroke={OUTLINE} strokeWidth="2" />
      {/* Dashed Road Center Markings */}
      {[60, 260, 460, 660, 860, 1060, 1260, 1460, 1660, 1860].map((dx) => (
        <rect key={dx} x={dx} y="886" width="115" height="14" rx="5" fill="#FEF08A" opacity="0.88" />
      ))}

      {/* Subtle Warm Sunlit Wash */}
      <rect x="0" y="0" width="1920" height="1080" fill={sky.ambientOverlay} opacity={sky.ambientOpacity * 0.65} />
    </svg>
  );
};

export default Loc22CoastalRoad;
