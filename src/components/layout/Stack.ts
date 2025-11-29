import { BaseComponent } from '../../base';
import { spacing } from '../../tokens';
import type { BaseComponentProps } from '../props';

export interface StackProps extends BaseComponentProps {
  gap?: string;
  align?: 'start' | 'center' | 'end' | 'stretch' | string;
}

export class Stack extends BaseComponent {
  // Gap and alignment controls for the grid-based stack.
  private _gap: string = spacing[4];
  private _align: string = 'stretch';

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'gap', 'align'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue:string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    if (name === 'gap' && newValue) {
      this._gap = newValue;
      this.render();
    }
    if (name === 'align' && newValue) {
      this._align = newValue;
      this.render();
    }
  }

  connectedCallback() {
    super.connectedCallback();
    this.render();
  }

  protected render(): void {
    // Re-render to apply gap/align changes; layout handled with CSS grid.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: grid;
          gap: ${this._gap};
          align-items: ${this._align};
        }
      </style>
      <slot></slot>
    `;
  }
}

customElements.define('dev-stack', Stack);
