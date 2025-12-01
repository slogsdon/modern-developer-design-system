/**
 * Shadow tokens for elevation with theme-aware values.
 * Dark mode uses stronger shadows for visibility against dark backgrounds.
 *
 * Following the anti-bootstrap philosophy, we provide minimal elevation options
 * to discourage heavy depth hierarchy in the design system.
 */

import type { ColorTheme } from './colors';

export const shadows = {
  light: {
    none: 'none',
    subtle: '0px 2px 8px rgba(0, 0, 0, 0.04)',
  },
  dark: {
    none: 'none',
    subtle: '0px 2px 8px rgba(0, 0, 0, 0.32)',
  },
} as const;

export type ShadowLevel = keyof typeof shadows.light;

/**
 * Get the appropriate shadow value for the current theme
 */
export function getShadow(theme: ColorTheme, level: ShadowLevel): string {
  return shadows[theme][level];
}
