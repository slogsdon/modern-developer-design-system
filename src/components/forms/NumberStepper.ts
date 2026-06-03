import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import { escapeHtml, debounce } from '../../utils';
import type { BaseComponentProps, Numberish } from '../props';

export interface NumberStepperProps extends BaseComponentProps {
  label?: string;
  min?: Numberish;
  max?: Numberish;
  step?: Numberish;
  value?: Numberish;
}

export interface NumberStepperEventMap extends ComponentEventMap {
  'dev-number-stepper:change': CustomEvent<{ value: number }>;
}

/**
 * Number Stepper Component
 * A form input forincrementing or decrementing a numerical value.
 *
 * @element dev-number-stepper
 *
 * @fires {CustomEvent<{ value: number }>} dev-number-stepper:change - Emitted when the value changes.
 *
 * @attr {string} [label] - An accessible label for the number stepper.
 * @attr {number} [min=0] - The minimum allowed value.
 * @attr {number} [max=100] - The maximum allowed value.
 * @attr {number} [step=1] - The amount to increment or decrement the value by.
 * @attr {number} [value=0] - The current value of the stepper.
 *
 * @csspart label - The label for the stepper.
 * @csspart control - The main container for the input and buttons.
 * @csspart input - The number input field.
 * @csspart decrease-button - The button to decrease the value.
 * @csspart increase-button - The button to increase the value.
 *
 * @cssprop --dev-number-stepper-font-family - The font family for the stepper.
 * @cssprop --dev-number-stepper-gap - The gap between elements in the control.
 * @cssprop --dev-number-stepper-color - The text color of the label.
 * @cssprop --dev-number-stepper-font-size - The font size for the label and input.
 * @cssprop --dev-number-stepper-border-color - The border color of the control.
 * @cssprop --dev-number-stepper-radius - The border radius of the control and buttons.
 * @cssprop --dev-number-stepper-padding - The padding of the control.
 * @cssprop --dev-number-stepper-bg - The background color of the control and buttons.
 *
 * @example
 * ```html
 * <dev-number-stepper label="Quantity" min="1" max="10" value="5"></dev-number-stepper>
 * ```
 */
export class NumberStepper extends BaseComponent<NumberStepperEventMap> {
  // Numeric bounds, step, current value, and optional label.
  private _min: number = 0;
  private _max: number = 100;
  private _step: number = 1;
  private _value: number = 0;
  private _label: string = '';
  private emitChange = debounce((value: number) => {
    this.emit('dev-number-stepper:change', { value });
  }, 80);

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'min', 'max', 'step', 'value', 'label'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    if (['min', 'max', 'step', 'value'].includes(name)) {
      const parsed = parseFloat(newValue);
      if (!Number.isNaN(parsed)) {
        switch (name) {
          case 'min':
            this._min = parsed;
            break;
          case 'max':
            this._max = parsed;
            break;
          case 'step':
            this._step = parsed;
            break;
          case 'value':
            this._value = parsed;
            break;
        }
        this.render();
      }
    }
    if (name === 'label') {
      this._label = newValue || '';
      this.render();
    }
  }

  connectedCallback() {
    super.connectedCallback();
    this.render();
  }

  protected render(): void {
    const theme = colors[this._theme];
    // Re-render on attribute/state changes to update disabled button state and value.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-block;
          font-family: var(--dev-number-stepper-font-family, ${typography.fonts.serif});
        }

        label {
          display: grid;
          gap: var(--dev-number-stepper-gap, ${spacing[2]});
          color: var(--dev-number-stepper-color, ${theme.text.secondary});
          font-size: var(--dev-number-stepper-font-size, ${typography.sizes.sm});
        }

        .control {
          display: inline-flex;
          align-items: center;
          gap: var(--dev-number-stepper-gap, ${spacing[2]});
          border: 1px solid var(--dev-number-stepper-border-color, ${theme.border.subtle});
          border-radius: var(--dev-number-stepper-radius, ${borderRadius.md});
          padding: var(--dev-number-stepper-padding, ${spacing[1]}) ${spacing[2]};
          background: var(--dev-number-stepper-bg, ${theme.background.primary});
        }

        input {
          width: 64px;
          border: none;
          text-align: center;
          font-size: var(--dev-number-stepper-font-size, ${typography.sizes.base});
          color: var(--dev-number-stepper-color, ${theme.text.primary});
          background: transparent;
        }

        input:focus-visible {
          outline: 2px solid ${theme.accent.primary};
          outline-offset: 2px;
        }

        button {
          border: none;
          background: var(--dev-number-stepper-bg, ${theme.background.secondary});
          color: var(--dev-number-stepper-color, ${theme.text.primary});
          width: 28px;
          height: 28px;
          border-radius: var(--dev-number-stepper-radius, ${borderRadius.sm});
          cursor: pointer;
        }

        button:focus-visible {
          outline: 2px solid ${theme.accent.primary};
          outline-offset: 2px;
        }

        button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      </style>
      <label part="label">
        ${this._label ? escapeHtml(this._label) : ''}
        <div class="control" part="control">
          <button type="button" part="decrease-button" data-dir="-1" aria-label="Decrease value" ${this._value <= this._min ? 'disabled' : ''}>-</button>
          <input type="number" part="input" value="${this._value}" min="${this._min}" max="${this._max}" step="${this._step}">
          <button type="button" part="increase-button" data-dir="1" aria-label="Increase value" ${this._value >= this._max ? 'disabled' : ''}>+</button>
        </div>
      </label>
    `;

    const input = this._shadowRoot.querySelector('input') as HTMLInputElement | null;
    const buttons = Array.from(this._shadowRoot.querySelectorAll<HTMLButtonElement>('button'));

    input?.addEventListener('input', () => {
      const value = Number(input.value);
      this.commitValue(value);
    });

    buttons.forEach(button =>
      button.addEventListener('click', () => {
        const dir = Number(button.dataset.dir);
        this.commitValue(this._value + dir * this._step);
      })
    );
  }

  // Clamp and emit value changes, then re-render to reflect new UI state.
  private commitValue(value: number): void {
    const next = Math.min(Math.max(value, this._min), this._max);
    if (next === this._value) return;
    this._value = next;
    this.emitChange(next);
    this.render();
  }
}

customElements.define('dev-number-stepper', NumberStepper);
