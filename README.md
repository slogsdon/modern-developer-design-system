# Modern Developer Design System

A minimal, flat design system for developers. Inspired by **Flowglad** and **Zed**, built with native web components and zero dependencies.

## Design Philosophy

- **Minimal & Flat** - No heavy shadows, no unnecessary transforms
- **Editorial Confidence** - Generous whitespace, deliberate typography
- **Developer-First** - Clean code blocks, precise interactions
- **Native Web Components** - No framework dependencies
- **TypeScript** - Full type safety and excellent DX
- **Theme Support** - Light and dark modes with unified accent colors
- **Zero Runtime** - Pure web standards, no runtime overhead

## Installation

```bash
npm install
```

## Development

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Components

Need ready-made layouts? See `patterns.md` for composition examples built from these primitives.

### Accordion

Collapsible sections for FAQs and dense documentation.

```html
<dev-accordion multiple>
  <div data-label="Setup">
    <p>Install the CLI and log in with your API key.</p>
  </div>
  <div data-label="Security">
    <p>Rotate signing keys every 24 hours.</p>
  </div>
</dev-accordion>
```

**Attributes:**
- `theme` - `light` | `dark` (default: `light`)
- `multiple` - Boolean attribute to allow more than one section open at a time
- `open-indexes` - Comma-separated list of section indexes to open on load
- Child content should include `data-label` (or `aria-label`) for the header text

### Alert

Toned alerts for system messaging with optional dismiss.

```html
<dev-alert variant="info" heading="Heads up">We rotate keys every 24 hours.</dev-alert>
<dev-alert variant="success" heading="Shipped" closable>New billing API is live.</dev-alert>
<dev-alert variant="danger" heading="Action required" closable>Update your webhook URL.</dev-alert>
```

**Attributes:**
- `variant` - `info` | `success` | `warning` | `danger` | `neutral` (default: `info`)
- `heading` - Optional heading text
- `closable` - Boolean attribute to render a dismiss button

### Badge

Inline status chips.

```html
<dev-badge variant="neutral">Beta</dev-badge>
<dev-badge variant="success">Deployed</dev-badge>
<dev-badge variant="warning">Limited</dev-badge>
<dev-badge variant="danger">Breaking</dev-badge>
<dev-badge variant="info">Preview</dev-badge>
```

**Attributes:**
- `variant` - `neutral` | `accent` | `info` | `success` | `warning` | `danger` (default: `neutral`)

### Button

Clean, minimal buttons with subtle hover states. No shadows, no transforms.

```html
<dev-button variant="primary" size="md">Click Me</dev-button>
<dev-button variant="secondary" size="lg">Secondary</dev-button>
<dev-button variant="ghost" disabled>Ghost</dev-button>
```

**Attributes:**
- `theme` - `light` | `dark` (default: `light`)
- `variant` - `primary` | `secondary` | `ghost` (default: `primary`)
- `size` - `sm` | `md` | `lg` (default: `md`)
- `disabled` - Boolean attribute

### Card

Simple containers with clean borders. Flat design with subtle background elevation.

```html
<dev-card elevation="md" padding="6">
  <div slot="header">
    <h3>Card Title</h3>
  </div>
  <p>Card content goes here</p>
  <div slot="footer">
    <dev-button>Action</dev-button>
  </div>
</dev-card>
```

**Attributes:**
- `theme` - `light` | `dark` (default: `light`)
- `padding` - Any spacing token key (default: `6`)

**Slots:**
- `header` - Optional header content
- `default` - Main content
- `footer` - Optional footer content

### Checkbox

Accessible checkbox with minimal styling.

```html
<dev-checkbox checked>Remember me</dev-checkbox>
<dev-checkbox theme="dark">Receive updates</dev-checkbox>
```

**Attributes:**
- `checked` - Boolean attribute
- `disabled` - Boolean attribute

### CodeBlock

IDE-style code blocks with syntax highlighting and line numbers.

```html
<dev-code-block language="typescript" filename="example.ts">
import { Component } from './component';

export class MyComponent extends Component {
  render() {
    return '<div>Hello World</div>';
  }
}
</dev-code-block>
```

**Attributes:**
- `theme` - `light` | `dark` (default: `light`)
- `language` - Programming language for syntax highlighting
- `filename` - Optional filename to display
- `show-line-numbers` - Boolean attribute (default: `true`)

### Input

Labeled text inputs with help text and success/error states. Use `multiline` for textareas.

```html
<dev-input label="Email" placeholder="you@example.com"></dev-input>
<dev-input label="Notes" multiline rows="4" help-text="Markdown is supported."></dev-input>
<dev-input label="API Key" state="error" help-text="Key is required."></dev-input>
```

