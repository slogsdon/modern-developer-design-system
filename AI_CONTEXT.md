# Modern Developer Design System - AI Context Guide

**Version:** 0.1.0
**Package:** modern-developer-design-system
**Repository:** Native web components design system

---

## Overview

The Modern Developer Design System is a minimal, flat design system built with native web components and zero dependencies. Inspired by modern developer tools like Flowglad and Zed, it emphasizes editorial confidence, generous whitespace, and developer-first interactions.

---

## Application Setup

### **How the Design System Works**

This design system uses **native Custom Elements API** with Shadow DOM encapsulation. There's no framework wrapper, no runtime overhead—just pure web standards. All components are TypeScript-based and compile to vanilla JavaScript.

#### Vanilla JavaScript / HTML Setup

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My App</title>
</head>
<body>
  <dev-card>
    <dev-button variant="primary">Click me</dev-button>
  </dev-card>

  <script type="module" src="./node_modules/modern-developer-design-system/dist/index.js"></script>
</body>
</html>
```

#### React / Vue / Angular Setup

Since these are native web components, they work in any framework:

```bash
npm install modern-developer-design-system
```

**React:**
```jsx
import 'modern-developer-design-system';

function App() {
  return (
    <div>
      <dev-card>
        <dev-button variant="primary">Click me</dev-button>
      </dev-card>
    </div>
  );
}
```

**Vue:**
```vue
<template>
  <dev-card>
    <dev-button variant="primary">Click me</dev-button>
  </dev-card>
</template>

<script>
import 'modern-developer-design-system';
export default {
  name: 'App'
}
</script>
```

**Angular:**
```typescript
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import 'modern-developer-design-system';

