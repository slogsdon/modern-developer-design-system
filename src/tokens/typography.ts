/**
 * Typography tokens based on Inter/IBM Plex Sans for UI and monospace for code
 */

export const typography = {
  fonts: {
    // Default UI font: serif stack for a more natural, editorial feel
    // Keep key name `sans` for backward compatibility with components
    sans: "ui-serif, Georgia, Cambria, 'Times New Roman', Times, 'Noto Serif', serif",
    mono: '"JetBrains Mono", "Fira Code", "SF Mono", Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
  },

  sizes: {
    xs: '0.75rem', // 12px
    sm: '0.875rem', // 14px
    base: '1rem', // 16px
    lg: '1.125rem', // 18px
    xl: '1.25rem', // 20px
    '2xl': '1.5rem', // 24px
    '3xl': '2rem', // 32px
    '4xl': '2.5rem', // 40px
    '5xl': '3rem', // 48px
    '6xl': '3.5rem', // 56px
    '7xl': '4rem', // 64px
  },

  weights: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },

  lineHeights: {
    tight: '1.2',
    normal: '1.5',
    relaxed: '1.618', // Golden ratio
    loose: '2',
  },
} as const;
