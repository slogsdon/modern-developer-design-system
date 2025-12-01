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

  get columns(): number {
    return this._columns;
  }

  set columns(value: number) {
    this.setAttribute('columns', String(value));
  }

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