@Component({
  selector: 'app-root',
  template: `
    <dev-card>
      <dev-button variant="primary">Click me</dev-button>
    </dev-card>
  `,
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppComponent {}
```

---

## Page Structure & Layout Best Practices

### Proper Application Shell Structure

A typical page using the design system should follow this pattern:

```html
<div style="
  background-color: #FAF7F2;
  min-height: 100vh;
  padding: 1.5rem;
">
  <dev-stack gap="1.5rem">

    <!-- Header -->
    <header>
      <dev-card elevation="md">
        <h1 style="margin: 0; color: #1F1B16; font-family: ui-serif, Georgia, serif;">
          Application Title
        </h1>
      </dev-card>
    </header>

    <!-- Main Content -->
    <main>
      <dev-grid gap="1.5rem" min="240px">
        <dev-card elevation="md">Content</dev-card>
        <dev-card elevation="md">Content</dev-card>
        <dev-card elevation="md">Content</dev-card>
      </dev-grid>
    </main>

    <!-- Footer -->
    <footer>
      <dev-card elevation="sm">
        <p style="margin: 0; color: #6F6658; font-size: 0.875rem;">
          © 2025 Your Company
        </p>
      </dev-card>
    </footer>

  </dev-stack>
</div>
```

### CSS Custom Properties (Design Tokens)

All components expose CSS custom properties for customization. **Always use these for overrides:**

```css
/* CORRECT: Override component styling */
dev-button {
  --dev-button-primary-bg: #2E7D6E;
  --dev-button-radius: 0.5rem;
  --dev-button-md-padding-x: 1.5rem;
}

dev-accordion {
  --dev-accordion-trigger-bg: rgba(0, 0, 0, 0.05);
  --dev-accordion-chevron-open-color: #2E7D6E;
}

/* WRONG: Don't try to pierce Shadow DOM */
dev-button::shadow .button {
  /* This won't work - Shadow DOM is encapsulated */
}
```

### Available Design Tokens

**Colors (Light Theme):**
- Background: `#FAF7F2` (primary), `#F3EEE6` (secondary), `#0D1117` (code)
- Text: `#1F1B16` (primary), `#6F6658` (secondary)
- Accent: `#2E7D6E` (primary), `#276A5E` (hover), `#215A51` (active)

**Colors (Dark Theme):**
- Background: `#0E0D0C` (primary), `#141311` (secondary), `#0D1117` (code)
- Text: `#F5F1EA` (primary), `#B8B1A7` (secondary)
- Accent: Same as light theme for consistency

**Typography:**
- Serif: `ui-serif, Georgia, Cambria, "Times New Roman", Times, serif`
- Sans: `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif`
- Mono: `"JetBrains Mono", "Fira Code", Monaco, Consolas, monospace`

**Spacing:**
- `0.25rem` (4px), `0.5rem` (8px), `0.75rem` (12px), `1rem` (16px), `1.5rem` (24px), `2rem` (32px), `3rem` (48px), `4rem` (64px), `5rem` (80px), `6rem` (96px), `8rem` (128px)

**Border Radius:**
- `sm: 0.25rem` (4px), `md: 0.5rem` (8px), `lg: 0.75rem` (12px), `xl: 1rem` (16px), `full: 9999px`

---

## Theme Management

### Light and Dark Modes

All components accept a `theme` attribute:

```html
<!-- Light theme (default) -->
<dev-button theme="light">Click me</dev-button>

<!-- Dark theme -->
<dev-button theme="dark">Click me</dev-button>
```

Theme is applied at the component level, allowing mixed themes on the same page.

---

## Component Naming Conventions

All components use the `dev-` prefix following web component standards:

| Component Name | Web Component | Category |
|----------------|---------------|----------|
| **Form Components** | | |
| Button | `<dev-button>` | Forms |
| Button Group | `<dev-button-group>` | Forms |
| Checkbox | `<dev-checkbox>` | Forms |
| Combobox | `<dev-combobox>` | Forms |
| Date Picker | `<dev-date-picker>` | Forms |
| Form | `<dev-form>` | Forms |
| Input | `<dev-input>` | Forms |
| Input Group | `<dev-input-group>` | Forms |
| Input OTP | `<dev-input-otp>` | Forms |
| Number Stepper | `<dev-number-stepper>` | Forms |
| Radio Group | `<dev-radio-group>` | Forms |
| Select | `<dev-select>` | Forms |
| Slider | `<dev-slider>` | Forms |
| Toggle | `<dev-toggle>` | Forms |
| Toggle Group | `<dev-toggle-group>` | Forms |
| **Navigation Components** | | |
| Breadcrumbs | `<dev-breadcrumbs>` | Navigation |
| Menubar | `<dev-menubar>` | Navigation |
| Navigation Menu | `<dev-navigation-menu>` | Navigation |
| Pagination | `<dev-pagination>` | Navigation |
| Steps | `<dev-steps>` | Navigation |
| Tabs | `<dev-tabs>` | Navigation |
| Toolbar | `<dev-toolbar>` | Navigation |
| **Feedback Components** | | |
| Alert | `<dev-alert>` | Feedback |
| Callout | `<dev-callout>` | Feedback |
| Hover Card | `<dev-hover-card>` | Feedback |
| Modal | `<dev-modal>` | Feedback |
| Popover | `<dev-popover>` | Feedback |
| Progress | `<dev-progress>` | Feedback |
| Sheet | `<dev-sheet>` | Feedback |
| Skeleton | `<dev-skeleton>` | Feedback |
| Spinner | `<dev-spinner>` | Feedback |
| Toast Stack | `<dev-toast-stack>` | Feedback |
| Tooltip | `<dev-tooltip>` | Feedback |
| **Data Display Components** | | |
| Accordion | `<dev-accordion>` | Data Display |
| Aspect Ratio | `<dev-aspect-ratio>` | Data Display |
| Avatar | `<dev-avatar>` | Data Display |
| Avatar Group | `<dev-avatar-group>` | Data Display |
| Badge | `<dev-badge>` | Data Display |
| Calendar | `<dev-calendar>` | Data Display |
| Card | `<dev-card>` | Data Display |
| Carousel | `<dev-carousel>` | Data Display |
| Chart | `<dev-chart>` | Data Display |
| Code Block | `<dev-code-block>` | Data Display |
| Data Table | `<dev-data-table>` | Data Display |
| Empty State | `<dev-empty-state>` | Data Display |
| Table | `<dev-table>` | Data Display |
| Tag | `<dev-tag>` | Data Display |
| **Layout Components** | | |
| Card Layout | `<dev-card-layout>` | Layout |
| Cluster | `<dev-cluster>` | Layout |
| Command | `<dev-command>` | Layout |
| Context Menu | `<dev-context-menu>` | Layout |
| Grid | `<dev-grid>` | Layout |
| Item | `<dev-item>` | Layout |
| Page Section | `<dev-page-section>` | Layout |
| Resizable | `<dev-resizable>` | Layout |
| Scroll Area | `<dev-scroll-area>` | Layout |
| Sidebar | `<dev-sidebar>` | Layout |
| Spacer | `<dev-spacer>` | Layout |
| Split | `<dev-split>` | Layout |
| Stack | `<dev-stack>` | Layout |
| Sticky Footer | `<dev-sticky-footer>` | Layout |

**Naming Rules:**
- All components: lowercase with hyphens (kebab-case): `dev-component-name`
- Attributes: kebab-case: `selected-index`, `total-pages`
- Events: kebab-case with prefix: `dev-button:click`, `dev-tabs:change`

---

## Complete Styled Prototype Example

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Dashboard</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      font-family: ui-serif, Georgia, serif;
      background-color: #FAF7F2;
      color: #1F1B16;
    }

    .app-container {
      min-height: 100vh;
      padding: 1.5rem;
    }

    .app-header {
      margin-bottom: 1.5rem;
    }

    h1, h2, h3 {
      margin-top: 0;
      margin-bottom: 0.75rem;
      color: #1F1B16;
    }

    p {
      margin: 0;
      color: #6F6658;
    }

    .stat-number {
      font-size: 2rem;
      color: #2E7D6E;
      font-weight: bold;
      margin-top: 0.5rem;
    }

    .status-indicator {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: #6F6658;
    }

    .status-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: #2E7D6E;
    }
  </style>
</head>
<body>
  <div class="app-container">

    <!-- Header -->
    <header class="app-header">
      <dev-card elevation="md">
        <dev-cluster gap="1rem" justify="space-between" align="center">
          <h1>Dashboard</h1>
          <dev-button variant="secondary" size="sm">Settings</dev-button>
        </dev-cluster>
      </dev-card>
    </header>

    <!-- Main Content -->
    <main>
      <dev-grid gap="1.5rem" min="280px">

        <!-- Statistics Card -->
        <dev-card elevation="md">
          <h2>Total Users</h2>
          <p class="stat-number">1,234</p>
        </dev-card>

        <!-- Form Card -->
        <dev-card elevation="md">
          <h2>Quick Actions</h2>
          <dev-form id="inviteForm">
            <dev-stack gap="1rem">
              <dev-input
                label="Email"
                type="email"
                name="email"
                placeholder="Enter email"
                required
              ></dev-input>
              <dev-button type="submit" variant="primary">
                Send Invitation
              </dev-button>
            </dev-stack>
          </dev-form>
        </dev-card>

        <!-- Status Card -->
        <dev-card elevation="md">
          <h2>System Status</h2>
          <div class="status-indicator">
            <span class="status-dot"></span>
            <span>All systems operational</span>
          </div>
        </dev-card>

      </dev-grid>
    </main>
  </div>

  <script type="module" src="./dist/index.js"></script>
  <script>
    const form = document.getElementById('inviteForm');
    form?.addEventListener('dev-form:submit', (e) => {
      console.log('Form submitted:', e.detail.data);
    });
  </script>
