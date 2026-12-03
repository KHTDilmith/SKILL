import type { TimeOfDay, WeatherMood } from './SceneBackdrop';

export interface SkyPalette {
  top: string;
  mid: string;
  horizon: string;
  ambientOverlay: string;
  ambientOpacity: number;
  lampOn: boolean;
  sunColor: string;
}

export function getSkyPalette(
  timeOfDay: TimeOfDay = 'bright_morning',
  weather: WeatherMood = 'clear'
): SkyPalette {
  const base: Record<TimeOfDay, SkyPalette> = {
    misty_dawn: {
      top: '#2C3E66',
      mid: '#7C8FB5',
      horizon: '#FDE68A',
      ambientOverlay: '#FDE68A',
      ambientOpacity: 0.14,
      lampOn: false,
      sunColor: '#FEF08A',
    },
    bright_morning: {
      top: '#38BDF8',
      mid: '#BAE6FD',
      horizon: '#FEF9C3',
      ambientOverlay: '#FFFBEB',
      ambientOpacity: 0.08,
      lampOn: false,
      sunColor: '#FEF9C3',
    },
    hot_midday: {
      top: '#0EA5E9',
      mid: '#7DD3FC',
      horizon: '#FFFBEB',
      ambientOverlay: '#FEF3C7',
      ambientOpacity: 0.1,
      lampOn: false,
      sunColor: '#FFFBEB',
    },
    golden_afternoon: {
      top: '#C2410C',
      mid: '#FB923C',
      horizon: '#FDE68A',
      ambientOverlay: '#F59E0B',
      ambientOpacity: 0.16,
      lampOn: false,
      sunColor: '#FDE047',
    },
    twilight_dusk: {
      top: '#312E81',
      mid: '#6D28D9',
      horizon: '#FB923C',
      ambientOverlay: '#4338CA',
      ambientOpacity: 0.2,
      lampOn: true,
      sunColor: '#FDBA74',
    },
    quiet_night: {
      top: '#172554',
      mid: '#1E3A5F',
      horizon: '#334155',
      ambientOverlay: '#1E293B',
      ambientOpacity: 0.28,
      lampOn: true,
      sunColor: '#E2E8F0',
    },
  };

  const p = { ...base[timeOfDay] };
  if (weather === 'overcast') {
    p.top = '#475569';
    p.mid = '#64748B';
    p.horizon = '#94A3B8';
    p.ambientOverlay = '#475569';
    p.ambientOpacity = Math.max(p.ambientOpacity, 0.18);
  } else if (weather === 'monsoon_rain') {
    p.top = '#1E293B';
    p.mid = '#334155';
    p.horizon = '#475569';
    p.ambientOverlay = '#334155';
    p.ambientOpacity = 0.26;
    p.lampOn = true;
  }
  return p;
}

export const OUTLINE = '#231B17';
