/**
 * Spacing tokens that enforce a consistent rhythm across layout primitives.
 * Values are rem-based so components scale with root font size.
 */
export const spacing = {
  px: '1px',
  0: '0',
  1: '0.25rem', // 4px
  2: '0.5rem', // 8px
  3: '0.75rem', // 12px
  4: '1rem', // 16px
  5: '1.25rem', // 20px
  6: '1.5rem', // 24px
  8: '2rem', // 32px
  10: '2.5rem', // 40px
  12: '3rem', // 48px
  16: '4rem', // 64px
  20: '5rem', // 80px
  24: '6rem', // 96px
  28: '7rem', // 112px
  32: '8rem', // 128px
} as const;

/**
 * Corner radius scale for surfaces; keyed for predictable component usage.
 */
export const borderRadius = {
  none: '0',
  sm: '0.25rem', // 4px
  md: '0.5rem', // 8px
  lg: '0.75rem', // 12px
  xl: '1rem', // 16px
  full: '9999px',
} as const;

/**
 * @deprecated Use theme-aware shadows from './shadows' instead.
 * This export is kept for backward compatibility but will be removed in a future version.
 *
 * Migration:
 * - import { getShadow } from '../tokens/shadows'
 * - Replace shadows.sm with getShadow(this._theme, 'subtle')
 */
export const shadows = {
  none: 'none',
  sm: '0px 2px 8px rgba(0, 0, 0, 0.04)',
  md: '0px 2px 8px rgba(0, 0, 0, 0.04)',
  lg: '0px 2px 8px rgba(0, 0, 0, 0.04)',
  xl: '0px 2px 8px rgba(0, 0, 0, 0.04)',
} as const;
