// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { h } from '../jsx-factory';
import type { DomainComponentCatalog } from '../types';

export const forms = {
  title: 'Forms',
  items: {
    button: {
      title: 'Button',
      description:
        'Interactive buttons with three visual variants and sizes. Use primary for main actions (submit, save), secondary for supporting actions (cancel, back), and ghost for low-emphasis actions (help, dismiss). Ideal for forms, modals, toolbars, and CTAs.',
      usage: () => (
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <dev-button theme="light" variant="primary">Primary</dev-button>
          <dev-button theme="light" variant="secondary">Secondary</dev-button>
          <dev-button theme="light" variant="ghost">Ghost</dev-button>
          <dev-button theme="light" variant="primary" size="sm">Small</dev-button>
          <dev-button theme="light" variant="primary" size="lg">Large</dev-button>
        </div>
      ),
    },
    checkbox: {
      title: 'Checkbox',
      description:
        'Accessible checkbox for binary yes/no selections. Perfect for settings, preferences, terms acceptance, and multi-select lists. Supports keyboard navigation and screen readers. Use for independent options where multiple selections are allowed.',
      usage: () => (
        <div style={{ display: 'grid', gap: '0.75rem' }}>
          <dev-checkbox theme="light" checked>Remember me</dev-checkbox>
          <dev-checkbox theme="light">Email updates</dev-checkbox>
        </div>
      ),
    },
    input: {
      title: 'Input',
      description:
        'Versatile text input with built-in label, description, and error states. Supports single-line text or multiline textarea mode. Use for forms, search, user profile fields, and data entry. Includes validation states (success/error) and required field indicators.',
      usage: () => (
        <div style={{ display: 'grid', gap: '1rem' }}>
          <dev-input theme="light" label="Email" required description="We'll never share your email." placeholder="you@example.com"></dev-input>
          <dev-input theme="light" label="Notes" multiline rows="4" help-text="Keep it concise."></dev-input>
          <dev-input theme="light" label="Username" required error="Username is already taken"></dev-input>
        </div>
      ),
    },
    'number-stepper': {
      title: 'Number Stepper',
      description:
        'Numeric input with +/- buttons for precise value control. Ideal for quantities, settings with bounded ranges (threads, retry counts), or any numeric value where users need fine-grained control. Prevents invalid input and respects min/max boundaries.',
      usage: () => (
        <dev-number-stepper theme="light" label="Concurrency" min="1" max="32" step="1" value="6"></dev-number-stepper>
      ),
    },
    'radio-group': {
      title: 'Radio Group',
      description:
        'Mutually exclusive single-choice selector. Use standard radio style for forms/surveys, or segmented variant (pill-shaped buttons) for filter controls and view switchers. Perfect for pricing tiers, time intervals, and any scenario requiring exactly one selection.',
      usage: () => (
        <div style={{ display: 'grid', gap: '1rem' }}>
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
        </div>
      ),
    },
    slider: {
      title: 'Slider',
      description:
        'Visual range input for selecting numeric values by dragging. Best for approximate values, settings with visual feedback (volume, brightness, retention periods), or when the relative position matters more than exact numbers. More intuitive than steppers for large ranges.',
      usage: () => (
        <dev-slider theme="light" label="Retention days" min="7" max="90" value="30"></dev-slider>
      ),
    },
    toggle: {
      title: 'Toggle',
      description:
        'On/off switch for instant state changes. Use instead of checkbox when the action takes immediate effect (like enabling a feature or switching modes). Common in settings panels, feature flags, and environment switchers. Provides clear visual feedback for binary states.',
      usage: () => (
        <div style={{ display: 'grid', gap: '0.75rem' }}>
          <dev-toggle theme="light" checked>Live mode</dev-toggle>
          <dev-toggle theme="light">Preview mode</dev-toggle>
        </div>
      ),
    },
    'button-group': {
      title: 'Button Group',
      description:
        'Visually connects related buttons with shared borders. Perfect for alignment controls, view switchers (list/grid/gallery), or formatting toolbars. Groups logically related actions to reduce visual clutter. Supports horizontal or vertical orientation.',
      usage: () => (
        <div style={{ display: 'grid', gap: '1rem' }}>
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
        </div>
      ),
    },
    'input-group': {
      title: 'Input Group',
      description:
        'Combines text inputs with prefix/suffix labels or icons. Essential for URLs (https://), currency ($ USD), units (%, GB, ms), or decorative icons (search magnifying glass). Creates clear context for input values and reduces user confusion.',
      usage: () => (
        <div style={{ display: 'grid', gap: '1rem' }}>
          <dev-input-group theme="light">
            <span slot="prefix">https://</span>
            <input type="text" placeholder="example.com" style={{ border: 'none', outline: 'none', padding: '0.75rem' }} />
          </dev-input-group>
          <dev-input-group theme="light">
            <input type="number" placeholder="0.00" style={{ border: 'none', outline: 'none', padding: '0.75rem' }} />
            <span slot="suffix">USD</span>
          </dev-input-group>
        </div>
      ),
    },
    'toggle-group': {
      title: 'Toggle Group',
      description:
        'Toggle buttons supporting single or multiple selections. Use single mode for alignment/view controls (mutually exclusive). Use multiple mode for text formatting (bold + italic + underline) or filter tags. More visual than radio groups or checkboxes.',
      usage: () => (
        <div style={{ display: 'grid', gap: '1rem' }}>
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
        </div>
      ),
    },
    select: {
      title: 'Select',
      description:
        'Dropdown menu for choosing from predefined options. Use for small-to-medium lists (under 20 items) where users pick one or multiple values. Supports keyboard navigation (arrows, Enter, Esc). For searchable lists, use Combobox instead. Common in filters, settings, and forms.',
      usage: () => (
        <div style={{ display: 'grid', gap: '1rem', maxWidth: '320px' }}>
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
        </div>
      ),
    },
    combobox: {
      title: 'Combobox',
      description:
        "Searchable dropdown with live filtering. Essential for long lists (countries, timezones, libraries) where typing is faster than scrolling. Combines text input with select functionality. Use when users know what they're looking for or lists exceed 20+ items.",
      usage: () => (
        <div style={{ maxWidth: '320px' }}>
          <dev-combobox theme="light" placeholder="Search frameworks&hellip;" value="react">
            <option value="react">React</option>
            <option value="vue">Vue</option>
            <option value="angular">Angular</option>
            <option value="svelte">Svelte</option>
            <option value="solid">Solid</option>
            <option value="preact">Preact</option>
            <option value="lit">Lit</option>
          </dev-combobox>
        </div>
      ),
    },
    'date-picker': {
      title: 'Date Picker',
      description:
        'Visual calendar for selecting dates. Supports single dates (appointments, deadlines), multiple dates (recurring events), or date ranges (booking systems, reports). Better UX than manual text entry. Prevents invalid dates and formats consistently as ISO strings.',
      usage: () => {
        const datePicker = (<dev-date-picker id="datePickerRange" theme="light" label="Availability" mode="range" value='["2024-08-05","2024-08-09"]'></dev-date-picker>);
        const datePicker2 = (<dev-date-picker id="datePickerSingle" theme="light" placeholder="Pick a launch date"></dev-date-picker>);
        datePicker.addEventListener('date-change', (e: CustomEvent) => {
          console.log('Date changed', e.detail);
        });
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (globalThis as any).__appendSupportScript?.(`
  const rangePicker = document.getElementById('datePickerRange');
  rangePicker?.addEventListener('date-change', (e) => {
    console.log('Date changed', e.detail);
  });
        `);
        return (
          <div style={{ display: 'grid', gap: '1rem', maxWidth: '340px' }}>
            {datePicker}
            {datePicker2}
          </div>
        );
      },
    },
    'input-otp': {
      title: 'Input OTP',
      description:
        'Specialized input for one-time passwords and verification codes. Auto-advances between character slots for seamless entry. Perfect for 2FA flows, SMS verification, or security codes. Handles paste events intelligently and provides clear visual feedback per digit.',
      usage: () => (
        <div style={{ display: 'grid', gap: '1rem' }}>
          <dev-input-otp theme="light" length="6" type="number"></dev-input-otp>
          <dev-input-otp theme="light" length="4" type="number"></dev-input-otp>
        </div>
      ),
    },
    form: {
      title: 'Form',
      description:
        'Container for managing form state, validation, and submissions. Automatically collects values from named inputs and dispatches form-submit events with structured data. Handles reset/submit buttons. Use for login, signup, settings, or any multi-field data entry.',
      usage: () => {
        const form = (<dev-form id="demoForm" theme="light">
          <div style={{ display: 'grid', gap: '1rem', maxWidth: '400px' }}>
            <dev-input theme="light" label="Email" required name="email" placeholder="you@example.com"></dev-input>
            <dev-input theme="light" label="Password" required name="password" type="password" placeholder="••••••••"></dev-input>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <dev-button theme="light" type="submit">Submit</dev-button>
              <dev-button theme="light" variant="secondary" type="reset">Reset</dev-button>
            </div>
          </div>
        </dev-form>);
        form.addEventListener('form-submit', (e: CustomEvent) => {
          console.log('Form submitted:', e.detail.data);
          alert('Form submitted! Check console for data.');
        });
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (globalThis as any).__appendSupportScript?.(`
  const demoForm = document.getElementById('demoForm');
  demoForm?.addEventListener('form-submit', (e) => {
    console.log('Form submitted:', e.detail.data);
    alert('Form submitted! Check console for data.');
  });
        `);
        return form;
      },
    },
  },
} as const satisfies DomainComponentCatalog;
