import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import type { BaseComponentProps, Booleanish } from '../props';

export interface CheckboxProps extends BaseComponentProps {
  checked?: Booleanish;
  name?: string;
  value?: string;
  disabled?: Booleanish;
}

export interface CheckboxEventMap extends ComponentEventMap {
  'dev-checkbox:change': CustomEvent<{ checked: boolean }>;
}

/**
 * Checkbox Component
 * A custom-styled checkbox that is form-associable.
 *
 * @element dev-checkbox
 *
 * @fires {CustomEvent<{ checked: boolean }>} dev-checkbox:change - Emitted when the checkbox's checked state changes.
 *
 * @attr {boolean} [checked=false] - Whether the checkbox is checked.
 * @attr {string} [name] - The name of the checkbox, used in form submission.
 * @attr {string} [value='on'] - The value of the checkbox, used in form submission.
 * @attr {boolean} [disabled=false] - Whether the checkbox is disabled.
 *
 * @slot - The label for the checkbox.
 *
 * @csspart label - The label container.
 * @csspart box - The visible checkbox box.
 * @csspart check - The checkmark icon.
 * @csspart text - The text label for the checkbox.
 *
 * @cssprop --dev-checkbox-font-family - The font family for the checkbox label.
 * @cssprop --dev-checkbox-gap - The gap between the checkbox and its label.
 * @cssprop --dev-checkbox-color - The text color of the checkbox label.
 * @cssprop --dev-checkbox-radius - The border radius of the checkbox box.
 * @cssprop --dev-checkbox-border-color - The border color of the checkbox box.
 * @cssprop --dev-checkbox-bg - The background color of the checkbox box.
 * @cssprop --dev-checkbox-font-size - The font size of the checkbox label.
 *
 * @example
 * ```html
 * <form>
 *   <dev-checkbox name="subscribe" value="yes">Subscribe to newsletter</dev-checkbox>
 *   <button type="submit">Submit</button>
 * </form>
 * ```
 */
export class Checkbox extends BaseComponent<CheckboxEventMap> {
  static formAssociated = true;

  private _internals: ElementInternals;
  // Mirrors the native checkbox checked state.
  private _checked: boolean = false;
  // Disable interactions and style cues when set.
  private _disabled: boolean = false;

  constructor() {
    super();
    this._internals = this.attachInternals();
  }

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'checked', 'disabled'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    switch (name) {
      case 'checked':
        this._checked = newValue !== null;
        this._internals.setFormValue(this._checked ? 'on' : null);
        this.render();
        break;
      case 'disabled':
        this._disabled = newValue !== null;
        this.render();
        break;
    }
  }

  /**
   * Whether the checkbox is checked.
   * @type {boolean}
   * @default false
   */
  get checked(): boolean {
    return this._checked;
  }

  set checked(val: boolean) {
    if (val) {
      this.setAttribute('checked', '');
    } else {
      this.removeAttribute('checked');
    }
    this._internals.setFormValue(val ? 'on' : null);
  }

  /**
   * Whether the checkbox is disabled.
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

  protected render(): void {
    const theme = colors[this._theme];

    // Full re-render to align shadow DOM with current checked/disabled/theme state.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-block;
          font-family: var(--dev-checkbox-font-family, ${typography.fonts.serif});
        }

        label {
          display: inline-flex;
          align-items: center;
          gap: var(--dev-checkbox-gap, ${spacing[3]});
          cursor: ${this._disabled ? 'not-allowed' : 'pointer'};
          color: var(--dev-checkbox-color, ${theme.text.primary});
          user-select: none;
        }

        .native {
          position: absolute;
          opacity: 0;
          pointer-events: none;
        }

        .box {
          width: 1.125rem;
          height: 1.125rem;
          border-radius: var(--dev-checkbox-radius, ${borderRadius.sm});
          border: 1px solid var(--dev-checkbox-border-color, ${theme.border.default});
          background: var(--dev-checkbox-bg, ${theme.background.primary});
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: border-color 0.15s ease, background-color 0.15s ease;
          box-sizing: border-box;
        }

        .check {
          width: 0.55rem;
          height: 0.3rem;
          border-left: 2px solid transparent;
          border-bottom: 2px solid transparent;
          transform: rotate(-45deg);
          transition: border-color 0.15s ease;
        }

        .native:checked + .box {
          background: ${theme.accent.primary};
          border-color: ${theme.accent.primary};
        }

        .native:checked + .box .check {
          border-color: #ffffff;
        }

        .native:focus-visible + .box {
          outline: 2px solid ${theme.accent.primary};
          outline-offset: 2px;
        }

        .label {
          font-size: var(--dev-checkbox-font-size, ${typography.sizes.base});
          line-height: ${typography.lineHeights.normal};
          color: var(--dev-checkbox-color, ${theme.text.primary});
        }

        :host([disabled]) label {
          opacity: 0.5;
          cursor: not-allowed;
        }
      </style>
      <label part="label">
        <input class="native" type="checkbox" ${this._checked ? 'checked' : ''} ${this._disabled ? 'disabled' : ''} />
        <span class="box" part="box"><span class="check" part="check"></span></span>
        <span class="label" part="text"><slot></slot></span>
      </label>
    `;

    const input = this._shadowRoot.querySelector(
      '.native'
    ) as HTMLInputElement | null;

    if (input) {
      // Sync internal state to attribute and emit a composed change event for hosts.
      input.addEventListener('change', event => {
        const target = event.target as HTMLInputElement;
        this._checked = target.checked;
        if (this._checked) {
          this.setAttribute('checked', '');
        } else {
          this.removeAttribute('checked');
        }
        this._internals.setFormValue(this._checked ? 'on' : null);
        this.emit('dev-checkbox:change', { checked: this._checked });
      });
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
    this._checked = false;
    this._internals.setFormValue(null);
    this.removeAttribute('checked');
    this.render();
  }

  formStateRestoreCallback(state: string | FormData | File, _mode: 'restore' | 'autocomplete'): void {
    if (typeof state === 'string') {
      this._checked = state === 'on';
      this._internals.setFormValue(this._checked ? 'on' : null);
      if (this._checked) {
        this.setAttribute('checked', '');
      } else {
        this.removeAttribute('checked');
      }
    }
  }
}

customElements.define('dev-checkbox', Checkbox);