</body>
</html>
```

---

## Design Tokens

### Color System

**Light Theme Palette:**
```css
/* Backgrounds */
--background-primary: #FAF7F2;    /* warm off-white */
--background-secondary: #F3EEE6;  /* subtle warm tint */
--background-code: #0D1117;       /* dark code blocks */
--background-elevated: #FFFDF8;   /* raised surfaces */

/* Text */
--text-primary: #1F1B16;      /* deep warm charcoal */
--text-secondary: #6F6658;    /* warm gray */
--text-inverse: #FFFFFF;      /* inverted text */

/* Accent */
--accent-primary: #2E7D6E;    /* muted moss/teal */
--accent-hover: #276A5E;      /* hover state */
--accent-active: #215A51;     /* active state */

/* Status Colors */
--status-success: #2E7D6E;
--status-warning: #A45A1A;
--status-danger: #9B2D2D;
--status-info: #2C5E80;
```

**Dark Theme Palette:**
```css
/* Backgrounds */
--background-primary: #0E0D0C;    /* near-black with warmth */
--background-secondary: #141311;  /* slightly lighter */
--background-code: #0D1117;       /* consistent code surface */
--background-elevated: #191815;   /* raised surfaces */

/* Text */
--text-primary: #F5F1EA;      /* warm off-white */
--text-secondary: #B8B1A7;    /* muted warm gray */
--text-inverse: #0E0D0C;      /* inverted text */

/* Accent (same as light for consistency) */
--accent-primary: #2E7D6E;
--accent-hover: #3A8F7D;
--accent-active: #25695B;
```

### Typography Tokens

**Font Stacks:**
- **Serif (default):** `ui-serif, Georgia, Cambria, "Times New Roman", Times, serif`
- **Sans-serif:** `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif`
- **Monospace:** `"JetBrains Mono", "Fira Code", Monaco, Consolas, monospace`

**Font Sizes:**
- `xs: 0.75rem` (12px)
- `sm: 0.875rem` (14px)
- `base: 1rem` (16px)
- `lg: 1.125rem` (18px)
- `xl: 1.25rem` (20px)
- `2xl: 1.5rem` (24px)
- `3xl: 2rem` (32px)
- `4xl: 2.5rem` (40px)
- `5xl: 3rem` (48px)
- `6xl: 3.5rem` (56px)
- `7xl: 4rem` (64px)

**Font Weights:**
- `normal: 400`
- `medium: 500`
- `semibold: 600`
- `bold: 700`
- `extrabold: 800`

**Line Heights:**
- `tight: 1.2` (controls, labels)
- `normal: 1.5` (body text)
- `relaxed: 1.618` (golden ratio)
- `loose: 2` (headings)

### Spacing Tokens

```
1  → 0.25rem (4px)
2  → 0.5rem (8px)
3  → 0.75rem (12px)
4  → 1rem (16px)
5  → 1.25rem (20px)
6  → 1.5rem (24px)
8  → 2rem (32px)
10 → 2.5rem (40px)
12 → 3rem (48px)
16 → 4rem (64px)
20 → 5rem (80px)
24 → 6rem (96px)
28 → 7rem (112px)
32 → 8rem (128px)
```

---

## Component Quick Reference

### Form Components

#### Button (`dev-button`)
Interactive buttons with variants and sizes.

```html
<dev-button variant="primary" size="md">Submit</dev-button>
<dev-button variant="secondary" size="md">Cancel</dev-button>
<dev-button variant="ghost" size="sm">Help</dev-button>
<dev-button variant="primary" loading>Saving...</dev-button>
```

**Attributes:** `variant` (primary/secondary/ghost), `size` (sm/md/lg), `disabled`, `loading`, `theme`

**CSS Properties:** `--dev-button-primary-bg`, `--dev-button-radius`, `--dev-button-md-padding-x`

---

#### Input (`dev-input`)
Text input with label, description, and error states.

```html
<dev-input
  label="Email"
  type="email"
  placeholder="you@example.com"
  required
  description="We'll never share your email"
></dev-input>

<dev-input label="Notes" multiline rows="4"></dev-input>
<dev-input label="Username" error="Already taken"></dev-input>
```

**Attributes:** `label`, `type`, `value`, `placeholder`, `required`, `disabled`, `multiline`, `rows`, `description`, `error`, `state`

**Events:** `dev-input:input`, `dev-input:change`

---

#### Checkbox (`dev-checkbox`)
Binary selection with accessible label.

```html
<dev-checkbox checked>Remember me</dev-checkbox>
<dev-checkbox>Email updates</dev-checkbox>
```

**Attributes:** `checked`, `disabled`

**Events:** `dev-checkbox:change`

---

#### Radio Group (`dev-radio-group`)
Single-choice selector with standard or segmented variants.

```html
<dev-radio-group value="pro">
  <option value="free">Free</option>
  <option value="pro">Pro</option>
  <option value="enterprise">Enterprise</option>
</dev-radio-group>

<dev-radio-group variant="segmented" value="weekly">
  <option value="daily">Daily</option>
  <option value="weekly">Weekly</option>
</dev-radio-group>
```

**Attributes:** `value`, `variant` (radio/segmented), `orientation`

**Events:** `dev-radio-group:change`

---

#### Select (`dev-select`)
Dropdown for choosing from predefined options.

```html
<dev-select placeholder="Choose framework" value="react">
  <option value="react">React</option>
  <option value="vue">Vue</option>
  <option value="svelte">Svelte</option>
</dev-select>