**Attributes:**
- `state` - `default` | `success` | `error` (default: `default`)
- `label` - Optional label text
- `help-text` - Optional helper or error text
- `multiline` - Boolean attribute for textarea rendering
- `rows` - Number of rows for multiline (default: `3`)
- `placeholder` - Input placeholder text
- `value` - Initial value
- `disabled` - Boolean attribute

### Form

Form wrapper for validation, submit/reset handling, and disabled/loading states.

```html
<dev-form theme="light" id="profileForm">
  <div style="display: grid; gap: 1rem; max-width: 480px;">
    <dev-field theme="light" label="Name" required>
      <input type="text" name="name" placeholder="Ada Lovelace" required />
    </dev-field>
    <dev-field theme="light" label="Email" required>
      <input type="email" name="email" placeholder="you@example.com" required />
    </dev-field>
    <div style="display: flex; gap: 0.75rem;">
      <dev-button theme="light" type="submit">Save</dev-button>
      <dev-button theme="light" variant="secondary" type="reset">Reset</dev-button>
    </div>
  </div>
</dev-form>
<script type="module">
  const form = document.getElementById('profileForm');
  form?.addEventListener('form-submit', (event) => {
    console.log('Submitted data', event.detail.data);
  });
</script>
```

**Attributes:**
- `theme` - `light` | `dark` (default: `light`)
- `disabled` - Boolean attribute to disable all controls
- `loading` - Boolean attribute that prevents interaction and dims contents
- `novalidate` - Boolean attribute to skip native validation

**Events:**
- `form-submit` - Fired with `{ data, formData }` when valid submission occurs
- `form-reset` - Fired when the form is reset

### Progress

Linear progress bars with optional labels.

```html
<dev-progress label="Provisioning" value="64"></dev-progress>
<dev-progress label="Integration tests" value="18" max="24" show-value="false"></dev-progress>
```

**Attributes:**
- `theme` - `light` | `dark` (default: `light`)
- `value` - Current progress value (default: `0`)
- `max` - Maximum progress value (default: `100`)
- `label` - Optional label shown above the bar
- `show-value` - Show percentage text when not set to `"false"`

### Menubar

Horizontal application menu with dropdown submenus and keyboard support.

```html
<dev-menubar id="demoMenubar" theme="light"></dev-menubar>
<script type="module">
  const menubar = document.getElementById('demoMenubar');
  menubar?.setItems([
    { label: 'File', items: [{ label: 'New File', shortcut: 'Cmd+N' }, { label: 'Open...', shortcut: 'Cmd+O' }] },
    { label: 'Edit', items: [{ label: 'Undo', shortcut: 'Cmd+Z' }, { label: 'Redo', shortcut: 'Cmd+Shift+Z' }] },
    { label: 'View', items: [{ label: 'Toggle Sidebar' }, { label: 'Command Palette', shortcut: 'Cmd+K' }] },
  ]);
</script>
```

**Attributes:**
- `theme` - `light` | `dark` (default: `light`)

**Methods:**
- `setItems(items)` - Provide menu data `{ label, items?, shortcut?, disabled?, separator? }`

**Events:**
- `item-select` - Fired with `{ item }` when a menu item is chosen

### Navigation Menu

Multi-level navigation with hover/click toggles for nested links.

```html
<dev-navigation-menu id="demoNav" theme="light" orientation="horizontal"></dev-navigation-menu>
<script type="module">
  const navMenu = document.getElementById('demoNav');
  navMenu?.setItems([
    { label: 'Home', href: '#home' },
    {
      label: 'Products',
      children: [
        { label: 'API', href: '#api' },
        { label: 'Dashboard', href: '#dashboard' },
        { label: 'CLI', href: '#cli' },
      ],
    },
    { label: 'Changelog', href: '#changelog' },
  ]);
</script>
```

**Attributes:**
- `theme` - `light` | `dark` (default: `light`)
- `orientation` - `horizontal` | `vertical` (default: `horizontal`)

**Methods:**
- `setItems(items)` - Provide navigation data `{ label, href?, children?, icon?, disabled? }`

**Events:**
- `navigate` - Fired with `{ item }` when a link is activated

### Tabs

Simple tablist for organizing adjacent content.

```html
<dev-tabs>
  <div data-label="Overview">
    <p>Keep pricing, roadmap, and API docs close together.</p>
  </div>
  <div data-label="API">
    <dev-code-block language="typescript">
import { Client } from '@modern-dev/sdk';

const client = new Client({ apiKey: process.env.API_KEY });
await client.deploy();
    </dev-code-block>
  </div>
  <div data-label="Changelog">
    <p>Ship weekly updates with clear notes for your team.</p>
  </div>
</dev-tabs>
```

