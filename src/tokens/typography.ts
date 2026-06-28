export const fontFamily = {
  sans: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  mono: "'JetBrains Mono', 'Fira Code', monospace",
} as const

export const fontSize = {
  xs: ['0.6875rem', { lineHeight: '1rem' }],       // 11px
  sm: ['0.75rem', { lineHeight: '1.125rem' }],     // 12px
  base: ['0.8125rem', { lineHeight: '1.25rem' }],  // 13px
  lg: ['0.875rem', { lineHeight: '1.25rem' }],     // 14px
  xl: ['1rem', { lineHeight: '1.5rem' }],          // 16px
  '2xl': ['1.125rem', { lineHeight: '1.75rem' }],  // 18px
  '3xl': ['1.25rem', { lineHeight: '1.75rem' }],   // 20px
  '4xl': ['1.5rem', { lineHeight: '2rem' }],       // 24px
} as const

export const fontWeight = {
  light: '300',
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
} as const

export const letterSpacing = {
  tighter: '-0.05em',
  tight: '-0.025em',
  normal: '0em',
  wide: '0.025em',
  wider: '0.05em',
  widest: '0.1em',
} as const

export type FontSize = keyof typeof fontSize
export type FontWeight = keyof typeof fontWeight
