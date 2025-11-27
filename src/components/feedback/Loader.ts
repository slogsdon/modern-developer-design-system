import { BaseComponent } from '../../base';
import { colors, spacing, borderRadius } from '../../tokens';

export class Skeleton extends BaseComponent {
  // Dimensional and shape controls for the skeleton block.
  private _width: string = '100%';
  private _height: string = spacing[6];
  private _rounded: boolean = true;

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'width', 'height', 'rounded'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    if (name === 'width' && newValue) {
      this._width = newValue;
      this.render();
    }
    if (name === 'height' && newValue) {
      this._height = newValue;
      this.render();
    }
    if (name === 'rounded') {
      this._rounded = newValue !== null;
      this.render();
    }
  }

  connectedCallback() {
    super.connectedCallback();
    this.render();
  }

  protected render(): void {
    const theme = colors[this._theme];
    // Re-render to apply theme or dimension changes; purely decorative.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }

        .skeleton {
          width: ${this._width};
          height: ${this._height};
          border-radius: ${this._rounded ? borderRadius.md : borderRadius.sm};
          background: ${theme.background.secondary};
          animation: pulse 1.4s ease-in-out infinite;
        }

        @keyframes pulse {
          0% { opacity: 0.5; }
          50% { opacity: 0.9; }
          100% { opacity: 0.5; }
        }
      </style>
      <div class="skeleton" aria-hidden="true"></div>
    `;
  }
}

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
          border: 2px solid ${theme.border.subtle};
          border-top-color: ${theme.accent.primary};
          animation: spin 0.9s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      </style>
      <div class="spinner" role="status" aria-live="polite" aria-label="Loading"></div>
    `;
  }
}

customElements.define('dev-skeleton', Skeleton);
customElements.define('dev-spinner', Spinner);
