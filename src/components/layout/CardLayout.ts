import { BaseComponent } from '../../base';
import { spacing } from '../../tokens';
import type { BaseComponentProps, Booleanish, Numberish } from '../props';

export interface CardLayoutProps extends BaseComponentProps {
  gap?: string;
  columns?: Numberish;
  masonry?: Booleanish;
}

/**
 * Card Layout Component
 * A layout component for arranging cards in a grid or masonry style.
 *
 * @element dev-card-layout
 *
 * @attr {string} [gap='spacing[4]'] - The space between cards (any valid CSS gap value).
 * @attr {number} [columns=3] - The number of columns to display when `masonry` is true.
 * @attr {boolean} [masonry=false] - If true, uses a CSS column-count layout, otherwise uses CSS grid.
 *
 * @slot - The card elements to be laid out.
 *
 * @csspart layout - The main container for the card layout.
 *
 * @example
 * ```html
 * <dev-card-layout gap="20px" columns="3">
 *   <dev-card>Card 1</dev-card>
 *   <dev-card>Card 2</dev-card>
 *   <dev-card>Card 3</dev-card>
 * </dev-card-layout>
 *
 * <dev-card-layout masonry gap="10px" columns="2">
 *   <dev-card>Masonry Card 1 (tall)</dev-card>
 *   <dev-card>Masonry Card 2</dev-card>
 *   <dev-card>Masonry Card 3 (taller)</dev-card>
 * </dev-card-layout>
 * ```
 */
export class CardLayout extends BaseComponent {
  // Gap between cards, column count hint, and masonry toggle.
  private _gap: string = spacing[4];
  private _columns: number = 3;
  private _masonry: boolean = false;

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'gap', 'columns', 'masonry'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    if (name === 'gap' && newValue) this._gap = newValue;
    if (name === 'columns') {
      const parsed = parseInt(newValue, 10);
      if (!Number.isNaN(parsed)) this._columns = parsed;
    }
    if (name === 'masonry') {
      this._masonry = newValue !== null;
    }
    this.render();
  }

  connectedCallback() {
    super.connectedCallback();
    this.render();
  }

  protected render(): void {
    const layoutStyle = this._masonry
      ? `
          column-count: ${this._columns};
          column-gap: ${this._gap};
        `
      : `
          display: grid;
          gap: ${this._gap};
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
        `;
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }

        .layout {
          ${layoutStyle}
        }

        ::slotted(*) {
          break-inside: avoid;
          margin-bottom: ${this._masonry ? this._gap : '0'};
        }
      </style>
      <div class="layout" part="layout">
        <slot></slot>
      </div>
    `;
  }
}

customElements.define('dev-card-layout', CardLayout);
