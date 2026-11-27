import type { AccentTone } from '@/types/portfolio';

export interface AccentStyles {
  badge: string;
  borderHover: string;
  iconBg: string;
  dot: string;
  glow: string;
}

const ACCENT_MAP: Record<AccentTone, AccentStyles> = {
  lime: {
    badge: 'bg-lime-neon/10 text-lime-neon border-lime-neon/30',
    borderHover: 'hover:border-lime-neon/40',
    iconBg: 'bg-lime-neon/15 text-lime-neon border-lime-neon/30',
    dot: 'bg-lime-neon',
    glow: 'from-lime-neon/20 via-lime-neon/5 to-transparent',
  },
  purple: {
    badge: 'bg-purple-neon/10 text-purple-300 border-purple-neon/30',
    borderHover: 'hover:border-purple-neon/40',
    iconBg: 'bg-purple-neon/15 text-purple-300 border-purple-neon/30',
    dot: 'bg-purple-neon',
    glow: 'from-purple-neon/20 via-purple-neon/5 to-transparent',
  },
  cyan: {
    badge: 'bg-cyan-neon/10 text-cyan-300 border-cyan-neon/30',
    borderHover: 'hover:border-cyan-neon/40',
    iconBg: 'bg-cyan-neon/15 text-cyan-300 border-cyan-neon/30',
    dot: 'bg-cyan-neon',
    glow: 'from-cyan-neon/20 via-cyan-neon/5 to-transparent',
  },
};

export function getAccentStyles(tone: AccentTone): AccentStyles {
  return ACCENT_MAP[tone];
}
