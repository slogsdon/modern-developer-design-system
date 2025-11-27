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