<dev-select multiple value="ts,js">
  <option value="ts">TypeScript</option>
  <option value="js">JavaScript</option>
</dev-select>
```

**Attributes:** `placeholder`, `value`, `disabled`, `multiple`, `open`

**Events:** `dev-select:change`

---

#### Combobox (`dev-combobox`)
Searchable dropdown with live filtering.

```html
<dev-combobox placeholder="Search frameworks..." value="react">
  <option value="react">React</option>
  <option value="vue">Vue</option>
  <option value="svelte">Svelte</option>
</dev-combobox>
```

**Attributes:** `placeholder`, `value`, `disabled`, `open`

**Events:** `dev-combobox:change`

---

#### Date Picker (`dev-date-picker`)
Visual calendar for date selection.

```html
<dev-date-picker
  label="Availability"
  mode="range"
  value='["2024-08-05","2024-08-09"]'
></dev-date-picker>

<dev-date-picker placeholder="Pick a date"></dev-date-picker>
```

**Attributes:** `mode` (single/multiple/range), `value`, `placeholder`, `label`, `disabled`

**Events:** `dev-date-picker:change`

---

#### Slider (`dev-slider`)
Range input for numeric values.

```html
<dev-slider label="Retention days" min="7" max="90" value="30"></dev-slider>
```

**Attributes:** `label`, `value`, `min`, `max`, `step`

**Events:** `dev-slider:change`

---

#### Toggle (`dev-toggle`)
On/off switch for instant state changes.

```html
<dev-toggle checked>Live mode</dev-toggle>
<dev-toggle>Preview mode</dev-toggle>
```

**Attributes:** `checked`, `disabled`

**Events:** `dev-toggle:change`

---

#### Number Stepper (`dev-number-stepper`)
Numeric input with +/- buttons.

```html
<dev-number-stepper label="Concurrency" min="1" max="32" value="6"></dev-number-stepper>
```

**Attributes:** `value`, `min`, `max`, `step`

**Events:** `dev-number-stepper:change`

---

#### Button Group (`dev-button-group`)
Visually connected related buttons.

```html
<dev-button-group>
  <dev-button variant="secondary">Left</dev-button>
  <dev-button variant="secondary">Center</dev-button>
  <dev-button variant="secondary">Right</dev-button>
</dev-button-group>
```

**Attributes:** `orientation` (horizontal/vertical)

---

#### Input Group (`dev-input-group`)
Text input with prefix/suffix labels.

```html
<dev-input-group>
  <span slot="prefix">https://</span>
  <input type="text" placeholder="example.com" />
</dev-input-group>

<dev-input-group>
  <input type="number" placeholder="0.00" />
  <span slot="suffix">USD</span>
</dev-input-group>
```

**Attributes:** `disabled`

**Slots:** `prefix`, `default`, `suffix`

---

#### Toggle Group (`dev-toggle-group`)
Toggle buttons with single or multiple selection.

```html
<dev-toggle-group type="single" value="center">
  <span value="left">Left</span>
  <span value="center">Center</span>
  <span value="right">Right</span>
</dev-toggle-group>

<dev-toggle-group type="multiple" value="bold,italic">
  <span value="bold">B</span>
  <span value="italic">I</span>
  <span value="underline">U</span>
</dev-toggle-group>
```

**Attributes:** `type` (single/multiple), `orientation`, `value`, `disabled`

**Events:** `dev-toggle-group:change`

---

#### Input OTP (`dev-input-otp`)
One-time password input with auto-advance.

```html
<dev-input-otp length="6" type="number"></dev-input-otp>
<dev-input-otp length="4" type="number"></dev-input-otp>
```

**Attributes:** `length`, `type` (text/number), `value`, `disabled`

**Events:** `dev-input-otp:change`, `dev-input-otp:complete`

---

#### Form (`dev-form`)
Form container with state management and validation.

```html
<dev-form id="loginForm">
  <dev-stack gap="1rem">
    <dev-input label="Email" name="email" required></dev-input>
    <dev-input label="Password" name="password" type="password" required></dev-input>
    <dev-button type="submit">Submit</dev-button>
  </dev-stack>
</dev-form>

<script>
document.getElementById('loginForm')?.addEventListener('dev-form:submit', (e) => {
  console.log('Form data:', e.detail.data);
});
</script>
```

**Events:** `dev-form:submit`, `dev-form:reset`

---

### Layout Components

#### Stack (`dev-stack`)
Vertical layout with consistent spacing.

```html
<dev-stack gap="1rem" align="start">
  <dev-button variant="primary">Primary</dev-button>
  <dev-button variant="secondary">Secondary</dev-button>
  <dev-button variant="ghost">Ghost</dev-button>
</dev-stack>
```

**Attributes:** `gap`, `align` (stretch/start/center/end)

**CSS Properties:** `--dev-stack-gap`

---

#### Grid (`dev-grid`)
Responsive CSS grid with auto-fill columns.

```html
<dev-grid gap="1rem" min="240px">
  <dev-card>Item 1</dev-card>
  <dev-card>Item 2</dev-card>
  <dev-card>Item 3</dev-card>
</dev-grid>
```

**Attributes:** `gap`, `min` (minimum column width), `columns`

---

#### Cluster (`dev-cluster`)
Horizontal wrapping layout with spacing.

```html
<dev-cluster gap="0.75rem" justify="flex-start">
  <dev-button size="sm">Save</dev-button>
  <dev-button variant="secondary" size="sm">Cancel</dev-button>
</dev-cluster>
```

**Attributes:** `gap`, `align`, `justify`

---

#### Split (`dev-split`)
Two-column layout with ratio control.

```html
<dev-split ratio="2fr 1fr" gap="24px">
  <dev-card>Primary content</dev-card>
  <dev-card>Sidebar content</dev-card>
