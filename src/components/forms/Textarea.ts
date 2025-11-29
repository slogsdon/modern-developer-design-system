/**
 * Textarea Component
 * Multi-line text input component
 * - Supports auto-resize functionality
 * - Configurable rows and max rows
 * - State variants for validation feedback
 */

import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import { escapeHtml } from '../../utils';
import type { BaseComponentProps, Booleanish, Numberish } from '../props';

export type TextareaState = 'default' | 'success' | 'error';
export type TextareaResize = 'none' | 'vertical' | 'horizontal' | 'both' | 'auto';

export interface TextareaProps extends BaseComponentProps {
  state?: TextareaState;
  disabled?: Booleanish;
  readonly?: Booleanish;
  required?: Booleanish;
  rows?: Numberish;
  'max-rows'?: Numberish;
  placeholder?: string;
  value?: string;
  resize?: TextareaResize;
  name?: string;
}

export class Textarea extends BaseComponent {
  static formAssociated = true;

  private _internals: ElementInternals;
  private _state: TextareaState = 'default';
  private _disabled: boolean = false;
  private _readonly: boolean = false;
  private _required: boolean = false;
  private _rows: number = 3;
  private _maxRows: number | null = null;
  private _value: string = '';
  private _placeholder: string = '';
  private _resize: TextareaResize = 'vertical';
  private _name: string = '';

  constructor() {
    super();
    try {
      this._internals = this.attachInternals();
    } catch {
      this._internals = null as unknown as ElementInternals;
    }
  }

