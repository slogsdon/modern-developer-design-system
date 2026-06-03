import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import { escapeHtml, debounce } from '../../utils';
import type { BaseComponentProps, Numberish } from '../props';

export interface SliderProps extends BaseComponentProps {
  label?: string;
  min?: Numberish;
  max?: Numberish;
  step?: Numberish;
  value?: Numberish;
}

export interface SliderEventMap extends ComponentEventMap {
  'dev-slider:change': CustomEvent<{ value: number }>;
}

/**
 * Slider Component
 * A customizable range input slider that supports form association.
 *
 * @element dev-slider
 *
 * @fires {CustomEvent<{ value: number }>} dev-slider:change - Emitted when the slider's value changes.
 *
 * @attr {string} [label] - An accessible label for the slider.
 * @attr {number} [min=0] - The minimum allowed value for the slider.
 * @attr {number} [max=100] - The maximum allowed value for the slider.
 * @attr {number} [step=1] - The step interval for the slider's value.
 * @attr {number} [value=50] - The current value of the slider.
 *
 * @csspart label - The label for the slider.
 * @csspart track - The track of the slider.
 * @csspart fill - The colored fill portion of the track.
 * @csspart input - The native range input element.
 * @csspart value - The displayed current value.
 *
 * @cssprop --dev-slider-font-family - The font family for the slider.
 * @cssprop --dev-slider-gap - The gap between elements in the slider.
 * @cssprop --dev-slider-color - The text color for the slider.
 * @cssprop --dev-slider-font-size - The font size for the label and value.
 * @cssprop --dev-slider-bg - The background color of the slider track.
 * @cssprop --dev-slider-radius - The border radius of the slider track and thumb.
 *
 * @example
 * ```html
 * <dev-slider label="Volume" min="0" max="100" value="75"></dev-slider>
 * ```
 */
export class Slider extends BaseComponent<SliderEventMap> {
  static formAssociated = true;

  private _internals: ElementInternals;
  // Range bounds, step, current value, and optional label.
  private _min: number = 0;
  private _max: number = 100;
  private _step: number = 1;
  private _value: number = 50;
  private _label: string = '';
  private emitChange = debounce((value: number) => {
    this.emit('dev-slider:change', { value });
  }, 80);

  constructor() {
    super();
    this._internals = this.attachInternals();
  }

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
            this.render();
            break;
          case 'max':
            this._max = parsed;
            this.render();
            break;
          case 'step':
            this._step = parsed;
            // Only update if already rendered, otherwise wait for initial render
            if (this._shadowRoot.querySelector('input')) {
              this.updateStepAttribute();
            }
            break;
          case 'value':
            this._value = parsed;
            this._internals.setFormValue(String(parsed));
            // Only update if already rendered, otherwise wait for initial render
            if (this._shadowRoot.querySelector('input')) {
              this.updateValue(parsed);
            }
            break;
        }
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
    const percent =
      ((this._value - this._min) / (this._max - this._min || 1)) * 100;
    // Re-render to update fill width/value display whenever attrs/state change.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: var(--dev-slider-font-family, ${typography.fonts.serif});
        }

        label {
          display: grid;
          gap: var(--dev-slider-gap, ${spacing[2]});
          color: var(--dev-slider-color, ${theme.text.secondary});
          font-size: var(--dev-slider-font-size, ${typography.sizes.sm});
        }

        .track {
          position: relative;
          width: 100%;
        }

        input[type="range"] {
          -webkit-appearance: none;
          width: 100%;
          height: 6px;
          background: var(--dev-slider-bg, ${theme.background.secondary});
          border-radius: var(--dev-slider-radius, ${borderRadius.full});
          outline: none;
        }

        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 18px;
          height: 18px;
          background: ${theme.accent.primary};
          border-radius: var(--dev-slider-radius, ${borderRadius.full});
          cursor: pointer;
          border: none;
        }

        input[type="range"]::-moz-range-thumb {
          width: 18px;
          height: 18px;
          background: ${theme.accent.primary};
          border-radius: var(--dev-slider-radius, ${borderRadius.full});
          cursor: pointer;
          border: none;
        }

        .fill {
          position: absolute;
          top: 50%;
          left: 0;
          height: 6px;
          transform: translateY(-50%);
          background: ${theme.accent.primary};
          border-radius: var(--dev-slider-radius, ${borderRadius.full});
          width: ${percent}%;
          pointer-events: none;
        }

        .value {
          font-size: var(--dev-slider-font-size, ${typography.sizes.sm});
          color: var(--dev-slider-color, ${theme.text.primary});
          justify-self: end;
        }
      </style>
      <label part="label">
        ${this._label ? escapeHtml(this._label) : ''}
        <div class="track" part="track">
          <span class="fill" part="fill"></span>
          <input type="range" part="input" min="${this._min}" max="${this._max}" step="${this._step}" value="${this._value}" aria-valuemin="${this._min}" aria-valuemax="${this._max}" aria-valuenow="${this._value}">
        </div>
        <span class="value" part="value">${this._value}</span>
      </label>
    `;

    const input = this._shadowRoot.querySelector('input');
    input?.addEventListener('input', () => {
      const value = Number(input.value);
      this._value = value;
      this.updateValue(value);
      this.emitChange(value);
    });
  }

  /**
   * Surgical DOM update for value changes
   * Avoids full re-render during drag for 60fps performance
   */
  private updateValue(value: number): void {
    const fill = this._shadowRoot.querySelector('.fill') as HTMLElement | null;
    const valueDisplay = this._shadowRoot.querySelector('.value');
    const input = this._shadowRoot.querySelector('input') as HTMLInputElement | null;

    if (fill) {
      const percent = ((value - this._min) / (this._max - this._min || 1)) * 100;
      fill.style.width = `${percent}%`;
    }

    if (valueDisplay) {
      valueDisplay.textContent = String(value);
    }

    if (input) {
      input.value = String(value);
      input.setAttribute('aria-valuenow', String(value));
    }

    this._internals.setFormValue(String(value));
  }

  /**
   * Update step attribute without full re-render
   */
  private updateStepAttribute(): void {
    const input = this._shadowRoot.querySelector('input') as HTMLInputElement | null;
    if (input) {
      input.step = String(this._step);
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
    // Slider doesn't have a disabled state yet, but this is here for future compatibility
    if (disabled) {
      this.setAttribute('disabled', '');
    } else {
      this.removeAttribute('disabled');
    }
  }

  formResetCallback(): void {
    this._value = 50; // Reset to default
    this._internals.setFormValue('50');
    this.setAttribute('value', '50');
    this.updateValue(50);
  }

  formStateRestoreCallback(state: string | FormData | File, _mode: 'restore' | 'autocomplete'): void {
    if (typeof state === 'string') {
      const parsed = parseFloat(state);
      if (!Number.isNaN(parsed)) {
        this._value = parsed;
        this._internals.setFormValue(state);
        this.setAttribute('value', state);
        if (this._shadowRoot.querySelector('input')) {
          this.updateValue(parsed);
        }
      }
    }
  }
}

customElements.define('dev-slider', Slider);
