import { BaseComponent } from '../../base';
import { spacing } from '../../tokens';
import type { BaseComponentProps } from '../props';

export interface GridProps extends BaseComponentProps {
  gap?: string;
  min?: string;
}

/**
 * Grid Component
 * A responsive grid layout using CSS Grid auto-fit.
 * Automatically creates columns based on the minimum width constraint.
 *
 * @element dev-grid
 *
 * @attr {number} [columns=3] - Suggested number of columns (hint for layout)
 * @attr {string} [gap] - The gap between grid items (CSS length value or design token)
 * @attr {string} [min='240px'] - Minimum column width before wrapping
 *
 * @slot - The items to arrange in a grid
 *
 * @csspart - No parts exposed
 *
 * @cssprop --dev-grid-gap - Gap between grid items
 * @cssprop --dev-grid-min - Minimum column width
 *
 * @example
 * ```html
 * <dev-grid min="200px" gap="24px">
 *   <dev-card>Card 1</dev-card>
 *   <dev-card>Card 2</dev-card>
 *   <dev-card>Card 3</dev-card>
 * </dev-grid>
 * ```
 */
export class Grid extends BaseComponent {
  // Column count hint, gap, and min column width for the responsive grid.
  private _columns: number = 3;
  private _gap: string = spacing[4];
  private _min: string = '240px';

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'columns', 'gap', 'min'];
  }

  /**
   * Suggested number of columns
   * @type {number}
   * @default 3
   */
  get columns(): number {
    return this._columns;
  }

  set columns(value: number) {
    this.setAttribute('columns', String(value));
  }

  /**
   * The gap between grid items
   * @type {string}
   * @default spacing[4]
   */
  get gap(): string {
    return this._gap;
  }

  set gap(value: string) {
    if (value) {
      this.setAttribute('gap', value);
    } else {
      this.removeAttribute('gap');
    }
  }

  /**
   * Minimum column width before wrapping
   * @type {string}
   * @default '240px'
   */
  get min(): string {
    return this._min;
  }

  set min(value: string) {
    if (value) {
      this.setAttribute('min', value);
    } else {
      this.removeAttribute('min');
    }
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    if (name === 'columns') {
      const parsed = parseInt(newValue, 10);
      this._columns = Number.isNaN(parsed) ? 3 : parsed;
    }
    if (name === 'gap') this._gap = newValue || spacing[4];
    if (name === 'min') this._min = newValue || '240px';
    this.render();
  }

  connectedCallback() {
    super.connectedCallback();
    this.render();
  }

  protected render(): void {
    // Re-render to apply gap/min width changes; uses auto-fit responsive template.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: grid;
          gap: ${this._gap};
          grid-template-columns: repeat(auto-fit, minmax(${this._min}, 1fr));
        }
      </style>
      <slot></slot>
    `;
  }
}

customElements.define('dev-grid', Grid);
