import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import type { BaseComponentProps, Booleanish, Numberish } from '../props';

export interface InputOtpProps extends BaseComponentProps {
  length?: Numberish;
  type?: 'text' | 'number';
  value?: string;
  disabled?: Booleanish;
}

export interface InputOtpEventMap extends ComponentEventMap {
  'dev-input-otp:change': CustomEvent<{ value: string }>;
  'dev-input-otp:complete': CustomEvent<{ value: string }>;
}

/**
 * Input OTP Component
 * A multi-slot input for one-time passwords.
 *
 * @element dev-input-otp
 *
 * @fires {CustomEvent<{ value: string }>} dev-input-otp:change - Emitted when the value of the input changes.
 * @fires {CustomEvent<{ value: string }>} dev-input-otp:complete - Emitted when all input slots are filled.
 *
 * @attr {number} [length=6] - The number of input slots.
 * @attr {'text' | 'number'} [type='number'] - The type of input, either 'text' or 'number'.
 * @attr {string} [value] - The current value of the OTP input.
 * @attr {boolean} [disabled=false] - Whether the input is disabled.
 *
 * @csspart container - The main container for the OTP inputs.
 * @csspart input - An individual OTP input slot.
 * @csspart separator - The separator element between input groups.
 *
 * @cssprop --dev-input-o-t-p-gap - The gap between input slots.
 * @cssprop --dev-input-o-t-p-font-family - The font family for the input text.
 * @cssprop --dev-input-o-t-p-font-size - The font size for the input text.
 * @cssprop --dev-input-o-t-p-font-weight - The font weight for the input text.
 * @cssprop --dev-input-o-t-p-color - The text color of the input.
 * @cssprop --dev-input-o-t-p-bg - The background color of the input.
 * @cssprop --dev-input-o-t-p-border-color - The border color of the input.
 * @cssprop --dev-input-o-t-p-radius - The border radius of the input.
 *
 * @example
 * ```html
 * <dev-input-otp length="6" type="number"></dev-input-otp>
 * ```
 */
export class InputOTP extends BaseComponent<InputOtpEventMap> {
  private _length: number = 6;
  private _value: string = '';
  private _disabled: boolean = false;
  private _type: 'text' | 'number' = 'number';

