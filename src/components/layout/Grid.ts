import { BaseComponent } from '../../base';
import { spacing } from '../../tokens';
import type { BaseComponentProps } from '../props';

export interface GridProps extends BaseComponentProps {
  gap?: string;
  min?: string;
}

export class Grid extends BaseComponent {
  // Column count hint, gap, and min column width for the responsive grid.
  private _columns: number = 3;
  private _gap: string = spacing[4];
  private _min: string = '240px';

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'columns', 'gap', 'min'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    if (name === 'columns') {
      const parsed = parseInt(newValue, 10);
      if (!Number.isNaN(parsed)) this._columns = parsed;
    }
    if (name === 'gap' && newValue) this._gap = newValue;
    if (name === 'min' && newValue) this._min = newValue;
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
