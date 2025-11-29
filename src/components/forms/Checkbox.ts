import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import type { BaseComponentProps, Booleanish } from '../props';

export interface CheckboxProps extends BaseComponentProps {
  checked?: Booleanish;
  name?: string;
  value?: string;
  disabled?: Booleanish;
}

export class Checkbox extends BaseComponent {
  // Mirrors the native checkbox checked state.
  private _checked: boolean = false;
  // Disable interactions and style cues when set.
  private _disabled: boolean = false;

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'checked', 'disabled'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    switch (name) {
      case 'checked':
        this._checked = newValue !== null;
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

    // Full re-render to align shadow DOM with current checked/disabled/theme state.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-block;
          font-family: ${typography.fonts.sans};
        }

        label {
          display: inline-flex;
          align-items: center;
          gap: ${spacing[3]};
          cursor: ${this._disabled ? 'not-allowed' : 'pointer'};
          color: ${theme.text.primary};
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
          border-radius: ${borderRadius.sm};
          border: 1px solid ${theme.border.default};
          background: ${theme.background.primary};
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
          font-size: ${typography.sizes.base};
          line-height: ${typography.lineHeights.normal};
          color: ${theme.text.primary};
        }

        :host([disabled]) label {
          opacity: 0.5;
          cursor: not-allowed;
        }
      </style>
      <label>
        <input class="native" type="checkbox" ${this._checked ? 'checked' : ''} ${this._disabled ? 'disabled' : ''} />
        <span class="box"><span class="check"></span></span>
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
        this.dispatchEvent(
          new CustomEvent('change', {
            detail: { checked: this._checked },
            bubbles: true,
            composed: true,
          })
        );
      });
    }
  }
}

customElements.define('dev-checkbox', Checkbox);
