/**
 * Spinner Component
 * Loading spinner indicator
 * - Multiple size variants
 * - Different animation styles
 * - Customizable color
 */

import { BaseComponent } from '../../base';
import { colors, spacing } from '../../tokens';

export type SpinnerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type SpinnerVariant = 'border' | 'dots' | 'bars';

export class Spinner extends BaseComponent {
  private _size: SpinnerSize = 'md';
  private _variant: SpinnerVariant = 'border';
  private _label: string = 'Loading';

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'size', 'variant', 'label'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'size':
        this._size = (newValue as SpinnerSize) || 'md';
        this.render();
        break;
      case 'variant':
        this._variant = (newValue as SpinnerVariant) || 'border';
        this.render();
        break;
      case 'label':
        this._label = newValue || 'Loading';
        this.render();
        break;
    }
  }

  get size(): SpinnerSize {
    return this._size;
  }

  set size(value: SpinnerSize) {
    this.setAttribute('size', value);
  }

  get variant(): SpinnerVariant {
    return this._variant;
  }

  set variant(value: SpinnerVariant) {
    this.setAttribute('variant', value);
  }

  protected render(): void {
    const theme = colors[this._theme];
    const sizeValue = this.getSizeValue();
    const spinnerMarkup = this.getSpinnerMarkup();

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .spinner-container {
          width: ${sizeValue};
          height: ${sizeValue};
          position: relative;
        }

        /* Border spinner */
        .border-spinner {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          border: 2px solid ${theme.border.subtle || theme.border.default};
          border-top-color: ${theme.accent.primary};
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        /* Dots spinner */
        .dots-spinner {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: calc(${sizeValue} * 0.15);
        }

        .dot {
          width: calc(${sizeValue} * 0.25);
          height: calc(${sizeValue} * 0.25);
          border-radius: 50%;
          background-color: ${theme.accent.primary};
          animation: bounce 1.4s ease-in-out infinite;
        }

        .dot:nth-child(1) {
          animation-delay: 0s;
        }

        .dot:nth-child(2) {
          animation-delay: 0.2s;
        }

        .dot:nth-child(3) {
          animation-delay: 0.4s;
        }

        @keyframes bounce {
          0%, 80%, 100% {
            transform: scale(0.8);
            opacity: 0.5;
          }
          40% {
            transform: scale(1.2);
            opacity: 1;
          }
        }

        /* Bars spinner */
        .bars-spinner {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: calc(${sizeValue} * 0.1);
        }

        .bar {
          width: calc(${sizeValue} * 0.15);
          height: 100%;
          background-color: ${theme.accent.primary};
          border-radius: calc(${sizeValue} * 0.05);
          animation: stretch 1.2s ease-in-out infinite;
        }

        .bar:nth-child(1) {
          animation-delay: 0s;
        }

        .bar:nth-child(2) {
          animation-delay: 0.15s;
        }

        .bar:nth-child(3) {
          animation-delay: 0.3s;
        }

        @keyframes stretch {
          0%, 40%, 100% {
            transform: scaleY(0.4);
          }
          20% {
            transform: scaleY(1);
          }
        }

        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border-width: 0;
        }
      </style>
      <div class="spinner-container" role="status" aria-live="polite">
        ${spinnerMarkup}
        <span class="sr-only">${this._label}</span>
      </div>
    `;
  }

  private getSizeValue(): string {
    const sizes: Record<SpinnerSize, string> = {
      xs: spacing[3],
      sm: spacing[4],
      md: spacing[6],
      lg: spacing[8],
      xl: spacing[12],
    };

    return sizes[this._size];
  }

  private getSpinnerMarkup(): string {
    switch (this._variant) {
      case 'dots':
        return `
          <div class="dots-spinner">
            <div class="dot"></div>
            <div class="dot"></div>
            <div class="dot"></div>
          </div>
        `;
      case 'bars':
        return `
          <div class="bars-spinner">
            <div class="bar"></div>
            <div class="bar"></div>
            <div class="bar"></div>
          </div>
        `;
      case 'border':
      default:
        return '<div class="border-spinner"></div>';
    }
  }
}

customElements.define('dev-spinner', Spinner);
