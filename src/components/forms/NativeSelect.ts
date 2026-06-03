import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import { escapeHtml } from '../../utils';
import type { BaseComponentProps, Booleanish } from '../props';

export type NativeSelectState = 'default' | 'success' | 'error';
export type NativeSelectSize = 'sm' | 'md' | 'lg';

export interface NativeSelectProps extends BaseComponentProps {
  state?: NativeSelectState;
  size?: NativeSelectSize;
  disabled?: Booleanish;
  required?: Booleanish;
  value?: string;
  name?: string;
  placeholder?: string;
}

export interface NativeSelectEventMap extends ComponentEventMap {
  'dev-native-select:change': CustomEvent<{ value: string }>;
  'dev-native-select:focus': CustomEvent<{ value: string }>;
  'dev-native-select:blur': CustomEvent<{ value: string }>;
}

/**
 * Native Select Component
 * A styled wrapper around the native HTML select element.
 *
 * @element dev-native-select
 *
 * @fires {CustomEvent<{ value: string }>} dev-native-select:change - Emitted when the value of the select changes.
 * @fires {CustomEvent<{ value: string }>} dev-native-select:focus - Emitted when the select receives focus.
 * @fires {CustomEvent<{ value: string }>} dev-native-select:blur - Emitted when the select loses focus.
 *
 * @attr {'default' | 'success' | 'error'} [state='default'] - The visual state of the select.
 * @attr {'sm' | 'md' | 'lg'} [size='md'] - The size of the select.
 * @attr {boolean} [disabled=false] - Whether the select is disabled.
 * @attr {boolean} [required=false] - Whether the select is required.
 * @attr {string} [value] - The current value of the select.
 * @attr {string} [name] - The name of the select, used in form submission.
 * @attr {string} [placeholder] - A placeholder option to display when no value is selected.
 *
 * @slot - The `option` elements to populate the select.
 *
 * @csspart wrapper - The main wrapper for the select and its arrow.
 * @csspart select - The native select element.
 * @csspart arrow - The custom dropdown arrow.
 *
 * @cssprop --dev-native-select-font-family - The font family for the select.
 * @cssprop --dev-native-select-radius - The border radius of the select.
 * @cssprop --dev-native-select-bg - The background color of the select.
 * @cssprop --dev-native-select-color - The text color of the select.
 * @cssprop --dev-native-select-font-size - The font size for the select text.
 * @cssprop --dev-native-select-padding - The padding of the select.
 *
 * @example
 * ```html
 * <dev-native-select placeholder="Select an option...">
 *   <option value="1">Option 1</option>
 *   <option value="2">Option 2</option>
 * </dev-native-select>
 * ```
 */
export class NativeSelect extends BaseComponent<NativeSelectEventMap> {
  private _state: NativeSelectState = 'default';
  private _size: NativeSelectSize = 'md';
  private _disabled: boolean = false;
  private _required: boolean = false;
  private _value: string = '';
  private _name: string = '';
  private _placeholder: string = '';

