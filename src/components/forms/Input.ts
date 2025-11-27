import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';

export type InputState = 'default' | 'success' | 'error';

export class Input extends BaseComponent {
  // Visual state for border/help tone; defaults to neutral.
  private _state: InputState = 'default';
  // Optional label/help copy rendered above/below the control.
  private _label: string = '';
  private _helpText: string = '';
  // Whether to render a textarea instead of a single-line input.
  private _multiline: boolean = false;
  // Disabled state mirrored to the underlying control.
  private _disabled: boolean = false;
  // Textarea rows when multiline.
  private _rows: number = 3;
  // Current value reflected to attribute for external syncing.
  private _value: string = '';
  // Placeholder text for the control.
  private _placeholder: string = '';

  static get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'state',
      'label',
      'help-text',
      'multiline',
      'disabled',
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
      case 'multiline':
        this._multiline = newValue !== null;
        this.render();
        break;
      case 'disabled':
        this._disabled = newValue !== null;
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
  }

  get state(): InputState {
    return this._state;
  }

  set state(val: InputState) {
    this.setAttribute('state', val);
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

  protected render(): void {
    const theme = colors[this._theme];
    const stateTokens = this.getStateTokens();

    // Re-render Shadow DOM on every relevant attribute change to keep markup/styles aligned.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: ${typography.fonts.sans};
        }

        .field {
          display: flex;
          flex-direction: column;
          gap: ${spacing[2]};
        }

        label {
          font-size: ${typography.sizes.sm};
          font-weight: ${typography.weights.semibold};
          color: ${theme.text.primary};
        }

        .control {
          width: 100%;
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
        }

        .control::placeholder {
          color: ${theme.text.secondary};
          opacity: 0.8;
        }

        .control:focus {
          outline: none;
          border-color: ${stateTokens.focus};
        }

        .control:disabled {
          background: ${theme.background.secondary};
          color: ${theme.text.secondary};
          cursor: not-allowed;
        }

        .help {
          font-size: ${typography.sizes.sm};
          color: ${stateTokens.help};
          line-height: ${typography.lineHeights.normal};
        }
      </style>
      <div class="field">
        ${this._label ? `<label>${this.escapeHtml(this._label)}</label>` : ''}
        ${this._multiline
          ? `<textarea class="control" rows="${this._rows}" ${this._disabled ? 'disabled' : ''} placeholder="${this.escapeHtml(this._placeholder)}">${this.escapeHtml(this._value)}</textarea>`
          : `<input class="control" type="text" ${this._disabled ? 'disabled' : ''} placeholder="${this.escapeHtml(this._placeholder)}" value="${this.escapeHtml(this._value)}" />`}
        ${this._helpText ? `<div class="help">${this.escapeHtml(this._helpText)}</div>` : ''}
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
        this.dispatchEvent(
          new CustomEvent('input', {
            detail: { value: this._value },
            bubbles: true,
            composed: true,
          })
        );
      });

      control.addEventListener('change', event => {
        const target = event.target as HTMLInputElement | HTMLTextAreaElement;
        this._value = target.value;
        this.dispatchEvent(
          new CustomEvent('change', {
            detail: { value: this._value },
            bubbles: true,
            composed: true,
          })
        );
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
    const theme = colors[this._theme];
    const defaults = {
      border: theme.border.default,
      background: theme.background.primary,
      focus: theme.accent.primary,
      help: theme.text.secondary,
    };

    if (this._state === 'success') {
      return {
        ...defaults,
        border: theme.status.success.border,
        focus: theme.status.success.text,
        help: theme.status.success.text,
      };
    }

    if (this._state === 'error') {
      return {
        ...defaults,
        border: theme.status.danger.border,
        focus: theme.status.danger.text,
        help: theme.status.danger.text,
      };
    }

    return defaults;
  }

  private escapeHtml(text: string): string {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

customElements.define('dev-input', Input);
