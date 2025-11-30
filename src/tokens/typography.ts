/**
 * Typography tokens consumed by components for consistent sizing and stacks.
 * Keep key names stable (`sans`, `mono`, size aliases) so existing components
 * can swap stacks without code changes.
 */
export const typography = {
  fonts: {
    // Default serif stack for UI - classic, readable aesthetic
    // Georgia preferred, with system serif fallbacks
    serif: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, "Noto Serif", serif',
    // Modern sans-serif stack available as alternative
    // Inter preferred, with system font fallbacks for performance and native feel
    sans: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    // Monospace stack for code blocks and technical content
    mono: '"JetBrains Mono", "Fira Code", "SF Mono", Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
  },

  sizes: {
    // Rem-based scale that steps up gradually for headings and UI chrome.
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
    // Numeric strings for use directly in CSS custom properties.
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },

  lineHeights: {
    // Ratios chosen for comfortable reading; `tight` works for controls/labels.
    tight: '1.2',
    normal: '1.5',
    relaxed: '1.618', // Golden ratio
    loose: '2',
  },
} as const;
