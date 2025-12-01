import { BaseComponent } from '../../base';
import { spacing } from '../../tokens';
import type { BaseComponentProps } from '../props';

export interface SplitProps extends BaseComponentProps {
  ratio?: string;
  gap?: string;
}

export class Split extends BaseComponent {
  // Gap between columns and grid template ratio for the split layout.
  private _gap: string = spacing[6];
  private _ratio: string = '1fr 1fr';

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'gap', 'ratio'];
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

  get ratio(): string {
    return this._ratio;
  }

  set ratio(value: string) {
    if (value) {
      this.setAttribute('ratio', value);
    } else {
      this.removeAttribute('ratio');
    }
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    if (name === 'gap') this._gap = newValue || spacing[6];
    if (name === 'ratio') this._ratio = newValue || '1fr 1fr';
    this.render();
  }

  connectedCallback() {
    super.connectedCallback();
    this.render();
  }

  protected render(): void {
    // Re-render to apply ratio/gap updates; collapses to single column on narrow viewports.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: grid;
          grid-template-columns: ${this._ratio};
          gap: ${this._gap};
          align-items: start;
        }

        @media (max-width: 768px) {
          :host {
            grid-template-columns: 1fr;
          }
        }
      </style>
      <slot></slot>
    `;
  }
}

customElements.define('dev-split', Split);
