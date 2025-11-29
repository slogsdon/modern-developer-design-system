import { BaseComponent } from '../../base';
import { spacing } from '../../tokens';
import type { BaseComponentProps } from '../props';

export interface ClusterProps extends BaseComponentProps {
  gap?: string;
}

export class Cluster extends BaseComponent {
  // Flex gap/alignment/justification controls for clustered content.
  private _gap: string = spacing[3];
  private _align: string = 'center';
  private _justify: string = 'flex-start';

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'gap', 'align', 'justify'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    if (name === 'gap' && newValue) this._gap = newValue;
    if (name === 'align' && newValue) this._align = newValue;
    if (name === 'justify' && newValue) this._justify = newValue;
    this.render();
  }

  connectedCallback() {
    super.connectedCallback();
    this.render();
  }

  protected render(): void {
    // Re-render to apply updated flex layout values.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: flex;
          align-items: ${this._align};
          justify-content: ${this._justify};
          gap: ${this._gap};
          flex-wrap: wrap;
        }
      </style>
      <slot></slot>
    `;
  }
}

customElements.define('dev-cluster', Cluster);
