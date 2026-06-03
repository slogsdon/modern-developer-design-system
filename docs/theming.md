# Theming Guide

This guide explains how to customize the visual appearance of the Modern Developer Design System. The system is built on a flexible theming architecture that uses CSS Custom Properties (also known as CSS Variables).

## Table of Contents

- [Core Concepts](#core-concepts)
  - [CSS Custom Properties](#css-custom-properties)
  - [Light & Dark Themes](#light--dark-themes)
- [Creating a Custom Theme](#creating-a-custom-theme)
  - [Step 1: Define a Theme Selector](#step-1-define-a-theme-selector)
  - [Step 2: Override Color Tokens](#step-2-override-color-tokens)
  - [Step 3: Apply the Theme](#step-3-apply-the-theme)
- [Advanced Theming](#advanced-theming)
  - [Component-Specific Overrides](#component-specific-overrides)
  - [Using Non-Color Tokens](#using-non-color-tokens)
- [Best Practices](#best-practices)
- [Related Documentation](#related-documentation)

## Core Concepts

### CSS Custom Properties

The entire design system is styled using a comprehensive set of CSS Custom Properties. These properties control everything from global color palettes to the padding on a specific component. By overriding these properties, you can deeply customize the look and feel without writing complex CSS selectors or altering component logic.

All custom properties are prefixed with `--dev-` to prevent naming collisions.

### Light & Dark Themes

The system comes with two built-in themes: `light` (the default) and `dark`. Components are designed to be "theme-aware," meaning they automatically adapt their styles based on the active theme. This is achieved by setting a `theme` attribute on a container element or on the `<html>` tag.

```html
<!-- Apply the dark theme to the entire page -->
<html theme="dark">
  ...
</html>

<!-- Apply the light theme to a specific section -->
<div theme="light">
  ...
</div>
```

## Creating a Custom Theme

While the built-in themes are comprehensive, you can create your own theme for unique branding or aesthetic requirements.

### Step 1: Define a Theme Selector

First, create a CSS selector for your new theme. Using a `data-theme` attribute is a common and recommended practice.

```css
/* styles.css */
[data-theme='corporate-blue'] {
  /* Your theme overrides will go here */
}
```

### Step 2: Override Color Tokens

Inside your theme selector, override the global color tokens. You don't need to override every single token, only the ones that define your theme's core palette. Start with the accent, background, and text colors.

Refer to the [Design Tokens](./tokens.md) documentation for a full list of available color tokens.

```css
/* styles.css */
[data-theme='corporate-blue'] {
  /**
   * 1. Accent Colors
   * Used for buttons, links, focus rings, and other interactive elements.
   */
  --dev-accent-primary: #005A9C;
  --dev-accent-hover: #004D85;
  --dev-accent-active: #003F6E;

  /**
   * 2. Background Colors
   * Defines the primary surfaces of your application.
   */
  --dev-background-primary: #F0F4F8;    /* Page background */
  --dev-background-secondary: #E4E9EF;  /* Secondary sections */
  --dev-background-elevated: #FFFFFF;    /* Cards, modals, etc. */

  /**
   * 3. Text Colors
   * Ensures readability across your backgrounds.
   */
  --dev-text-primary: #121F2B;    /* Body and headings */
  --dev-text-secondary: #5A6978;  /* Labels and secondary info */
  --dev-text-inverse: #FFFFFF;    /* Text on dark/accent backgrounds */

  /**
   * 4. Border Colors
   * Used for component outlines and separators.
   */
  --dev-border-default: #C8D1DA;
  --dev-border-subtle: #E4E9EF;
}
```

### Step 3: Apply the Theme

Apply your new theme by setting the `data-theme` attribute on the `<html>` element or any other container.

```html
<!-- index.html -->
<html data-theme="corporate-blue">
  <body>
    <!-- All components inside will now use the 'corporate-blue' theme -->
    <dev-button variant="primary">Click Me</dev-button>
  </body>
</html>
```

## Advanced Theming

### Component-Specific Overrides

Sometimes you need to tweak a single component's style within your theme, rather than changing a global token. The [CSS Custom Properties](./css-custom-properties.md) reference lists all component-level properties available for overrides.

For example, to give buttons in your custom theme a fully rounded "pill" shape:

```css
/* styles.css */
[data-theme='corporate-blue'] {
  /* ... global token overrides */

  /* Component-specific override for Buttons */
  --dev-button-radius: 9999px;
}
```

You can even target a specific instance of a component with a class name for a one-off change.

```css
/* A special, large button for a hero section */
.hero-cta-button {
  --dev-button-lg-padding-x: 48px;
  --dev-button-lg-padding-y: 20px;
  --dev-button-lg-font-size: 20px;
}
```

### Using Non-Color Tokens

Theming isn't just about color. You can override typography, spacing, and radius tokens to create a truly distinct feel.

```css
/* A theme with a more "blocky" and "technical" feel */
[data-theme='monospace-block'] {
  /* ... color overrides */

  /* Override the default serif font with a monospace stack */
  --dev-font-family: var(--dev-font-mono);

  /* Remove border radius from all components for a sharp, 90-degree angle look */
  --dev-border-radius-sm: 0;
  --dev-border-radius-md: 0;
  --dev-border-radius-lg: 0;
  --dev-border-radius-xl: 0;

  /* Apply this to specific components */
  --dev-button-radius: 0;
  --dev-card-radius: 0;
  --dev-input-radius: 0;
}
```

## Best Practices

1.  **Start with Global Tokens:** Always begin by defining your theme's core color palette. Component-specific overrides should be the exception, not the rule.
2.  **Scope Appropriately:** Apply themes at the highest level possible (e.g., `<html>`). Use scoped themes (`<div data-theme="...">`) only when you need to mix different styles on the same page.
3.  **Stay Consistent:** Avoid arbitrary values. When overriding tokens, try to stick to the established scales (e.g., use spacing tokens for padding).
4.  **Test Thoroughly:** Review all components under your new theme to ensure there are no unintended visual glitches or accessibility issues.

## Related Documentation

- [Design Tokens](./tokens.md) - The raw values for color, typography, and spacing.
- [CSS Custom Properties](./css-custom-properties.md) - A complete API reference for all component-level style properties.
- [Component API](./components.md) - Learn about component properties and behavior.
