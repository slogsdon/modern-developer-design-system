/**
 * Button Component
 * Based on Flowglad/Zed design patterns
 * - Accent colored fills with proper contrast
 * - Multiple size variants
 * - Smooth transitions
 */

import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import type { BaseComponentProps, Booleanish } from '../props';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends BaseComponentProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  type?: 'button' | 'submit' | 'reset';
  disabled?: Booleanish;
  loading?: Booleanish;
}

export class Button extends BaseComponent {
  // Visual variant and size defaults; synced to attributes for styling decisions.
  private _variant: ButtonVariant = 'primary';
  private _size: ButtonSize = 'md';
  // Mirrors the disabled state to the internal <button>.
  private _disabled: boolean = false;
  // Loading state shows spinner and disables interaction.
  private _loading: boolean = false;

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'variant', 'size', 'disabled', 'loading'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'variant':
        this._variant = (newValue as ButtonVariant) || 'primary';
        this.render();
        break;
      case 'size':
        this._size = (newValue as ButtonSize) || 'md';
        this.render();
        break;
      case 'disabled':
        this._disabled = newValue !== null;
        this.render();
        break;
      case 'loading':
        this._loading = newValue !== null;
        this.render();
        break;
    }
  }

  get variant(): ButtonVariant {
    return this._variant;
  }

  set variant(value: ButtonVariant) {
    this.setAttribute('variant', value);
  }

  get size(): ButtonSize {
    return this._size;
  }

  set size(value: ButtonSize) {
    this.setAttribute('size', value);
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

  get loading(): boolean {
    return this._loading;
  }

  set loading(value: boolean) {
    if (value) {
      this.setAttribute('loading', '');
    } else {
      this.removeAttribute('loading');
    }
  }

  protected render(): void {
    const theme = colors[this._theme];
    const sizeStyles = this.getSizeStyles();
    const variantStyles = this.getVariantStyles();

    // Inline render to keep the Shadow DOM deterministic on attribute changes.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-block;
        }

        button {
          font-family: var(--dev-button-font-family, ${typography.fonts.serif});
          font-weight: var(--dev-button-font-weight, ${typography.weights.medium});
          border: none;
          border-radius: var(--dev-button-radius, ${borderRadius.sm});
          cursor: pointer;
          transition: var(--dev-button-transition, opacity 0.2s ease, background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: var(--dev-button-gap, ${spacing[2]});
          ${sizeStyles}
          ${variantStyles}
        }

        button:disabled {
          opacity: var(--dev-button-disabled-opacity, 0.4);
          cursor: not-allowed;
        }

        button:focus-visible {
          outline: var(--dev-button-focus-outline-width, 2px) solid var(--dev-button-focus-outline-color, ${theme.accent.primary});
          outline-offset: var(--dev-button-focus-outline-offset, 2px);
        }

        .spinner {
          display: inline-block;
          width: 1em;
          height: 1em;
          border: 2px solid currentColor;
          border-right-color: transparent;
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .content {
          display: inline-flex;
          align-items: center;
          gap: ${spacing[2]};
        }

        ::slotted(*) {
          pointer-events: none;
        }
      </style>
      <button ${this._disabled || this._loading ? 'disabled' : ''} aria-disabled="${this._disabled}" aria-busy="${this._loading}">
        ${this._loading ? '<span class="spinner" aria-hidden="true"></span>' : ''}
        <span class="content" style="${this._loading ? 'opacity: 0.7;' : ''}">
          <slot></slot>
        </span>
      </button>
    `;
  }

  // Map size token to padding and font size; avoids per-render conditionals in markup.
  private getSizeStyles(): string {
    const sizes = {
      sm: `
        padding: var(--dev-button-sm-padding-y, ${spacing[2]}) var(--dev-button-sm-padding-x, ${spacing[4]});
        font-size: var(--dev-button-sm-font-size, ${typography.sizes.sm});
      `,
      md: `
        padding: var(--dev-button-md-padding-y, ${spacing[3]}) var(--dev-button-md-padding-x, ${spacing[6]});
        font-size: var(--dev-button-md-font-size, ${typography.sizes.base});
      `,
      lg: `
        padding: var(--dev-button-lg-padding-y, ${spacing[4]}) var(--dev-button-lg-padding-x, ${spacing[8]});
        font-size: var(--dev-button-lg-font-size, ${typography.sizes.lg});
      `,
    };

    return sizes[this._size];
  }

  // Generate variant-specific fills, text colors, and hover states using theme tokens.
  private getVariantStyles(): string {
    const theme = colors[this._theme];

    const variants = {
      primary: `
        background: var(--dev-button-primary-bg, ${theme.accent.primary});
        color: var(--dev-button-primary-text, #FFFFFF);
      `,
      secondary: `
        background: var(--dev-button-secondary-bg, transparent);
        color: var(--dev-button-secondary-text, ${theme.text.primary});
        border: 1px solid var(--dev-button-secondary-border, ${theme.border.default});
      `,
      ghost: `
        background: var(--dev-button-ghost-bg, transparent);
        color: var(--dev-button-ghost-text, ${theme.text.primary});
      `,
    };

    const hoverVariants = {
      primary: `
        button:hover:not(:disabled) {
          background: var(--dev-button-primary-hover-bg, ${theme.accent.primary});
          opacity: var(--dev-button-primary-hover-opacity, 0.9);
          color: var(--dev-button-primary-hover-text, #FFFFFF);
        }
        button:active:not(:disabled) {
          background: var(--dev-button-primary-active-bg, ${theme.accent.primary});
          opacity: var(--dev-button-primary-active-opacity, 0.85);
          color: var(--dev-button-primary-active-text, #FFFFFF);
        }
      `,
      secondary: `
        button:hover:not(:disabled) {
          background: var(--dev-button-secondary-hover-bg, transparent);
          border-color: var(--dev-button-secondary-hover-border, ${theme.text.primary});
          color: var(--dev-button-secondary-hover-text, ${theme.text.primary});
        }
        button:active:not(:disabled) {
          background: var(--dev-button-secondary-active-bg, ${theme.background.secondary});
          border-color: var(--dev-button-secondary-active-border, ${theme.text.primary});
        }
      `,
      ghost: `
        button:hover:not(:disabled) {
          background: var(--dev-button-ghost-hover-bg, ${theme.background.elevated});
          color: var(--dev-button-ghost-hover-text, ${theme.text.primary});
        }
        button:active:not(:disabled) {
          background: var(--dev-button-ghost-active-bg, ${theme.background.secondary});
        }
      `,
    };

    return variants[this._variant] + hoverVariants[this._variant];
  }
}

customElements.define('dev-button', Button);
