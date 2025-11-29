/* eslint-disable no-useless-escape */
export interface ComponentCatalogItem {
  title: string;
  description: string;
  usage: string;
};

export interface DomainComponentCatalog {
  title: string;
  items: { [key: string]: ComponentCatalogItem; }
};

export interface ComponentCatalog {
  forms: DomainComponentCatalog;
  navigation: DomainComponentCatalog;
  feedback: DomainComponentCatalog;
  'data-display': DomainComponentCatalog;
  layout: DomainComponentCatalog;
  [key: string]: DomainComponentCatalog;
};

export const componentCatalog: ComponentCatalog = {
  forms: {
    title: 'Forms',
    items: {
      button: {
        title: 'Button',
        description: 'Interactive buttons with three visual variants and sizes. Use primary for main actions (submit, save), secondary for supporting actions (cancel, back), and ghost for low-emphasis actions (help, dismiss). Ideal for forms, modals, toolbars, and CTAs.',
        usage: `<div style="display:flex; gap: 1rem; flex-wrap: wrap;">
  <dev-button theme="light" variant="primary">Primary</dev-button>
  <dev-button theme="light" variant="secondary">Secondary</dev-button>
  <dev-button theme="light" variant="ghost">Ghost</dev-button>
  <dev-button theme="light" variant="primary" size="sm">Small</dev-button>
  <dev-button theme="light" variant="primary" size="lg">Large</dev-button>
</div>`.trim(),
      },
      checkbox: {
        title: 'Checkbox',
        description: 'Accessible checkbox for binary yes/no selections. Perfect for settings, preferences, terms acceptance, and multi-select lists. Supports keyboard navigation and screen readers. Use for independent options where multiple selections are allowed.',
        usage: `<div style="display:grid; gap: 0.75rem;">
  <dev-checkbox theme="light" checked>Remember me</dev-checkbox>
  <dev-checkbox theme="light">Email updates</dev-checkbox>
</div>`.trim(),
      },
      input: {
        title: 'Input',
        description: 'Versatile text input with built-in label, description, and error states. Supports single-line text or multiline textarea mode. Use for forms, search, user profile fields, and data entry. Includes validation states (success/error) and required field indicators.',
        usage: `<div style="display:grid; gap: 1rem;">
  <dev-input theme="light" label="Email" required description="We'll never share your email." placeholder="you@example.com"></dev-input>
  <dev-input theme="light" label="Notes" multiline rows="4" help-text="Keep it concise."></dev-input>
  <dev-input theme="light" label="Username" required error="Username is already taken"></dev-input>
</div>`.trim(),
      },
      'number-stepper': {
        title: 'Number Stepper',
        description: 'Numeric input with +/- buttons for precise value control. Ideal for quantities, settings with bounded ranges (threads, retry counts), or any numeric value where users need fine-grained control. Prevents invalid input and respects min/max boundaries.',
        usage: `<dev-number-stepper theme="light" label="Concurrency" min="1" max="32" step="1" value="6"></dev-number-stepper>`.trim(),
      },
      'radio-group': {
        title: 'Radio Group',
        description: 'Mutually exclusive single-choice selector. Use standard radio style for forms/surveys, or segmented variant (pill-shaped buttons) for filter controls and view switchers. Perfect for pricing tiers, time intervals, and any scenario requiring exactly one selection.',
        usage: `<div style="display:grid; gap: 1rem;">
  <dev-radio-group theme="light" value="pro">
    <option value="free">Free</option>
    <option value="pro">Pro</option>
    <option value="enterprise">Enterprise</option>
  </dev-radio-group>
  <dev-radio-group theme="light" variant="segmented" value="weekly">
    <option value="daily">Daily</option>
    <option value="weekly">Weekly</option>
    <option value="monthly">Monthly</option>
  </dev-radio-group>
</div>`.trim(),
      },
      slider: {
        title: 'Slider',
        description: 'Visual range input for selecting numeric values by dragging. Best for approximate values, settings with visual feedback (volume, brightness, retention periods), or when the relative position matters more than exact numbers. More intuitive than steppers for large ranges.',
        usage: `<dev-slider theme="light" label="Retention days" min="7" max="90" value="30"></dev-slider>`.trim(),
      },
      toggle: {
        title: 'Toggle',
        description: 'On/off switch for instant state changes. Use instead of checkbox when the action takes immediate effect (like enabling a feature or switching modes). Common in settings panels, feature flags, and environment switchers. Provides clear visual feedback for binary states.',
        usage: `<div style="display:grid; gap: 0.75rem;">
  <dev-toggle theme="light" checked>Live mode</dev-toggle>
  <dev-toggle theme="light">Preview mode</dev-toggle>
</div>`.trim(),
      },
      'button-group': {
        title: 'Button Group',
        description: 'Visually connects related buttons with shared borders. Perfect for alignment controls, view switchers (list/grid/gallery), or formatting toolbars. Groups logically related actions to reduce visual clutter. Supports horizontal or vertical orientation.',
        usage: `<div style="display:grid; gap: 1rem;">
  <dev-button-group theme="light">
    <dev-button theme="light" variant="secondary">Left</dev-button>
    <dev-button theme="light" variant="secondary">Center</dev-button>
    <dev-button theme="light" variant="secondary">Right</dev-button>
  </dev-button-group>
  <dev-button-group theme="light" orientation="vertical">
    <dev-button theme="light" variant="secondary">Top</dev-button>
    <dev-button theme="light" variant="secondary">Middle</dev-button>
    <dev-button theme="light" variant="secondary">Bottom</dev-button>
  </dev-button-group>
</div>`.trim(),
      },
      'input-group': {
        title: 'Input Group',
        description: 'Combines text inputs with prefix/suffix labels or icons. Essential for URLs (https://), currency ($ USD), units (%, GB, ms), or decorative icons (search magnifying glass). Creates clear context for input values and reduces user confusion.',
        usage: `<div style="display:grid; gap: 1rem;">
  <dev-input-group theme="light">
    <span slot="prefix">https://</span>
    <input type="text" placeholder="example.com" style="border:none; outline:none; padding: 0.75rem;" />
  </dev-input-group>
  <dev-input-group theme="light">
    <input type="number" placeholder="0.00" style="border:none; outline:none; padding: 0.75rem;" />
    <span slot="suffix">USD</span>
  </dev-input-group>
</div>`.trim(),
      },
      'toggle-group': {
        title: 'Toggle Group',
        description: 'Toggle buttons supporting single or multiple selections. Use single mode for alignment/view controls (mutually exclusive). Use multiple mode for text formatting (bold + italic + underline) or filter tags. More visual than radio groups or checkboxes.',
        usage: `<div style="display:grid; gap: 1rem;">
  <dev-toggle-group theme="light" type="single" value="center">
    <span value="left">Left</span>
    <span value="center">Center</span>
    <span value="right">Right</span>
  </dev-toggle-group>
  <dev-toggle-group theme="light" type="multiple" value="bold,italic">
    <span value="bold">B</span>
    <span value="italic">I</span>
    <span value="underline">U</span>
  </dev-toggle-group>
</div>`.trim(),
      },
      select: {
        title: 'Select',
        description: 'Dropdown menu for choosing from predefined options. Use for small-to-medium lists (under 20 items) where users pick one or multiple values. Supports keyboard navigation (arrows, Enter, Esc). For searchable lists, use Combobox instead. Common in filters, settings, and forms.',
        usage: `<div style="display:grid; gap: 1rem; max-width: 320px;">
  <dev-select theme="light" placeholder="Choose a framework" value="react">
    <option value="react">React</option>
    <option value="vue">Vue</option>
    <option value="svelte">Svelte</option>
    <option value="solid">Solid</option>
  </dev-select>
  <dev-select theme="light" placeholder="Choose languages" multiple value="ts,js">
    <option value="ts">TypeScript</option>
    <option value="js">JavaScript</option>
    <option value="py">Python</option>
    <option value="go">Go</option>
  </dev-select>
</div>`.trim(),
      },
      combobox: {
        title: 'Combobox',
        description: 'Searchable dropdown with live filtering. Essential for long lists (countries, timezones, libraries) where typing is faster than scrolling. Combines text input with select functionality. Use when users know what they\'re looking for or lists exceed 20+ items.',
        usage: `<div style="max-width: 320px;">
  <dev-combobox theme="light" placeholder="Search frameworks&hellip;" value="react">
    <option value="react">React</option>
    <option value="vue">Vue</option>
    <option value="angular">Angular</option>
    <option value="svelte">Svelte</option>
    <option value="solid">Solid</option>
    <option value="preact">Preact</option>
    <option value="lit">Lit</option>
  </dev-combobox>
</div>`.trim(),
      },
      'date-picker': {
        title: 'Date Picker',
        description: 'Visual calendar for selecting dates. Supports single dates (appointments, deadlines), multiple dates (recurring events), or date ranges (booking systems, reports). Better UX than manual text entry. Prevents invalid dates and formats consistently as ISO strings.',
        usage: `<div style="display:grid; gap: 1rem; max-width: 340px;">
  <dev-date-picker theme="light" label="Availability" mode="range" value='["2024-08-05","2024-08-09"]'></dev-date-picker>
  <dev-date-picker theme="light" placeholder="Pick a launch date"></dev-date-picker>
</div>
<script type="module">
  document.querySelector('dev-date-picker')?.addEventListener('date-change', (e) => {
    console.log('Date changed', e.detail);
  });
<\/script>`.trim(),
      },
      'input-otp': {
        title: 'Input OTP',
        description: 'Specialized input for one-time passwords and verification codes. Auto-advances between character slots for seamless entry. Perfect for 2FA flows, SMS verification, or security codes. Handles paste events intelligently and provides clear visual feedback per digit.',
        usage: `<div style="display:grid; gap: 1rem;">
  <dev-input-otp theme="light" length="6" type="number"></dev-input-otp>
  <dev-input-otp theme="light" length="4" type="number"></dev-input-otp>
</div>`.trim(),
      },
      form: {
        title: 'Form',
        description: 'Container for managing form state, validation, and submissions. Automatically collects values from named inputs and dispatches form-submit events with structured data. Handles reset/submit buttons. Use for login, signup, settings, or any multi-field data entry.',
        usage: `<dev-form id="demoForm" theme="light">
  <div style="display:grid; gap: 1rem; max-width: 400px;">
    <dev-input theme="light" label="Email" required name="email" placeholder="you@example.com"></dev-input>
    <dev-input theme="light" label="Password" required name="password" type="password" placeholder="••••••••"></dev-input>
    <div style="display:flex; gap:0.75rem;">
      <dev-button theme="light" type="submit">Submit</dev-button>
      <dev-button theme="light" variant="secondary" type="reset">Reset</dev-button>
    </div>
  </div>
</dev-form>
<script type="module">
  const form = document.getElementById('demoForm');
  form?.addEventListener('form-submit', (e) => {
    console.log('Form submitted:', e.detail.data);
    alert('Form submitted! Check console for data.');
  });
<\/script>`.trim(),
      },
    },
  },
  navigation: {
    title: 'Navigation',
    items: {
      breadcrumbs: {
        title: 'Breadcrumbs',
        description: 'Shows hierarchical page location for easy navigation. Essential for deep page structures (docs, admin panels, e-commerce categories). Helps users understand where they are and provides quick back-navigation. Uses aria-current for accessibility.',
        usage: `<dev-breadcrumbs theme="light">
  <a href="/">Home</a>
  <a href="/billing">Billing</a>
  <a aria-current="page">Invoices</a>
</dev-breadcrumbs>`.trim(),
      },
      pagination: {
        title: 'Pagination',
        description: 'Navigate through multi-page datasets. Use for tables, search results, or any list exceeding 10-50 items. Shows current page, total pages, and prev/next controls. Dispatches page-change events for easy integration with data fetching.',
        usage: `<dev-pagination theme="light" page="3" total-pages="9"></dev-pagination>`.trim(),
      },
      steps: {
        title: 'Steps',
        description: 'Visual progress tracker for multi-step processes. Perfect for onboarding flows, checkout funnels, setup wizards, or form wizards. Shows completed/current/upcoming steps clearly. Helps users understand progress and reduces abandonment.',
        usage: `<dev-steps
  theme="light"
  current="1"
  steps='[{"label":"Create project"},{"label":"Connect billing"},{"label":"Deploy"}]'>
</dev-steps>`.trim(),
      },
      tabs: {
        title: 'Tabs',
        description: 'Switch between related content panels without page reload. Use for dashboards (Overview/Analytics/Settings), product pages (Details/Reviews/Specs), or documentation (Guide/API/Examples). Keeps context while reducing scroll and clutter.',
        usage: `<dev-tabs theme="light">
  <div data-label="Overview">
    <p>Keep pricing, roadmap, and API docs close together.</p>
  </div>
  <div data-label="API">
    <dev-code-block theme="light" language="typescript" filename="client.ts">
import { Client } from '@modern-dev/sdk';

const client = new Client({ apiKey: process.env.API_KEY });
await client.deploy();
    </dev-code-block>
  </div>
  <div data-label="Changelog">
    <p>Ship weekly updates with clear notes for your team.</p>
  </div>
</dev-tabs>`.trim(),
      },
      toolbar: {
        title: 'Toolbar',
        description: 'Page or section header with title and action buttons. Common in admin interfaces, detail pages, and modals. Provides consistent header pattern with clear hierarchy: title on left, actions on right. Supports optional eyebrow text for context.',
        usage: `<dev-toolbar theme="light">
  <span slot="title">Billing</span>
  <dev-cluster slot="actions" gap="0.5rem">
    <dev-button theme="light" variant="secondary" size="sm">Cancel</dev-button>
    <dev-button theme="light" variant="secondary" size="sm">Save</dev-button>
  </dev-cluster>
</dev-toolbar>`.trim(),
      },
      menubar: {
        title: 'Menubar',
        description: 'Desktop-style horizontal menu bar with nested dropdowns and keyboard shortcuts. Use for app navigation (File/Edit/View), developer tools, or content editors. Provides familiar desktop UX with full keyboard support (arrows, Enter, Esc).',
        usage: `<div>
  <dev-menubar id="appMenubar" theme="light"></dev-menubar>
</div>
<script type="module">
  document.addEventListener('DOMContentLoaded', () => {
    const menubar = document.getElementById('appMenubar');
    if (menubar) {
      menubar.setItems([
        {
          label: 'File',
          items: [
            { label: 'New File', shortcut: 'Cmd+N' },
            { label: 'Open File', shortcut: 'Cmd+O' },
            { separator: true },
            { label: 'Save', shortcut: 'Cmd+S' },
            { label: 'Save As&hellip;', shortcut: 'Cmd+Shift+S' },
          ],
        },
        {
          label: 'Edit',
          items: [
            { label: 'Undo', shortcut: 'Cmd+Z' },
            { label: 'Redo', shortcut: 'Cmd+Shift+Z' },
            { separator: true },
            { label: 'Cut', shortcut: 'Cmd+X' },
            { label: 'Copy', shortcut: 'Cmd+C' },
            { label: 'Paste', shortcut: 'Cmd+V' },
          ],
        },
        {
          label: 'View',
          items: [
            { label: 'Zoom In', shortcut: 'Cmd++' },
            { label: 'Zoom Out', shortcut: 'Cmd+-' },
            { label: 'Reset Zoom', shortcut: 'Cmd+0' },
          ],
        },
      ]);
    }
  });
<\/script>`.trim(),
      },
      'navigation-menu': {
        title: 'Navigation Menu',
        description: 'Multi-level navigation with nested dropdown menus. Perfect for marketing sites, e-commerce (category hierarchies), or knowledge bases. Supports unlimited nesting depth. More web-native than Menubar, less desktop-focused.',
        usage: `<div>
  <dev-navigation-menu id="navMenu" theme="light"></dev-navigation-menu>
</div>
<script type="module">
  document.addEventListener('DOMContentLoaded', () => {
    const navMenu = document.getElementById('navMenu');
    if (navMenu) {
      navMenu.setItems([
        { label: 'Home', href: '#home' },
        {
          label: 'Products',
          children: [
            { label: 'All Products', href: '#products' },
            { label: 'New Arrivals', href: '#new' },
            {
              label: 'Categories',
              children: [
                { label: 'Electronics', href: '#electronics' },
                { label: 'Clothing', href: '#clothing' },
                { label: 'Books', href: '#books' },
              ],
            },
          ],
        },
        { label: 'About', href: '#about' },
        { label: 'Contact', href: '#contact' },
      ]);
    }
  });
<\/script>`.trim(),
      },
    },
  },
  feedback: {
    title: 'Feedback',
    items: {
      alert: {
        title: 'Alert',
        description: 'Inline status messages for contextual feedback. Use info for tips, success for confirmations, warning for cautions, danger for errors. Place near related content (forms, sections). Supports dismissal for non-critical messages. More subtle than modals.',
        usage: `<div style="display:grid; gap: 1rem;">
  <dev-alert theme="light" variant="info" heading="Heads up">We rotate keys every 24 hours.</dev-alert>
  <dev-alert theme="light" variant="success" heading="Shipped" closable>New billing API is live.</dev-alert>
  <dev-alert theme="light" variant="danger" heading="Action required" closable>Update your webhook URL.</dev-alert>
</div>`.trim(),
      },
      callout: {
        title: 'Callout',
        description: 'Prominent announcement banner for page-level messaging. Use for feature announcements, breaking changes, or important notices that apply to the entire page/section. More prominent than Alert but less intrusive than Modal. Great for changelogs.',
        usage: `<dev-callout theme="light" tone="info" title="Preview tier launched">
  Use the new preview tier for test tenants without touching production billing.
</dev-callout>`.trim(),
      },
      modal: {
        title: 'Modal',
        description: 'Centered overlay dialog requiring user action before dismissal. Use for confirmations (delete account), forms (create resource), or critical decisions. Blocks page interaction until closed. Includes focus trap for accessibility. Choose Sheet for less critical content.',
        usage: `<dev-modal theme="light" title="Create API key" open size="md">
  <p>Generate a scoped key for CI usage and rotation.</p>
  <dev-stack theme="light" gap="0.75rem">
    <dev-input theme="light" label="Name" placeholder="CI deploy key"></dev-input>
    <dev-input theme="light" label="Scope" placeholder="billing.write"></dev-input>
    <div style="display:flex; gap: 0.75rem; justify-content: flex-end;">
      <dev-button theme="light" variant="secondary" size="sm">Cancel</dev-button>
      <dev-button theme="light" size="sm">Create key</dev-button>
    </div>
  </dev-stack>
</dev-modal>`.trim(),
      },
      progress: {
        title: 'Progress',
        description: 'Linear progress indicator for determinate tasks. Shows completion percentage for uploads, downloads, builds, or multi-step processes. Use when you know total duration/steps. For indeterminate loading, use Spinner instead.',
        usage: `<div style="display:grid; gap: 1rem;">
  <dev-progress theme="light" label="Provisioning" value="64"></dev-progress>
  <dev-progress theme="light" label="Integration tests" value="18" max="24" show-value="true"></dev-progress>
</div>`.trim(),
      },
      skeleton: {
        title: 'Skeleton',
        description: 'Placeholder blocks mimicking content structure during load. Better UX than blank space or spinners for content-heavy pages. Shows approximate layout before data arrives. Use for cards, lists, profiles, or text blocks.',
        usage: `<div style="display:grid; gap: 0.75rem; max-width: 420px;">
  <dev-skeleton theme="light" width="100%" height="16px"></dev-skeleton>
  <dev-skeleton theme="light" width="70%" height="16px"></dev-skeleton>
  <dev-skeleton theme="light" width="90%" height="48px"></dev-skeleton>
</div>`.trim(),
      },
      spinner: {
        title: 'Spinner',
        description: 'Indeterminate loading indicator for unknown durations. Use inline with text (saving changes&hellip;) or centered in loading states. Smaller footprint than Progress for quick operations. Signals activity without specific progress.',
        usage: `<div style="display:flex; align-items:center; gap: 0.75rem;">
  <dev-spinner theme="light"></dev-spinner>
  <span style="color:#6f6658;">Fetching data&hellip;</span>
</div>`.trim(),
      },
      toast: {
        title: 'Toast Stack',
        description: 'Non-blocking notifications that auto-dismiss. Perfect for confirmations (saved, copied, sent), errors (network timeout), or background task updates. Stacks multiple toasts and queues them intelligently. Doesn\'t interrupt workflow like modals.',
        usage: `<dev-toast-stack id="toastStack" theme="light"></dev-toast-stack>
<div style="display:flex; gap: 0.75rem; flex-wrap: wrap;">
  <dev-button theme="light" size="sm" id="toastSuccess">Success</dev-button>
  <dev-button theme="light" size="sm" variant="secondary" id="toastInfo">Info</dev-button>
</div>
<script type="module">
  document.addEventListener('DOMContentLoaded', () => {
    const stack = document.getElementById('toastStack');
    const success = document.getElementById('toastSuccess');
    const info = document.getElementById('toastInfo');
    success?.addEventListener('click', () => stack?.dispatchEvent(new CustomEvent('queue-toast', { detail: { title: 'Saved', message: 'Settings updated', variant: 'success' }, bubbles: true })));
    info?.addEventListener('click', () => stack?.dispatchEvent(new CustomEvent('queue-toast', { detail: { title: 'Heads up', message: 'Deploy queued', variant: 'info' }, bubbles: true })));
  });
<\/script>`.trim(),
      },
      tooltip: {
        title: 'Tooltip',
        description: 'Contextual hints shown on hover or focus. Use for icon buttons (what does this do?), truncated text, or supplementary info. Keep text brief (under 10 words). Accessible via keyboard. Don\'t hide critical info in tooltips.',
        usage: `<dev-tooltip theme="light" text="Copy to clipboard" placement="right">
  <dev-button slot="trigger" theme="light" variant="secondary" size="sm">Hover me</dev-button>
</dev-tooltip>`.trim(),
      },
      popover: {
        title: 'Popover',
        description: 'Rich content overlay anchored to trigger element. Use for menus, option pickers, or content that needs more space than tooltips. Click-triggered (vs tooltip\'s hover). Great for filter panels, color pickers, or inline forms.',
        usage: `<div style="display:flex; gap: 1rem; flex-wrap: wrap;">
  <dev-button id="popoverBtn" theme="light" variant="secondary" size="sm">Open Popover</dev-button>
  <dev-popover id="myPopover" theme="light" placement="bottom">
    <p style="margin:0;">This is a popover with additional content and actions.</p>
  </dev-popover>
</div>
<script type="module">
  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('popoverBtn');
    const popover = document.getElementById('myPopover');
    if (btn && popover) {
      popover.setTrigger(btn);
      btn.addEventListener('click', () => popover.toggle());
    }
  });
<\/script>`.trim(),
      },
      'hover-card': {
        title: 'Hover Card',
        description: 'Preview card triggered by hover (with delay). Perfect for user profiles (@mentions), link previews, or item details in lists. Provides rich context without navigation. More patient than tooltips (waits before showing).',
        usage: `<div style="display:flex; gap: 0.5rem; align-items: center;">
  <span id="hoverTrigger" style="text-decoration:underline; cursor:pointer;">@username</span>
  <dev-hover-card id="userCard" theme="light" placement="right">
    <div slot="title" style="font-weight:600; margin-bottom:0.5rem;">User Profile</div>
    <p style="margin:0; font-size:0.9rem; color:#6f6658;">Full-stack developer with 5 years of experience building web applications.</p>
  </dev-hover-card>
</div>
<script type="module">
  document.addEventListener('DOMContentLoaded', () => {
    const trigger = document.getElementById('hoverTrigger');
    const card = document.getElementById('userCard');
    if (trigger && card) card.setTrigger(trigger);
  });
<\/script>`.trim(),
      },
      sheet: {
        title: 'Sheet',
        description: 'Slide-in panel from screen edges (right/left/top/bottom). Use for detail views, filters, shopping carts, or settings. Less blocking than Modal, more spacious than Popover. Mobile-friendly (especially bottom sheets). Keeps main content visible.',
        usage: `<div style="display:flex; gap: 0.75rem; flex-wrap: wrap;">
  <dev-button id="sheetBtn1" theme="light" variant="secondary" size="sm">Open Right Sheet</dev-button>
  <dev-button id="sheetBtn2" theme="light" variant="secondary" size="sm">Open Bottom Sheet</dev-button>
  <dev-sheet id="sheet1" theme="light" side="right" title="Sheet Title">
    <p style="margin:0 0 1rem 0;">This is a sheet that slides in from the right side.</p>
    <p style="margin:0;">Use sheets for secondary content, forms, or detail views.</p>
  </dev-sheet>
  <dev-sheet id="sheet2" theme="light" side="bottom" title="Bottom Sheet">
    <p style="margin:0;">This sheet slides in from the bottom.</p>
  </dev-sheet>
</div>
<script type="module">
  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('sheetBtn1')?.addEventListener('click', () => {
      document.getElementById('sheet1').open = true;
    });
    document.getElementById('sheetBtn2')?.addEventListener('click', () => {
      document.getElementById('sheet2').open = true;
    });
  });
<\/script>`.trim(),
      },
    },
  },
  'data-display': {
    title: 'Data Display',
    items: {
      accordion: {
        title: 'Accordion',
        description: 'Collapsible content sections to save vertical space. Perfect for FAQs, documentation, settings groups, or anywhere dense information needs progressive disclosure. Supports single or multiple open panels. Improves scanability and reduces overwhelming UI.',
        usage: `<dev-accordion theme="light" multiple>
  <div data-label="Setup"><p>Install the CLI and log in with your API key.</p></div>
  <div data-label="Billing"><p>Track invoices, payouts, and tax settings in one place.</p></div>
  <div data-label="Security"><p>Rotate signing keys every 24 hours with one click.</p></div>
</dev-accordion>`.trim(),
      },
      avatar: {
        title: 'Avatar',
        description: 'Visual user representation showing profile image or initials fallback. Use in headers, comments, team lists, or anywhere user identity matters. Automatically generates colored backgrounds based on name. Supports multiple sizes for different contexts.',
        usage: `<div style="display:flex; gap: 0.5rem; align-items: center; flex-wrap: wrap;">
  <dev-avatar theme="light" name="Ada Lovelace"></dev-avatar>
  <dev-avatar theme="light" name="Grace Hopper" src="https://i.pravatar.cc/64?img=1"></dev-avatar>
  <dev-avatar theme="light" name="Linus Torvalds" size="lg"></dev-avatar>
</div>`.trim(),
      },
      'avatar-group': {
        title: 'Avatar Group',
        description: 'Compact display of multiple users with overflow handling. Shows team members, collaborators, or participants without taking excessive space. Displays count when exceeding max ("+2 more"). Perfect for project cards, document collaborators, or event attendees.',
        usage: `<dev-avatar-group theme="light" max="3">
  <dev-avatar theme="light" name="Alex Kim"></dev-avatar>
  <dev-avatar theme="light" name="Morgan Lee"></dev-avatar>
  <dev-avatar theme="light" name="Jordan Smith"></dev-avatar>
  <dev-avatar theme="light" name="Taylor Shaw"></dev-avatar>
</dev-avatar-group>`.trim(),
      },
      badge: {
        title: 'Badge',
        description: 'Small status indicator for metadata and states. Use for labels (Beta, New, Pro), statuses (Active, Pending, Failed), or categories. Color-coded variants provide instant visual meaning. Compact enough for inline use within text or table cells.',
        usage: `<div style="display:flex; gap: 0.5rem; flex-wrap: wrap;">
  <dev-badge theme="light" variant="neutral">Beta</dev-badge>
  <dev-badge theme="light" variant="info">Preview</dev-badge>
  <dev-badge theme="light" variant="success">Deployed</dev-badge>
  <dev-badge theme="light" variant="warning">Limited</dev-badge>
  <dev-badge theme="light" variant="danger">Breaking</dev-badge>
</div>`.trim(),
      },
      card: {
        title: 'Card',
        description: 'Flexible content container with optional header and footer. Universal building block for dashboards, product grids, blog posts, or any grouped content. Supports elevation levels for depth. Provides consistent padding and visual boundaries.',
        usage: `<dev-card theme="light">
  <div slot="header"><strong>Card Header</strong></div>
  <div><p>Card content lives here. Keep it simple and readable.</p></div>
  <div slot="footer">Footer actions</div>
</dev-card>`.trim(),
      },
      'code-block': {
        title: 'Code Block',
        description: 'Syntax-highlighted code display with optional filename and line numbers. Essential for documentation, tutorials, API references, or blogs. Provides professional code presentation with language detection. Includes copy-to-clipboard functionality.',
        usage: `<dev-code-block theme="light" language="typescript" filename="example.ts">
const greet = (name: string) => {
  return 'Hello, ' + name + '!';
};
</dev-code-block>`.trim(),
      },
      'empty-state': {
        title: 'Empty State',
        description: 'Friendly placeholder for empty lists, searches, or sections. Guides users to first action instead of showing blank space. Reduces confusion and abandonment. Include clear CTAs to help users get started. Better UX than "No results found".',
        usage: `<dev-empty-state theme="light" title="No monitors yet" description="Create your first check to keep uptime in sight." icon="⏱">
  <dev-button slot="actions" theme="light">Create monitor</dev-button>
  <dev-button slot="actions" theme="light" variant="secondary">View docs</dev-button>
</dev-empty-state>`.trim(),
      },
      table: {
        title: 'Table',
        description: 'Simple data table with optional sorting. Use for small-to-medium datasets (under 100 rows) with basic display needs. Handles empty and loading states gracefully. For advanced features (filtering, pagination), use DataTable instead.',
        usage: `<dev-table
  theme="light"
  columns='[{"key":"name","label":"Name","sortable":true},{"key":"role","label":"Role"},{"key":"status","label":"Status","sortable":true}]'
  rows='[{"name":"api.gateway","role":"Service","status":"Healthy"},{"name":"billing.worker","role":"Worker","status":"Degraded"},{"name":"docs","role":"Static","status":"Healthy"}]'>
</dev-table>`.trim(),
      },
      tag: {
        title: 'Tag',
        description: 'Interactive labels for categories, filters, or selections. Use solid variant for static labels (keywords, topics). Enable filter mode for toggleable filters (search refinement). Add dismissible for removable selections (applied filters, email chips).',
        usage: `<div style="display:flex; gap: 0.5rem; flex-wrap: wrap;">
  <dev-tag theme="light">Runtime</dev-tag>
  <dev-tag theme="light" variant="outline" filter selected>Serverless</dev-tag>
  <dev-tag theme="light" dismissible>Clear</dev-tag>
</div>`.trim(),
      },
      'aspect-ratio': {
        title: 'Aspect Ratio',
        description: 'Forces content to maintain specific width:height ratio. Essential for responsive images, video embeds, or placeholder content that must preserve proportions. Prevents layout shift during load. Common ratios: 16:9 (video), 4:3 (photos), 1:1 (avatars).',
        usage: `<div style="display:grid; gap: 1rem; max-width: 600px;">
  <dev-aspect-ratio theme="light" ratio="16/9">
    <div style="width:100%; height:100%; background: linear-gradient(135deg, #2e7d6e 0%, #276a5e 100%); display:flex; align-items:center; justify-content:center; color:white;">
      16:9 Aspect Ratio
    </div>
  </dev-aspect-ratio>
  <dev-aspect-ratio theme="light" ratio="4/3">
    <div style="width:100%; height:100%; background: linear-gradient(135deg, #6f6658 0%, #4a433a 100%); display:flex; align-items:center; justify-content:center; color:white;">
      4:3 Aspect Ratio
    </div>
  </dev-aspect-ratio>
</div>`.trim(),
      },
      carousel: {
        title: 'Carousel',
        description: 'Horizontal content slider with navigation controls and indicators. Use for image galleries, testimonials, feature showcases, or product views. Supports auto-play, looping, and swipe gestures. Caution: can reduce accessibility and engagement if overused.',
        usage: `<div style="max-width: 600px;">
  <dev-carousel theme="light" show-indicators show-controls loop>
    <div style="width:100%; height:300px; background: linear-gradient(135deg, #2e7d6e 0%, #276a5e 100%); display:flex; align-items:center; justify-content:center; color:white; font-size:2rem; font-weight:600;">
      Slide 1
    </div>
    <div style="width:100%; height:300px; background: linear-gradient(135deg, #6f6658 0%, #4a433a 100%); display:flex; align-items:center; justify-content:center; color:white; font-size:2rem; font-weight:600;">
      Slide 2
    </div>
    <div style="width:100%; height:300px; background: linear-gradient(135deg, #084CCF 0%, #0639a1 100%); display:flex; align-items:center; justify-content:center; color:white; font-size:2rem; font-weight:600;">
      Slide 3
    </div>
      </dev-carousel>
</div>`.trim(),
      },
      calendar: {
        title: 'Calendar',
        description: 'Standalone month grid for date selection without input field. Use when building custom date pickers or scheduling interfaces. Supports same modes as DatePicker (single/multiple/range). More flexible than DatePicker but requires custom UI integration.',
        usage: `<div style="max-width: 420px;">
  <dev-calendar theme="light" mode="range" month="2024-08" selected='["2024-08-05","2024-08-08"]'></dev-calendar>
</div>
<script type="module">
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('dev-calendar')?.addEventListener('date-select', (e) => {
      console.log('Selected', e.detail);
    });
  });
<\/script>`.trim(),
      },
      chart: {
        title: 'Chart',
        description: 'Simple SVG charts for basic data visualization. Use for dashboards, reports, or analytics views. Supports line (trends), bar (comparisons), and area (volumes) types. Lightweight alternative to heavy charting libraries for simple use cases.',
        usage: `<dev-chart
  theme="light"
  type="area"
  data='[{"label":"Mon","value":12},{"label":"Tue","value":18},{"label":"Wed","value":9},{"label":"Thu","value":22},{"label":"Fri","value":16}]'>
</dev-chart>`.trim(),
      },
      'data-table': {
        title: 'Data Table',
        description: 'Full-featured table with built-in filtering, sorting, and pagination. Use for large datasets (100+ rows), admin panels, or data-heavy applications. More powerful than Table component. Handles performance and UX concerns for big data automatically.',
        usage: `<dev-data-table
  theme="light"
  page-size="5"
  columns='[{"key":"service","label":"Service","sortable":true},{"key":"region","label":"Region"},{"key":"status","label":"Status","sortable":true}]'
  rows='[
    {"service":"api.gateway","region":"us-east","status":"healthy"},
    {"service":"billing","region":"us-east","status":"degraded"},
    {"service":"auth","region":"eu-west","status":"healthy"},
    {"service":"jobs","region":"us-west","status":"healthy"},
    {"service":"metrics","region":"eu-west","status":"maintenance"},
    {"service":"docs","region":"us-east","status":"healthy"}
  ]'>
</dev-data-table>`.trim(),
      },
    },
  },
  layout: {
    title: 'Layout',
    items: {
      'card-layout': {
        title: 'Card Layout',
        description: 'Auto-responsive grid for card collections. Automatically adjusts columns based on viewport width. Use for blog previews, product grids, feature showcases, or any card-based content. Optional masonry mode for Pinterest-style layouts with varying heights.',
        usage: `<dev-card-layout theme="light">
  <dev-card theme="light"><p>Card A</p></dev-card>
  <dev-card theme="light"><p>Card B</p></dev-card>
  <dev-card theme="light"><p>Card C</p></dev-card>
</dev-card-layout>`.trim(),
      },
      cluster: {
        title: 'Cluster',
        description: 'Horizontal layout that wraps inline elements with consistent spacing. Perfect for button groups, tags, filters, or badges that should flow naturally. Automatically wraps to multiple rows when space is constrained. Simpler than Grid for linear content.',
        usage: `<dev-cluster theme="light" gap="0.75rem">
  <dev-button theme="light" size="sm">Save</dev-button>
  <dev-button theme="light" variant="secondary" size="sm">Cancel</dev-button>
  <dev-button theme="light" variant="ghost" size="sm">Help</dev-button>
</dev-cluster>`.trim(),
      },
      grid: {
        title: 'Grid',
        description: 'Responsive CSS grid that auto-fills columns based on minimum width. More flexible than CardLayout with customizable column behavior. Use for dashboard tiles, feature grids, or any equal-width content. Automatically adapts column count to available space.',
        usage: `<dev-grid theme="light" gap="1rem" min="180px">
  <dev-card theme="light"><p>Tile A</p></dev-card>
  <dev-card theme="light"><p>Tile B</p></dev-card>
  <dev-card theme="light"><p>Tile C</p></dev-card>
  <dev-card theme="light"><p>Tile D</p></dev-card>
</dev-grid>`.trim(),
      },
      'page-section': {
        title: 'Page Section',
        description: 'Full-width section with centered content container. Provides consistent max-width and padding for marketing pages, documentation, or content sites. Creates visual rhythm and prevents line-length issues. Standard building block for multi-section pages.',
        usage: `<dev-page-section theme="light">
  <h2 style="margin:0;">Deployments</h2>
  <p style="margin:0;">Ship production ready releases with review gates.</p>
</dev-page-section>`.trim(),
      },
      sidebar: {
        title: 'Sidebar',
        description: 'Application layout with persistent side navigation and main content area. Essential for dashboards, admin panels, documentation sites, or settings pages. Supports collapse/expand for mobile. Maintains scroll positions independently for nav and content.',
        usage: `<dev-sidebar theme="light">
  <a slot="nav" data-active="true" href="#overview">Overview</a>
  <a slot="nav" href="#usage">Usage</a>
  <a slot="nav" href="#settings">Settings</a>
  <dev-card theme="light"><p>Page content lives here.</p></dev-card>
</dev-sidebar>`.trim(),
      },
      spacer: {
        title: 'Spacer',
        description: 'Empty vertical space component for precise spacing control. Use when layout components (Stack, Grid) don\'t provide enough control. Helpful for one-off spacing adjustments or maintaining design system spacing between disparate components.',
        usage: `<div>
  <dev-card theme="light"><p>Block above spacer</p></dev-card>
  <dev-spacer theme="light" size="24px"></dev-spacer>
  <dev-card theme="light"><p>Block below spacer</p></dev-card>
</div>`.trim(),
      },
      split: {
        title: 'Split',
        description: 'Two-column layout with customizable width ratio. Perfect for content+sidebar, image+text, or form+preview layouts. Ratio is adjustable (1fr 1fr for equal, 2fr 1fr for 2:1, etc). Stacks vertically on mobile for responsive behavior.',
        usage: `<dev-split theme="light" ratio="2fr 1fr">
  <dev-card theme="light"><p>Primary content area.</p></dev-card>
  <dev-card theme="light"><p>Side content.</p></dev-card>
</dev-split>`.trim(),
      },
      stack: {
        title: 'Stack',
        description: 'Vertical layout with consistent spacing between children. Most common layout primitive for forms, card content, or any vertically stacked elements. Controls gap and horizontal alignment. Preferred over manual margins for maintainable spacing.',
        usage: `<dev-stack theme="light" gap="1rem" align="start">
  <dev-button theme="light" variant="primary">Primary</dev-button>
  <dev-button theme="light" variant="secondary">Secondary</dev-button>
  <dev-button theme="light" variant="ghost">Ghost</dev-button>
</dev-stack>`.trim(),
      },
      'sticky-footer': {
        title: 'Sticky Footer',
        description: 'Fixed bottom bar that remains visible while scrolling. Use for persistent CTAs (chat support, cookie consent), form actions, or mobile navigation. Ensures important actions are always accessible. Consider impact on mobile viewports.',
        usage: `<dev-sticky-footer theme="light">
  <span>Need a hand? Chat with support.</span>
  <div slot="actions">
    <dev-button theme="light" variant="secondary" size="sm">Later</dev-button>
    <dev-button theme="light" size="sm">Contact</dev-button>
  </div>
</dev-sticky-footer>`.trim(),
      },
      'scroll-area': {
        title: 'Scroll Area',
        description: 'Container with styled scrollbars and max-height/width constraints. Use for logs, code output, chat histories, or any content that may overflow. Provides consistent cross-browser scrollbar styling. Prevents layout breaking from oversized content.',
        usage: `<div style="max-width: 500px;">
  <dev-scroll-area theme="light" max-height="200px" orientation="vertical">
    <div style="padding: 1rem;">
      <h3 style="margin:0 0 0.75rem 0;">Scrollable Content</h3>
      <p style="margin:0 0 0.5rem 0;">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
      <p style="margin:0 0 0.5rem 0;">Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      <p style="margin:0 0 0.5rem 0;">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
      <p style="margin:0;">Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
    </div>
  </dev-scroll-area>
</div>`.trim(),
      },
      command: {
        title: 'Command',
        description: 'Keyboard-first command palette (Cmd/Ctrl+K) for power users. Inspired by VS Code, Slack, Linear. Enables fast navigation and actions without mouse. Perfect for developer tools, productivity apps, or complex dashboards. Supports fuzzy search and keyboard shortcuts.',
        usage: `<div>
  <dev-button id="cmdBtn" theme="light" variant="secondary" size="sm">Open Command Palette</dev-button>
  <dev-command id="cmdPalette" theme="light" placeholder="Type a command&hellip;">
    <div data-command-item data-id="new" data-label="Create new file" data-icon="📄" data-group="File" data-shortcut="Cmd+N"></div>
    <div data-command-item data-id="save" data-label="Save file" data-icon="💾" data-group="File" data-shortcut="Cmd+S"></div>
    <div data-command-item data-id="search" data-label="Search files" data-icon="🔍" data-group="Edit" data-shortcut="Cmd+P"></div>
    <div data-command-item data-id="settings" data-label="Open settings" data-icon="⚙️" data-group="View"></div>
  </dev-command>
</div>
<script type="module">
  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('cmdBtn')?.addEventListener('click', () => {
      document.getElementById('cmdPalette').open = true;
    });
  });
<\/script>`.trim(),
      },
      'context-menu': {
        title: 'Context Menu',
        description: 'Right-click contextual actions menu. Provides native-feeling interactions for file managers, kanban boards, or content editors. Shows relevant actions based on selected item. Includes keyboard shortcuts display for discoverability.',
        usage: `<div>
  <div id="contextTarget" style="padding: 2rem; border: 2px dashed #2e7d6e; border-radius: 0.5rem; text-align: center; cursor: default;">
    Right-click me to open context menu
  </div>
  <dev-context-menu id="ctxMenu" theme="light"></dev-context-menu>
</div>
<script type="module">
  document.addEventListener('DOMContentLoaded', () => {
    const menu = document.getElementById('ctxMenu');
    const target = document.getElementById('contextTarget');
    if (menu && target) {
      menu.setTrigger(target);
      menu.setItems([
        { label: 'Copy', icon: '📋', shortcut: 'Cmd+C' },
        { label: 'Cut', icon: '✂️', shortcut: 'Cmd+X' },
        { label: 'Paste', icon: '📄', shortcut: 'Cmd+V' },
        { separator: true },
        { label: 'Delete', icon: '🗑️', shortcut: 'Del' },
      ]);
    }
  });
<\/script>`.trim(),
      },
      resizable: {
        title: 'Resizable',
        description: 'Draggable split pane with user-adjustable sizing. Essential for code editors, file browsers, or any interface where users want control over panel widths. Persists sizes to localStorage. Respects min/max constraints. Horizontal or vertical orientation.',
        usage: `<div style="height: 400px; border: 1px solid #ddd; border-radius: 0.5rem; overflow: hidden;">
  <dev-resizable theme="light" size="300" min-size="150" max-size="500" orientation="horizontal">
    <div slot="panel" style="padding: 1rem; background: #f5f1ea; height: 100%;">
      <h3 style="margin: 0 0 0.5rem 0;">Resizable Panel</h3>
      <p style="margin: 0; font-size: 0.875rem; color: #6f6658;">Drag the handle to resize this panel. Min: 150px, Max: 500px.</p>
    </div>
    <div style="padding: 1rem; height: 100%;">
      <h3 style="margin: 0 0 0.5rem 0;">Main Content</h3>
      <p style="margin: 0; font-size: 0.875rem;">This area expands as you resize the left panel.</p>
    </div>
  </dev-resizable>
</div>`.trim(),
      },
      item: {
        title: 'Item',
        description: 'Flexible list item with icon, label, description, and trailing content. Building block for settings lists, preference panels, or feature toggles. Supports selected and disabled states. Use for structured lists with consistent formatting.',
        usage: `<div style="display:grid; gap: 0.5rem; max-width: 400px;">
  <dev-item theme="light" label="Email Notifications" description="Receive updates via email" icon="📧"></dev-item>
  <dev-item theme="light" label="Push Notifications" description="Get alerts on your device" icon="🔔" selected></dev-item>
  <dev-item theme="light" label="SMS Notifications" description="Text message alerts" icon="💬" disabled></dev-item>
  <dev-item theme="light" label="Digest Mode" description="Weekly summary of activity" icon="📊">
    <span slot="trailing" style="font-size: 0.75rem; color: #2e7d6e; font-weight: 600;">NEW</span>
  </dev-item>
</div>`.trim(),
      },
    },
  },
};

