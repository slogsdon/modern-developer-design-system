# CSS Custom Properties Reference

Complete reference for customizing Modern Developer Design System components using CSS custom properties (CSS variables). All properties follow the naming convention `--dev-{component}-{element}-{property}`.

## Table of Contents

- [Global Theming](#global-theming)
- [Forms](#forms)
  - [Button](#button)
  - [Checkbox](#checkbox)
  - [Input](#input)
  - [Radio Group](#radio-group)
  - [Select](#select)
  - [Slider](#slider)
  - [Toggle](#toggle)
- [Data Display](#data-display)
  - [Accordion](#accordion)
  - [Avatar](#avatar)
  - [Badge](#badge)
  - [Card](#card)
  - [Table](#table)
- [Feedback](#feedback)
  - [Alert](#alert)
  - [Modal](#modal)
  - [Progress](#progress)
  - [Tooltip](#tooltip)
- [Navigation](#navigation)
  - [Breadcrumbs](#breadcrumbs)
  - [Pagination](#pagination)
  - [Tabs](#tabs)
- [Layout](#layout)
  - [Stack](#stack)
  - [Grid](#grid)
  - [Cluster](#cluster)

## Global Theming

Apply global overrides by setting properties on the `:root` or on a container element.

```css
:root {
  /* Override accent colors across all components */
  --dev-accent-primary: #7c3aed;
  --dev-accent-secondary: #06b6d4;

  /* Override border radius for all components */
  --dev-border-radius-sm: 6px;
  --dev-border-radius-md: 10px;
  --dev-border-radius-lg: 14px;
}
```

## Forms

### Button

#### Background & Text

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-button-primary-bg` | Primary variant background | `theme.accent.primary` | color |
| `--dev-button-primary-text` | Primary variant text color | `#FFFFFF` | color |
| `--dev-button-secondary-bg` | Secondary variant background | `transparent` | color |
| `--dev-button-secondary-text` | Secondary variant text color | `theme.text.primary` | color |
| `--dev-button-secondary-border` | Secondary variant border color | `theme.border.default` | color |
| `--dev-button-ghost-bg` | Ghost variant background | `transparent` | color |
| `--dev-button-ghost-text` | Ghost variant text color | `theme.text.primary` | color |

#### Hover & Active States

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-button-primary-hover-opacity` | Primary hover opacity | `0.9` | unitless |
| `--dev-button-primary-active-opacity` | Primary active opacity | `0.85` | unitless |
| `--dev-button-secondary-hover-border` | Secondary hover border | `theme.text.primary` | color |
| `--dev-button-ghost-hover-bg` | Ghost hover background | `theme.background.elevated` | color |

#### Focus States

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-button-focus-outline-width` | Focus ring width | `2px` | px |
| `--dev-button-focus-outline-color` | Focus ring color | `theme.accent.primary` | color |
| `--dev-button-focus-outline-offset` | Focus ring offset | `2px` | px |

#### Sizes

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-button-sm-padding-x` | Small horizontal padding | `16px` | px, rem, em |
| `--dev-button-sm-padding-y` | Small vertical padding | `8px` | px, rem, em |
| `--dev-button-sm-font-size` | Small font size | `14px` | px, rem, em |
| `--dev-button-md-padding-x` | Medium horizontal padding | `24px` | px, rem, em |
| `--dev-button-md-padding-y` | Medium vertical padding | `12px` | px, rem, em |
| `--dev-button-md-font-size` | Medium font size | `16px` | px, rem, em |
| `--dev-button-lg-padding-x` | Large horizontal padding | `32px` | px, rem, em |
| `--dev-button-lg-padding-y` | Large vertical padding | `16px` | px, rem, em |
| `--dev-button-lg-font-size` | Large font size | `18px` | px, rem, em |

#### Typography & Effects

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-button-font-family` | Font family | `typography.fonts.serif` | font-family |
| `--dev-button-font-weight` | Font weight | `500` | 100-900 |
| `--dev-button-radius` | Border radius | `4px` | px, rem, em, % |
| `--dev-button-transition` | Transition timing | `opacity 0.2s ease, ...` | transition |
| `--dev-button-gap` | Gap between content | `8px` | px, rem, em |
| `--dev-button-disabled-opacity` | Disabled state opacity | `0.4` | unitless |

#### Example Usage

```css
/* Brand colors */
.primary-cta {
  --dev-button-primary-bg: #7c3aed;
  --dev-button-primary-text: #ffffff;
  --dev-button-primary-hover-opacity: 0.85;
  --dev-button-radius: 12px;
  --dev-button-md-padding-x: 32px;
}

/* Outlined style */
.outlined-button {
  --dev-button-secondary-bg: transparent;
  --dev-button-secondary-text: #0066cc;
  --dev-button-secondary-border: #0066cc;
  --dev-button-secondary-hover-border: #0052a3;
}

/* Pill-shaped buttons */
.pill-buttons {
  --dev-button-radius: 9999px;
}
```

### Checkbox

#### Colors

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-checkbox-border-color` | Unchecked border | `theme.border.default` | color |
| `--dev-checkbox-checked-bg` | Checked background | `theme.accent.primary` | color |
| `--dev-checkbox-checked-border` | Checked border | `theme.accent.primary` | color |
| `--dev-checkbox-checkmark-color` | Checkmark color | `#FFFFFF` | color |

#### Sizes & Effects

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-checkbox-size` | Checkbox dimensions | `20px` | px, rem, em |
| `--dev-checkbox-radius` | Border radius | `4px` | px, rem, em |
| `--dev-checkbox-transition` | Transition timing | `all 0.2s ease` | transition |

#### Focus States

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-checkbox-focus-ring-width` | Focus ring width | `2px` | px |
| `--dev-checkbox-focus-ring-color` | Focus ring color | `theme.accent.primary` | color |
| `--dev-checkbox-focus-ring-offset` | Focus ring offset | `2px` | px |

#### Example Usage

```css
/* Larger checkboxes */
.large-checkbox {
  --dev-checkbox-size: 24px;
  --dev-checkbox-radius: 6px;
}

/* Custom brand color */
.brand-checkbox {
  --dev-checkbox-checked-bg: #dc2626;
  --dev-checkbox-checked-border: #dc2626;
  --dev-checkbox-focus-ring-color: #dc2626;
}
```

### Input

#### Colors

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-input-bg` | Background color | `theme.background.primary` | color |
| `--dev-input-text` | Text color | `theme.text.primary` | color |
| `--dev-input-border-color` | Border color | `theme.border.default` | color |
| `--dev-input-focus-border-color` | Focus border color | `theme.accent.primary` | color |
| `--dev-input-placeholder-color` | Placeholder text color | `theme.text.secondary` | color |
| `--dev-input-error-border-color` | Error state border | `theme.status.danger.border` | color |

#### Spacing & Typography

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-input-padding-x` | Horizontal padding | `12px` | px, rem, em |
| `--dev-input-padding-y` | Vertical padding | `10px` | px, rem, em |
| `--dev-input-font-size` | Font size | `16px` | px, rem, em |
| `--dev-input-font-family` | Font family | `typography.fonts.serif` | font-family |
| `--dev-input-radius` | Border radius | `6px` | px, rem, em |
| `--dev-input-border-width` | Border width | `1px` | px |

#### Focus & Effects

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-input-focus-ring-width` | Focus ring width | `2px` | px |
| `--dev-input-focus-ring-color` | Focus ring color | `theme.accent.primary` | color |
| `--dev-input-focus-ring-offset` | Focus ring offset | `2px` | px |
| `--dev-input-transition` | Transition timing | `border-color 0.2s ease` | transition |

#### Example Usage

```css
/* Filled input style */
.filled-input {
  --dev-input-bg: #f3f4f6;
  --dev-input-border-color: transparent;
  --dev-input-focus-border-color: #3b82f6;
  --dev-input-radius: 10px;
  --dev-input-padding-x: 16px;
  --dev-input-padding-y: 12px;
}

/* Minimal input */
.minimal-input {
  --dev-input-bg: transparent;
  --dev-input-border-color: transparent;
  --dev-input-focus-border-color: transparent;
  --dev-input-border-width: 0;
  --dev-input-padding-x: 0;
}
```

### Radio Group

#### Colors

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-radio-group-border` | Radio border color | `theme.border.default` | color |
| `--dev-radio-group-checked-bg` | Checked dot background | `theme.accent.primary` | color |
| `--dev-radio-group-checked-border` | Checked border | `theme.accent.primary` | color |

#### Segmented Variant

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-radio-group-segmented-bg` | Segmented background | `theme.background.elevated` | color |
| `--dev-radio-group-segmented-selected-bg` | Selected segment background | `theme.accent.primary` | color |
| `--dev-radio-group-segmented-selected-text` | Selected segment text | `#FFFFFF` | color |
| `--dev-radio-group-segmented-radius` | Segmented border radius | `6px` | px, rem, em |

#### Example Usage

```css
/* Custom radio colors */
.custom-radio {
  --dev-radio-group-checked-bg: #059669;
  --dev-radio-group-checked-border: #059669;
}

/* Segmented with brand colors */
.brand-segmented {
  --dev-radio-group-segmented-bg: #fef3c7;
  --dev-radio-group-segmented-selected-bg: #fbbf24;
  --dev-radio-group-segmented-selected-text: #78350f;
  --dev-radio-group-segmented-radius: 12px;
}
```

### Select

#### Colors

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-select-border-color` | Trigger border | `theme.border.default` | color |
| `--dev-select-focus-border-color` | Focus border | `theme.accent.primary` | color |
| `--dev-select-dropdown-bg` | Dropdown background | `theme.background.elevated` | color |
| `--dev-select-option-hover-bg` | Option hover background | `theme.background.hover` | color |
| `--dev-select-option-selected-bg` | Selected option background | `theme.accent.primary` | color |

#### Spacing & Effects

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-select-padding-x` | Trigger horizontal padding | `12px` | px, rem, em |
| `--dev-select-padding-y` | Trigger vertical padding | `10px` | px, rem, em |
| `--dev-select-radius` | Border radius | `6px` | px, rem, em |
| `--dev-select-dropdown-shadow` | Dropdown shadow | `0 4px 12px rgba(0,0,0,0.1)` | shadow |

#### Example Usage

```css
/* Colored dropdown */
.colored-select {
  --dev-select-border-color: #d946ef;
  --dev-select-focus-border-color: #c026d3;
  --dev-select-dropdown-bg: #fdf4ff;
  --dev-select-option-hover-bg: #f5d0fe;
  --dev-select-radius: 10px;
}
```

### Slider

#### Colors

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-slider-track-bg` | Track background | `theme.border.default` | color |
| `--dev-slider-fill-bg` | Fill/progress color | `theme.accent.primary` | color |
| `--dev-slider-thumb-bg` | Thumb background | `theme.accent.primary` | color |
| `--dev-slider-thumb-border` | Thumb border | Optional | color |

#### Sizes

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-slider-track-height` | Track height | `6px` | px, rem, em |
| `--dev-slider-thumb-size` | Thumb dimensions | `20px` | px, rem, em |
| `--dev-slider-thumb-border-width` | Thumb border width | `2px` | px |

#### Example Usage

```css
/* Thick slider with custom colors */
.thick-slider {
  --dev-slider-track-height: 8px;
  --dev-slider-thumb-size: 24px;
  --dev-slider-track-bg: #e0e7ff;
  --dev-slider-fill-bg: #4f46e5;
  --dev-slider-thumb-bg: #4338ca;
}
```

### Toggle

#### Colors

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-toggle-bg` | Unchecked background | `theme.border.default` | color |
| `--dev-toggle-checked-bg` | Checked background | `theme.accent.primary` | color |
| `--dev-toggle-thumb-bg` | Thumb color | `#FFFFFF` | color |

#### Sizes

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-toggle-width` | Toggle width | `44px` | px, rem, em |
| `--dev-toggle-height` | Toggle height | `24px` | px, rem, em |
| `--dev-toggle-thumb-size` | Thumb size | `20px` | px, rem, em |

#### Example Usage

```css
/* Larger toggle */
.large-toggle {
  --dev-toggle-width: 60px;
  --dev-toggle-height: 30px;
  --dev-toggle-thumb-size: 26px;
  --dev-toggle-checked-bg: #7c3aed;
}
```

## Data Display

### Accordion

#### Item Styling

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-accordion-gap` | Gap between items | `8px` | px, rem, em |
| `--dev-accordion-item-bg` | Item background | `theme.background.elevated` | color |
| `--dev-accordion-item-border-color` | Item border color | `theme.border.subtle` | color |
| `--dev-accordion-item-border-width` | Item border width | `1px` | px |
| `--dev-accordion-item-radius` | Item border radius | `6px` | px, rem, em |

#### Trigger Styling

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-accordion-trigger-bg` | Trigger background | `transparent` | color |
| `--dev-accordion-trigger-hover-bg` | Trigger hover background | Optional | color |
| `--dev-accordion-trigger-text` | Trigger text color | `theme.text.primary` | color |
| `--dev-accordion-trigger-padding` | Trigger padding | `16px` | px, rem, em |
| `--dev-accordion-trigger-font-size` | Trigger font size | `16px` | px, rem, em |
| `--dev-accordion-trigger-font-weight` | Trigger font weight | `600` | 100-900 |
| `--dev-accordion-trigger-radius` | Trigger border radius | `6px` | px, rem, em |
| `--dev-accordion-trigger-hover-opacity` | Trigger hover opacity | `0.9` | unitless |

#### Trigger Focus

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-accordion-trigger-focus-outline-width` | Focus ring width | `2px` | px |
| `--dev-accordion-trigger-focus-outline-color` | Focus ring color | `theme.accent.primary` | color |
| `--dev-accordion-trigger-focus-outline-offset` | Focus ring offset | `2px` | px |

#### Chevron/Icon

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-accordion-chevron-color` | Chevron color (closed) | `theme.text.secondary` | color |
| `--dev-accordion-chevron-open-color` | Chevron color (open) | `theme.accent.primary` | color |
| `--dev-accordion-chevron-transition` | Chevron animation | `transform 0.15s ease, color 0.15s ease` | transition |
| `--dev-accordion-chevron-open-transform` | Open transform | `rotate(90deg)` | transform |

#### Panel Styling

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-accordion-panel-padding` | Panel padding | `0 16px 16px` | padding |
| `--dev-accordion-panel-border-width` | Panel top border width | `1px` | px |
| `--dev-accordion-panel-border-color` | Panel top border color | `theme.border.subtle` | color |
| `--dev-accordion-panel-text` | Panel text color | `theme.text.primary` | color |

#### Example Usage

```css
/* Dark themed accordion */
.dark-accordion {
  --dev-accordion-item-bg: #1a1a2e;
  --dev-accordion-item-border-color: #16213e;
  --dev-accordion-trigger-bg: #0f3460;
  --dev-accordion-trigger-hover-bg: #16213e;
  --dev-accordion-trigger-text: #e94560;
  --dev-accordion-chevron-color: #e94560;
  --dev-accordion-chevron-open-color: #00ff00;
  --dev-accordion-panel-text: #ffffff;
  --dev-accordion-gap: 1rem;
  --dev-accordion-item-radius: 12px;
}

/* Minimal accordion */
.minimal-accordion {
  --dev-accordion-item-bg: transparent;
  --dev-accordion-item-border-color: transparent;
  --dev-accordion-trigger-bg: transparent;
  --dev-accordion-panel-border-color: #e5e7eb;
  --dev-accordion-trigger-padding: 12px 0;
  --dev-accordion-panel-padding: 0 0 12px;
}
```

### Avatar

#### Colors & Effects

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-avatar-bg` | Background (fallback initials) | Auto-generated from name | color, gradient |
| `--dev-avatar-text` | Initials text color | `#FFFFFF` | color |
| `--dev-avatar-border` | Border style | Optional | border |

#### Sizes

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-avatar-size` | Avatar dimensions | `40px` (md) | px, rem, em |

#### Example Usage

```css
/* Large avatar with custom gradient */
.hero-avatar {
  --dev-avatar-size: 80px;
  --dev-avatar-bg: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --dev-avatar-border: 4px solid #ffffff;
}

/* Squared avatars */
.squared-avatar {
  --dev-avatar-radius: 8px;
}
```

### Badge

#### Colors

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-badge-bg` | Background color | Variant-specific | color |
| `--dev-badge-text` | Text color | Variant-specific | color |
| `--dev-badge-border-color` | Border color | Variant-specific | color |

#### Typography & Spacing

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-badge-padding-x` | Horizontal padding | `12px` | px, rem, em |
| `--dev-badge-padding-y` | Vertical padding | `4px` | px, rem, em |
| `--dev-badge-font-size` | Font size | `14px` | px, rem, em |
| `--dev-badge-font-weight` | Font weight | `500` | 100-900 |
| `--dev-badge-font-family` | Font family | `typography.fonts.serif` | font-family |
| `--dev-badge-radius` | Border radius | `6px` | px, rem, em |
| `--dev-badge-gap` | Gap between content | `8px` | px, rem, em |
| `--dev-badge-line-height` | Line height | `1.5` | unitless |

#### Example Usage

```css
/* Pill-shaped badge */
.pill-badge {
  --dev-badge-radius: 9999px;
  --dev-badge-padding-x: 16px;
}

/* Large status badge */
.status-badge {
  --dev-badge-padding-x: 20px;
  --dev-badge-padding-y: 8px;
  --dev-badge-font-size: 16px;
  --dev-badge-font-weight: 600;
}
```

### Card

#### Colors & Effects

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-card-bg` | Background color | `theme.background.elevated` | color |
| `--dev-card-border-color` | Border color | `theme.border.subtle` | color |
| `--dev-card-shadow` | Box shadow | Elevation-based | shadow |

#### Spacing & Layout

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-card-padding` | Content padding | `24px` | px, rem, em |
| `--dev-card-header-padding` | Header padding | `24px 24px 16px` | padding |
| `--dev-card-footer-padding` | Footer padding | `16px 24px 24px` | padding |
| `--dev-card-radius` | Border radius | `8px` | px, rem, em |
| `--dev-card-border-width` | Border width | `1px` | px |

#### Example Usage

```css
/* Elevated card */
.elevated-card {
  --dev-card-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  --dev-card-radius: 16px;
  --dev-card-padding: 32px;
}

/* Colored card */
.info-card {
  --dev-card-bg: #eff6ff;
  --dev-card-border-color: #3b82f6;
  --dev-card-border-width: 2px;
}
```

### Table

#### Header Styling

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-table-header-bg` | Header background | `theme.background.elevated` | color |
| `--dev-table-header-text` | Header text color | `theme.text.primary` | color |
| `--dev-table-header-font-weight` | Header font weight | `600` | 100-900 |
| `--dev-table-header-padding` | Header cell padding | `12px 16px` | padding |

#### Row Styling

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-table-row-bg` | Row background | `theme.background.primary` | color |
| `--dev-table-row-hover-bg` | Row hover background | `theme.background.hover` | color |
| `--dev-table-row-border-color` | Row border color | `theme.border.subtle` | color |
| `--dev-table-cell-padding` | Cell padding | `12px 16px` | padding |

#### Example Usage

```css
/* Striped table */
.striped-table {
  --dev-table-row-bg: transparent;
  --dev-table-row-hover-bg: #f3f4f6;
}

/* Dark header table */
.dark-header-table {
  --dev-table-header-bg: #1e293b;
  --dev-table-header-text: #f1f5f9;
  --dev-table-row-hover-bg: #f0f9ff;
}
```

## Feedback

### Alert

#### Variant Colors

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-alert-info-bg` | Info background | `theme.status.info.background` | color |
| `--dev-alert-info-border` | Info border | `theme.status.info.border` | color |
| `--dev-alert-info-text` | Info text | `theme.status.info.text` | color |
| `--dev-alert-success-bg` | Success background | `theme.status.success.background` | color |
| `--dev-alert-success-border` | Success border | `theme.status.success.border` | color |
| `--dev-alert-success-text` | Success text | `theme.status.success.text` | color |
| `--dev-alert-warning-bg` | Warning background | `theme.status.warning.background` | color |
| `--dev-alert-warning-border` | Warning border | `theme.status.warning.border` | color |
| `--dev-alert-danger-bg` | Danger background | `theme.status.danger.background` | color |
| `--dev-alert-danger-border` | Danger border | `theme.status.danger.border` | color |

#### Layout

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-alert-padding` | Alert padding | `16px` | px, rem, em |
| `--dev-alert-radius` | Border radius | `6px` | px, rem, em |
| `--dev-alert-border-width` | Border width | `1px` | px |

#### Example Usage

```css
/* High contrast alerts */
.contrast-alert {
  --dev-alert-info-bg: #dbeafe;
  --dev-alert-info-border: #3b82f6;
  --dev-alert-info-text: #1e40af;
  --dev-alert-radius: 12px;
}
```

### Modal

#### Colors & Effects

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-modal-bg` | Modal background | `theme.background.elevated` | color |
| `--dev-modal-border` | Modal border | `theme.border.subtle` | color |
| `--dev-modal-overlay-bg` | Overlay background | `rgba(0, 0, 0, 0.5)` | color |
| `--dev-modal-shadow` | Modal shadow | `0 20px 50px rgba(0,0,0,0.3)` | shadow |

#### Sizes & Layout

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-modal-padding` | Content padding | `24px` | px, rem, em |
| `--dev-modal-radius` | Border radius | `8px` | px, rem, em |
| `--dev-modal-max-width` | Maximum width | Size-based | px, rem, vw |

#### Example Usage

```css
/* Glass morphism modal */
.glass-modal {
  --dev-modal-bg: rgba(255, 255, 255, 0.8);
  --dev-modal-border: rgba(255, 255, 255, 0.3);
  --dev-modal-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  --dev-modal-radius: 16px;
  backdrop-filter: blur(10px);
}
```

### Progress

#### Colors

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-progress-track-bg` | Track background | `theme.border.default` | color |
| `--dev-progress-fill-bg` | Fill color | `theme.accent.primary` | color |

#### Sizes

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-progress-height` | Bar height | `8px` | px, rem, em |
| `--dev-progress-radius` | Border radius | `4px` | px, rem, em |

#### Example Usage

```css
/* Thick gradient progress */
.gradient-progress {
  --dev-progress-height: 12px;
  --dev-progress-radius: 8px;
  --dev-progress-track-bg: #e0e7ff;
  --dev-progress-fill-bg: linear-gradient(90deg, #6366f1 0%, #ec4899 100%);
}
```

### Tooltip

#### Colors & Effects

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-tooltip-bg` | Background color | `theme.text.primary` | color |
| `--dev-tooltip-text` | Text color | `#FFFFFF` | color |
| `--dev-tooltip-shadow` | Shadow | `0 4px 12px rgba(0,0,0,0.15)` | shadow |

#### Layout

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-tooltip-padding` | Padding | `8px 12px` | padding |
| `--dev-tooltip-radius` | Border radius | `4px` | px, rem, em |
| `--dev-tooltip-font-size` | Font size | `14px` | px, rem, em |
| `--dev-tooltip-max-width` | Maximum width | `240px` | px, rem, vw |

#### Example Usage

```css
/* Colorful tooltip */
.colorful-tooltip {
  --dev-tooltip-bg: #7c3aed;
  --dev-tooltip-text: white;
  --dev-tooltip-padding: 12px 16px;
  --dev-tooltip-radius: 8px;
  --dev-tooltip-font-size: 14px;
}
```

## Navigation

### Breadcrumbs

#### Colors

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-breadcrumbs-link-color` | Link color | `theme.text.secondary` | color |
| `--dev-breadcrumbs-link-hover-color` | Link hover color | `theme.text.primary` | color |
| `--dev-breadcrumbs-current-color` | Current page color | `theme.text.primary` | color |
| `--dev-breadcrumbs-separator-color` | Separator color | `theme.text.secondary` | color |

#### Layout

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-breadcrumbs-gap` | Gap between items | `8px` | px, rem, em |
| `--dev-breadcrumbs-font-size` | Font size | `14px` | px, rem, em |

#### Example Usage

```css
/* Colored breadcrumbs */
.colored-breadcrumbs {
  --dev-breadcrumbs-link-color: #3b82f6;
  --dev-breadcrumbs-separator-color: #7c3aed;
  --dev-breadcrumbs-current-color: #1e293b;
}
```

### Pagination

#### Colors

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-pagination-button-bg` | Button background | `theme.background.elevated` | color |
| `--dev-pagination-button-text` | Button text | `theme.text.primary` | color |
| `--dev-pagination-button-active-bg` | Active button background | `theme.accent.primary` | color |
| `--dev-pagination-button-active-text` | Active button text | `#FFFFFF` | color |
| `--dev-pagination-button-hover-bg` | Button hover background | `theme.background.hover` | color |

#### Layout

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-pagination-gap` | Gap between buttons | `8px` | px, rem, em |
| `--dev-pagination-button-size` | Button dimensions | `36px` | px, rem, em |
| `--dev-pagination-button-radius` | Button border radius | `6px` | px, rem, em |

#### Example Usage

```css
/* Colored pagination */
.colored-pagination {
  --dev-pagination-button-bg: #eff6ff;
  --dev-pagination-button-active-bg: #3b82f6;
  --dev-pagination-button-active-text: #ffffff;
}
```

### Tabs

#### Colors

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-tabs-indicator-color` | Active indicator color | `theme.accent.primary` | color |
| `--dev-tabs-active-text` | Active tab text | `theme.text.primary` | color |
| `--dev-tabs-inactive-text` | Inactive tab text | `theme.text.secondary` | color |
| `--dev-tabs-hover-bg` | Tab hover background | Optional | color |

#### Layout

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-tabs-spacing` | Gap between tabs | `24px` | px, rem, em |
| `--dev-tabs-padding` | Tab padding | `12px 0` | padding |
| `--dev-tabs-indicator-height` | Indicator thickness | `2px` | px |

#### Example Usage

```css
/* Colored tabs */
.colored-tabs {
  --dev-tabs-indicator-color: #7c3aed;
  --dev-tabs-active-text: #7c3aed;
  --dev-tabs-spacing: 2rem;
  --dev-tabs-indicator-height: 3px;
}
```

## Layout

### Stack

#### Layout

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-stack-gap` | Gap between children | Attribute-based | px, rem, em |
| `--dev-stack-align` | Horizontal alignment | `stretch` | flex align-items |

#### Example Usage

```css
/* Large spacing stack */
.large-stack {
  --dev-stack-gap: 2rem;
  --dev-stack-align: center;
}
```

### Grid

#### Layout

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-grid-gap` | Gap between items | Attribute-based | px, rem, em |
| `--dev-grid-min-width` | Minimum column width | Attribute-based | px, rem, % |

#### Example Usage

```css
/* Dense grid */
.dense-grid {
  --dev-grid-gap: 0.5rem;
  --dev-grid-min-width: 150px;
}
```

### Cluster

#### Layout

| Property | Description | Default | Units |
|----------|-------------|---------|-------|
| `--dev-cluster-gap` | Gap between items | Attribute-based | px, rem, em |
| `--dev-cluster-align` | Vertical alignment | `center` | flex align-items |
| `--dev-cluster-justify` | Horizontal alignment | `flex-start` | flex justify-content |

#### Example Usage

```css
/* Centered cluster with large gaps */
.centered-cluster {
  --dev-cluster-gap: 1.5rem;
  --dev-cluster-align: center;
  --dev-cluster-justify: center;
}
```

## Best Practices

### 1. Scope Overrides Appropriately

```css
/* ✅ Component-specific override */
.hero-section dev-button {
  --dev-button-primary-bg: #7c3aed;
}

/* ❌ Too global */
:root {
  --dev-button-primary-bg: #7c3aed; /* Affects ALL buttons */
}
```

### 2. Use Fallback Values

```css
/* ✅ Always provide fallbacks */
.custom-button {
  --dev-button-primary-bg: var(--brand-primary, #0066cc);
}
```

### 3. Respect Design Tokens

```css
/* ✅ Use spacing scale */
.custom-card {
  --dev-card-padding: 2rem; /* Maps to spacing[8] */
}

/* ⚠️ Arbitrary values break consistency */
.custom-card {
  --dev-card-padding: 23px; /* Hard to maintain */
}
```

### 4. Test Across Themes

```css
/* ✅ Test both light and dark */
.custom-component[theme="light"] {
  --dev-component-bg: #ffffff;
}

.custom-component[theme="dark"] {
  --dev-component-bg: #1a1a1a;
}
```

### 5. Document Custom Implementations

```css
/**
 * Custom button styling for CTA sections
 * Overrides: background, padding, radius
 * Maintains: hover states, focus rings
 */
.cta-button {
  --dev-button-primary-bg: #7c3aed;
  --dev-button-md-padding-x: 32px;
  --dev-button-radius: 12px;
}
```

## Browser Support

All CSS custom properties work in:
- Chrome/Edge 49+
- Firefox 31+
- Safari 9.1+
- iOS Safari 9.3+

For older browsers, fallback values are automatically used.

## Related Documentation

- [Design Tokens](./tokens.md) - Base design token values
- [Theming Guide](./theming.md) - Creating custom themes
- [Component API](./components.md) - Component properties and events
