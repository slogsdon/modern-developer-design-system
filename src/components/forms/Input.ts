import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import { escapeHtml, debounce } from '../../utils';
import type { BaseComponentProps, Booleanish, Numberish } from '../props';

export type InputState = 'default' | 'success' | 'error';

export interface InputEventDetail {
  value: string;
  name: string;
}

export interface InputEventMap extends ComponentEventMap {
  'dev-input:input': CustomEvent<InputEventDetail>;
  'dev-input:change': CustomEvent<InputEventDetail>;
}

export interface InputProps extends BaseComponentProps {
  label?: string;
  placeholder?: string;
  required?: Booleanish;
  description?: string;
  'help-text'?: string;
  error?: string;
  multiline?: Booleanish;
  rows?: Numberish;
  type?: string;
  name?: string;
  value?: string;
  state?: InputState;
  disabled?: Booleanish;
}

export class Input extends BaseComponent<InputEventMap> {
  static formAssociated = true;

  private _internals: ElementInternals;
  // Visual state for border/help tone; defaults to neutral.
  private _state: InputState = 'default';
  // Optional label/help copy rendered above/below the control.
  private _label: string = '';
  private _helpText: string = '';
  private _description: string = '';
  private _error: string = '';
  private _required: boolean = false;
  // Whether to render a textarea instead of a single-line input.
  private _multiline: boolean = false;
  // Disabled state mirrored to the underlying control.
  private _disabled: boolean = false;
  // Optional input type/name passthroughs.
  private _type: string = 'text';
  private _name: string = '';
  // Textarea rows when multiline.
  private _rows: number = 3;
  // Current value reflected to attribute for external syncing.
  private _value: string = '';
  // Placeholder text for the control.
  private _placeholder: string = '';
  private emitInput = debounce((value: string) => {
    this.emit('dev-input:input', { value, name: this._name });
  }, 120);
  private emitChange = debounce((value: string) => {
    this.emit('dev-input:change', { value, name: this._name });
  }, 120);

  constructor() {
    super();
    this._internals = this.attachInternals();
  }

