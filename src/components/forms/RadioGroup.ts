import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import { escapeHtml } from '../../utils';
import type { BaseComponentProps } from '../props';

export type RadioVariant = 'radio' | 'segmented';
export type RadioOrientation = 'horizontal' | 'vertical';

type RadioOption = {
  label: string;
  value: string;
  disabled: boolean;
  hint?: string;
};

export interface RadioGroupProps extends BaseComponentProps {
  value?: string;
  variant?: RadioVariant;
  orientation?: RadioOrientation;
  name?: string;
}

export class RadioGroup extends BaseComponent {
  // Currently selected value and visual presentation flags.
  private _value: string = '';
  private _variant: RadioVariant = 'radio';
  private _orientation: RadioOrientation = 'horizontal';
  // Shared name for the native-like grouping semantics.
  private _name: string = `radio-${Math.random().toString(36).slice(2)}`;
  // Options are derived from slotted <option> children on each render.
  private _options: RadioOption[] = [];

  static get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'value',
      'variant',
      'orientation',
      'name',
    ];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    switch (name) {
      case 'value':
        this._value = newValue || '';
        this.render();
        break;
      case 'variant':
        this._variant = (newValue as RadioVariant) || 'radio';
        this.render();
        break;
      case 'orientation':
        this._orientation = (newValue as RadioOrientation) || 'horizontal';
        this.render();
        break;
      case 'name':
        this._name = newValue || this._name;
        this.render();
        break;
    }
  }

  connectedCallback() {
    super.connectedCallback();
    this.render();
  }

  get value(): string {
    return this._value;
  }

  set value(val: string) {
    this.setAttribute('value', val);
  }

  protected render(): void {
    const theme = colors[this._theme];
    this._options = this.collectOptions();
    if (!this._value && this._options.length) {
      const checked = this._options.find(option =>
        (this.querySelector(`option[value="${option.value}"]`) as HTMLOptionElement | null)?.selected
      );
      this._value = checked?.value || this._options[0]?.value || '';
    }

    const isSegmented = this._variant === 'segmented';

    // Re-render the entire group to keep aria/checked state aligned with children.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: ${typography.fonts.sans};
        }

        .group {
          display: ${this._orientation === 'horizontal' ? 'inline-flex' : 'grid'};
          gap: ${spacing[3]};
          align-items: stretch;
        }

        .segment {
          display: inline-flex;
          align-items: center;
          gap: ${spacing[2]};
          border: 1px solid ${theme.border.subtle};
          background: ${theme.background.primary};
          color: ${theme.text.primary};
          padding: ${spacing[3]} ${spacing[4]};
          border-radius: ${borderRadius.md};
          cursor: pointer;
          transition: border-color 0.15s ease, background-color 0.15s ease;
          min-width: 96px;
        }

        .segment[aria-checked="true"] {
          border-color: ${theme.accent.primary};
          background: ${theme.background.secondary};
        }

        .segment:focus-visible {
          outline: 2px solid ${theme.accent.primary};
          outline-offset: 2px;
        }

        .segment[data-disabled="true"] {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .dot {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          border: 1px solid ${theme.border.default};
          display: inline-flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .dot::after {
          content: '';
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: ${theme.accent.primary};
          transform: scale(0);
          transition: transform 0.15s ease;
        }

        .segment[aria-checked="true"] .dot::after {
          transform: scale(1);
        }

        .label {
          font-size: ${typography.sizes.base};
          color: ${theme.text.primary};
          display: grid;
          gap: ${spacing[1]};
        }

        .hint {
          font-size: ${typography.sizes.sm};
          color: ${theme.text.secondary};
        }

        .segmented {
          border-radius: ${borderRadius.md};
          padding: ${spacing[3]} ${spacing[4]};
          background: ${theme.background.secondary};
          border: 1px solid ${theme.border.subtle};
        }

        .segmented[aria-checked="true"] {
          border-color: ${theme.accent.primary};
          background: ${theme.background.elevated};
        }
      </style>
      <div class="group" role="radiogroup" aria-orientation="${this._orientation}">
        ${this._options
          .map(
            (option, index) => `
              <button
                class="${isSegmented ? 'segment segmented' : 'segment'}"
                role="radio"
                data-index="${index}"
                data-value="${escapeHtml(option.value)}"
                aria-checked="${option.value === this._value}"
                data-disabled="${option.disabled}"
                type="button"
                name="${this._name}"
              >
                ${isSegmented ? '' : '<span class="dot" aria-hidden="true"></span>'}
                <span class="label">
                  ${escapeHtml(option.label)}
                  ${option.hint ? `<span class="hint">${escapeHtml(option.hint)}</span>` : ''}
                </span>
              </button>
            `
          )
          .join('')}
      </div>
    `;

    this.attachEvents();
  }

  // Pull option metadata from light DOM <option> children each render.
  private collectOptions(): RadioOption[] {
    const options = Array.from(this.querySelectorAll('option'));
    return options.map(option => ({
      label: option.label || option.textContent?.trim() || option.value,
      value: option.value || option.textContent?.trim() || '',
      disabled: option.disabled,
      hint: option.getAttribute('data-hint') || undefined,
    }));
  }

  // Wire click/keyboard handlers to mimic native radio keyboarding and update value.
  private attachEvents(): void {
    const buttons = Array.from(
      this._shadowRoot.querySelectorAll<HTMLButtonElement>('button')
    );

    buttons.forEach(button => {
      button.addEventListener('click', () => {
        const value = button.dataset.value || '';
        const disabled = button.dataset.disabled === 'true';
        if (disabled) return;
        this.updateValue(value);
      });

      button.addEventListener('keydown', event => {
        const index = Number(button.dataset.index);
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
          event.preventDefault();
          this.focusByIndex((index + 1) % buttons.length);
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
          event.preventDefault();
          this.focusByIndex(index - 1 < 0 ? buttons.length - 1 : index - 1);
        } else if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          button.click();
        }
      });
    });
  }

  private focusByIndex(index: number): void {
    const buttons = Array.from(
      this._shadowRoot.querySelectorAll<HTMLButtonElement>('button')
    );
    buttons[index]?.focus();
  }

  // Update selected value, mirror to child <option> selection, emit change, and re-render.
  private updateValue(value: string): void {
    this._value = value;
    Array.from(this.querySelectorAll('option')).forEach(option => {
      option.selected = option.value === value;
    });
    this.dispatchEvent(
      new CustomEvent('change', {
        detail: { value },
        bubbles: true,
        composed: true,
      })
    );
    this.render();
  }

}

customElements.define('dev-radio-group', RadioGroup);
