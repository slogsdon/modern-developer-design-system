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

  get align(): string {
    return this._align;
  }

  set align(value: string) {
    if (value) {
      this.setAttribute('align', value);
    } else {
      this.removeAttribute('align');
    }
  }

  get justify(): string {
    return this._justify;
  }

  set justify(value: string) {
    if (value) {
      this.setAttribute('justify', value);
    } else {
      this.removeAttribute('justify');
    }
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    if (name === 'gap') this._gap = newValue || spacing[3];
    if (name === 'align') this._align = newValue || 'center';
    if (name === 'justify') this._justify = newValue || 'flex-start';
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
          gap: var(--dev-cluster-gap, ${this._gap});
          flex-wrap: wrap;
        }
      </style>
      <slot></slot>
    `;
  }
}

customElements.define('dev-cluster', Cluster);
