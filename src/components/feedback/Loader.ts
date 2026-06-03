import { BaseComponent } from '../../base';
import { colors, spacing } from '../../tokens';
import type { BaseComponentProps } from '../props';

export interface SpinnerProps extends BaseComponentProps {
  size?: string;
}

/**
 * A loading spinner component.
 *
 * @element dev-spinner
 *
 * @attr {string} [size='spacing[6]'] - The diameter of the spinner (any valid CSS length unit).
 *
 * @csspart spinner - The main spinner element.
 *
 * @cssprop --dev-loader-border-color - The color of the spinner's track.
 *
 * @example
 * ```html
 * <dev-spinner size="32px"></dev-spinner>
 * ```
 */
export class Spinner extends BaseComponent {
  // Diameter of the spinner; accepts any CSS length string.
  private _size: string = spacing[6];

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'size'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    if (name === 'size' && newValue) {
      this._size = newValue;
      this.render();
    }
  }

  connectedCallback() {
    super.connectedCallback();
    this.render();
  }

  protected render(): void {
    const theme = colors[this._theme];
    // Re-render to apply size or theme changes; exposes polite status semantics.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .spinner {
          width: ${this._size};
          height: ${this._size};
          border-radius: 50%;
          border: 2px solid var(--dev-loader-border-color, ${theme.border.subtle});
          border-top-color: ${theme.accent.primary};
          animation: spin 0.9s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      </style>
      <div class="spinner" part="spinner" role="status" aria-live="polite" aria-label="Loading"></div>
    `;
  }
}

customElements.define('dev-spinner', Spinner);