  static get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'state',
      'label',
      'help-text',
      'description',
      'error',
      'required',
      'multiline',
      'disabled',
      'type',
      'name',
      'rows',
      'placeholder',
      'value',
    ];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    switch (name) {
      case 'state':
        this._state = (newValue as InputState) || 'default';
        this.render();
        break;
      case 'label':
        this._label = newValue || '';
        this.render();
        break;
      case 'help-text':
        this._helpText = newValue || '';
        this.render();
        break;
      case 'description':
        this._description = newValue || '';
        this.render();
        break;
      case 'error':
        this._error = newValue || '';
        this.render();
        break;
      case 'required':
        this._required = newValue !== null;
        this.render();
        break;
      case 'multiline':
        this._multiline = newValue !== null;
        this.render();
        break;
      case 'disabled':
        this._disabled = newValue !== null;
        this.render();
        break;
      case 'type':
        this._type = newValue || 'text';
        this.render();
        break;
      case 'name':
        this._name = newValue || '';
        this.render();
        break;
      case 'rows': {
        const parsed = parseInt(newValue, 10);
        if (!Number.isNaN(parsed)) {
          this._rows = parsed;
        }
        this.render();
        break;
      }
      case 'placeholder':
        this._placeholder = newValue || '';
        this.render();
        break;
      case 'value':
        this._value = newValue || '';
        this._internals.setFormValue(this._value);
        this.render();
        break;
    }
  }

  get value(): string {
    return this._value;
  }

  set value(val: string) {
    this._value = val;
    this.setAttribute('value', val);
    this._internals.setFormValue(val);
  }

  get state(): InputState {
    return this._state;
  }

  set state(val: InputState) {
    this.setAttribute('state', val);
  }

  get description(): string {
    return this._description;
  }

  set description(val: string) {
    this.setAttribute('description', val);
  }

  get error(): string {
    return this._error;
  }

  set error(val: string) {
    this.setAttribute('error', val);
  }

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

  get type(): string {
    return this._type;
  }

  set type(val: string) {
    this.setAttribute('type', val);
  }

  get name(): string {
    return this._name;
  }

  set name(val: string) {
    this.setAttribute('name', val);
  }

  get multiline(): boolean {
    return this._multiline;
  }

  set multiline(val: boolean) {
    if (val) {
      this.setAttribute('multiline', '');
    } else {
      this.removeAttribute('multiline');
    }
  }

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

  // Form participation API - native validation support
  get form(): HTMLFormElement | null {
    return this._internals.form;
  }

  get validity(): ValidityState {
    return this._internals.validity;
  }

  get validationMessage(): string {
    return this._internals.validationMessage;
  }

  get willValidate(): boolean {
    return this._internals.willValidate;
  }

  checkValidity(): boolean {
    return this._internals.checkValidity();
  }

  reportValidity(): boolean {
    return this._internals.reportValidity();
  }

  setCustomValidity(message: string): void {
    this._internals.setValidity({ customError: message !== '' }, message);
  }

  // Form lifecycle callbacks
  formAssociatedCallback(_form: HTMLFormElement | null): void {
    // Called when element is associated with a form
  }

  formDisabledCallback(disabled: boolean): void {
    this.disabled = disabled;
  }

  formResetCallback(): void {
    this._value = '';
    this._internals.setFormValue('');
    this.removeAttribute('value');
    this.render();
  }

  formStateRestoreCallback(state: string | FormData | File, _mode: 'restore' | 'autocomplete'): void {
    if (typeof state === 'string') {
      this._value = state;
      this._internals.setFormValue(state);
      this.setAttribute('value', state);
    }
  }

  protected render(): void {
    const theme = colors[this._theme];
    const stateTokens = this.getStateTokens();
    const helperText = this._error || this._description || this._helpText;

    // Re-render Shadow DOM on every relevant attribute change to keep markup/styles aligned.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: var(--dev-input-font-family, ${typography.fonts.serif});
        }

        .field {
          display: flex;
          flex-direction: column;
          gap: var(--dev-input-gap, ${spacing[2]});
        }

        label {
          font-size: var(--dev-input-font-size, ${typography.sizes.sm});
          font-weight: var(--dev-input-font-weight, ${typography.weights.semibold});
          color: ${this._disabled ? theme.text.secondary : theme.text.primary};
          display: inline-flex;
          align-items: center;
          gap: var(--dev-input-gap, ${spacing[1]});
        }

        .control {
          width: 100%;
          border: 1px solid ${stateTokens.border};
          border-radius: var(--dev-input-radius, ${borderRadius.sm});
          background: ${stateTokens.background};
          color: var(--dev-input-color, ${theme.text.primary});
          font-size: var(--dev-input-font-size, ${typography.sizes.base});
          line-height: ${typography.lineHeights.normal};
          padding: var(--dev-input-padding, ${spacing[3]}) ${spacing[4]};
          transition: border-color 0.15s ease, background-color 0.15s ease;
          box-sizing: border-box;
          font-family: var(--dev-input-font-family, ${typography.fonts.serif});
        }

        .control::placeholder {
          color: var(--dev-input-color, ${theme.text.secondary});
          opacity: 0.8;
        }

        .control:focus {
          outline: none;
          border-color: ${stateTokens.focus};
        }

        .control:disabled {
          background: var(--dev-input-bg, ${theme.background.secondary});
          color: var(--dev-input-color, ${theme.text.secondary});
          cursor: not-allowed;
        }

        .help {
          font-size: var(--dev-input-font-size, ${typography.sizes.sm});
          color: ${stateTokens.help};
          line-height: ${typography.lineHeights.normal};
          margin: 0;
        }

        .help.error {
          color: ${theme.status.danger.text};
        }

        .required {
          color: ${theme.accent.primary};
          font-weight: var(--dev-input-font-weight, ${typography.weights.semibold});
        }
      </style>
      <div class="field">
        ${this._label ? `<label>${escapeHtml(this._label)}${this._required ? `<span class="required" aria-label="required">*</span>` : ''}</label>` : ''}
        ${this._multiline
          ? `<textarea class="control" name="${escapeHtml(this._name)}" rows="${this._rows}" ${this._disabled ? 'disabled' : ''} ${this._required ? 'required' : ''} placeholder="${escapeHtml(this._placeholder)}">${escapeHtml(this._value)}</textarea>`
          : `<input class="control" type="${escapeHtml(this._type)}" name="${escapeHtml(this._name)}" ${this._disabled ? 'disabled' : ''} ${this._required ? 'required' : ''} placeholder="${escapeHtml(this._placeholder)}" value="${escapeHtml(this._value)}" />`}
        ${helperText ? `<div class="help${this._error ? ' error' : ''}"${this._error ? ' role="alert"' : ''}>${escapeHtml(helperText)}</div>` : ''}
      </div>
    `;

    const control = this._shadowRoot.querySelector(
      '.control'
    ) as HTMLInputElement | HTMLTextAreaElement | null;

    if (control) {
      // Mirror value to state and emit composed events so hosts can listen outside the shadow root.
      control.addEventListener('input', event => {
        const target = event.target as HTMLInputElement | HTMLTextAreaElement;
        this._value = target.value;
        this._internals.setFormValue(this._value);
        this.emitInput(this._value);
      });

      control.addEventListener('change', event => {
        const target = event.target as HTMLInputElement | HTMLTextAreaElement;
        this._value = target.value;
        this._internals.setFormValue(this._value);
        this.emitChange(this._value);
      });
    }
  }

  // Resolve colors for borders, backgrounds, focus outlines, and help text per state.
  private getStateTokens(): {
    border: string;
    background: string;
    focus: string;
    help: string;
  } {
    const effectiveState: InputState = this._error ? 'error' : this._state;
    const theme = colors[this._theme];
    const defaults = {
      border: theme.border.default,
      background: theme.background.primary,
      focus: theme.accent.primary,
      help: theme.text.secondary,
    };

    if (effectiveState === 'success') {
      return {
        ...defaults,
        border: theme.status.success.border,
        focus: theme.status.success.text,
        help: theme.status.success.text,
      };
    }

    if (effectiveState === 'error') {
      return {
        ...defaults,
        border: theme.status.danger.border,
        focus: theme.status.danger.text,
        help: theme.status.danger.text,
      };
    }

    return defaults;
  }

}

customElements.define('dev-input', Input);