</dev-split>
```

**Attributes:** `ratio`, `gap`

---

#### Card (`dev-card`)
Content container with optional header/footer.

```html
<dev-card elevation="md">
  <div slot="header"><strong>Card Header</strong></div>
  <div><p>Card content goes here.</p></div>
  <div slot="footer">Footer actions</div>
</dev-card>
```

**Attributes:** `elevation` (none/sm/md/lg), `padding`

**Slots:** `header`, `default`, `footer`

---

#### Card Layout (`dev-card-layout`)
Auto-responsive grid for card collections.

```html
<dev-card-layout>
  <dev-card>Card A</dev-card>
  <dev-card>Card B</dev-card>
  <dev-card>Card C</dev-card>
</dev-card-layout>
```

**Attributes:** `gap`, `columns`, `masonry`

---

#### Sidebar (`dev-sidebar`)
Application layout with side navigation.

```html
<dev-sidebar collapsed="false" width="260px">
  <a slot="nav" data-active="true" href="#general">General</a>
  <a slot="nav" href="#security">Security</a>
  <a slot="nav" href="#billing">Billing</a>

  <dev-card>Page content here</dev-card>
</dev-sidebar>
```

**Attributes:** `collapsed`, `width`

**Slots:** `nav`, `default`

**Events:** `dev-sidebar:toggle`

---

#### Page Section (`dev-page-section`)
Full-width section with centered content.

```html
<dev-page-section max-width="1280px" padding="80px 16px">
  <h2>Deployments</h2>
  <p>Ship production ready releases with review gates.</p>
</dev-page-section>
```

**Attributes:** `max-width`, `padding`

---

#### Spacer (`dev-spacer`)
Empty vertical space for precise spacing.

```html
<dev-card>Block above</dev-card>
<dev-spacer size="24px"></dev-spacer>
<dev-card>Block below</dev-card>
```

**Attributes:** `size`

---

#### Scroll Area (`dev-scroll-area`)
Container with styled scrollbars.

```html
<dev-scroll-area max-height="200px" orientation="vertical">
  <div>Long scrollable content here...</div>
</dev-scroll-area>
```

**Attributes:** `orientation` (vertical/horizontal/both), `max-height`, `max-width`

---

#### Resizable (`dev-resizable`)
Draggable split pane with user-adjustable sizing.

```html
<dev-resizable size="300" min-size="150" max-size="500" orientation="horizontal">
  <div slot="panel">Resizable panel content</div>
  <div>Main content</div>
</dev-resizable>
```

**Attributes:** `size`, `min-size`, `max-size`, `orientation`

**Events:** `dev-resizable:resize`, `dev-resizable:resize-end`

---

#### Command (`dev-command`)
Keyboard-first command palette (Cmd/Ctrl+K).

```html
<dev-command id="palette" open placeholder="Type a command...">
  <div data-command-item data-label="New File" data-shortcut="Cmd+N"></div>
  <div data-command-item data-label="Save" data-shortcut="Cmd+S"></div>
</dev-command>
```

**Attributes:** `open`, `placeholder`

**Events:** `dev-command:select`

---

#### Context Menu (`dev-context-menu`)
Right-click contextual actions menu.

```html
<div id="trigger">Right-click me</div>
<dev-context-menu id="menu"></dev-context-menu>

<script>
const menu = document.getElementById('menu');
menu?.setItems([
  { label: 'Copy', shortcut: 'Cmd+C' },
  { label: 'Paste', shortcut: 'Cmd+V' }
]);
menu?.setTrigger(document.getElementById('trigger'));
</script>
```

**Attributes:** `open`

**Events:** `dev-context-menu:item-select`

---

#### Item (`dev-item`)
Flexible list item with icon, label, description.

```html
<dev-item label="Email Notifications" description="Receive updates via email" icon="📧"></dev-item>
<dev-item label="Push Notifications" icon="🔔" selected></dev-item>
<dev-item label="SMS Notifications" icon="💬" disabled>
  <span slot="trailing">NEW</span>
</dev-item>
```

**Attributes:** `label`, `description`, `icon`, `selected`, `disabled`

**Events:** `dev-item:click`

---

### Navigation Components

#### Tabs (`dev-tabs`)
Switch between content panels.

```html
<dev-tabs selected-index="0">
  <div data-label="Overview">
    <p>Overview content</p>
  </div>
  <div data-label="API">
    <dev-code-block language="typescript">
      const client = new Client();
    </dev-code-block>
  </div>
</dev-tabs>
```

**Attributes:** `selected-index`

**Events:** `dev-tabs:change`

---

#### Breadcrumbs (`dev-breadcrumbs`)
Hierarchical page location navigation.

```html
<dev-breadcrumbs>
  <a href="/">Home</a>
  <a href="/billing">Billing</a>
  <a aria-current="page">Invoices</a>
</dev-breadcrumbs>
```

**Attributes:** `items` (optional JSON array)

---

#### Pagination (`dev-pagination`)
Multi-page navigation controls.

```html
<dev-pagination page="3" total-pages="10"></dev-pagination>
```

**Attributes:** `page`, `total-pages`

**Events:** `dev-pagination:change`

---

#### Steps (`dev-steps`)
Visual progress tracker for multi-step processes.

```html
<dev-steps
  current="1"
  steps='[{"label":"Create project"},{"label":"Connect billing"},{"label":"Deploy"}]'
></dev-steps>
```

**Attributes:** `steps` (JSON), `current`, `orientation`

---

#### Toolbar (`dev-toolbar`)
Page header with title and actions.

```html
<dev-toolbar>
  <span slot="title">Billing</span>
  <dev-cluster slot="actions" gap="0.5rem">
    <dev-button variant="secondary" size="sm">Cancel</dev-button>
    <dev-button size="sm">Save</dev-button>
  </dev-cluster>
