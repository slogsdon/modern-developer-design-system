import { BaseComponent } from '../../base';
import { spacing } from '../../tokens';
import type { BaseComponentProps } from '../props';

export interface SpacerProps extends BaseComponentProps {
  size?: string;
}

export class Spacer extends BaseComponent {
  // Height token for the spacer block.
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
    // Re-render to apply updated height; spans full width by default.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          height: var(--dev-spacer-size, ${this._size});
          width: 100%;
        }
      </style>
    `;
  }
}

customElements.define('dev-spacer', Spacer);
