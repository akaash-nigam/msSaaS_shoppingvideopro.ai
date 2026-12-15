// Shopping Video Pro — brand identity tokens.
// Accent: Commerce Crimson. Type: Sora (display) + Inter (body).
// Single source of truth for the app's visual identity.

export const theme = {
  colors: {
    accent: '#D7263D',
    accentDark: '#A81229',
    accentSoft: '#FDECEE',
    ink: '#16110F',
    body: '#4A433F',
    muted: '#857C76',
    line: '#ECE6E2',
    surface: '#FFFFFF',
    canvas: '#FBF8F6',
  },
  fonts: {
    display: "'Sora', system-ui, sans-serif",
    body: "'Inter', system-ui, sans-serif",
  },
} as const

export type Theme = typeof theme