export const componentDomains = [
  { key: 'forms', title: 'Forms' },
  { key: 'navigation', title: 'Navigation' },
  { key: 'feedback', title: 'Feedback' },
  { key: 'data-display', title: 'Data Display' },
  { key: 'layout', title: 'Layout' },
];

export const componentLookup: { [key: string]: ComponentCatalogItem; } = Object.fromEntries(
  componentDomains.flatMap((domain) => Object.entries(componentCatalog[domain.key].items))
);

export const patterns = {
  heroProof: {
    title: 'Hero with proof',
    description: 'Landing page hero showcasing product value with code examples. Left side: headline, subtext, CTA buttons, and social proof. Right side: tabbed code snippets proving ease of use. Perfect for developer tools, APIs, or technical products where "show, don\'t tell" matters.',
    usage: `<dev-page-section>
  <dev-split gap="3rem" ratio="1.1fr 0.9fr">
    <dev-stack gap="1.25rem">
      <dev-badge theme="light" variant="accent">Open source</dev-badge>
      <h1 style="margin:0;">Ship developer tools without design debt.</h1>
      <p style="margin:0;color:var(--text-secondary);">
        Native web components, sensible defaults, and intentional spacing.
      </p>
      <dev-cluster gap="0.75rem">
        <dev-button theme="light" variant="primary">Start free</dev-button>
        <dev-button theme="light" variant="secondary">View docs</dev-button>
      </dev-cluster>
      <dev-cluster gap="0.5rem" align="center">
        <dev-avatar theme="light" initials="FH"></dev-avatar>
        <span style="color:var(--text-secondary);">Loved by fast-moving teams</span>
      </dev-cluster>
    </dev-stack>
    <dev-card theme="light" padding="6">
      <dev-tabs theme="light">
        <div data-label="API">
          <dev-code-block theme="light" language="typescript" filename="client.ts">
import { Client } from '@modern-dev/sdk'
const client = new Client({ apiKey: 'sk_live_&hellip;' })
await client.deploy({ project: 'docs-site' })
          </dev-code-block>
        </div>
        <div data-label="CLI">
          <dev-code-block theme="light" language="bash" filename="deploy.sh">
modern-dev deploy --project docs-site --watch
          </dev-code-block>
        </div>
      </dev-tabs>
    </dev-card>
  </dev-split>
</dev-page-section>`.trim(),
  },
  featureGrid: {
    title: 'Feature grid',
    description: 'Responsive grid showcasing 3+ product features or benefits. Each card contains icon/title/description. Auto-adapts columns on mobile. Use for "Why choose us" sections, feature highlights, or value propositions. Common on SaaS landing pages and product marketing sites.',
    usage: `<dev-page-section>
  <dev-stack gap="1.5rem" align="start">
    <div>
      <p style="margin:0;color:var(--text-secondary);">Why it works</p>
      <h2 style="margin:0;">Clean primitives for serious UIs</h2>
    </div>
    <dev-grid gap="1.5rem" min="260px">
      <dev-card theme="light">
        <h3 slot="header">Flat and fast</h3>
        <p>No shadows by default, just crisp borders and type.</p>
      </dev-card>
      <dev-card theme="light">
        <h3 slot="header">Code-first</h3>
        <p>Shadow DOM encapsulation that respects your data.</p>
      </dev-card>
      <dev-card theme="light">
        <h3 slot="header">Theme aware</h3>
        <p>Flip <code>theme="dark"</code> and keep the accent consistent.</p>
      </dev-card>
    </dev-grid>
  </dev-stack>
</dev-page-section>`.trim(),
  },
  dashboardShell: {
    title: 'Sidebar dashboard',
    description: 'Complete dashboard layout with left navigation, top toolbar with actions, and data table card. Foundation for admin panels, analytics dashboards, or application interiors. Combines Sidebar, Toolbar, and Table components into production-ready structure.',
    usage: `<dev-sidebar theme="light">
  <a slot="nav" data-active="true" href="#overview">Overview</a>
  <a slot="nav" href="#usage">Usage</a>
  <a slot="nav" href="#settings">Settings</a>

  <dev-stack gap="1.5rem">
    <dev-toolbar theme="light">
      <span slot="title">Deployments</span>
      <dev-cluster slot="actions">
        <dev-button theme="light" size="sm">New deploy</dev-button>
        <dev-button theme="light" variant="secondary" size="sm">Docs</dev-button>
      </dev-cluster>
    </dev-toolbar>

    <dev-card theme="light" padding="6">
      <dev-table theme="light">
        <table>
          <thead>
            <tr>
              <th>Release</th>
              <th>Status</th>
              <th>Elapsed</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>v1.4.2</td>
              <td><dev-badge theme="light" variant="success">Healthy</dev-badge></td>
              <td>3m 24s</td>
            </tr>
            <tr>
              <td>v1.4.1</td>
              <td><dev-badge theme="light" variant="warning">Degraded</dev-badge></td>
              <td>6m 02s</td>
            </tr>
          </tbody>
        </table>
      </dev-table>
    </dev-card>
  </dev-stack>
</dev-sidebar>`.trim(),
  },
  docsWithCode: {
    title: 'Docs + code tabs',
    description: 'Documentation pattern with tabbed interface: Guide tab for instructions, Code tab for implementation. Keeps context and examples together without overwhelming users. Essential for API documentation, SDK guides, or technical tutorials where users toggle between theory and practice.',
    usage: `<dev-page-section>
  <dev-card theme="light" padding="6">
    <dev-tabs theme="light" selected-index="0">
      <div data-label="Guide">
        <dev-stack gap="0.75rem">
          <h3 style="margin:0;">Deploy pipeline</h3>
          <p style="margin:0;">Push to main triggers preview deploys with rollback guards.</p>
          <dev-alert theme="light" variant="info">Ship weekly; keep deploys under 10 minutes.</dev-alert>
        </dev-stack>
      </div>
      <div data-label="Code">
        <dev-code-block theme="light" language="yaml" filename=".modern-dev.yml">
deploy:
  env: production
  commands:
    - npm ci
    - npm run build
    - npm run check
        </dev-code-block>
      </div>
    </dev-tabs>
  </dev-card>
</dev-page-section>`.trim(),
  },
  emptyRecovery: {
    title: 'Empty state with actions',
    description: 'User-friendly empty state card guiding next steps. Includes icon, descriptive text, and action buttons (create resource + view docs). Use instead of blank tables or lists. Reduces confusion and drives engagement. Common in dashboards, project lists, or settings where users start with zero data.',
    usage: `<dev-card theme="light" padding="6">
  <dev-empty-state theme="light" title="No monitors yet" description="Create your first check to keep uptime in sight." icon="⏱">
    <dev-button slot="actions" theme="light">Create monitor</dev-button>
    <dev-button slot="actions" theme="light" variant="secondary">View docs</dev-button>
  </dev-empty-state>
</dev-card>`.trim(),
  },
  headerNav: {
    title: 'Header / Navbar',
    description: 'Website header with logo/brand on left, navigation links in center, and CTA button on right. Standard layout for marketing sites, landing pages, or web apps. Responsive-ready pattern that typically sticks to top on scroll. Pair with footer for complete page frame.',
    usage: `<dev-page-section>
  <dev-toolbar theme="light">
    <div slot="title" style="display:flex; align-items:center; gap:0.5rem;">
      <dev-badge theme="light" variant="accent">MD</dev-badge>
      <strong>Modern Developer</strong>
    </div>
    <dev-cluster slot="actions" gap="1rem" align="center">
      <a href="#product">Product</a>
      <a href="#pricing">Pricing</a>
      <a href="#docs">Docs</a>
      <dev-button theme="light" size="sm">Get started</dev-button>
    </dev-cluster>
  </dev-toolbar>
</dev-page-section>`.trim(),
  },
  footer: {
    title: 'Footer',
    description: 'Site footer with brand info, link columns (Product, Company, Legal), and copyright. Auto-responsive grid adapts columns on mobile. Place at bottom of every page for consistent navigation and legal compliance. Essential for professional websites and web applications.',
    usage: `<dev-page-section>
  <dev-grid gap="1.5rem" min="220px">
    <div>
      <strong>Modern Developer</strong>
      <p style="color:var(--text-secondary);">Design-first web components for product teams.</p>
    </div>
    <div>
      <p style="margin:0 0 0.5rem 0; color:var(--text-secondary);">Product</p>
      <ul style="padding:0; margin:0; list-style:none; display:grid; gap:0.35rem;">
        <li><a href="#">Features</a></li>
        <li><a href="#">Changelog</a></li>
        <li><a href="#">Roadmap</a></li>
      </ul>
    </div>
    <div>
      <p style="margin:0 0 0.5rem 0; color:var(--text-secondary);">Company</p>
      <ul style="padding:0; margin:0; list-style:none; display:grid; gap:0.35rem;">
        <li><a href="#">About</a></li>
        <li><a href="#">Blog</a></li>
        <li><a href="#">Careers</a></li>
      </ul>
    </div>
    <div>
      <p style="margin:0 0 0.5rem 0; color:var(--text-secondary);">Legal</p>
      <ul style="padding:0; margin:0; list-style:none; display:grid; gap:0.35rem;">
        <li><a href="#">Privacy</a></li>
        <li><a href="#">Terms</a></li>
        <li><a href="#">Security</a></li>
      </ul>
    </div>
  </dev-grid>
  <dev-separator style="margin:1.5rem 0;"></dev-separator>
  <p style="margin:0; color:var(--text-secondary);">© 2024 Modern Developer. All rights reserved.</p>
</dev-page-section>`.trim(),
  },
  statsBand: {
    title: 'Stats section',
    description: 'Grid of impressive metrics (deploys/month, uptime, user count) in card format. Builds trust and credibility through social proof. Common on landing pages below hero or in "About" sections. Use real numbers if possible - inflated metrics hurt credibility.',
    usage: `<dev-page-section>
  <dev-grid gap="1rem" min="200px">
    <dev-card theme="light" padding="4">
      <p style="margin:0; color:var(--text-secondary);">Deploys / month</p>
      <h2 style="margin:0;">48k</h2>
    </dev-card>
    <dev-card theme="light" padding="4">
      <p style="margin:0; color:var(--text-secondary);">Avg latency</p>
      <h2 style="margin:0;">164 ms</h2>
    </dev-card>
    <dev-card theme="light" padding="4">
      <p style="margin:0; color:var(--text-secondary);">Uptime</p>
      <h2 style="margin:0;">99.99%</h2>
    </dev-card>
    <dev-card theme="light" padding="4">
      <p style="margin:0; color:var(--text-secondary);">Teams</p>
      <h2 style="margin:0;">1,240+</h2>
    </dev-card>
  </dev-grid>
</dev-page-section>`.trim(),
  },
  testimonials: {
    title: 'Testimonials',
    description: 'Customer testimonial cards with quote, avatar, name, and role/company. Powerful social proof for landing pages or pricing pages. Shows real users, not stock photos. Place near CTAs to boost conversions. Keep quotes specific and authentic - avoid generic praise.',
    usage: `<dev-page-section>
  <dev-stack gap="1.5rem">
    <div>
      <p style="margin:0;color:var(--text-secondary);">Trusted by builders</p>
      <h2 style="margin:0;">Loved by fast-moving teams</h2>
    </div>
    <dev-grid gap="1.25rem" min="260px">
      <dev-card theme="light" padding="5">
        <p style="margin:0 0 1rem 0;">“We rebuilt our dashboard in a week with these primitives.”</p>
        <dev-cluster align="center" gap="0.75rem">
          <dev-avatar theme="light" name="Alex Kim"></dev-avatar>
          <dev-stack gap="0.15rem">
            <strong>Alex Kim</strong>
            <span style="color:var(--text-secondary);">CTO, Relay</span>
          </dev-stack>
        </dev-cluster>
      </dev-card>
      <dev-card theme="light" padding="5">
        <p style="margin:0 0 1rem 0;">“Shadow DOM defaults that stay fast and predictable.”</p>
        <dev-cluster align="center" gap="0.75rem">
          <dev-avatar theme="light" name="Morgan Lee"></dev-avatar>
          <dev-stack gap="0.15rem">
            <strong>Morgan Lee</strong>
            <span style="color:var(--text-secondary);">VP Eng, Edgebit</span>
          </dev-stack>
        </dev-cluster>
      </dev-card>
    </dev-grid>
  </dev-stack>
</dev-page-section>`.trim(),
  },
  pricing: {
    title: 'Pricing section',
    description: 'Standard 3-tier pricing layout (Starter/Growth/Enterprise) with features and CTAs. Middle tier typically highlighted as "most popular." Use for SaaS products, subscription services, or tiered offerings. Keep feature lists scannable - users compare vertically.',
    usage: `<dev-page-section>
  <dev-stack gap="1.5rem">
    <div>
      <p style="margin:0; color:var(--text-secondary);">Simple pricing</p>
      <h2 style="margin:0;">Pick your track</h2>
    </div>
    <dev-grid gap="1.25rem" min="260px">
      <dev-card theme="light" padding="6">
        <h3 slot="header">Starter</h3>
        <p style="margin:0;">$19/mo</p>
        <ul>
          <li>1 project</li>
          <li>Community support</li>
        </ul>
        <dev-button theme="light" variant="secondary">Choose Starter</dev-button>
      </dev-card>
      <dev-card theme="light" padding="6">
        <h3 slot="header">Growth</h3>
        <p style="margin:0;">$49/mo</p>
        <ul>
          <li>Unlimited projects</li>
          <li>Priority support</li>
          <li>Audit logging</li>
        </ul>
        <dev-button theme="light">Choose Growth</dev-button>
      </dev-card>
      <dev-card theme="light" padding="6">
        <h3 slot="header">Enterprise</h3>
        <p style="margin:0;">Let’s talk</p>
        <ul>
          <li>SSO/SAML</li>
          <li>VPC peering</li>
          <li>Dedicated support</li>
        </ul>
        <dev-button theme="light" variant="secondary">Contact sales</dev-button>
      </dev-card>
    </dev-grid>
  </dev-stack>
</dev-page-section>`.trim(),
  },
  faq: {
    title: 'FAQ section',
    description: 'Frequently asked questions using accordion for space efficiency. Addresses objections, reduces support load, and improves conversions. Place after pricing or near bottom of landing pages. Start with most common/important questions. Keep answers concise with links to docs for details.',
    usage: `<dev-page-section>
  <dev-stack gap="1rem">
    <div>
      <p style="margin:0; color:var(--text-secondary);">Answers</p>
      <h2 style="margin:0;">Frequently asked questions</h2>
    </div>
    <dev-accordion theme="light" multiple>
      <div data-label="Is there a free tier?"><p>Yes, up to 3 projects and 10k events/month.</p></div>
      <div data-label="Do you support SSO?"><p>Growth and Enterprise plans include SSO and SCIM.</p></div>
      <div data-label="Can I self-host?"><p>Enterprise customers can self-host; contact sales.</p></div>
    </dev-accordion>
  </dev-stack>
</dev-page-section>`.trim(),
  },
  logoCloud: {
    title: 'Logo cloud',
    description: 'Horizontal display of customer/partner company names or logos. Builds credibility through brand association. Place below hero section with "Trusted by" heading. Use actual customer names if logos aren\'t available. Effective social proof for B2B products.',
    usage: `<dev-page-section>
  <dev-stack gap="1rem" align="start">
    <p style="margin:0; color:var(--text-secondary);">Trusted by teams shipping fast</p>
    <dev-cluster gap="1.5rem" wrap>
      <dev-badge theme="light" variant="neutral">Protocol</dev-badge>
      <dev-badge theme="light" variant="neutral">Helix</dev-badge>
      <dev-badge theme="light" variant="neutral">Northwind</dev-badge>
      <dev-badge theme="light" variant="neutral">Lumen</dev-badge>
    </dev-cluster>
  </dev-stack>
</dev-page-section>`.trim(),
  },
  teamSection: {
    title: 'Team section',
    description: 'Meet the team grid with avatars, names, and roles. Humanizes the company and builds trust. Essential for "About" pages, especially for startups or small companies. Consider linking to LinkedIn profiles. Shows you\'re real people, not just a product.',
    usage: `<dev-page-section>
  <dev-stack gap="1.25rem">
    <div>
      <p style="margin:0; color:var(--text-secondary);">People behind the product</p>
      <h2 style="margin:0;">Meet the team</h2>
    </div>
    <dev-grid gap="1.25rem" min="220px">
      <dev-card theme="light" padding="5">
        <dev-avatar theme="light" name="Ava Patel" size="lg"></dev-avatar>
        <h3 style="margin:0.75rem 0 0 0;">Ava Patel</h3>
        <p style="margin:0; color:var(--text-secondary);">CEO</p>
      </dev-card>
      <dev-card theme="light" padding="5">
        <dev-avatar theme="light" name="Riley Chen" size="lg"></dev-avatar>
        <h3 style="margin:0.75rem 0 0 0;">Riley Chen</h3>
        <p style="margin:0; color:var(--text-secondary);">CTO</p>
      </dev-card>
      <dev-card theme="light" padding="5">
        <dev-avatar theme="light" name="Samira Lee" size="lg"></dev-avatar>
        <h3 style="margin:0.75rem 0 0 0;">Samira Lee</h3>
        <p style="margin:0; color:var(--text-secondary);">Head of Design</p>
      </dev-card>
    </dev-grid>
  </dev-stack>
</dev-page-section>`.trim(),
  },
  contactSection: {
    title: 'Contact section',
    description: 'Two-column contact layout: form on left (name, email, message), contact details on right (address, phone, email). Standard for "Contact Us" pages. Keep form simple - more fields = lower completion rates. Include multiple contact methods for user preference.',
    usage: `<dev-page-section>
  <dev-grid gap="1.5rem" min="300px">
    <dev-card theme="light" padding="6">
      <h3 slot="header">Contact us</h3>
      <dev-stack gap="1rem">
        <dev-input theme="light" label="Name" placeholder="Your name"></dev-input>
        <dev-input theme="light" label="Email" type="email" placeholder="you@example.com"></dev-input>
        <dev-textarea theme="light" label="Message" rows="4" placeholder="How can we help?"></dev-textarea>
        <dev-button theme="light">Send message</dev-button>
      </dev-stack>
    </dev-card>
    <dev-card theme="light" padding="6">
      <h3 slot="header">Visit or call</h3>
      <p style="margin:0 0 0.5rem 0;">123 Market St, Suite 400</p>
      <p style="margin:0 0 0.5rem 0;">San Francisco, CA</p>
      <p style="margin:0;">support@moderndev.dev</p>
      <p style="margin:0;">(415) 555-0123</p>
    </dev-card>
  </dev-grid>
</dev-page-section>`.trim(),
  },
  blogPreview: {
    title: 'Blog preview',
    description: 'Grid of latest blog post cards with category badge, title, and excerpt. Common on homepages to showcase content. Drives traffic to blog and demonstrates thought leadership. Link "View all posts" to full blog. Keep titles compelling and excerpts concise.',
    usage: `<dev-page-section>
  <dev-stack gap="1.25rem">
    <div>
      <p style="margin:0; color:var(--text-secondary);">From the blog</p>
      <h2 style="margin:0;">Latest posts</h2>
    </div>
    <dev-grid gap="1.25rem" min="260px">
      <dev-card theme="light" padding="5">
        <dev-badge theme="light" variant="neutral">Changelog</dev-badge>
        <h3 style="margin:0.75rem 0 0 0;">November updates</h3>
        <p style="margin:0; color:var(--text-secondary);">New components, faster builds, and better docs navigation.</p>
      </dev-card>
      <dev-card theme="light" padding="5">
        <dev-badge theme="light" variant="neutral">Design</dev-badge>
        <h3 style="margin:0.75rem 0 0 0;">Anti-bootstrap spacing</h3>
        <p style="margin:0; color:var(--text-secondary);">How we keep surfaces flat while staying expressive.</p>
      </dev-card>
      <dev-card theme="light" padding="5">
        <dev-badge theme="light" variant="neutral">Guides</dev-badge>
        <h3 style="margin:0.75rem 0 0 0;">Shadow DOM patterns</h3>
        <p style="margin:0; color:var(--text-secondary);">Best practices for theme propagation and focus management.</p>
      </dev-card>
    </dev-grid>
  </dev-stack>
</dev-page-section>`.trim(),
  },
  authLogin: {
    title: 'Auth – Login',
    description: 'Centered login form with email and password fields. Minimal distraction design focuses user on authentication. Place "Forgot password?" link near password field. Add "Create account" link for new users. Keep centered and constrained width (max 420px) for visual focus.',
    usage: `<dev-page-section>
  <dev-stack gap="1rem" align="center">
    <dev-card theme="light" padding="6" style="max-width:420px; width:100%;">
      <h2 slot="header" style="margin:0;">Log in</h2>
      <dev-stack gap="0.75rem">
        <dev-input theme="light" label="Email" type="email" placeholder="you@example.com"></dev-input>
        <dev-input theme="light" label="Password" type="password" placeholder="••••••••"></dev-input>
        <dev-button theme="light">Sign in</dev-button>
      </dev-stack>
    </dev-card>
  </dev-stack>
</dev-page-section>`.trim(),
  },
  authRegister: {
    title: 'Auth – Register',
    description: 'Centered signup form with name, email, and password. Minimal fields maximize completion rates - collect more info later. Add password requirements hint below field. Include "Already have account?" link to login. Consider social auth options to reduce friction.',
    usage: `<dev-page-section>
  <dev-stack gap="1rem" align="center">
    <dev-card theme="light" padding="6" style="max-width:440px; width:100%;">
      <h2 slot="header" style="margin:0;">Create account</h2>
      <dev-stack gap="0.75rem">
        <dev-input theme="light" label="Name" placeholder="Your name"></dev-input>
        <dev-input theme="light" label="Email" type="email" placeholder="you@example.com"></dev-input>
        <dev-input theme="light" label="Password" type="password" placeholder="••••••••"></dev-input>
        <dev-button theme="light">Create account</dev-button>
      </dev-stack>
    </dev-card>
  </dev-stack>
</dev-page-section>`.trim(),
  },
  authForgot: {
    title: 'Auth – Forgot password',
    description: 'Simple password reset form with just email field. Sends reset link to user. Keep minimal - single purpose reduces confusion. Add helpful copy explaining what happens next. Include "Back to login" link for navigation. Show success message after submission.',
    usage: `<dev-page-section>
  <dev-stack gap="1rem" align="center">
    <dev-card theme="light" padding="6" style="max-width:380px; width:100%;">
      <h2 slot="header" style="margin:0;">Reset password</h2>
      <dev-stack gap="0.75rem">
        <dev-input theme="light" label="Email" type="email" placeholder="you@example.com"></dev-input>
        <dev-button theme="light">Send reset link</dev-button>
      </dev-stack>
    </dev-card>
  </dev-stack>
</dev-page-section>`.trim(),
  },
};

