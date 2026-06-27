// Design system for the Lyft Verticals prototype.
// One source of truth for color, type, spacing and elevation so the three
// verticals feel like one product.

export const colors = {
  // Lyft brand
  pink: '#EA0B8C',
  pinkDark: '#C40A77',
  violet: '#7A1FA2',
  gradient: ['#EA0B8C', '#9B1FB5'], // pink -> violet header wash

  // Neutrals
  ink: '#11141A',
  body: '#3C414B',
  muted: '#7A828E',
  hairline: '#ECEDF1',
  surface: '#FFFFFF',
  canvas: '#F5F6F9',
  chip: '#F1F2F6',

  // Semantic
  green: '#0FA958',
  greenSoft: '#E4F7EC',
  amber: '#E08600',
  amberSoft: '#FCF2E0',
  red: '#E0322B',
  redSoft: '#FBE9E8',
  blue: '#2563EB',
  blueSoft: '#E8F0FE',

  white: '#FFFFFF',
};

export const radius = {
  sm: 10,
  md: 16,
  lg: 22,
  pill: 999,
};

export const space = (n) => n * 4;

export const type = {
  hero: { fontSize: 28, fontWeight: '800', letterSpacing: -0.5, color: colors.ink },
  title: { fontSize: 21, fontWeight: '800', letterSpacing: -0.3, color: colors.ink },
  section: { fontSize: 13, fontWeight: '700', letterSpacing: 0.6, color: colors.muted },
  body: { fontSize: 15, fontWeight: '500', color: colors.body },
  label: { fontSize: 13, fontWeight: '600', color: colors.muted },
  big: { fontSize: 17, fontWeight: '700', color: colors.ink },
};

export const shadow = {
  card: {
    shadowColor: '#1B1B2F',
    shadowOpacity: 0.08,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
  float: {
    shadowColor: '#1B1B2F',
    shadowOpacity: 0.14,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 8,
  },
};
