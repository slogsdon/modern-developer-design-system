/**
 * Label Component
 * Accessible form label component
 * - Properly styled labels for form controls
 * - Support for required indicator
 * - Optional variant for disabled state
 */

import { BaseComponent } from '../../base';
import { colors, typography, spacing } from '../../tokens';
import type { BaseComponentProps } from '../props';

export interface LabelProps extends BaseComponentProps {
  for?: string;
}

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

  get htmlFor(): string {
    return this.getAttribute('for') || '';
  }

  set htmlFor(value: string) {
    this.setAttribute('for', value);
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
      <label>
        <slot></slot>
        ${this._required ? '<span class="required" aria-label="required">*</span>' : ''}
      </label>
    `;
  }
}

customElements.define('dev-label', Label);
