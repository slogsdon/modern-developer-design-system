import { BaseComponent } from '../../base';
import { spacing } from '../../tokens';
import type { BaseComponentProps } from '../props';

export interface ClusterProps extends BaseComponentProps {
  gap?: string;
}

/**
 * Cluster Component
 * A layout component that arranges items with a flexible gap and alignment, allowing them to wrap.
 *
 * @element dev-cluster
 *
 * @attr {string} [gap='spacing[3]'] - The space between clustered items (any valid CSS gap value).
 * @attr {string} [align='center'] - Controls the `align-items` CSS property for vertical alignment.
 * @attr {string} [justify='flex-start'] - Controls the `justify-content` CSS property for horizontal alignment.
 *
 * @slot - The items to be clustered.
 *
 * @example
 * ```html
 * <dev-cluster gap="16px" justify="center">
 *   <dev-badge>Item 1</dev-badge>
 *   <dev-badge>Item 2</dev-badge>
 *   <dev-badge>Item 3</dev-badge>
 * </dev-cluster>
 * ```
 */
export class Cluster extends BaseComponent {
  // Flex gap/alignment/justification controls for clustered content.
  private _gap: string = spacing[3];
  private _align: string = 'center';
  private _justify: string = 'flex-start';

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'gap', 'align', 'justify'];
  }

  /**
   * The space between clustered items (any valid CSS gap value).
   * @type {string}
   * @default 'spacing[3]'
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
   * Controls the `align-items` CSS property for vertical alignment.
   * @type {string}
   * @default 'center'
   */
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

  /**
   * Controls the `justify-content` CSS property for horizontal alignment.
   * @type {string}
   * @default 'flex-start'
   */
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
