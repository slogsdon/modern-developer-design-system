/**
 * Field Component
 * Form field wrapper that combines label, control, description, and error message
 * - Provides consistent spacing and layout
 * - Manages accessibility relationships
 * - Supports error and disabled states
 */

import { BaseComponent } from '../../base';
import { colors, typography, spacing } from '../../tokens';

export class Field extends BaseComponent {
  private _error: string = '';
  private _description: string = '';
  private _label: string = '';
  private _required: boolean = false;
  private _disabled: boolean = false;

  static get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'label',
      'description',
      'error',
      'required',
      'disabled',
    ];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'label':
        this._label = newValue || '';
        this.render();
        break;
      case 'description':
        this._description = newValue || '';
        this.render();
        break;
      case 'error':
        this._error = newValue || '';
        this.render();
        break;
      case 'required':
        this._required = newValue !== null;
        this.render();
        break;
      case 'disabled':
        this._disabled = newValue !== null;
        this.render();
        break;
    }
  }

  get label(): string {
    return this._label;
  }

  set label(value: string) {
    this.setAttribute('label', value);
  }

  get description(): string {
    return this._description;
  }

  set description(value: string) {
    this.setAttribute('description', value);
  }

  get error(): string {
    return this._error;
  }

  set error(value: string) {
    this.setAttribute('error', value);
  }

  get required(): boolean {
    return this._required;
  }

  set required(value: boolean) {
    if (value) {
      this.setAttribute('required', '');
    } else {
      this.removeAttribute('required');
    }
  }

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

  protected render(): void {
    const theme = colors[this._theme];
    const hasError = Boolean(this._error);

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }

        .field {
          display: flex;
          flex-direction: column;
          gap: ${spacing[2]};
        }

        .label-wrapper {
          display: flex;
          align-items: center;
          gap: ${spacing[1]};
        }

        .label {
          font-family: ${typography.fonts.sans};
          font-size: ${typography.sizes.sm};
          font-weight: ${typography.weights.medium};
          color: ${this._disabled ? theme.text.secondary : theme.text.primary};
          cursor: ${this._disabled ? 'not-allowed' : 'default'};
          user-select: none;
        }

        .required {
          color: ${theme.accent.primary};
          font-weight: ${typography.weights.semibold};
        }

        .control {
          display: block;
        }

        .description {
          font-family: ${typography.fonts.sans};
          font-size: ${typography.sizes.xs};
          line-height: ${typography.lineHeights.normal};
          color: ${theme.text.secondary};
          margin: 0;
        }

        .error {
          font-family: ${typography.fonts.sans};
          font-size: ${typography.sizes.xs};
          line-height: ${typography.lineHeights.normal};
          color: ${theme.accent.primary};
          margin: 0;
          display: flex;
          align-items: center;
          gap: ${spacing[1]};
        }

        .error::before {
          content: '⚠';
          font-size: ${typography.sizes.sm};
        }

        ::slotted(*) {
          width: 100%;
        }
      </style>
      <div class="field">
        ${this._label ? `
          <div class="label-wrapper">
            <span class="label">
              ${this._label}
              ${this._required ? '<span class="required" aria-label="required">*</span>' : ''}
            </span>
          </div>
        ` : ''}
        <div class="control">
          <slot></slot>
        </div>
        ${this._description && !hasError ? `
          <p class="description">${this._description}</p>
        ` : ''}
        ${hasError ? `
          <p class="error" role="alert">${this._error}</p>
        ` : ''}
      </div>
    `;
  }
}

customElements.define('dev-field', Field);
