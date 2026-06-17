/**
 * NumeraVeda — Design Tokens
 *
 * Visual identity: Deep cosmic indigo + sacred saffron + moonlight silver
 * Inspired by yantra geometry, Ethiopian illuminated manuscripts,
 * and the Lo Shu magic square's elegant grid.
 */

export const COLORS = {
  // Primary — Deep cosmic indigo (sky at the moment stars appear)
  primary:      '#1A1240',
  primaryLight: '#2D2060',
  primaryMid:   '#3D2E8A',

  // Accent — Sacred saffron (the colour shared by all spiritual traditions)
  accent:       '#E8A020',
  accentLight:  '#F5C55A',
  accentDeep:   '#B87818',

  // Secondary — Moonlight silver (Lo Shu grid lines)
  silver:       '#C8D0E0',
  silverDim:    '#8090A8',

  // Semantic
  success:      '#3DAA70',
  warning:      '#E8A020',
  danger:       '#C0384A',

  // Tradition colors (each tradition has its own accent)
  ankshastra:   '#FF6B35', // Vedic fire orange
  pythagorean:  '#4A90D9', // Western sky blue
  chaldean:     '#9B59B6', // Mesopotamian violet
  kabbalah:     '#27AE60', // Tree of Life green
  ethiopian:    '#E74C3C', // Ethiopian flag red
  lo_shu:       '#E8A020', // Chinese gold
  tamil:        '#F39C12', // Tamil saffron

  // Backgrounds
  bg:           '#0D0A24', // Near-black cosmic
  bgCard:       '#1A1650',
  bgInput:      '#12103A',
  bgSheet:      '#16134A',

  // Text
  textPrimary:  '#F0EDFF',
  textSecondary:'#9A96C0',
  textMuted:    '#5A5880',
  textOnAccent: '#1A1240',
};

export const FONTS = {
  display:  'serif',        // Platform serif for sacred numerals
  body:     'sans-serif',
  mono:     'monospace',
  sizes: {
    xs: 11, sm: 13, base: 15, md: 17,
    lg: 20, xl: 26, xxl: 34, hero: 52,
  },
  weights: {
    regular: '400',
    medium:  '500',
    semibold:'600',
    bold:    '700',
  },
};

export const SPACING = {
  xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48,
};

export const RADIUS = {
  sm: 8, md: 12, lg: 20, full: 999,
};

export const SHADOWS = {
  card: {
    shadowColor: '#E8A020',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  glow: {
    shadowColor: '#E8A020',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const TRADITION_META = [
  { key: 'ankshastra', color: COLORS.ankshastra, icon: '🕉️' },
  { key: 'pythagorean', color: COLORS.pythagorean, icon: '△' },
  { key: 'chaldean', color: COLORS.chaldean, icon: '✦' },
  { key: 'kabbalah', color: COLORS.kabbalah, icon: '✡︎' },
  { key: 'ethiopian', color: COLORS.ethiopian, icon: '✝' },
  { key: 'lo_shu', color: COLORS.lo_shu, icon: '☰' },
  { key: 'tamil', color: COLORS.tamil, icon: '॰' },
];