</dev-toolbar>
```

**Slots:** `title`, `eyebrow`, `actions`

---

#### Menubar (`dev-menubar`)
Desktop-style menu bar with nested dropdowns.

```html
<dev-menubar id="menu"></dev-menubar>

<script>
document.getElementById('menu')?.setItems([
  {
    label: 'File',
    items: [
      { label: 'New File', shortcut: 'Cmd+N' },
      { label: 'Save', shortcut: 'Cmd+S' }
    ]
  }
]);
</script>
```

**Events:** `dev-menubar:item-select`

---

#### Navigation Menu (`dev-navigation-menu`)
Multi-level navigation with nested dropdowns.

```html
<dev-navigation-menu id="nav"></dev-navigation-menu>

<script>
document.getElementById('nav')?.setItems([
  { label: 'Home', href: '#home' },
  {
    label: 'Products',
    children: [
      { label: 'All Products', href: '#products' },
      { label: 'New Arrivals', href: '#new' }
    ]
  }
]);
</script>
```

**Events:** `dev-navigation-menu:navigate`

---

### Feedback Components

#### Alert (`dev-alert`)
Inline status messages with variants.

```html
<dev-alert variant="info" heading="Heads up">
  We rotate keys every 24 hours.
</dev-alert>

<dev-alert variant="success" heading="Success" closable>
  Changes saved successfully.
</dev-alert>

<dev-alert variant="danger" heading="Error">
  Please fix validation errors.
</dev-alert>
```

**Attributes:** `variant` (info/success/warning/danger/neutral), `heading`, `closable`

**Events:** `dev-alert:close`

---

#### Callout (`dev-callout`)
Prominent announcement banner.

```html
<dev-callout tone="info" title="Preview tier launched">
  Use the new preview tier for test tenants.
</dev-callout>
```

**Attributes:** `tone`, `title`

---

#### Modal (`dev-modal`)
Centered overlay dialog.

```html
<dev-modal open title="Confirm Action" size="md">
  <p>Are you sure?</p>
  <dev-cluster gap="0.75rem" justify="flex-end">
    <dev-button variant="secondary" size="sm">Cancel</dev-button>
    <dev-button size="sm">Confirm</dev-button>
  </dev-cluster>
</dev-modal>
```

**Attributes:** `open`, `title`, `size` (sm/md/lg), `closable`

**Events:** `dev-modal:close`

---

#### Sheet (`dev-sheet`)
Slide-in panel from screen edges.

```html
<dev-sheet open side="right" title="Sheet Title">
  <p>Sheet content here</p>
</dev-sheet>
```

**Attributes:** `open`, `side` (left/right/top/bottom), `title`

**Events:** `dev-sheet:close`

---

#### Tooltip (`dev-tooltip`)
Contextual hint on hover/focus.

```html
<dev-tooltip text="Copy to clipboard" placement="right">
  <dev-button slot="trigger" variant="secondary" size="sm">Hover</dev-button>
</dev-tooltip>
```

**Attributes:** `text`, `placement` (top/bottom/left/right), `open`

**Slots:** `trigger`, `default`

---

#### Popover (`dev-popover`)
Rich content overlay anchored to trigger.

```html
<dev-button id="trigger">Open</dev-button>
<dev-popover id="popover" placement="bottom">
  <p>Popover content here</p>
</dev-popover>

<script>
const popover = document.getElementById('popover');
const trigger = document.getElementById('trigger');
popover?.setTrigger(trigger);
trigger?.addEventListener('click', () => popover.toggle());
</script>
```

**Attributes:** `open`, `placement`, `offset`

---

#### Hover Card (`dev-hover-card`)
Preview card triggered by hover.

```html
<span id="trigger">@username</span>
<dev-hover-card id="card" placement="right">
  <div slot="title">User Profile</div>
  <p>Full-stack developer...</p>
</dev-hover-card>

<script>
document.getElementById('card')?.setTrigger(document.getElementById('trigger'));
</script>
```

**Attributes:** `open`, `placement`, `open-delay`, `close-delay`

**Slots:** `trigger`, `title`, `description`, `default`

---

#### Progress (`dev-progress`)
Linear progress indicator.

```html
<dev-progress label="Provisioning" value="64"></dev-progress>
<dev-progress label="Tests" value="18" max="24" show-value="true"></dev-progress>
```

**Attributes:** `value`, `max`, `label`, `show-value`

---

#### Skeleton (`dev-skeleton`)
Placeholder blocks during load.

```html
<dev-skeleton width="100%" height="16px"></dev-skeleton>
<dev-skeleton width="70%" height="16px"></dev-skeleton>
<dev-skeleton width="90%" height="48px"></dev-skeleton>
```

**Attributes:** `width`, `height`, `rounded`

---

#### Spinner (`dev-spinner`)
Indeterminate loading indicator.

```html
<div style="display: flex; align-items: center; gap: 0.75rem">
  <dev-spinner></dev-spinner>
  <span>Fetching data...</span>
</div>
```

**Attributes:** `size`

---

#### Toast Stack (`dev-toast-stack`)
Non-blocking auto-dismiss notifications.

```html
<dev-toast-stack id="toasts"></dev-toast-stack>

<script>
const toasts = document.getElementById('toasts');
toasts?.pushToast?.({
  title: 'Success',
  message: 'Changes saved',
  variant: 'success'
});
</script>
```

**Methods:** `pushToast(options)`

---

### Data Display Components

#### Accordion (`dev-accordion`)
Collapsible content sections.

```html
<dev-accordion multiple>
  <div data-label="Setup">
    <p>Install the CLI and log in.</p>
  </div>
  <div data-label="Billing">
    <p>Track invoices and payouts.</p>
  </div>
