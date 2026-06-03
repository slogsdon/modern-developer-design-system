import { BaseComponent } from '../../base';
import { colors, typography, spacing } from '../../tokens';
import type { BaseComponentProps } from '../props';

export interface LabelProps extends BaseComponentProps {
  for?: string;
}

/**
 * Label Component
 * An accessible label for form controls.
 *
 * @element dev-label
 *
 * @attr {string} for - The ID of the form control this label is associated with.
 * @attr {boolean} [required=false] - Whether the label indicates a required field.
 * @attr {boolean} [disabled=false] - Whether the label is in a disabled state.
 *
 * @slot - The text content of the label.
 *
 * @csspart label - The main label element.
 * @csspart required - The asterisk indicating a required field.
 *
 * @cssprop --dev-label-font-family - The font family for the label.
 * @cssprop --dev-label-font-size - The font size for the label.
 * @cssprop --dev-label-font-weight - The font weight for the label.
 * @cssprop --dev-label-gap - The gap between the label and the required indicator.
 *
 * @example
 * ```html
 * <dev-label for="my-input">My Input</dev-label>
 * <input id="my-input" type="text" />
 *
 * <dev-label for="my-checkbox" required>Accept Terms</dev-label>
 * <input id="my-checkbox" type="checkbox" />
 * ```
 */
export class Label extends BaseComponent {
  private _required: boolean = false;
  private _disabled: boolean = false;

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'for', 'required', 'disabled'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'required':
        this._required = newValue !== null;
        this.render();
        break;
      case 'disabled':
        this._disabled = newValue !== null;
        this.render();
        break;
      case 'for':
        this.render();
        break;
    }
  }

  /**
   * The ID of the form control this label is associated with.
   * @type {string}
   * @default ''
   */
  get htmlFor(): string {
    return this.getAttribute('for') || '';
  }

  set htmlFor(value: string) {
    this.setAttribute('for', value);
  }

  /**
   * Whether the label indicates a required field.
   * @type {boolean}
   * @default false
   */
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

  /**
   * Whether the label is in a disabled state.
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

  connectedCallback() {
    super.connectedCallback();
    // Handle click delegation to associated input
    this.addEventListener('click', this.handleClick);
  }

  disconnectedCallback() {
    this.removeEventListener('click', this.handleClick);
  }

  private handleClick = (e: Event) => {
    const forAttr = this.getAttribute('for');
    if (forAttr) {
      // Find the associated control and focus it
      const root = this.getRootNode() as Document | ShadowRoot;
      const target = root.getElementById?.(forAttr) ||
                     document.getElementById(forAttr);

      if (target) {
        e.preventDefault();
        target.focus();
        // Trigger click if it's a checkbox or radio
        if (target instanceof HTMLInputElement &&
            (target.type === 'checkbox' || target.type === 'radio')) {
          target.click();
        }
      }
    }
  };

  protected render(): void {
    const theme = colors[this._theme];

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-block;
        }

        label {
          font-family: var(--dev-label-font-family, ${typography.fonts.serif});
          font-size: var(--dev-label-font-size, ${typography.sizes.sm});
          font-weight: var(--dev-label-font-weight, ${typography.weights.medium});
          color: ${this._disabled ? theme.text.secondary : theme.text.primary};
          cursor: ${this._disabled ? 'not-allowed' : 'pointer'};
          user-select: none;
          display: inline-flex;
          align-items: center;
          gap: var(--dev-label-gap, ${spacing[1]});
        }

        .required {
          color: ${theme.accent.primary || theme.accent.primary};
          font-weight: var(--dev-label-font-weight, ${typography.weights.semibold});
        }

        ::slotted(*) {
          margin: 0;
        }
      </style>
      <label part="label">
        <slot></slot>
        ${this._required ? '<span class="required" part="required" aria-label="required">*</span>' : ''}
      </label>
    `;
  }
}

customElements.define('dev-label', Label);
