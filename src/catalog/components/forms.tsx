// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { h, Fragment } from '../jsx-factory';
import type { DomainComponentCatalog } from '../types';

export const forms = {
  title: 'Forms',
  items: {
    button: {
      title: 'Button',
      description: '',
      usage: () => (
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <dev-button theme="light" variant="primary">Primary</dev-button>
          <dev-button theme="light" variant="secondary">Secondary</dev-button>
          <dev-button theme="light" variant="ghost">Ghost</dev-button>
          <dev-button theme="light" variant="primary" size="sm">Small</dev-button>
          <dev-button theme="light" variant="primary" size="lg">Large</dev-button>
        </div>
      ),
      stories: {
        'variants': {
          label: 'Variants + sizes',
          description: 'Interactive buttons with three visual variants and sizes. Use primary for main actions (submit, save), secondary for supporting actions (cancel, back), and ghost for low-emphasis actions (help, dismiss). Ideal for forms, modals, toolbars, and CTAs.',
        },
        'disabled': {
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
        'loading': {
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
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Demonstrates complete customization: pill shape, bold colors, custom sizes, and focus rings',
          usage: () => (
            <>
              <style>{`
                .custom-button-cyber {
                  --dev-button-primary-bg: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                  --dev-button-primary-text: #ffffff;
                  --dev-button-radius: 9999px;
                  --dev-button-md-padding-x: 40px;
                  --dev-button-md-padding-y: 16px;
                  --dev-button-md-font-size: 18px;
                  --dev-button-font-weight: 700;
                  --dev-button-primary-hover-opacity: 0.85;
                  --dev-button-focus-outline-color: #764ba2;
                  --dev-button-focus-outline-width: 3px;
                  --dev-button-focus-outline-offset: 4px;
                }
                .custom-button-neon {
                  --dev-button-secondary-bg: #000000;
                  --dev-button-secondary-border: #00ff00;
                  --dev-button-secondary-text: #00ff00;
                  --dev-button-radius: 4px;
                  --dev-button-font-weight: 600;
                  --dev-button-md-padding-x: 28px;
                  --dev-button-secondary-hover-border: #00ffff;
                }
                .custom-button-danger {
                  --dev-button-ghost-bg: transparent;
                  --dev-button-ghost-text: #dc2626;
                  --dev-button-ghost-hover-bg: #fee2e2;
                  --dev-button-radius: 8px;
                  --dev-button-font-weight: 600;
                }
              `}</style>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <dev-button theme="light" variant="primary" class="custom-button-cyber">
                  Gradient Pill
                </dev-button>
                <dev-button theme="light" variant="secondary" class="custom-button-neon">
                  Neon Border
                </dev-button>
                <dev-button theme="light" variant="ghost" class="custom-button-danger">
                  Danger Ghost
                </dev-button>
              </div>
            </>
          ),
        },
      },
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
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize checkbox appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-checkbox-1 {
                  --dev-checkbox-checked-bg: #dc2626;
                  --dev-checkbox-checked-border: #dc2626;
                }
                .custom-checkbox-2 {
                  --dev-checkbox-size: 24px;
                  --dev-checkbox-radius: 8px;
                  --dev-checkbox-checked-bg: #7c3aed;
                }
              `}</style>
              <div style={{ display: 'grid', gap: '0.75rem' }}>
                <dev-checkbox theme="light" checked class="custom-checkbox-1">
                  Red checkbox
                </dev-checkbox>
                <dev-checkbox theme="light" checked class="custom-checkbox-2">
                  Large purple checkbox
                </dev-checkbox>
              </div>
            </>
          ),
        },
      },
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
      stories: {
        'default': {
          label: 'Text + textarea',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize input appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-input-1 {
                  --dev-input-border-color: #0891b2;
                  --dev-input-focus-border-color: #0e7490;
                  --dev-input-radius: 12px;
                }
                .custom-input-2 {
                  --dev-input-bg: #fef3c7;
                  --dev-input-border-color: #fbbf24;
                  --dev-input-padding-x: 20px;
                }
              `}</style>
              <div style={{ display: 'grid', gap: '1rem' }}>
                <dev-input theme="light" label="Cyan themed" placeholder="Custom cyan input" class="custom-input-1"></dev-input>
                <dev-input theme="light" label="Yellow themed" placeholder="Custom yellow input" class="custom-input-2"></dev-input>
              </div>
            </>
          ),
        },
      },
    },
    'number-stepper': {
      title: 'Number Stepper',
      description:
        'Numeric input with +/- buttons for precise value control. Ideal for quantities, settings with bounded ranges (threads, retry counts), or any numeric value where users need fine-grained control. Prevents invalid input and respects min/max boundaries.',
      usage: () => (
        <dev-number-stepper theme="light" label="Concurrency" min="1" max="32" step="1" value="6"></dev-number-stepper>
      ),
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize number stepper appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-stepper {
                  --dev-number-stepper-button-bg: #8b5cf6;
                  --dev-number-stepper-button-text: white;
                  --dev-number-stepper-input-width: 80px;
                  --dev-number-stepper-radius: 8px;
                }
              `}</style>
              <dev-number-stepper theme="light" label="Purple themed" min="1" max="50" value="10" class="custom-stepper"></dev-number-stepper>
            </>
          ),
        },
      },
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
      stories: {
        'default': {
          label: 'Inline + segmented',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize radio group appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-radio-1 {
                  --dev-radio-group-checked-bg: #059669;
                  --dev-radio-group-checked-border: #059669;
                }
                .custom-radio-2 {
                  --dev-radio-group-segmented-bg: #fef3c7;
                  --dev-radio-group-segmented-selected-bg: #fbbf24;
                  --dev-radio-group-segmented-selected-text: #78350f;
                }
              `}</style>
              <div style={{ display: 'grid', gap: '1rem' }}>
                <dev-radio-group theme="light" value="pro" class="custom-radio-1">
                  <option value="free">Free</option>
                  <option value="pro">Pro</option>
                  <option value="enterprise">Enterprise</option>
                </dev-radio-group>
                <dev-radio-group theme="light" variant="segmented" value="weekly" class="custom-radio-2">
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </dev-radio-group>
              </div>
            </>
          ),
        },
      },
    },
    slider: {
      title: 'Slider',
      description:
        'Visual range input for selecting numeric values by dragging. Best for approximate values, settings with visual feedback (volume, brightness, retention periods), or when the relative position matters more than exact numbers. More intuitive than steppers for large ranges.',
      usage: () => (
        <dev-slider theme="light" label="Retention days" min="7" max="90" value="30"></dev-slider>
      ),
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize slider appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-slider-1 {
                  --dev-slider-track-bg: #e0e7ff;
                  --dev-slider-fill-bg: #4f46e5;
                  --dev-slider-thumb-bg: #4338ca;
                }
                .custom-slider-2 {
                  --dev-slider-track-height: 8px;
                  --dev-slider-thumb-size: 24px;
                  --dev-slider-fill-bg: #dc2626;
                }
              `}</style>
              <div style={{ display: 'grid', gap: '1.5rem' }}>
                <dev-slider theme="light" label="Indigo theme" min="0" max="100" value="65" class="custom-slider-1"></dev-slider>
                <dev-slider theme="light" label="Larger slider" min="0" max="100" value="40" class="custom-slider-2"></dev-slider>
              </div>
            </>
          ),
        },
      },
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
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize toggle appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-toggle-1 {
                  --dev-toggle-checked-bg: #dc2626;
                  --dev-toggle-thumb-bg: white;
                }
                .custom-toggle-2 {
                  --dev-toggle-width: 60px;
                  --dev-toggle-height: 30px;
                  --dev-toggle-checked-bg: #7c3aed;
                  --dev-toggle-thumb-size: 26px;
                }
              `}</style>
              <div style={{ display: 'grid', gap: '0.75rem' }}>
                <dev-toggle theme="light" checked class="custom-toggle-1">
                  Red toggle
                </dev-toggle>
                <dev-toggle theme="light" checked class="custom-toggle-2">
                  Larger purple toggle
                </dev-toggle>
              </div>
            </>
          ),
        },
      },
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
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize button group appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-button-group {
                  --dev-button-group-gap: 0;
                  --dev-button-secondary-border: #0891b2;
                  --dev-button-secondary-text: #0e7490;
                }
              `}</style>
              <dev-button-group theme="light" class="custom-button-group">
                <dev-button theme="light" variant="secondary">Option A</dev-button>
                <dev-button theme="light" variant="secondary">Option B</dev-button>
                <dev-button theme="light" variant="secondary">Option C</dev-button>
              </dev-button-group>
            </>
          ),
        },
      },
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
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize input group appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-input-group {
                  --dev-input-group-prefix-bg: #dbeafe;
                  --dev-input-group-prefix-text: #1e40af;
                  --dev-input-group-border-color: #3b82f6;
                  --dev-input-group-radius: 10px;
                }
              `}</style>
              <dev-input-group theme="light" class="custom-input-group">
                <span slot="prefix">$</span>
                <input type="number" placeholder="0.00" style={{ border: 'none', outline: 'none', padding: '0.75rem' }} />
                <span slot="suffix">USD</span>
              </dev-input-group>
            </>
          ),
        },
      },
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
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize toggle group appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-toggle-group {
                  --dev-toggle-group-selected-bg: #7c3aed;
                  --dev-toggle-group-selected-text: white;
                  --dev-toggle-group-border: #a78bfa;
                  --dev-toggle-group-radius: 8px;
                }
              `}</style>
              <dev-toggle-group theme="light" type="single" value="center" class="custom-toggle-group">
                <span value="left">Left</span>
                <span value="center">Center</span>
                <span value="right">Right</span>
              </dev-toggle-group>
            </>
          ),
        },
      },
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
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'empty': {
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
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize select appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-select {
                  --dev-select-border-color: #d946ef;
                  --dev-select-focus-border-color: #c026d3;
                  --dev-select-dropdown-bg: #fdf4ff;
                  --dev-select-option-hover-bg: #f5d0fe;
                  --dev-select-radius: 10px;
                }
              `}</style>
              <div style={{ maxWidth: '320px' }}>
                <dev-select theme="light" placeholder="Choose a framework" value="react" class="custom-select">
                  <option value="react">React</option>
                  <option value="vue">Vue</option>
                  <option value="svelte">Svelte</option>
                  <option value="solid">Solid</option>
                </dev-select>
              </div>
            </>
          ),
        },
      },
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
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'empty': {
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
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize combobox appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-combobox {
                  --dev-combobox-border-color: #0891b2;
                  --dev-combobox-focus-border-color: #0e7490;
                  --dev-combobox-dropdown-bg: #ecfeff;
                  --dev-combobox-option-hover-bg: #06b6d4;
                  --dev-combobox-option-hover-text: white;
                }
              `}</style>
              <div style={{ maxWidth: '320px' }}>
                <dev-combobox theme="light" placeholder="Search frameworks…" value="react" class="custom-combobox">
                  <option value="react">React</option>
                  <option value="vue">Vue</option>
                  <option value="angular">Angular</option>
                  <option value="svelte">Svelte</option>
                </dev-combobox>
              </div>
            </>
          ),
        },
      },
    },
    'date-picker': {
      title: 'Date Picker',
      description:
        'Visual calendar for selecting dates. Supports single dates (appointments, deadlines), multiple dates (recurring events), or date ranges (booking systems, reports). Better UX than manual text entry. Prevents invalid dates and formats consistently as ISO strings.',
      usage: () => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (globalThis as any).__appendSupportScript?.(`
  const rangePicker = document.getElementById('datePickerRange');
  rangePicker?.addEventListener('date-change', (e) => {
    console.log('Date changed', e.detail);
  });
        `);
        return (
          <div style={{ display: 'grid', gap: '1rem', maxWidth: '340px' }}>
            <dev-date-picker id="datePickerRange" theme="light" label="Availability" mode="range" value='["2024-08-05","2024-08-09"]'></dev-date-picker>
            <dev-date-picker id="datePickerSingle" theme="light" placeholder="Pick a launch date"></dev-date-picker>
          </div>
        );
      },
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize date picker appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-date-picker {
                  --dev-date-picker-selected-bg: #7c3aed;
                  --dev-date-picker-selected-text: white;
                  --dev-date-picker-range-bg: #f3e8ff;
                  --dev-date-picker-today-border: #7c3aed;
                }
              `}</style>
              <div style={{ maxWidth: '340px' }}>
                <dev-date-picker theme="light" label="Custom styled" mode="range" class="custom-date-picker"></dev-date-picker>
              </div>
            </>
          ),
        },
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
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize OTP input appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-otp {
                  --dev-input-otp-slot-width: 50px;
                  --dev-input-otp-slot-height: 60px;
                  --dev-input-otp-slot-border-color: #0891b2;
                  --dev-input-otp-slot-focus-border-color: #0e7490;
                  --dev-input-otp-slot-radius: 12px;
                  --dev-input-otp-font-size: 24px;
                }
              `}</style>
              <dev-input-otp theme="light" length="4" type="number" class="custom-otp"></dev-input-otp>
            </>
          ),
        },
      },
    },
    form: {
      title: 'Form',
      description:
        'Container for managing form state, validation, and submissions. Automatically collects values from named inputs and dispatches form-submit events with structured data. Handles reset/submit buttons. Use for login, signup, settings, or any multi-field data entry.',
      usage: () => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (globalThis as any).__appendSupportScript?.(`
  const demoForm = document.getElementById('demoForm');
  demoForm?.addEventListener('form-submit', (e) => {
    console.log('Form submitted:', e.detail.data);
    alert('Form submitted! Check console for data.');
  });
        `);
        return (
          <dev-form id="demoForm" theme="light">
            <div style={{ display: 'grid', gap: '1rem', maxWidth: '400px' }}>
              <dev-input theme="light" label="Email" required name="email" placeholder="you@example.com"></dev-input>
              <dev-input theme="light" label="Password" required name="password" type="password" placeholder="••••••••"></dev-input>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <dev-button theme="light" type="submit">Submit</dev-button>
                <dev-button theme="light" variant="secondary" type="reset">Reset</dev-button>
              </div>
            </div>
          </dev-form>
        );
      },
      stories: {
        'default': {
          label: 'Default',
          description: '',
        },
        'css-custom-properties': {
          label: 'CSS Custom Properties',
          description: 'Customize form appearance using CSS custom properties',
          usage: () => (
            <>
              <style>{`
                .custom-form {
                  --dev-form-gap: 1.5rem;
                  --dev-input-border-color: #6366f1;
                  --dev-input-focus-border-color: #4f46e5;
                  --dev-button-primary-bg: #6366f1;
                }
              `}</style>
              <dev-form theme="light" class="custom-form">
                <div style={{ display: 'grid', gap: '1rem', maxWidth: '400px' }}>
                  <dev-input theme="light" label="Email" required name="email" placeholder="you@example.com"></dev-input>
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <dev-button theme="light" type="submit">Submit</dev-button>
                  </div>
                </div>
              </dev-form>
            </>
          ),
        },
      },
    },
  },
} as const satisfies DomainComponentCatalog;