</dev-accordion>
```

**Attributes:** `multiple`, `open-indexes`

**Events:** `dev-accordion:toggle`

---

#### Avatar (`dev-avatar`)
User representation with image or initials.

```html
<dev-avatar name="Ada Lovelace"></dev-avatar>
<dev-avatar name="Grace Hopper" src="https://i.pravatar.cc/64?img=1"></dev-avatar>
<dev-avatar name="Linus Torvalds" size="lg"></dev-avatar>
```

**Attributes:** `src`, `name`, `size` (sm/md/lg)

---

#### Avatar Group (`dev-avatar-group`)
Compact display of multiple users.

```html
<dev-avatar-group max="3">
  <dev-avatar name="Alex Kim"></dev-avatar>
  <dev-avatar name="Morgan Lee"></dev-avatar>
  <dev-avatar name="Jordan Smith"></dev-avatar>
  <dev-avatar name="Taylor Shaw"></dev-avatar>
</dev-avatar-group>
```

**Attributes:** `max`

---

#### Badge (`dev-badge`)
Small status indicator.

```html
<dev-badge variant="neutral">Beta</dev-badge>
<dev-badge variant="success">Deployed</dev-badge>
<dev-badge variant="warning">Limited</dev-badge>
<dev-badge variant="danger">Breaking</dev-badge>
```

**Attributes:** `variant` (neutral/accent/info/success/warning/danger)

---

#### Code Block (`dev-code-block`)
Syntax-highlighted code display.

```html
<dev-code-block language="typescript" filename="example.ts">
const greet = (name: string) => {
  return 'Hello, ' + name + '!';
};
</dev-code-block>
```

**Attributes:** `language`, `filename`, `show-line-numbers`

---

#### Empty State (`dev-empty-state`)
Friendly placeholder for empty lists.

```html
<dev-empty-state
  title="No monitors yet"
  description="Create your first check to keep uptime in sight."
  icon="⏱">
  <dev-button slot="actions">Create monitor</dev-button>
</dev-empty-state>
```

**Attributes:** `title`, `description`, `icon`

**Slots:** `actions`

---

#### Table (`dev-table`)
Simple data table with sorting.

```html
<dev-table
  columns='[{"key":"name","label":"Name","sortable":true},{"key":"status","label":"Status"}]'
  rows='[{"name":"api.gateway","status":"Healthy"},{"name":"billing","status":"Degraded"}]'
></dev-table>
```

**Attributes:** `columns` (JSON), `rows` (JSON), `loading`, `empty-text`

**Slots:** `empty-action`

---

#### Data Table (`dev-data-table`)
Full-featured table with filtering, sorting, pagination.

```html
<dev-data-table
  page-size="5"
  columns='[{"key":"service","label":"Service","sortable":true}]'
  rows='[{"service":"api.gateway"},{"service":"billing"}]'
></dev-data-table>
```

**Attributes:** `columns`, `rows`, `page-size`, `loading`, `empty-text`

---

#### Tag (`dev-tag`)
Interactive labels for categories/filters.

```html
<dev-tag>Runtime</dev-tag>
<dev-tag variant="outline" filter selected>Serverless</dev-tag>
<dev-tag dismissible>Clear</dev-tag>
```

**Attributes:** `variant` (solid/outline), `dismissible`, `filter`, `selected`

**Events:** `dev-tag:dismiss`, `dev-tag:toggle`

---

#### Aspect Ratio (`dev-aspect-ratio`)
Forces content to maintain width:height ratio.

```html
<dev-aspect-ratio ratio="16/9">
  <div style="width: 100%; height: 100%; background: #2E7D6E;">
    16:9 Content
  </div>
</dev-aspect-ratio>
```

**Attributes:** `ratio`

---

#### Carousel (`dev-carousel`)
Horizontal content slider.

```html
<dev-carousel show-indicators show-controls loop>
  <div>Slide 1</div>
  <div>Slide 2</div>
  <div>Slide 3</div>
</dev-carousel>
```

**Attributes:** `show-indicators`, `show-controls`, `loop`

**Events:** `dev-carousel:change`

---

#### Calendar (`dev-calendar`)
Standalone month grid for date selection.

```html
<dev-calendar mode="range" month="2024-08" selected='["2024-08-05","2024-08-08"]'></dev-calendar>
```

**Attributes:** `mode` (single/multiple/range), `selected`, `month`

**Events:** `dev-calendar:select`

---

#### Chart (`dev-chart`)
Simple SVG charts for data visualization.

```html
<dev-chart
  type="area"
  data='[{"label":"Mon","value":12},{"label":"Tue","value":18}]'
></dev-chart>
```

**Attributes:** `type` (line/bar/area), `data` (JSON)

---

## Best Practices for AI Code Generation

### 1. **Always Use Semantic HTML Inside Components**
```html
<!-- ✅ GOOD -->
<dev-card>
  <h2>Card Title</h2>
  <p>Card description here.</p>
</dev-card>

<!-- ❌ BAD -->
<dev-card>
  <div class="title">Card Title</div>
  <div class="description">Card description here.</div>
</dev-card>
```

### 2. **Style Component Hosts, Not Shadow DOM Internals**
```css
/* ✅ Style the host element */
dev-card {
  display: block;
  margin-bottom: 1.5rem;
}

dev-card h2 {
  margin: 0 0 0.75rem 0;
  color: #1F1B16;
}

