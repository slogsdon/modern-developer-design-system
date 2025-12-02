import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import type { BaseComponentProps, Booleanish } from '../props';

export interface ToggleProps extends BaseComponentProps {
  checked?: Booleanish;
  name?: string;
  value?: string;
  disabled?: Booleanish;
}

export interface ToggleEventMap extends ComponentEventMap {
  'dev-toggle:change': CustomEvent<{ checked: boolean }>;
}

export class Toggle extends BaseComponent<ToggleEventMap> {
  static formAssociated = true;

  private _internals: ElementInternals;
  // Mirrors the native toggle checked state.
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

    // Re-render shadow content whenever checked/disabled/theme changes.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-block;
          font-family: var(--dev-toggle-font-family, ${typography.fonts.serif});
        }

        label {
          display: inline-flex;
          align-items: center;
          gap: var(--dev-toggle-gap, ${spacing[3]});
          cursor: ${this._disabled ? 'not-allowed' : 'pointer'};
          color: var(--dev-toggle-color, ${theme.text.primary});
          user-select: none;
        }

        .native {
          position: absolute;
          opacity: 0;
          pointer-events: none;
        }

        .track {
          width: 2.5rem;
          height: 1.375rem;
          border-radius: var(--dev-toggle-radius, ${borderRadius.full});
          background: var(--dev-toggle-bg, ${theme.background.secondary});
          border: 1px solid var(--dev-toggle-border-color, ${theme.border.subtle});
          display: inline-flex;
          align-items: center;
          padding: 0 ${spacing[1]};
          box-sizing: border-box;
          transition: background-color 0.15s ease, border-color 0.15s ease;
        }

        .thumb {
          width: 1rem;
          height: 1rem;
          border-radius: var(--dev-toggle-radius, ${borderRadius.full});
          background: var(--dev-toggle-bg, ${theme.background.primary});
          border: 1px solid var(--dev-toggle-border-color, ${theme.border.default});
          transition: transform 0.15s ease, background-color 0.15s ease, border-color 0.15s ease;
          transform: translateX(0);
        }

        .native:checked + .track {
          background: ${theme.accent.primary};
          border-color: ${theme.accent.primary};
        }

        .native:checked + .track .thumb {
          transform: translateX(1.05rem);
          background: ${theme.text.inverse};
          border-color: var(--dev-toggle-color, ${theme.text.inverse});
        }

        .native:focus-visible + .track {
          outline: 2px solid ${theme.accent.primary};
          outline-offset: 2px;
        }

        .label {
          font-size: var(--dev-toggle-font-size, ${typography.sizes.base});
          line-height: ${typography.lineHeights.normal};
          color: var(--dev-toggle-color, ${theme.text.primary});
        }

        :host([disabled]) label {
          opacity: 0.5;
          cursor: not-allowed;
        }
      </style>
      <label>
        <input class="native" type="checkbox" ${this._checked ? 'checked' : ''} ${this._disabled ? 'disabled' : ''} />
        <span class="track"><span class="thumb"></span></span>
        <span class="label"><slot></slot></span>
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
        this.emit('dev-toggle:change', { checked: this._checked });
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

customElements.define('dev-toggle', Toggle);