  static get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'length',
      'value',
      'disabled',
      'type',
    ];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'length':
        this._length = parseInt(newValue) || 6;
        this.render();
        break;
      case 'value':
        this._value = newValue || '';
        this.render();
        break;
      case 'disabled':
        this._disabled = newValue !== null;
        this.render();
        break;
      case 'type':
        this._type = (newValue as 'text' | 'number') || 'number';
        this.render();
        break;
    }
  }

  /**
   * The number of input slots.
   * @type {number}
   * @default 6
   */
  get length(): number {
    return this._length;
  }

  set length(value: number) {
    this.setAttribute('length', String(value));
  }

  /**
   * The current value of the OTP input.
   * @type {string}
   * @default ''
   */
  get value(): string {
    return this._value;
  }

  set value(val: string) {
    this.setAttribute('value', val);
  }

  /**
   * Whether the input is disabled.
   * @type {boolean}
   * @default false
   */
  get disabled(): boolean {
    return this._disabled;
  }

  set disabled(value: boolean) {
    if (value) {
      this.setAttribute('disabled', '');
    } else {
      this.removeAttribute('disabled');
    }
  }

  /**
   * The type of input, either 'text' or 'number'.
   * @type {'text' | 'number'}
   * @default 'number'
   */
  get type(): 'text' | 'number' {
    return this._type;
  }

  set type(value: 'text' | 'number') {
    this.setAttribute('type', value);
  }

  private handleInput = (e: { target: EventTarget | null }, index: number) => {
    const input = e.target as HTMLInputElement;
    let value = input.value;

    // Filter based on type
    if (this._type === 'number') {
      value = value.replace(/[^0-9]/g, '');
    } else {
      value = value.replace(/[^a-zA-Z0-9]/g, '');
    }

    // Take only the last character if multiple were entered
    if (value.length > 1) {
      value = value.slice(-1);
    }

    input.value = value.toUpperCase();

    // Update internal value
    const valueArray = this._value.padEnd(this._length, ' ').split('');
    valueArray[index] = value || ' ';
    this._value = valueArray.join('').trimEnd();

    this.emit('dev-input-otp:change', { value: this._value });

    // Auto-focus next input if value was entered
    if (value && index < this._length - 1) {
      this.focusInput(index + 1);
    }

    // Dispatch complete event if all slots are filled
    if (this._value.length === this._length) {
      this.emit('dev-input-otp:complete', { value: this._value });
    }
  };

  private handleKeyDown = (e: KeyboardEvent, index: number) => {
    const input = e.target as HTMLInputElement;

    switch (e.key) {
      case 'Backspace':
        if (!input.value && index > 0) {
          e.preventDefault();
          this.focusInput(index - 1);
          const prevInput = this.getInput(index - 1);
          if (prevInput) {
            prevInput.value = '';
            this.handleInput({ target: prevInput }, index - 1);
          }
        }
        break;
      case 'Delete':
        if (!input.value && index < this._length - 1) {
          e.preventDefault();
          const nextInput = this.getInput(index + 1);
          if (nextInput) {
            nextInput.value = '';
            this.handleInput({ target: nextInput }, index + 1);
          }
        }
        break;
      case 'ArrowLeft':
        if (index > 0) {
          e.preventDefault();
          this.focusInput(index - 1);
        }
        break;
      case 'ArrowRight':
        if (index < this._length - 1) {
          e.preventDefault();
          this.focusInput(index + 1);
        }
        break;
    }
  };

  private handlePaste = (e: ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData?.getData('text') || '';

    let cleaned = pastedData;
    if (this._type === 'number') {
      cleaned = pastedData.replace(/[^0-9]/g, '');
    } else {
      cleaned = pastedData.replace(/[^a-zA-Z0-9]/g, '');
    }

    // Fill inputs with pasted data
    const chars = cleaned.slice(0, this._length).split('');
    this._value = chars.join('');

    this.render();

    // Focus the next empty input or the last one
    const nextIndex = Math.min(chars.length, this._length - 1);
    this.focusInput(nextIndex);

    this.emit('dev-input-otp:change', { value: this._value });

    if (chars.length === this._length) {
      this.emit('dev-input-otp:complete', { value: this._value });
    }
  };

  private getInput(index: number): HTMLInputElement | null {
    return this._shadowRoot.querySelector(`input[data-index="${index}"]`);
  }

  private focusInput(index: number) {
    const input = this.getInput(index);
    if (input) {
      input.focus();
      input.select();
    }
  }

  protected render(): void {
    const theme = colors[this._theme];
    const valueArray = this._value.padEnd(this._length, ' ').split('');

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }

        .otp-container {
          display: flex;
          gap: var(--dev-input-o-t-p-gap, ${spacing[2]});
          align-items: center;
        }

        .otp-input {
          width: 3rem;
          height: 3rem;
          text-align: center;
          font-family: var(--dev-input-o-t-p-font-family, ${typography.fonts.mono});
          font-size: var(--dev-input-o-t-p-font-size, ${typography.sizes.xl});
          font-weight: var(--dev-input-o-t-p-font-weight, ${typography.weights.semibold});
          color: var(--dev-input-o-t-p-color, ${theme.text.primary});
          background: var(--dev-input-o-t-p-bg, ${theme.background.primary});
          border: 2px solid var(--dev-input-o-t-p-border-color, ${theme.border.default});
          border-radius: var(--dev-input-o-t-p-radius, ${borderRadius.sm});
          transition: all 0.2s ease;
          caret-color: ${theme.accent.primary};
        }

        .otp-input:hover:not(:disabled) {
          border-color: var(--dev-input-o-t-p-color, ${theme.text.secondary});
        }

        .otp-input:focus {
          outline: none;
          border-color: ${theme.accent.primary};
          box-shadow: 0 0 0 2px ${theme.accent.primary}33;
        }

        .otp-input:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          background: var(--dev-input-o-t-p-bg, ${theme.background.elevated});
        }

        .otp-separator {
          color: var(--dev-input-o-t-p-color, ${theme.text.secondary});
          font-weight: var(--dev-input-o-t-p-font-weight, ${typography.weights.bold});
          user-select: none;
        }

        /* Remove spinner for number inputs */
        .otp-input::-webkit-outer-spin-button,
        .otp-input::-webkit-inner-spin-button {
          -webkit-appearance: none;
          margin: 0;
        }

        .otp-input[type="number"] {
          -moz-appearance: textfield;
        }
      </style>
      <div class="otp-container" part="container">
        ${Array.from({ length: this._length }, (_, i) => {
          const showSeparator = i === Math.floor(this._length / 2) && this._length % 2 === 0;
          return `
            ${showSeparator ? '<span class="otp-separator" part="separator">-</span>' : ''}
            <input
              type="text"
              inputmode="${this._type === 'number' ? 'numeric' : 'text'}"
              class="otp-input"
              part="input"
              maxlength="1"
              data-index="${i}"
              value="${valueArray[i] === ' ' ? '' : valueArray[i]}"
              ${this._disabled ? 'disabled' : ''}
              autocomplete="off"
              aria-label="Digit ${i + 1}"
            />
          `;
        }).join('')}
      </div>
    `;

    // Attach event listeners
    const inputs = this._shadowRoot.querySelectorAll('.otp-input');
    inputs.forEach((input, index) => {
      input.addEventListener('input', (e) => this.handleInput(e, index));
      input.addEventListener('keydown', (e) => this.handleKeyDown(e as KeyboardEvent, index));
      input.addEventListener('paste', (e) => this.handlePaste(e as ClipboardEvent));

      // Select all on focus
      input.addEventListener('focus', () => {
        (input as HTMLInputElement).select();
      });
    });
  }
}

customElements.define('dev-input-otp', InputOTP);
