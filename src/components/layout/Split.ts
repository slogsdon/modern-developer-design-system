import { BaseComponent } from '../../base';
import { spacing } from '../../tokens';
import type { BaseComponentProps } from '../props';

export interface SplitProps extends BaseComponentProps {
  ratio?: string;
  gap?: string;
}

/**
 * Split Component
 * A two-column layout that splits content with a customizable ratio.
 * Automatically collapses to a single column on narrow viewports.
 *
 * @element dev-split
 *
 * @attr {string} [ratio='1fr 1fr'] - The column ratio using CSS grid template syntax (e.g., '1fr 2fr', '300px 1fr')
 * @attr {string} [gap] - The gap between columns (CSS length value or design token)
 *
 * @slot - The content to split into columns (first two children become columns)
 *
 * @csspart - No parts exposed
 *
 * @cssprop --dev-split-gap - Gap between columns
 * @cssprop --dev-split-ratio - Column ratio override
 *
 * @example
 * ```html
 * <dev-split ratio="1fr 2fr" gap="32px">
 *   <aside>Sidebar content</aside>
 *   <main>Main content</main>
 * </dev-split>
 * ```
 */
export class Split extends BaseComponent {
  // Gap between columns and grid template ratio for the split layout.
  private _gap: string = spacing[6];
  private _ratio: string = '1fr 1fr';

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'gap', 'ratio'];
  }

  /**
   * The gap between columns
   * @type {string}
   * @default spacing[6]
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
   * The column ratio using CSS grid template syntax
   * @type {string}
   * @default '1fr 1fr'
   */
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
