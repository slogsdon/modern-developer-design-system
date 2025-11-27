import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import { escapeHtml } from '../../utils';

export class Slider extends BaseComponent {
  // Range bounds, step, current value, and optional label.
  private _min: number = 0;
  private _max: number = 100;
  private _step: number = 1;
  private _value: number = 50;
  private _label: string = '';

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
    const percent =
      ((this._value - this._min) / (this._max - this._min || 1)) * 100;
    // Re-render to update fill width/value display whenever attrs/state change.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: ${typography.fonts.sans};
        }

        label {
          display: grid;
          gap: ${spacing[2]};
          color: ${theme.text.secondary};
          font-size: ${typography.sizes.sm};
        }

        .track {
          position: relative;
          width: 100%;
        }

        input[type="range"] {
          -webkit-appearance: none;
          width: 100%;
          height: 6px;
          background: ${theme.background.secondary};
          border-radius: ${borderRadius.full};
          outline: none;
        }

        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 18px;
          height: 18px;
          background: ${theme.accent.primary};
          border-radius: ${borderRadius.full};
          cursor: pointer;
          border: none;
        }

        input[type="range"]::-moz-range-thumb {
          width: 18px;
          height: 18px;
          background: ${theme.accent.primary};
          border-radius: ${borderRadius.full};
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
          border-radius: ${borderRadius.full};
          width: ${percent}%;
          pointer-events: none;
        }

        .value {
          font-size: ${typography.sizes.sm};
          color: ${theme.text.primary};
          justify-self: end;
        }
      </style>
      <label>
        ${this._label ? escapeHtml(this._label) : ''}
        <div class="track">
          <span class="fill"></span>
          <input type="range" min="${this._min}" max="${this._max}" step="${this._step}" value="${this._value}" aria-valuemin="${this._min}" aria-valuemax="${this._max}" aria-valuenow="${this._value}">
        </div>
        <span class="value">${this._value}</span>
      </label>
    `;

    const input = this._shadowRoot.querySelector('input');
    input?.addEventListener('input', () => {
      const value = Number(input.value);
      this._value = value;
      this.dispatchEvent(
        new CustomEvent('change', {
          detail: { value },
          bubbles: true,
          composed: true,
        })
      );
      this.render();
    });
  }
}

export class NumberStepper extends BaseComponent {
  // Numeric bounds, step, current value, and optional label.
  private _min: number = 0;
  private _max: number = 100;
  private _step: number = 1;
  private _value: number = 0;
  private _label: string = '';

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
          font-family: ${typography.fonts.sans};
        }

        label {
          display: grid;
          gap: ${spacing[2]};
          color: ${theme.text.secondary};
          font-size: ${typography.sizes.sm};
        }

        .control {
          display: inline-flex;
          align-items: center;
          gap: ${spacing[2]};
          border: 1px solid ${theme.border.subtle};
          border-radius: ${borderRadius.md};
          padding: ${spacing[1]} ${spacing[2]};
          background: ${theme.background.primary};
        }

        input {
          width: 64px;
          border: none;
          text-align: center;
          font-size: ${typography.sizes.base};
          color: ${theme.text.primary};
          background: transparent;
        }

        input:focus-visible {
          outline: 2px solid ${theme.accent.primary};
          outline-offset: 2px;
        }

        button {
          border: none;
          background: ${theme.background.secondary};
          color: ${theme.text.primary};
          width: 28px;
          height: 28px;
          border-radius: ${borderRadius.sm};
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
      <label>
        ${this._label ? escapeHtml(this._label) : ''}
        <div class="control">
          <button type="button" data-dir="-1" aria-label="Decrease value" ${this._value <= this._min ? 'disabled' : ''}>-</button>
          <input type="number" value="${this._value}" min="${this._min}" max="${this._max}" step="${this._step}">
          <button type="button" data-dir="1" aria-label="Increase value" ${this._value >= this._max ? 'disabled' : ''}>+</button>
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
    this.dispatchEvent(
      new CustomEvent('change', {
        detail: { value: next },
        bubbles: true,
        composed: true,
      })
    );
    this.render();
  }
}

customElements.define('dev-slider', Slider);
customElements.define('dev-number-stepper', NumberStepper);
