/**
 * Design-system color tokens for light/dark themes.
 * Organized by semantic buckets (background, text, accent, status, border, syntax)
 * so components consume intent rather than raw hex values. Keep values aligned to
 * the anti-bootstrap guidance: single accent, warm neutrals, minimal contrast swings.
 */
export const colors = {
  // Light theme — warmer neutrals, softer contrast
  light: {
    background: {
      primary: '#FAF7F2', // warm off‑white
      secondary: '#F3EEE6', // subtle warm tint
      code: '#0D1117', // keep strong contrast for code blocks
      elevated: '#FFFDF8',
    },
    text: {
      primary: '#1F1B16', // deep warm charcoal
      secondary: '#6F6658', // warm gray for secondary copy
      inverse: '#FFFFFF',
    },
    accent: {
      primary: '#2E7D6E', // muted moss/teal accent
      hover: '#276A5E',
      active: '#215A51',
    },
    status: {
      info: {
        text: '#2C5E80',
        background: 'rgba(44, 94, 128, 0.12)',
        border: 'rgba(44, 94, 128, 0.24)',
      },
      success: {
        text: '#2E7D6E',
        background: 'rgba(46, 125, 110, 0.12)',
        border: 'rgba(46, 125, 110, 0.24)',
      },
      warning: {
        text: '#A45A1A',
        background: 'rgba(164, 90, 26, 0.12)',
        border: 'rgba(164, 90, 26, 0.24)',
      },
      danger: {
        text: '#9B2D2D',
        background: 'rgba(155, 45, 45, 0.12)',
        border: 'rgba(155, 45, 45, 0.24)',
      },
      neutral: {
        text: '#6F6658',
        background: 'rgba(31, 27, 22, 0.06)',
        border: 'rgba(31, 27, 22, 0.12)',
      },
    },
    border: {
      subtle: 'rgba(30,25,20,0.08)',
      default: 'rgba(30,25,20,0.12)',
    },
    syntax: {
      // keep readable yet slightly softened hues
      keyword: '#7A5EA8',
      string: '#4D6B5F',
      function: '#6C8EA8',
      comment: '#7C756C',
      number: '#7C6F4A',
    },
  },

  // Dark theme — near‑black with a hint of warmth
  dark: {
    background: {
      primary: '#0E0D0C',
      secondary: '#141311',
      code: '#0D1117', // familiar dark code surface
      elevated: '#191815',
    },
    text: {
      primary: '#F5F1EA',
      secondary: '#B8B1A7',
      inverse: '#0E0D0C',
    },
    accent: {
      primary: '#2E7D6E',
      hover: '#3A8F7D',
      active: '#25695B',
    },
    status: {
      info: {
        text: '#8BC5F1',
        background: 'rgba(139, 197, 241, 0.12)',
        border: 'rgba(139, 197, 241, 0.24)',
      },
      success: {
        text: '#9ADBCF',
        background: 'rgba(46, 125, 110, 0.18)',
        border: 'rgba(46, 125, 110, 0.32)',
      },
      warning: {
        text: '#F2C48C',
        background: 'rgba(242, 196, 140, 0.18)',
        border: 'rgba(242, 196, 140, 0.32)',
      },
      danger: {
        text: '#F5A5A5',
        background: 'rgba(245, 165, 165, 0.18)',
        border: 'rgba(245, 165, 165, 0.32)',
      },
      neutral: {
        text: '#B8B1A7',
        background: 'rgba(245, 241, 234, 0.08)',
        border: 'rgba(245, 241, 234, 0.16)',
      },
    },
    border: {
      subtle: 'rgba(245,241,234,0.08)',
      default: 'rgba(245,241,234,0.12)',
    },
    syntax: {
      keyword: '#C9B4DD',
      string: '#A4C8B2',
      function: '#9CC3D4',
      comment: '#8B857D',
      number: '#CBB889',
    },
  },
} as const;

// Allowed theme modes; used by BaseComponent to gate theme switching.
export type ColorTheme = 'light' | 'dark';