  static get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'state',
      'disabled',
      'readonly',
      'required',
      'rows',
      'max-rows',
      'placeholder',
      'value',
      'resize',
      'name',
    ];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    switch (name) {
      case 'state':
        this._state = (newValue as TextareaState) || 'default';
        this.render();
        break;
      case 'disabled':
        this._disabled = newValue !== null;
        this.render();
        break;
      case 'readonly':
        this._readonly = newValue !== null;
        this.render();
        break;
      case 'required':
        this._required = newValue !== null;
        this.render();
        break;
      case 'rows': {
        const parsed = parseInt(newValue, 10);
        if (!Number.isNaN(parsed) && parsed > 0) {
          this._rows = parsed;
        }
        this.render();
        break;
      }
      case 'max-rows': {
        const parsed = parseInt(newValue, 10);
        if (!Number.isNaN(parsed) && parsed > 0) {
          this._maxRows = parsed;
        } else {
          this._maxRows = null;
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
        this._internals?.setFormValue(this._value);
        this.render();
        break;
      case 'resize':
        this._resize = (newValue as TextareaResize) || 'vertical';
        this.render();
        break;
      case 'name':
        this._name = newValue || '';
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
    this._internals?.setFormValue(val);
  }

  get state(): TextareaState {
    return this._state;
  }

  set state(val: TextareaState) {
    this.setAttribute('state', val);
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

  get readonly(): boolean {
    return this._readonly;
  }

  set readonly(val: boolean) {
    if (val) {
      this.setAttribute('readonly', '');
    } else {
      this.removeAttribute('readonly');
    }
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

  protected render(): void {
    const theme = colors[this._theme];
    const stateTokens = this.getStateTokens();
    const resizeStyle = this._resize === 'auto' ? 'none' : this._resize;

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: ${typography.fonts.sans};
        }

        .textarea-wrapper {
          position: relative;
          width: 100%;
        }

        textarea {
          width: 100%;
          min-height: calc(${this._rows} * 1.5em + ${spacing[6]});
          ${this._maxRows ? `max-height: calc(${this._maxRows} * 1.5em + ${spacing[6]});` : ''}
          border: 1px solid ${stateTokens.border};
          border-radius: ${borderRadius.sm};
          background: ${stateTokens.background};
          color: ${theme.text.primary};
          font-size: ${typography.sizes.base};
          line-height: ${typography.lineHeights.normal};
          padding: ${spacing[3]} ${spacing[4]};
          transition: border-color 0.15s ease, background-color 0.15s ease;
          box-sizing: border-box;
          font-family: ${typography.fonts.sans};
          resize: ${resizeStyle};
          outline: none;
        }

        textarea::placeholder {
          color: ${theme.text.secondary};
          opacity: 0.8;
        }

        textarea:focus {
          border-color: ${stateTokens.focus};
          outline: none;
        }

        textarea:disabled {
          background: ${theme.background.secondary};
          color: ${theme.text.secondary};
          cursor: not-allowed;
        }

        textarea:read-only {
          background: ${theme.background.secondary};
          color: ${theme.text.primary};
          cursor: default;
        }

        /* Character count indicator */
        .char-count {
          position: absolute;
          bottom: ${spacing[2]};
          right: ${spacing[2]};
          font-size: ${typography.sizes.xs};
          color: ${theme.text.secondary};
          background: ${theme.background.primary};
          padding: ${spacing[1]} ${spacing[2]};
          border-radius: ${borderRadius.sm};
          pointer-events: none;
        }
      </style>
      <div class="textarea-wrapper">
        <textarea
          rows="${this._rows}"
          ${this._disabled ? 'disabled' : ''}
          ${this._readonly ? 'readonly' : ''}
          ${this._required ? 'required' : ''}
          ${this._name ? `name="${escapeHtml(this._name)}"` : ''}
          placeholder="${escapeHtml(this._placeholder)}"
          aria-invalid="${this._state === 'error'}"
        >${escapeHtml(this._value)}</textarea>
        <slot name="char-count"></slot>
      </div>
    `;

    const textarea = this._shadowRoot.querySelector('textarea');

    if (textarea) {
      // Auto-resize functionality
      if (this._resize === 'auto') {
        const autoResize = () => {
          textarea.style.height = 'auto';
          const newHeight = textarea.scrollHeight;
          const maxHeight = this._maxRows
            ? parseFloat(getComputedStyle(textarea).lineHeight) * this._maxRows +
              parseInt(spacing[6], 10)
            : Infinity;
          textarea.style.height = `${Math.min(newHeight, maxHeight)}px`;
        };

        textarea.addEventListener('input', autoResize);
        // Initial resize
        setTimeout(autoResize, 0);
      }

      // Emit input events
      textarea.addEventListener('input', event => {
        const target = event.target as HTMLTextAreaElement;
        this._value = target.value;
        this._internals?.setFormValue(this._value);
        this.dispatchEvent(
          new CustomEvent('input', {
            detail: { value: this._value },
            bubbles: true,
            composed: true,
          })
        );
      });

      // Emit change events
      textarea.addEventListener('change', event => {
        const target = event.target as HTMLTextAreaElement;
        this._value = target.value;
        this._internals?.setFormValue(this._value);
        this.dispatchEvent(
          new CustomEvent('change', {
            detail: { value: this._value },
            bubbles: true,
            composed: true,
          })
        );
      });

      // Emit focus events
      textarea.addEventListener('focus', () => {
        this.dispatchEvent(
          new CustomEvent('focus', {
            bubbles: true,
            composed: true,
          })
        );
      });

      // Emit blur events
      textarea.addEventListener('blur', () => {
        this.dispatchEvent(
          new CustomEvent('blur', {
            bubbles: true,
            composed: true,
          })
        );
      });
    }
  }

  // Resolve colors for borders, backgrounds, and focus outlines per state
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

  /**
   * Public method to focus the textarea
   */
  public focus(): void {
    const textarea = this._shadowRoot.querySelector('textarea');
    if (textarea) {
      textarea.focus();
    }
  }

  /**
   * Public method to blur the textarea
   */
  public blur(): void {
    const textarea = this._shadowRoot.querySelector('textarea');
    if (textarea) {
      textarea.blur();
    }
  }

  /**
   * Public method to select all text
   */
  public select(): void {
    const textarea = this._shadowRoot.querySelector('textarea');
    if (textarea) {
      textarea.select();
    }
  }

  // Form participation API - native validation support
  get form(): HTMLFormElement | null {
    return this._internals?.form ?? null;
  }

  get validity(): ValidityState {
    return this._internals?.validity ?? ({} as ValidityState);
  }

  get validationMessage(): string {
    return this._internals?.validationMessage ?? '';
  }

  get willValidate(): boolean {
    return this._internals?.willValidate ?? false;
  }

  checkValidity(): boolean {
    return this._internals?.checkValidity() ?? true;
  }

  reportValidity(): boolean {
    return this._internals?.reportValidity() ?? true;
  }

  setCustomValidity(message: string): void {
    this._internals?.setValidity({ customError: message !== '' }, message);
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
    this._internals?.setFormValue('');
    this.removeAttribute('value');
    this.render();
  }

  formStateRestoreCallback(state: string | FormData | File, _mode: 'restore' | 'autocomplete'): void {
    if (typeof state === 'string') {
      this._value = state;
      this._internals?.setFormValue(state);
      this.setAttribute('value', state);
    }
  }
}

customElements.define('dev-textarea', Textarea);