**Attributes:**
- `theme` - `light` | `dark` (default: `light`)
- `selected-index` - Zero-based tab index to show (default: `0`)
- Each child panel should include `data-label` (or `aria-label`) for the tab trigger text

### Toggle

Switch control for on/off states.

```html
<dev-toggle checked>Live mode</dev-toggle>
<dev-toggle disabled>Archived</dev-toggle>
```

**Attributes:**
- `checked` - Boolean attribute
- `disabled` - Boolean attribute

### Carousel

Content slider with keyboard, swipe, and auto-play support.

```html
<dev-carousel theme="light" show-indicators show-controls loop>
  <div style="height: 240px; display:flex; align-items:center; justify-content:center; background:#0d1117; color:white;">Slide 1</div>
  <div style="height: 240px; display:flex; align-items:center; justify-content:center; background:#2e7d6e; color:white;">Slide 2</div>
  <div style="height: 240px; display:flex; align-items:center; justify-content:center; background:#6f6658; color:white;">Slide 3</div>
</dev-carousel>
```

**Attributes:**
- `theme` - `light` | `dark` (default: `light`)
- `current-index` - Zero-based active slide (default: `0`)
- `auto-play` - Boolean attribute to enable auto-play
- `interval` - Auto-play interval in ms (default: `3000`)
- `loop` - Boolean attribute to wrap at ends (default: enabled)
- `show-indicators` - Toggle dot indicators (default: on)
- `show-controls` - Toggle prev/next controls (default: on)

**Events:**
- `slide-change` - Fired with `{ currentIndex, slideCount }` when the active slide changes

### Resizable

Two-pane layout with a draggable separator.

```html
<dev-resizable theme="light" size="320" min-size="160" max-size="520" orientation="horizontal">
  <div slot="panel" style="padding:1rem; background:#f5f1ea;">Side panel</div>
  <div style="padding:1rem;">Main content</div>
</dev-resizable>
```

**Attributes:**
- `theme` - `light` | `dark` (default: `light`)
- `orientation` - `horizontal` | `vertical` (default: `horizontal`)
- `size` - Initial size in pixels for the panel (default: `300`)
- `min-size` - Minimum panel size in pixels (default: `100`)
- `max-size` - Maximum panel size in pixels (default: `800`)
- `resizable` - When present, allows dragging; remove to lock the layout

**Slots:**
- `panel` - Resizable pane
- `default` - Remaining content area

**Events:**
- `resize` - Fired while dragging with `{ size, orientation }`
- `resize-end` - Fired when dragging stops with `{ size, orientation }`

### Item

Generic list/menu item with icon, description, and trailing slot.

```html
<dev-item theme="light" label="Email Alerts" description="Receive updates via email" icon="📧"></dev-item>
```

**Attributes:**
- `theme` - `light` | `dark` (default: `light`)
- `label` - Primary text
- `description` - Secondary text
- `icon` - Leading icon/emoji
- `value` - Optional value to emit on click
- `selected` - Boolean attribute to show selected state
- `disabled` - Boolean attribute to disable interaction

**Slots:**
- `icon` - Custom leading content
- `default` - Additional body content
- `trailing` - Trailing accessory (badge, action, etc.)

**Events:**
- `item-click` - Fired with `{ label, value, selected }` on activation

## Design Tokens

### Colors

The design system includes two unified color palettes:

- **Light Theme** - Clean white backgrounds with dark code blocks
- **Dark Theme** - Pure black backgrounds with minimal elevation
- **Unified Accent** - Clean blue (#0EA5E9) across both themes for consistency

### Typography

- **Sans-serif**: Inter/SF Pro system fonts
- **Monospace**: JetBrains Mono/Fira Code for code
- **Scales**: From 12px (xs) to 64px (7xl)
- **Weights**: 400-800 range

### Spacing

Consistent spacing scale from 4px to 128px based on the 80-120px section rhythm from the design analysis.

## Architecture

All components extend `BaseComponent` which provides:

- Shadow DOM encapsulation
- Theme attribute handling
- Lifecycle management
- Helper methods for rendering

Components are built with:

- Native Custom Elements API
- TypeScript for type safety
- CSS-in-JS via template literals
- No external dependencies

## Browser Support

- Modern browsers with Custom Elements v1 support
- Chrome/Edge 67+
- Firefox 63+
- Safari 10.1+

## License

MIT