  static get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'state',
      'size',
      'disabled',
      'required',
      'value',
      'name',
      'placeholder',
    ];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'state':
        this._state = (newValue as NativeSelectState) || 'default';
        this.render();
        break;
      case 'size':
        this._size = (newValue as NativeSelectSize) || 'md';
        this.render();
        break;
      case 'disabled':
        this._disabled = newValue !== null;
        this.render();
        break;
      case 'required':
        this._required = newValue !== null;
        this.render();
        break;
      case 'value':
        this._value = newValue || '';
        this.updateSelectValue();
        break;
      case 'name':
        this._name = newValue || '';
        this.render();
        break;
      case 'placeholder':
        this._placeholder = newValue || '';
        this.render();
        break;
    }
  }

  /**
   * The current value of the select.
   * @type {string}
   * @default ''
   */
  get value(): string {
    return this._value;
  }

  set value(val: string) {
    this._value = val;
    this.setAttribute('value', val);
  }

  /**
   * The visual state of the select.
   * @type {NativeSelectState}
   * @default 'default'
   */
  get state(): NativeSelectState {
    return this._state;
  }

  set state(val: NativeSelectState) {
    this.setAttribute('state', val);
  }

  /**
   * Whether the select is disabled.
   * @type {boolean}
   * @default false
   */
  get disabled(): boolean {
    return this._disabled;
  }

  set disabled(val: boolean) {
    if (val) {
      this.setAttribute('disabled', '');
    } else {
      this.removeAttribute('disabled');
    }
  }

  /**
   * Whether the select is required.
   * @type {boolean}
   * @default false
   */
  get required(): boolean {
    return this._required;
  }

  set required(val: boolean) {
    if (val) {
      this.setAttribute('required', '');
    } else {
      this.removeAttribute('required');
    }
  }

  protected render(): void {
    const theme = colors[this._theme];
    const stateTokens = this.getStateTokens();
    const sizeStyles = this.getSizeStyles();

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: var(--dev-native-select-font-family, ${typography.fonts.serif});
        }

        .select-wrapper {
          position: relative;
          width: 100%;
        }

        select {
          appearance: none;
          width: 100%;
          border: 1px solid ${stateTokens.border};
          border-radius: var(--dev-native-select-radius, ${borderRadius.sm});
          background: ${stateTokens.background};
          color: var(--dev-native-select-color, ${theme.text.primary});
          font-size: var(--dev-native-select-font-size, ${typography.sizes.base});
          font-family: var(--dev-native-select-font-family, ${typography.fonts.serif});
          line-height: ${typography.lineHeights.normal};
          ${sizeStyles}
          transition: border-color 0.15s ease, background-color 0.15s ease;
          cursor: pointer;
          outline: none;
        }

        select:focus {
          border-color: ${stateTokens.focus};
        }

        select:disabled {
          background: var(--dev-native-select-bg, ${theme.background.secondary});
          color: var(--dev-native-select-color, ${theme.text.secondary});
          cursor: not-allowed;
        }

        select option {
          background: var(--dev-native-select-bg, ${theme.background.primary});
          color: var(--dev-native-select-color, ${theme.text.primary});
        }

        select option:disabled {
          color: var(--dev-native-select-color, ${theme.text.secondary});
        }

        /* Custom dropdown arrow */
        .arrow {
          position: absolute;
          right: ${spacing[4]};
          top: 50%;
          transform: translateY(-50%);
          pointer-events: none;
          width: 0;
          height: 0;
          border-left: 5px solid transparent;
          border-right: 5px solid transparent;
          border-top: 5px solid ${this._disabled ? theme.text.secondary : theme.text.primary};
        }

        ::slotted(option) {
          background: var(--dev-native-select-bg, ${theme.background.primary});
          color: var(--dev-native-select-color, ${theme.text.primary});
        }
      </style>
      <div class="select-wrapper" part="wrapper">
        <select
          part="select"
          ${this._disabled ? 'disabled' : ''}
          ${this._required ? 'required' : ''}
          ${this._name ? `name="${escapeHtml(this._name)}"` : ''}
          aria-invalid="${this._state === 'error'}"
        >
          ${this._placeholder ? `<option value="" disabled ${!this._value ? 'selected' : ''}>${escapeHtml(this._placeholder)}</option>` : ''}
          <slot></slot>
        </select>
        <div class="arrow" part="arrow"></div>
      </div>
    `;

    const select = this._shadowRoot.querySelector('select');

    if (select) {
      // Set initial value
      if (this._value) {
        select.value = this._value;
      }

      // Emit change events
      select.addEventListener('change', event => {
        const target = event.target as HTMLSelectElement;
        this._value = target.value;
        this.emit('dev-native-select:change', { value: this._value });
      });

      // Emit focus events
      select.addEventListener('focus', () => {
        this.emit('dev-native-select:focus', { value: this._value });
      });

      // Emit blur events
      select.addEventListener('blur', () => {
        this.emit('dev-native-select:blur', { value: this._value });
      });
    }
  }

  private updateSelectValue(): void {
    const select = this._shadowRoot.querySelector('select');
    if (select) {
      select.value = this._value;
    }
  }

  private getStateTokens(): {
    border: string;
    background: string;
    focus: string;
  } {
    const theme = colors[this._theme];
    const defaults = {
      border: theme.border.default,
      background: theme.background.primary,
      focus: theme.accent.primary,
    };

    if (this._state === 'success') {
      return {
        ...defaults,
        border: theme.status.success.border,
        focus: theme.status.success.text,
      };
    }

    if (this._state === 'error') {
      return {
        ...defaults,
        border: theme.status.danger.border,
        focus: theme.status.danger.text,
      };
    }

    return defaults;
  }

  private getSizeStyles(): string {
    const sizes = {
      sm: `
        padding: var(--dev-native-select-padding, ${spacing[2]}) ${spacing[8]} ${spacing[2]} ${spacing[3]};
        font-size: var(--dev-native-select-font-size, ${typography.sizes.sm});
      `,
      md: `
        padding: var(--dev-native-select-padding, ${spacing[3]}) ${spacing[10]} ${spacing[3]} ${spacing[4]};
        font-size: var(--dev-native-select-font-size, ${typography.sizes.base});
      `,
      lg: `
        padding: var(--dev-native-select-padding, ${spacing[4]}) ${spacing[12]} ${spacing[4]} ${spacing[5]};
        font-size: var(--dev-native-select-font-size, ${typography.sizes.lg});
      `,
    };

    return sizes[this._size];
  }

  /**
   * Public method to focus the select
   */
  public focus(): void {
    const select = this._shadowRoot.querySelector('select');
    if (select) {
      select.focus();
    }
  }

  /**
   * Public method to blur the select
   */
  public blur(): void {
    const select = this._shadowRoot.querySelector('select');
    if (select) {
      select.blur();
    }
  }
}

customElements.define('dev-native-select', NativeSelect);