export const catalogs = {
  components: componentLookup,
  patterns,
};

export const baseProps = [
  {
    name: 'theme',
    type: 'light | dark',
    default: 'light',
    description: 'Token palette applied inside the shadow DOM.',
  },
];

export type ComponentStory = {
  id: string;
  label: string;
  description?: string;
  usage: string;
};

export type ComponentProp = {
  name: string;
  type: string;
  default?: string;
  description?: string;
};

export type ComponentSlot = {
  name: string;
  description: string;
};

export type ComponentDoc = {
  stories: ComponentStory[];
  props?: ComponentProp[];
  slots?: ComponentSlot[];
};

export type ComponentDocs = {
  [key: string]: ComponentDoc;
};

export const componentDocs: ComponentDocs = {
  button: {
    stories: [
      {
        id: 'variants',
        label: 'Variants + sizes',
        description: 'Primary/secondary/ghost with sm-md-lg scale.',
        usage: componentLookup.button.usage,
      },
      {
        id: 'disabled',
        label: 'Disabled/focus',
        description: 'Disabled state with focus-visible ring.',
        usage: `<div style="display:flex; gap: 0.75rem; flex-wrap:wrap;">
  <dev-button theme="light" disabled>Disabled</dev-button>
  <dev-button theme="light" variant="secondary" disabled>Secondary</dev-button>
  <dev-button theme="light" variant="ghost">Focus me</dev-button>
</div>`,
      },
    ],
    props: [
      {
        name: 'variant',
        type: 'primary | secondary | ghost',
        default: 'primary',
        description: 'Visual treatment for fills/borders.',
      },
      {
        name: 'size',
        type: 'sm | md | lg',
        default: 'md',
        description: 'Padding and font scale.',
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        description: 'Prevents interaction and dims the surface.',
      },
    ],
    slots: [{ name: 'default', description: 'Button label or inline content.' }],
  },
  checkbox: {
    stories: [{ id: 'default', label: 'Default', usage: componentLookup.checkbox.usage }],
    props: [
      {
        name: 'checked',
        type: 'boolean',
        default: 'false',
        description: 'Controls the checked state.',
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        description: 'Prevents interaction and lowers opacity.',
      },
    ],
    slots: [{ name: 'default', description: 'Label text.' }],
  },
  input: {
    stories: [{ id: 'default', label: 'Text + textarea', usage: componentLookup.input.usage }],
    props: [
      { name: 'label', type: 'string', default: '""', description: 'Top label text.' },
      { name: 'description', type: 'string', default: '""', description: 'Helper text shown below the control.' },
      { name: 'help-text', type: 'string', default: '""', description: 'Legacy helper text (falls back when description is absent).' },
      { name: 'error', type: 'string', default: '""', description: 'Error message shown below the control.' },
      { name: 'required', type: 'boolean', default: 'false', description: 'Shows required indicator and sets required on the control.' },
      { name: 'name', type: 'string', default: '""', description: 'Name attribute passed to the underlying control.' },
      { name: 'type', type: 'string', default: 'text', description: 'Input type (text, email, password, etc.). Ignored when multiline.' },
      {
        name: 'state',
        type: 'default | success | error',
        default: 'default',
        description: 'Tints borders and help text.',
      },
      {
        name: 'multiline',
        type: 'boolean',
        default: 'false',
        description: 'Render a textarea instead of input.',
      },
      { name: 'rows', type: 'number', default: '3', description: 'Textarea rows when multiline.' },
      { name: 'placeholder', type: 'string', default: '""', description: 'Placeholder text for the control.' },
      { name: 'value', type: 'string', default: '""', description: 'Current value reflected on the control.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Prevents interaction and dims the control/label.' },
    ],
    slots: [{ name: 'default', description: 'Not used; component manages internal input.' }],
  },
  'number-stepper': {
    stories: [{ id: 'default', label: 'Stepper', usage: componentLookup['number-stepper'].usage }],
    props: [
      { name: 'value', type: 'number', default: '0', description: 'Current numeric value.' },
      { name: 'min', type: 'number', default: '0', description: 'Lower bound; disables decrement below it.' },
      { name: 'max', type: 'number', default: '100', description: 'Upper bound for value.' },
      { name: 'step', type: 'number', default: '1', description: 'Increment/decrement step.' },
    ],
    slots: [{ name: 'default', description: 'Label text above the control.' }],
  },
  'radio-group': {
    stories: [{ id: 'default', label: 'Inline + segmented', usage: componentLookup['radio-group'].usage }],
    props: [
      { name: 'value', type: 'string', default: '""', description: 'Selected option value.' },
      {
        name: 'variant',
        type: 'radio | segmented',
        default: 'radio',
        description: 'Visual style for options.',
      },
      {
        name: 'orientation',
        type: 'horizontal | vertical',
        default: 'horizontal',
        description: 'Layout direction.',
      },
    ],
    slots: [
      { name: '<option>', description: 'Option elements supply label/value and optional data-hint.' },
    ],
  },
  slider: {
    stories: [{ id: 'default', label: 'Slider', usage: componentLookup.slider.usage }],
    props: [
      { name: 'value', type: 'number', default: '50', description: 'Current value within the range.' },
      { name: 'min', type: 'number', default: '0', description: 'Lower bound for the slider.' },
      { name: 'max', type: 'number', default: '100', description: 'Upper bound for the slider.' },
      { name: 'step', type: 'number', default: '1', description: 'Increment granularity.' },
    ],
    slots: [{ name: 'default', description: 'Label displayed above the track.' }],
  },
  toggle: {
    stories: [{ id: 'default', label: 'Toggle', usage: componentLookup.toggle.usage }],
    props: [
      { name: 'checked', type: 'boolean', default: 'false', description: 'On/off state.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Prevents interaction.' },
    ],
    slots: [{ name: 'default', description: 'Label text.' }],
  },
  'button-group': {
    stories: [{ id: 'default', label: 'Button group', usage: componentLookup['button-group'].usage }],
    props: [
      {
        name: 'orientation',
        type: 'horizontal | vertical',
        default: 'horizontal',
        description: 'Layout direction for the group.',
      },
    ],
    slots: [{ name: 'default', description: 'Button children to group together.' }],
  },
  'input-group': {
    stories: [{ id: 'default', label: 'Input group', usage: componentLookup['input-group'].usage }],
    props: [{ name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the entire group.' }],
    slots: [
      { name: 'prefix', description: 'Content shown before the input.' },
      { name: 'default', description: 'Input element in the middle.' },
      { name: 'suffix', description: 'Content shown after the input.' },
    ],
  },
  'toggle-group': {
    stories: [{ id: 'default', label: 'Toggle group', usage: componentLookup['toggle-group'].usage }],
    props: [
      { name: 'type', type: 'single | multiple', default: 'single', description: 'Selection mode for the group.' },
      {
        name: 'orientation',
        type: 'horizontal | vertical',
        default: 'horizontal',
        description: 'Layout direction.',
      },
      {
        name: 'value',
        type: 'string | string[]',
        default: '""',
        description: 'Selected value(s). Comma-separated for multiple.',
      },
      {
        name: 'disabled',
        type: 'boolean',
        default: 'false',
        description: 'Disables all buttons in the group.',
      },
    ],
    slots: [{ name: 'default', description: 'Elements with value attributes to toggle.' }],
  },
  breadcrumbs: {
    stories: [{ id: 'default', label: 'Breadcrumbs', usage: componentLookup.breadcrumbs.usage }],
    props: [
      {
        name: 'items',
        type: 'JSON',
        default: 'n/a',
        description: 'Optional JSON array of {label, href} if not using links.',
      },
    ],
    slots: [{ name: '<a>', description: 'Anchor elements for each crumb (preferred).' }],
  },
  pagination: {
    stories: [{ id: 'default', label: 'Pager', usage: componentLookup.pagination.usage }],
    props: [
      { name: 'page', type: 'number', default: '1', description: 'Current page index (1-based).' },
      { name: 'total-pages', type: 'number', default: '1', description: 'Total number of pages.' },
    ],
    slots: [{ name: 'default', description: 'No slots; buttons are generated.' }],
  },
  steps: {
    stories: [{ id: 'default', label: 'Steps', usage: componentLookup.steps.usage }],
    props: [
      { name: 'steps', type: 'JSON', default: '[]', description: 'Array of {label, description, state} objects.' },
      { name: 'current', type: 'number', default: '0', description: 'Index for current step.' },
      {
        name: 'orientation',
        type: 'horizontal | vertical',
        default: 'horizontal',
        description: 'Layout direction.',
      },
    ],
    slots: [{ name: 'default', description: 'Optional child nodes with data-label/description.' }],
  },
  tabs: {
    stories: [{ id: 'default', label: 'Tabs', usage: componentLookup.tabs.usage }],
    props: [{ name: 'selected-index', type: 'number', default: '0', description: 'Active tab index.' }],
    slots: [{ name: '<div data-label>', description: 'Panels with data-label attribute become tabs.' }],
  },
  toolbar: {
    stories: [{ id: 'default', label: 'Toolbar', usage: componentLookup.toolbar.usage }],
    props: [],
    slots: [
      { name: 'title', description: 'Primary title content.' },
      { name: 'eyebrow', description: 'Optional label above the title.' },
      { name: 'actions', description: 'Right-aligned action area.' },
    ],
  },
  menubar: {
    stories: [{ id: 'default', label: 'Menubar', usage: componentLookup.menubar.usage }],
  },
  'navigation-menu': {
    stories: [{ id: 'default', label: 'Navigation menu', usage: componentLookup['navigation-menu'].usage }],
  },
  alert: {
    stories: [{ id: 'default', label: 'Alert', usage: componentLookup.alert.usage }],
    props: [
      {
        name: 'variant',
        type: 'info | success | warning | danger | neutral',
        default: 'info',
        description: 'Color system for the alert.',
      },
      {
        name: 'closable',
        type: 'boolean',
        default: 'false',
        description: 'Shows a dismiss button when set.',
      },
      { name: 'heading', type: 'string', default: '""', description: 'Optional heading text.' },
    ],
    slots: [{ name: 'default', description: 'Body copy of the alert.' }],
  },
  callout: {
    stories: [{ id: 'default', label: 'Callout', usage: componentLookup.callout.usage }],
    props: [
      {
        name: 'tone',
        type: 'info | success | warning | danger | neutral',
        default: 'info',
        description: 'Status palette for the surface.',
      },
      { name: 'title', type: 'string', default: '""', description: 'Headline for the callout.' },
    ],
    slots: [{ name: 'default', description: 'Body content.' }],
  },
  modal: {
    stories: [{ id: 'default', label: 'Modal', usage: componentLookup.modal.usage }],
    props: [
      { name: 'open', type: 'boolean', default: 'false', description: 'Controls visibility of the dialog.' },
      { name: 'size', type: 'sm | md | lg', default: 'md', description: 'Max width preset for the dialog.' },
      {
        name: 'closable',
        type: 'boolean',
        default: 'true',
        description: 'Allows overlay/ESC close when true.',
      },
      { name: 'title', type: 'string', default: '""', description: 'Optional heading for aria-labeling.' },
    ],
    slots: [{ name: 'default', description: 'Dialog body content and actions.' }],
  },
  progress: {
    stories: [{ id: 'default', label: 'Progress', usage: componentLookup.progress.usage }],
    props: [
      { name: 'value', type: 'number', default: '0', description: 'Current progress value.' },
      { name: 'max', type: 'number', default: '100', description: 'Upper bound for the progress bar.' },
      { name: 'label', type: 'string', default: '""', description: 'Accessible label and visible text.' },
      {
        name: 'show-value',
        type: 'boolean',
        default: 'true',
        description: 'Toggle display of numeric percentage.',
      },
    ],
    slots: [{ name: 'default', description: 'No slots; value is driven by attributes.' }],
  },
  skeleton: {
    stories: [{ id: 'default', label: 'Skeleton', usage: componentLookup.skeleton.usage }],
    props: [
      { name: 'width', type: 'string', default: '100%', description: 'CSS width of the placeholder.' },
      { name: 'height', type: 'string', default: '1.5rem', description: 'CSS height of the placeholder.' },
      { name: 'rounded', type: 'boolean', default: 'true', description: 'Toggle rounded corners.' },
    ],
    slots: [{ name: 'default', description: 'Decorative; no slots used.' }],
  },
  spinner: {
    stories: [{ id: 'default', label: 'Spinner', usage: componentLookup.spinner.usage }],
    props: [{ name: 'size', type: 'string', default: '1.5rem', description: 'Diameter of the spinner.' }],
    slots: [{ name: 'default', description: 'Decorative; no slots used.' }],
  },
  toast: {
    stories: [{ id: 'default', label: 'Toast queue', usage: componentLookup.toast.usage }],
    props: [],
    slots: [{ name: 'default', description: 'Mounted stack; trigger via queue-toast events.' }],
  },
  tooltip: {
    stories: [{ id: 'default', label: 'Tooltip', usage: componentLookup.tooltip.usage }],
    props: [
      { name: 'text', type: 'string', default: '""', description: 'Message content (or use default slot).' },
      {
        name: 'placement',
        type: 'top | bottom | left | right',
        default: 'top',
        description: 'Tooltip position relative to trigger.',
      },
      { name: 'open', type: 'boolean', default: 'false', description: 'Force open state for testing.' },
    ],
    slots: [
      { name: 'trigger', description: 'Element that receives hover/focus handlers.' },
      { name: 'default', description: 'Optional custom tooltip body instead of text attr.' },
    ],
  },
  popover: {
    stories: [{ id: 'default', label: 'Popover', usage: componentLookup.popover.usage }],
    props: [
      { name: 'open', type: 'boolean', default: 'false', description: 'Controls visibility of the popover.' },
      {
        name: 'placement',
        type: 'top | top-start | top-end | bottom | bottom-start | bottom-end | left | left-start | left-end | right | right-start | right-end',
        default: 'bottom',
        description: 'Position relative to trigger.',
      },
      { name: 'offset', type: 'number', default: '8', description: 'Distance from trigger in pixels.' },
    ],
    slots: [{ name: 'default', description: 'Popover content.' }],
  },
  'hover-card': {
    stories: [{ id: 'default', label: 'Hover card', usage: componentLookup['hover-card'].usage }],
    props: [
      { name: 'open', type: 'boolean', default: 'false', description: 'Controls visibility of the card.' },
      {
        name: 'placement',
        type: 'top | bottom | left | right',
        default: 'top',
        description: 'Position relative to trigger.',
      },
      { name: 'open-delay', type: 'number', default: '200', description: 'Delay in ms before opening.' },
      { name: 'close-delay', type: 'number', default: '300', description: 'Delay in ms before closing.' },
    ],
    slots: [
      { name: 'trigger', description: 'Element that triggers the hover card.' },
      { name: 'title', description: 'Card title content.' },
      { name: 'description', description: 'Card description content.' },
      { name: 'default', description: 'Additional card content.' },
    ],
  },
  accordion: {
    stories: [{ id: 'default', label: 'Accordion', usage: componentLookup.accordion.usage }],
    props: [
      { name: 'multiple', type: 'boolean', default: 'false', description: 'Allow multiple panels open at once.' },
      { name: 'open-indexes', type: 'string', default: '0', description: 'Comma-delimited open indices.' },
    ],
    slots: [{ name: '<div data-label>', description: 'Section content; data-label becomes trigger text.' }],
  },
  avatar: {
    stories: [{ id: 'default', label: 'Avatar', usage: componentLookup.avatar.usage }],
    props: [
      { name: 'src', type: 'string', default: '""', description: 'Image source for the avatar.' },
      { name: 'name', type: 'string', default: '""', description: 'Used for initials and aria-label.' },
      { name: 'size', type: 'sm | md | lg', default: 'md', description: 'Avatar dimensions.' },
    ],
    slots: [{ name: 'default', description: 'No slots; set src/name attributes.' }],
  },
  'avatar-group': {
    stories: [{ id: 'default', label: 'Avatar group', usage: componentLookup['avatar-group'].usage }],
    props: [{ name: 'max', type: 'number', default: '4', description: 'Maximum avatars before overflow counter.' }],
    slots: [{ name: '<dev-avatar>', description: 'Avatar children to render in the stack.' }],
  },
  badge: {
    stories: [{ id: 'default', label: 'Badge', usage: componentLookup.badge.usage }],
    props: [
      {
        name: 'variant',
        type: 'neutral | accent | info | success | warning | danger',
        default: 'neutral',
        description: 'Color palette for the badge.',
      },
    ],
    slots: [{ name: 'default', description: 'Inline text/emoji/icon.' }],
  },
  card: {
    stories: [{ id: 'default', label: 'Card', usage: componentLookup.card.usage }],
    props: [
      { name: 'elevation', type: 'none | sm | md | lg', default: 'md', description: 'Shadow preset for the surface.' },
      { name: 'padding', type: 'spacing token', default: '6', description: 'Padding scale using spacing tokens.' },
    ],
    slots: [
      { name: 'header', description: 'Top content row.' },
      { name: 'default', description: 'Body content.' },
      { name: 'footer', description: 'Footer actions or meta.' },
    ],
  },
  'code-block': {
    stories: [{ id: 'default', label: 'Code block', usage: componentLookup['code-block'].usage }],
    props: [
      { name: 'language', type: 'string', default: 'typescript', description: 'Language hint for highlighting.' },
      { name: 'filename', type: 'string', default: '""', description: 'Optional top label for the code.' },
      {
        name: 'show-line-numbers',
        type: 'boolean',
        default: 'true',
        description: 'Toggles line number gutter.',
      },
    ],
    slots: [{ name: 'default', description: 'Code content as text.' }],
  },
  'empty-state': {
    stories: [{ id: 'default', label: 'Empty state', usage: componentLookup['empty-state'].usage }],
    props: [
      { name: 'title', type: 'string', default: '""', description: 'Headline for the empty state.' },
      { name: 'description', type: 'string', default: '""', description: 'Supporting text.' },
      { name: 'icon', type: 'string', default: 'O', description: 'Emoji or character to display.' },
    ],
    slots: [{ name: 'actions', description: 'Action buttons placed below text.' }],
  },
  table: {
    stories: [{ id: 'default', label: 'Table', usage: componentLookup.table.usage }],
    props: [
      {
        name: 'columns',
        type: 'JSON',
        default: '[]',
        description: 'Column definitions with label/sortable.',
      },
      { name: 'rows', type: 'JSON', default: '[]', description: 'Row objects keyed by column keys.' },
      { name: 'loading', type: 'boolean', default: 'false', description: 'Shows loading placeholder row.' },
      {
        name: 'empty-text',
        type: 'string',
        default: 'No data available',
        description: 'Message when no rows exist.',
      },
    ],
    slots: [{ name: 'default', description: 'Not used; data-driven via attributes.' }],
  },
  tag: {
    stories: [{ id: 'default', label: 'Tag', usage: componentLookup.tag.usage }],
    props: [
      { name: 'variant', type: 'solid | outline', default: 'solid', description: 'Fill vs outline style.' },
      { name: 'dismissible', type: 'boolean', default: 'false', description: 'Show close button when set.' },
      { name: 'filter', type: 'boolean', default: 'false', description: 'Adds toggle behavior for filters.' },
      { name: 'selected', type: 'boolean', default: 'false', description: 'Selected state (when filter=true).' },
    ],
    slots: [{ name: 'default', description: 'Tag label.' }],
  },
  'aspect-ratio': {
    stories: [{ id: 'default', label: 'Aspect ratio', usage: componentLookup['aspect-ratio'].usage }],
    props: [
      {
        name: 'ratio',
        type: 'string',
        default: '16/9',
        description: 'Aspect ratio as fraction (16/9) or decimal (1.77).',
      },
    ],
    slots: [{ name: 'default', description: 'Content to maintain aspect ratio for.' }],
  },
  carousel: {
    stories: [{ id: 'default', label: 'Carousel', usage: componentLookup.carousel.usage }],
  },
  calendar: {
    stories: [{ id: 'default', label: 'Range selection', usage: componentLookup.calendar.usage }],
    props: [
      { name: 'mode', type: 'single | multiple | range', default: 'single', description: 'Selection behavior.' },
      {
        name: 'selected',
        type: 'string | JSON',
        default: '""',
        description: 'ISO date string (single) or JSON array for multiple/range.',
      },
      {
        name: 'month',
        type: 'string',
        default: 'current month',
        description: 'Month anchor as YYYY-MM.',
      },
    ],
    slots: [{ name: 'default', description: 'Not used; driven by attributes.' }],
  },
  chart: {
    stories: [{ id: 'default', label: 'Area', usage: componentLookup.chart.usage }],
    props: [
      { name: 'type', type: 'line | bar | area', default: 'line', description: 'Chart visualization style.' },
      { name: 'data', type: 'JSON', default: '[]', description: 'Array of { label, value } or number list.' },
    ],
    slots: [{ name: 'default', description: 'Not used; data-driven via attributes.' }],
  },
  'data-table': {
    stories: [{ id: 'default', label: 'Filterable', usage: componentLookup['data-table'].usage }],
    props: [
      { name: 'columns', type: 'JSON', default: '[]', description: 'Column definitions with label/sortable.' },
      { name: 'rows', type: 'JSON', default: '[]', description: 'Row objects keyed by column keys.' },
      { name: 'page-size', type: 'number', default: '5', description: 'Rows per page for pagination.' },
      { name: 'loading', type: 'boolean', default: 'false', description: 'Show loading placeholder row.' },
      { name: 'empty-text', type: 'string', default: 'No results found', description: 'Empty state copy.' },
    ],
    slots: [{ name: 'default', description: 'Not used; data-driven via attributes.' }],
  },
  'card-layout': {
    stories: [{ id: 'default', label: 'Card layout', usage: componentLookup['card-layout'].usage }],
    props: [
      { name: 'gap', type: 'string', default: '1rem', description: 'Gap between tiles.' },
      { name: 'columns', type: 'number', default: '3', description: 'Column hint when masonry=true.' },
      {
        name: 'masonry',
        type: 'boolean',
        default: 'false',
        description: 'Switch to CSS columns for masonry.',
      },
    ],
    slots: [{ name: 'default', description: 'Card children to distribute in the grid/columns.' }],
  },
  cluster: {
    stories: [{ id: 'default', label: 'Cluster', usage: componentLookup.cluster.usage }],
    props: [
      { name: 'gap', type: 'string', default: '0.75rem', description: 'Spacing between items.' },
      {
        name: 'align',
        type: 'CSS align-items',
        default: 'center',
        description: 'Cross-axis alignment.',
      },
      {
        name: 'justify',
        type: 'CSS justify-content',
        default: 'flex-start',
        description: 'Main-axis alignment.',
      },
    ],
    slots: [{ name: 'default', description: 'Inline children (buttons, badges, etc).' }],
  },
  grid: {
    stories: [{ id: 'default', label: 'Grid', usage: componentLookup.grid.usage }],
    props: [
      { name: 'gap', type: 'string', default: '1rem', description: 'Gap between grid items.' },
      {
        name: 'columns',
        type: 'number',
        default: '3',
        description: 'Suggested column count for fallback layouts.',
      },
      {
        name: 'min',
        type: 'string',
        default: '240px',
        description: 'Min column width for auto-fit behavior.',
      },
    ],
    slots: [{ name: 'default', description: 'Child cards/blocks to grid.' }],
  },
  'page-section': {
    stories: [{ id: 'default', label: 'Page section', usage: componentLookup['page-section'].usage }],
    props: [
      { name: 'max-width', type: 'string', default: '1280px', description: 'Content max width.' },
      { name: 'padding', type: 'string', default: '80px 16px', description: 'Outer padding for the section.' },
    ],
    slots: [
      {
        name: 'default',
        description: 'Section content; typically headings and layout primitives.',
      },
    ],
  },
  sidebar: {
    stories: [{ id: 'default', label: 'Sidebar shell', usage: componentLookup.sidebar.usage }],
    props: [
      { name: 'collapsed', type: 'boolean', default: 'false', description: 'Collapses nav to compact width.' },
      { name: 'width', type: 'string', default: '260px', description: 'Expanded sidebar width.' },
    ],
    slots: [
      { name: 'nav', description: 'Navigation links for the sidebar column.' },
      { name: 'default', description: 'Main content area.' },
    ],
  },
  spacer: {
    stories: [{ id: 'default', label: 'Spacer', usage: componentLookup.spacer.usage }],
    props: [{ name: 'size', type: 'string', default: '24px', description: 'Height of the spacer block.' }],
    slots: [{ name: 'default', description: 'None; spacer renders empty block.' }],
  },
  split: {
    stories: [{ id: 'default', label: 'Split', usage: componentLookup.split.usage }],
    props: [
      { name: 'gap', type: 'string', default: '24px', description: 'Gap between columns.' },
      { name: 'ratio', type: 'string', default: '1fr 1fr', description: 'Grid template columns value.' },
    ],
    slots: [{ name: 'default', description: 'Two (or more) children to place in the grid.' }],
  },
  resizable: {
    stories: [{ id: 'default', label: 'Resizable', usage: componentLookup.resizable.usage }],
  },
  stack: {
    stories: [{ id: 'default', label: 'Stack', usage: componentLookup.stack.usage }],
    props: [
      { name: 'gap', type: 'string', default: '16px', description: 'Vertical spacing between children.' },
      {
        name: 'align',
        type: 'stretch | start | center | end',
        default: 'stretch',
        description: 'Cross-axis alignment.',
      },
    ],
    slots: [{ name: 'default', description: 'Child nodes stacked vertically.' }],
  },
  item: {
    stories: [{ id: 'default', label: 'Item', usage: componentLookup.item.usage }],
  },
  'sticky-footer': {
    stories: [{ id: 'default', label: 'Sticky footer', usage: componentLookup['sticky-footer'].usage }],
    props: [],
    slots: [
      { name: 'default', description: 'Left-aligned content.' },
      { name: 'actions', description: 'Right-aligned action buttons.' },
    ],
  },
  'scroll-area': {
    stories: [{ id: 'default', label: 'Scroll area', usage: componentLookup['scroll-area'].usage }],
    props: [
      {
        name: 'orientation',
        type: 'vertical | horizontal | both',
        default: 'vertical',
        description: 'Scroll direction(s).',
      },
      { name: 'max-height', type: 'string', default: '""', description: 'Maximum height for vertical scrolling.' },
      { name: 'max-width', type: 'string', default: '""', description: 'Maximum width for horizontal scrolling.' },
    ],
    slots: [{ name: 'default', description: 'Scrollable content.' }],
  },
  form: {
    stories: [{ id: 'default', label: 'Form', usage: componentLookup.form.usage }],
  },
  select: {
    stories: [{ id: 'default', label: 'Select', usage: componentLookup.select.usage }],
    props: [
      { name: 'placeholder', type: 'string', default: 'Select option', description: 'Text shown when no value is selected.' },
      {
        name: 'value',
        type: 'string | string[]',
        default: '""',
        description: 'Selected value(s). Comma-separated for multiple.',
      },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Prevents interaction with the select.' },
      { name: 'multiple', type: 'boolean', default: 'false', description: 'Enables multi-select mode with checkmarks.' },
      { name: 'open', type: 'boolean', default: 'false', description: 'Controls dropdown visibility.' },
    ],
    slots: [{ name: '<option>', description: 'Option elements provide label and value for selection.' }],
  },
  combobox: {
    stories: [{ id: 'default', label: 'Combobox', usage: componentLookup.combobox.usage }],
    props: [
      { name: 'placeholder', type: 'string', default: 'Search&hellip;', description: 'Placeholder text for the search input.' },
      { name: 'value', type: 'string', default: '""', description: 'Currently selected value.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Prevents interaction with the combobox.' },
      { name: 'open', type: 'boolean', default: 'false', description: 'Controls dropdown visibility.' },
    ],
    slots: [{ name: '<option>', description: 'Option elements provide searchable items with label and value.' }],
  },
  'date-picker': {
    stories: [{ id: 'default', label: 'Date picker', usage: componentLookup['date-picker'].usage }],
    props: [
      { name: 'mode', type: 'single | multiple | range', default: 'single', description: 'Selection behavior.' },
      { name: 'value', type: 'string | JSON', default: '""', description: 'ISO string for single, JSON array for multiple/range.' },
      { name: 'placeholder', type: 'string', default: 'Select date', description: 'Text when no value is selected.' },
      { name: 'label', type: 'string', default: '""', description: 'Optional top label.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Prevents toggling the calendar and input focus.' },
    ],
    slots: [{ name: 'default', description: 'Not used; controlled via attributes.' }],
  },
  'input-otp': {
    stories: [{ id: 'default', label: 'Input OTP', usage: componentLookup['input-otp'].usage }],
    props: [
      { name: 'length', type: 'number', default: '6', description: 'Number of character slots for the OTP.' },
      { name: 'type', type: 'text | number', default: 'number', description: 'Input type (numeric or alphanumeric).' },
      { name: 'value', type: 'string', default: '""', description: 'Current OTP value.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Prevents input interaction.' },
    ],
    slots: [{ name: 'default', description: 'No slots; controlled by attributes.' }],
  },
  sheet: {
    stories: [{ id: 'default', label: 'Sheet', usage: componentLookup.sheet.usage }],
    props: [
      { name: 'open', type: 'boolean', default: 'false', description: 'Controls visibility of the sheet.' },
      { name: 'side', type: 'left | right | top | bottom', default: 'right', description: 'Edge from which the sheet slides in.' },
      { name: 'title', type: 'string', default: '""', description: 'Optional title for the sheet header.' },
    ],
    slots: [{ name: 'default', description: 'Sheet content area.' }],
  },
  command: {
    stories: [{ id: 'default', label: 'Command', usage: componentLookup.command.usage }],
    props: [
      { name: 'open', type: 'boolean', default: 'false', description: 'Controls visibility of the command palette.' },
      {
        name: 'placeholder',
        type: 'string',
        default: 'Type a command&hellip;',
        description: 'Placeholder text for the search input.',
      },
    ],
    slots: [
      {
        name: '<div data-command-item>',
        description: 'Command items with data attributes (id, label, icon, group, shortcut).',
      },
    ],
  },
  'context-menu': {
    stories: [{ id: 'default', label: 'Context menu', usage: componentLookup['context-menu'].usage }],
    props: [{ name: 'open', type: 'boolean', default: 'false', description: 'Controls visibility of the menu.' }],
    slots: [
      { name: 'default', description: 'No slots; items controlled via setItems() and setTrigger() methods.' },
    ],
  },
};
