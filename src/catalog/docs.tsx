// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { h } from './jsx-factory';
import type { ComponentDoc, ComponentDocs } from './types';
import type { ComponentId } from './component-catalog';
import { componentLookup } from './component-catalog';

const docs = {
  button: {
    stories: [
      {
        id: 'variants',
        label: 'Variants + sizes',
        description: 'Interactive buttons with three visual variants and sizes. Use primary for main actions (submit, save), secondary for supporting actions (cancel, back), and ghost for low-emphasis actions (help, dismiss). Ideal for forms, modals, toolbars, and CTAs.',
        usage: componentLookup.button.usage,
      },
      {
        id: 'disabled',
        label: 'Disabled/focus',
        description: 'Disabled state with focus-visible ring.',
        usage: () => (
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <dev-button theme="light" disabled>Disabled</dev-button>
            <dev-button theme="light" variant="secondary" disabled>Secondary</dev-button>
            <dev-button theme="light" variant="ghost">Focus me</dev-button>
          </div>
        )
      },
      {
        id: 'loading',
        label: 'Loading state',
        description: 'Shows spinner and disables interaction during async operations.',
        usage: () => (
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <dev-button theme="light" loading>Loading...</dev-button>
            <dev-button theme="light" variant="secondary" loading>Saving</dev-button>
            <dev-button theme="light" variant="ghost" loading>Processing</dev-button>
          </div>
        )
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
      {
        name: 'loading',
        type: 'boolean',
        default: 'false',
        description: 'Shows spinner and disables button during async operations.',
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
    events: [
      {
        name: 'dev-checkbox:change',
        type: 'CustomEvent<{ checked: boolean }>',
        description: 'Emitted when the checked state changes.',
      },
    ],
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
    events: [
      {
        name: 'dev-input:input',
        type: 'CustomEvent<{ value: string }>',
        description: 'Emitted on every keystroke as the user types.',
      },
      {
        name: 'dev-input:change',
        type: 'CustomEvent<{ value: string; name: string }>',
        description: 'Emitted when the input loses focus after the value has changed.',
      },
    ],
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
    events: [
      {
        name: 'dev-number-stepper:change',
        type: 'CustomEvent<{ value: number }>',
        description: 'Emitted when the value changes via increment/decrement buttons.',
      },
    ],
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
    events: [
      {
        name: 'dev-radio-group:change',
        type: 'CustomEvent<{ value: string }>',
        description: 'Emitted when the selected option changes.',
      },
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
    events: [
      {
        name: 'dev-slider:change',
        type: 'CustomEvent<{ value: number }>',
        description: 'Emitted when the slider value changes.',
      },
    ],
  },
  toggle: {
    stories: [{ id: 'default', label: 'Toggle', usage: componentLookup.toggle.usage }],
    props: [
      { name: 'checked', type: 'boolean', default: 'false', description: 'On/off state.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Prevents interaction.' },
    ],
    slots: [{ name: 'default', description: 'Label text.' }],
    events: [
      {
        name: 'dev-toggle:change',
        type: 'CustomEvent<{ checked: boolean }>',
        description: 'Emitted when the toggle state changes.',
      },
    ],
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
    events: [
      {
        name: 'dev-toggle-group:change',
        type: 'CustomEvent<{ value: string | string[] }>',
        description: 'Emitted when the selection changes.',
      },
    ],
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
    events: [
      {
        name: 'dev-pagination:change',
        type: 'CustomEvent<{ page: number; previousPage: number }>',
        description: 'Emitted when the page changes.',
      },
    ],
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
    events: [
      {
        name: 'dev-tabs:change',
        type: 'CustomEvent<{ selectedIndex: number; previousIndex: number }>',
        description: 'Emitted when the active tab changes.',
      },
    ],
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
    events: [
      {
        name: 'dev-menubar:item-select',
        type: 'CustomEvent<{ item: HTMLElement }>',
        description: 'Emitted when a menu item is selected.',
      },
    ],
  },
  'navigation-menu': {
    stories: [{ id: 'default', label: 'Navigation menu', usage: componentLookup['navigation-menu'].usage }],
    events: [
      {
        name: 'dev-navigation-menu:navigate',
        type: 'CustomEvent<{ item: HTMLElement }>',
        description: 'Emitted when a navigation item is clicked.',
      },
    ],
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
    events: [
      {
        name: 'dev-alert:close',
        type: 'CustomEvent<{ reason: string }>',
        description: 'Emitted when the alert is dismissed.',
      },
    ],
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
    events: [
      {
        name: 'dev-modal:close',
        type: 'CustomEvent<{ reason: "escape" | "overlay" | "button" }>',
        description: 'Emitted when the modal is closed.',
      },
    ],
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
    events: [
      {
        name: 'dev-accordion:toggle',
        type: 'CustomEvent<{ index: number; open: boolean }>',
        description: 'Emitted when an accordion section is toggled.',
      },
    ],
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
    stories: [
      { id: 'default', label: 'Table', usage: componentLookup.table.usage },
      {
        id: 'empty',
        label: 'Empty state',
        description: 'Table with no data shows a helpful empty state with optional action slot.',
        usage: () => (
          <div style={{ display: 'grid', gap: '1rem' }}>
            <dev-table
              theme="light"
              columns='[{"key":"name","label":"Name"},{"key":"email","label":"Email"}]'
              rows='[]'
              empty-text="No users found">
              <dev-button slot="empty-action" theme="light" variant="primary" size="sm">Add User</dev-button>
            </dev-table>
          </div>
        ),
      },
    ],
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
    slots: [
      { name: 'default', description: 'Not used; data-driven via attributes.' },
      { name: 'empty-action', description: 'Optional action button shown in empty state.' },
    ],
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
    events: [
      {
        name: 'dev-tag:dismiss',
        type: 'CustomEvent<{}>',
        description: 'Emitted when the tag is dismissed (dismissible=true).',
      },
      {
        name: 'dev-tag:toggle',
        type: 'CustomEvent<{ selected: boolean }>',
        description: 'Emitted when the tag filter state is toggled (filter=true).',
      },
    ],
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
    events: [
      {
        name: 'dev-carousel:change',
        type: 'CustomEvent<{ currentIndex: number; previousIndex: number }>',
        description: 'Emitted when the active slide changes.',
      },
    ],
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
    events: [
      {
        name: 'dev-calendar:select',
        type: 'CustomEvent<{ mode: string; selected: string | string[] }>',
        description: 'Emitted when date selection changes.',
      },
    ],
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
    stories: [
      { id: 'default', label: 'Filterable', usage: componentLookup['data-table'].usage },
      {
        id: 'empty',
        label: 'Empty state',
        description: 'DataTable with no data shows a helpful empty state with optional action slot.',
        usage: () => (
          <div style={{ display: 'grid', gap: '1rem' }}>
            <dev-data-table
              theme="light"
              page-size="5"
              columns='[{"key":"service","label":"Service"},{"key":"region","label":"Region"}]'
              rows='[]'
              empty-text="No services configured">
              <dev-button slot="empty-action" theme="light" variant="primary" size="sm">Add Service</dev-button>
            </dev-data-table>
          </div>
        ),
      },
    ],
    props: [
      { name: 'columns', type: 'JSON', default: '[]', description: 'Column definitions with label/sortable.' },
      { name: 'rows', type: 'JSON', default: '[]', description: 'Row objects keyed by column keys.' },
      { name: 'page-size', type: 'number', default: '5', description: 'Rows per page for pagination.' },
      { name: 'loading', type: 'boolean', default: 'false', description: 'Show loading placeholder row.' },
      { name: 'empty-text', type: 'string', default: 'No results found', description: 'Empty state copy.' },
    ],
    slots: [
      { name: 'default', description: 'Not used; data-driven via attributes.' },
      { name: 'empty-action', description: 'Optional action button shown in empty state.' },
    ],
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
    events: [
      {
        name: 'dev-sidebar:toggle',
        type: 'CustomEvent<{ collapsed: boolean }>',
        description: 'Emitted when the sidebar collapse state changes.',
      },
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
    events: [
      {
        name: 'dev-resizable:resize',
        type: 'CustomEvent<{ width: number; height: number }>',
        description: 'Emitted during resize operations.',
      },
      {
        name: 'dev-resizable:resize-end',
        type: 'CustomEvent<{ width: number; height: number }>',
        description: 'Emitted when resize operation completes.',
      },
    ],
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
    events: [
      {
        name: 'dev-item:click',
        type: 'CustomEvent<{ value: string; disabled: boolean }>',
        description: 'Emitted when the item is clicked.',
      },
    ],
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
    events: [
      {
        name: 'dev-form:submit',
        type: 'CustomEvent<{ data: Record<string, unknown>; formData: FormData }>',
        description: 'Emitted when the form is submitted.',
      },
      {
        name: 'dev-form:reset',
        type: 'CustomEvent<{}>',
        description: 'Emitted when the form is reset.',
      },
    ],
  },
  select: {
    stories: [
      { id: 'default', label: 'Select', usage: componentLookup.select.usage },
      {
        id: 'empty',
        label: 'Empty state',
        description: 'Select with no options shows a helpful empty state message.',
        usage: () => (
          <div style={{ display: 'grid', gap: '1rem', maxWidth: '320px' }}>
            <dev-select theme="light" placeholder="Choose a framework">
              {/* No options provided - empty state will be shown when opened */}
            </dev-select>
          </div>
        ),
      },
    ],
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
    events: [
      {
        name: 'dev-select:change',
        type: 'CustomEvent<{ value: string | string[] }>',
        description: 'Emitted when the selection changes.',
      },
    ],
  },
  combobox: {
    stories: [
      { id: 'default', label: 'Combobox', usage: componentLookup.combobox.usage },
      {
        id: 'empty',
        label: 'Empty/filtered state',
        description: 'Combobox shows an empty state when no options match the search query.',
        usage: () => (
          <div style={{ maxWidth: '320px' }}>
            <dev-combobox theme="light" placeholder="Search frameworks…">
              {/* No options provided - empty state will be shown */}
            </dev-combobox>
          </div>
        ),
      },
    ],
    props: [
      { name: 'placeholder', type: 'string', default: 'Search&hellip;', description: 'Placeholder text for the search input.' },
      { name: 'value', type: 'string', default: '""', description: 'Currently selected value.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Prevents interaction with the combobox.' },
      { name: 'open', type: 'boolean', default: 'false', description: 'Controls dropdown visibility.' },
    ],
    slots: [{ name: '<option>', description: 'Option elements provide searchable items with label and value.' }],
    events: [
      {
        name: 'dev-combobox:change',
        type: 'CustomEvent<{ value: string; label: string }>',
        description: 'Emitted when an option is selected.',
      },
    ],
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
    events: [
      {
        name: 'dev-date-picker:change',
        type: 'CustomEvent<{ mode: string; selected: string | string[] }>',
        description: 'Emitted when date selection changes.',
      },
    ],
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
    events: [
      {
        name: 'dev-input-otp:change',
        type: 'CustomEvent<{ value: string }>',
        description: 'Emitted when the OTP value changes.',
      },
      {
        name: 'dev-input-otp:complete',
        type: 'CustomEvent<{ value: string }>',
        description: 'Emitted when all OTP slots are filled.',
      },
    ],
  },
  sheet: {
    stories: [{ id: 'default', label: 'Sheet', usage: componentLookup.sheet.usage }],
    props: [
      { name: 'open', type: 'boolean', default: 'false', description: 'Controls visibility of the sheet.' },
      { name: 'side', type: 'left | right | top | bottom', default: 'right', description: 'Edge from which the sheet slides in.' },
      { name: 'title', type: 'string', default: '""', description: 'Optional title for the sheet header.' },
    ],
    slots: [{ name: 'default', description: 'Sheet content area.' }],
    events: [
      {
        name: 'dev-sheet:close',
        type: 'CustomEvent<{ reason: "escape" | "overlay" | "button" }>',
        description: 'Emitted when the sheet is closed.',
      },
    ],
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
    events: [
      {
        name: 'dev-command:select',
        type: 'CustomEvent<{ item: HTMLElement }>',
        description: 'Emitted when a command item is selected.',
      },
    ],
  },
  'context-menu': {
    stories: [{ id: 'default', label: 'Context menu', usage: componentLookup['context-menu'].usage }],
    props: [{ name: 'open', type: 'boolean', default: 'false', description: 'Controls visibility of the menu.' }],
    slots: [
      { name: 'default', description: 'No slots; items controlled via setItems() and setTrigger() methods.' },
    ],
    events: [
      {
        name: 'dev-context-menu:item-select',
        type: 'CustomEvent<{ item: HTMLElement }>',
        description: 'Emitted when a context menu item is selected.',
      },
    ],
  },
} satisfies Record<ComponentId, ComponentDoc>;

// Export with ComponentDocs type to allow string indexing
export const componentDocs: ComponentDocs = docs;