/* ❌ Cannot pierce Shadow DOM */
dev-button::shadow .button {
  /* This won't work */
}
```

### 3. **Use Layout Components for Structure**
```html
<!-- ✅ Use Stack for vertical layouts -->
<dev-stack gap="1rem">
  <dev-input label="First Name"></dev-input>
  <dev-input label="Last Name"></dev-input>
  <dev-button>Submit</dev-button>
</dev-stack>

<!-- ✅ Use Grid for responsive grids -->
<dev-grid gap="1.5rem" min="280px">
  <dev-card>Item 1</dev-card>
  <dev-card>Item 2</dev-card>
  <dev-card>Item 3</dev-card>
</dev-grid>

<!-- ❌ Don't use manual flexbox when layout components exist -->
<div style="display: flex; flex-direction: column; gap: 1rem">
  <dev-input label="First Name"></dev-input>
  <dev-input label="Last Name"></dev-input>
</div>
```

### 4. **Component Selection**
- Use `dev-button` over styled `<button>` or `<a>` tags
- Use `dev-input` over native `<input>` for forms
- Use `dev-card` for content grouping
- Use `dev-stack` / `dev-grid` for layouts
- Use `dev-modal` for dialogs over custom overlays

### 5. **Accessibility**
- Always include `label` attribute on form inputs
- Provide `aria-label` for icon-only buttons
- Use semantic HTML inside slots
- Maintain proper heading hierarchy

### 6. **Theme Consistency**
```html
<!-- ✅ Apply theme consistently -->
<div style="background-color: #FAF7F2;">
  <dev-card theme="light">
    <dev-button theme="light">Submit</dev-button>
  </dev-card>
</div>

<!-- ❌ Don't mix themes randomly -->
<dev-card theme="light">
  <dev-button theme="dark">Submit</dev-button>
</dev-card>
```

---

## Common Patterns

### Dashboard Layout
```html
<div style="background-color: #FAF7F2; min-height: 100vh; padding: 1.5rem;">
  <dev-stack gap="1.5rem">
    <dev-card elevation="md">
      <h1>Dashboard</h1>
    </dev-card>
    <dev-grid gap="1.5rem" min="280px">
      <dev-card elevation="md">Metric 1</dev-card>
      <dev-card elevation="md">Metric 2</dev-card>
      <dev-card elevation="md">Metric 3</dev-card>
    </dev-grid>
  </dev-stack>
</div>
```

### Form with Validation
```html
<dev-form id="contactForm">
  <dev-stack gap="1rem">
    <dev-input label="Name" name="name" required></dev-input>
    <dev-input label="Email" name="email" type="email" required></dev-input>
    <dev-input label="Message" name="message" multiline rows="4"></dev-input>
    <dev-cluster gap="0.75rem">
      <dev-button type="submit" variant="primary">Submit</dev-button>
      <dev-button type="reset" variant="secondary">Reset</dev-button>
    </dev-cluster>
  </dev-stack>
</dev-form>

<script>
document.getElementById('contactForm')?.addEventListener('dev-form:submit', (e) => {
  console.log('Form data:', e.detail.data);
});
</script>
```

### Settings Page with Sidebar
```html
<dev-sidebar width="260px">
  <a slot="nav" data-active="true" href="#general">General</a>
  <a slot="nav" href="#security">Security</a>
  <a slot="nav" href="#billing">Billing</a>

  <dev-card>
    <h2>General Settings</h2>
    <dev-stack gap="1rem">
      <dev-input label="Display Name"></dev-input>
      <dev-input label="Email" type="email"></dev-input>
      <dev-button variant="primary">Save Changes</dev-button>
    </dev-stack>
  </dev-card>
</dev-sidebar>
```

---

## Troubleshooting Common Issues

### Components Not Rendering

**Symptoms:**
- Components appear as unknown elements
- Console errors about custom elements

**Solution:**
Ensure the script is loaded before components are used:

```html
<!-- ✅ Load before components -->
<script type="module" src="./dist/index.js"></script>
<dev-button>Click me</dev-button>
```

### Styling Not Applied

**Symptoms:**
- Components render but look unstyled
- Custom properties have no effect

**Solution:**
Components use Shadow DOM. Style the **host element**:

```css
/* ✅ Style the host */
dev-card {
  margin-bottom: 1.5rem;
}

dev-card h2 {
  color: #2E7D6E;
}
```

### Events Not Firing

**Solution:**
Use the correct event name with the `dev-` prefix:

```javascript
// ✅ Correct event name
button.addEventListener('dev-button:click', (e) => {
  console.log('Clicked');
});
```

---

## Development Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run tests
npm test

# Lint code
npm run lint

# Format code
npm run format
```

---

## Resources

- **Package:** modern-developer-design-system
- **Version:** 0.1.0
- **License:** MIT
- **Browser Support:** Chrome/Edge 67+, Firefox 63+, Safari 10.1+

---

## Quick Checklist for New Prototypes

**Setup:**
- ✅ Install `modern-developer-design-system` via npm
- ✅ Import the package (ESM) or load via script tag
- ✅ No CSS imports needed (Shadow DOM handles styling)

**Development:**
- Use `dev-` prefixed components
- Apply `theme` attribute consistently (`light` or `dark`)
- Use layout components (`dev-stack`, `dev-grid`) for structure
- Include `label` on all form inputs
- Use semantic HTML inside component slots

**Styling:**
- Style component **host elements** in your CSS
- Use CSS custom properties for overrides (e.g., `--dev-button-primary-bg`)
- Apply design tokens for colors, spacing, typography
- Don't try to pierce Shadow DOM

**Events:**
- Listen for events with `dev-` prefix
- Check event detail for payload: `e.detail`
- Use `CustomEvent` pattern

---

**For complete component documentation with usage examples, refer to the README.md file in the repository.**
