# Design Tokens

This document provides a complete reference to the design tokens used in the Modern Developer Design System. Tokens are the primitive values—colors, spacing, typography, etc.—that form the foundation of the system's visual style. Using these tokens directly ensures consistency and maintainability.

## Table of Contents

- [Colors](#colors)
  - [Light Theme](#light-theme)
  - [Dark Theme](#dark-theme)
- [Typography](#typography)
  - [Font Stacks](#font-stacks)
  - [Font Sizes](#font-sizes)
  - [Font Weights](#font-weights)
  - [Line Heights](#line-heights)
- [Spacing](#spacing)
- [Border Radius](#border-radius)
- [Shadows](#shadows)
- [Related Documentation](#related-documentation)

## Colors

The system includes two color themes: `light` and `dark`. Colors are organized into semantic categories to ensure they are applied meaningfully.

### Light Theme

Warmer neutrals and a softer contrast for well-lit environments.

#### Accent Colors

| Token | Value | Description |
|---|---|---|
| `accent.primary` | `#2E7D6E` | Muted moss/teal accent for primary interactive elements. |
| `accent.hover` | `#276A5E` | Darker shade for hover states. |
| `accent.active` | `#215A51` | Darkest shade for active/pressed states. |

#### Background Colors

| Token | Value | Description |
|---|---|---|
| `background.primary` | `#FAF7F2` | Warm off-white, the primary page background. |
| `background.secondary`| `#F3EEE6` | Subtle warm tint for secondary sections. |
| `background.elevated`| `#FFFDF8` | A slightly lighter off-white for elevated surfaces like cards and modals. |
| `background.code` | `#0D1117` | High-contrast dark background for code blocks. |

#### Text Colors

| Token | Value | Description |
|---|---|---|
| `text.primary` | `#1F1B16` | Deep warm charcoal for body copy and headings. |
| `text.secondary` | `#6F6658` | Warm gray for secondary copy, labels, and placeholders. |
| `text.inverse` | `#FFFFFF` | For use on dark or accent-colored backgrounds. |

#### Status Colors

Used for alerts, notifications, and validation states.

| Status | Text Color | Background | Border |
|---|---|---|---|
| `info` | `#2C5E80` | `rgba(44, 94, 128, 0.12)` | `rgba(44, 94, 128, 0.24)` |
| `success`| `#2E7D6E` | `rgba(46, 125, 110, 0.12)`| `rgba(46, 125, 110, 0.24)`|
| `warning`| `#A45A1A` | `rgba(164, 90, 26, 0.12)`| `rgba(164, 90, 26, 0.24)`|
| `danger` | `#9B2D2D` | `rgba(155, 45, 45, 0.12)`| `rgba(155, 45, 45, 0.24)`|
| `neutral`| `#6F6658` | `rgba(31, 27, 22, 0.06)`| `rgba(31, 27, 22, 0.12)`|

#### Border Colors

| Token | Value | Description |
|---|---|---|
| `border.subtle` | `rgba(30,25,20,0.08)` | For subtle separators or internal component borders. |
| `border.default`| `rgba(30,25,20,0.12)` | The default border color for most components. |

---

### Dark Theme

A near-black theme with hints of warmth for low-light environments.

#### Accent Colors

| Token | Value | Description |
|---|---|---|
| `accent.primary` | `#2E7D6E` | The same muted moss/teal, effective on dark backgrounds. |
| `accent.hover` | `#3A8F7D` | Lighter shade for hover states. |
| `accent.active` | `#25695B` | A slightly less saturated shade for active/pressed states. |

#### Background Colors

| Token | Value | Description |
|---|---|---|
| `background.primary` | `#0E0D0C` | The primary near-black background. |
| `background.secondary`| `#141311` | A subtle, slightly lighter shade for secondary areas. |
| `background.elevated`| `#191815` | For elevated surfaces like cards and modals. |
| `background.code` | `#0D1117` | Familiar dark surface for code. |

#### Text Colors

| Token | Value | Description |
|---|---|---|
| `text.primary` | `#F5F1EA` | Soft, warm off-white for body copy and headings. |
| `text.secondary` | `#B8B1A7` | A dimmer off-white for secondary copy and labels. |
| `text.inverse` | `#0E0D0C` | For use on light or accent-colored backgrounds. |

#### Status Colors

| Status | Text Color | Background | Border |
|---|---|---|---|
| `info` | `#8BC5F1` | `rgba(139, 197, 241, 0.12)` | `rgba(139, 197, 241, 0.24)` |
| `success`| `#9ADBCF` | `rgba(46, 125, 110, 0.18)` | `rgba(46, 125, 110, 0.32)` |
| `warning`| `#F2C48C` | `rgba(242, 196, 140, 0.18)` | `rgba(242, 196, 140, 0.32)` |
| `danger` | `#F5A5A5` | `rgba(245, 165, 165, 0.18)` | `rgba(245, 165, 165, 0.32)` |
| `neutral`| `#B8B1A7` | `rgba(245, 241, 234, 0.08)` | `rgba(245, 241, 234, 0.16)` |

#### Border Colors

| Token | Value | Description |
|---|---|---|
| `border.subtle` | `rgba(245,241,234,0.08)` | Subtle separators for dark mode. |
| `border.default`| `rgba(245,241,234,0.12)` | Default component border for dark mode. |

## Typography

### Font Stacks

Three font stacks are provided for different content types.

| Name | Stack | Description |
|---|---|---|
| `serif` | `ui-serif, Georgia, ...` | The default stack for UI and content. Classic and highly readable. |
| `sans` | `Inter, -apple-system, ...` | A modern sans-serif alternative. |
| `mono` | `"JetBrains Mono", "Fira Code", ...` | For code blocks and technical content. |

### Font Sizes

A `rem`-based scale for consistent and accessible typography.

| Token | Value | (px) |
|---|---|---|
| `xs` | `0.75rem` | 12px |
| `sm` | `0.875rem`| 14px |
| `base` | `1rem` | 16px |
| `lg` | `1.125rem`| 18px |
| `xl` | `1.25rem` | 20px |
| `2xl` | `1.5rem` | 24px |
| `3xl` | `2rem` | 32px |
| `4xl` | `2.5rem` | 40px |
| `5xl` | `3rem` | 48px |
| `6xl` | `3.5rem` | 56px |
| `7xl` | `4rem` | 64px |

### Font Weights

| Name | Value | Description |
|---|---|---|
| `normal` | `400` | The standard font weight. |
| `medium` | `500` | A slightly heavier weight, good for labels. |
| `semibold`| `600` | For emphasis and subheadings. |
| `bold` | `700` | For strong emphasis and headings. |
| `extrabold`| `800` | The heaviest weight, for impactful headings. |

### Line Heights

| Name | Value | Description |
|---|---|---|
| `tight` | `1.2` | For UI controls, labels, and headings. |
| `normal` | `1.5` | The default for body copy. |
| `relaxed`| `1.618`| The golden ratio, for long-form text. |
| `loose` | `2` | For sparse, airy layouts. |

## Spacing

A `rem`-based scale for padding, margins, and gaps.

| Token | Value | (px) |
|---|---|---|
| `px` | `1px` | 1px |
| `0` | `0` | 0px |
| `1` | `0.25rem` | 4px |
| `2` | `0.5rem` | 8px |
| `3` | `0.75rem` | 12px |
| `4` | `1rem` | 16px |
| `5` | `1.25rem` | 20px |
| `6` | `1.5rem` | 24px |
| `8` | `2rem` | 32px |
| `10`| `2.5rem` | 40px |
| `12`| `3rem` | 48px |
| `16`| `4rem` | 64px |
| `20`| `5rem` | 80px |
| `24`| `6rem` | 96px |
| `28`| `7rem` | 112px|
| `32`| `8rem` | 128px|

## Border Radius

A scale for rounding corners on elements like buttons, cards, and inputs.

| Token | Value | (px) |
|---|---|---|
| `none` | `0` | 0px |
| `sm` | `0.25rem` | 4px |
| `md` | `0.5rem` | 8px |
| `lg` | `0.75rem` | 12px |
| `xl` | `1rem` | 16px |
| `full` | `9999px`| For creating pills and circles. |

## Shadows

Shadows are theme-aware, with different values for light and dark modes to ensure appropriate contrast.

| Level | Light Theme Value | Dark Theme Value |
|---|---|---|
| `none` | `none` | `none` |
| `subtle`| `0px 2px 8px rgba(0, 0, 0, 0.04)` | `0px 2px 8px rgba(0, 0, 0, 0.32)` |

## Related Documentation

- [CSS Custom Properties](./css-custom-properties.md) - For applying tokens and custom styles.
- [Theming Guide](./theming.md) - A guide to creating custom themes.
- [Component API](./components.md) - Properties and events for all components.
