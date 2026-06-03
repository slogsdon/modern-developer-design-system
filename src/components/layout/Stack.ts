import { BaseComponent } from '../../base';
import { spacing } from '../../tokens';
import type { BaseComponentProps } from '../props';

export interface StackProps extends BaseComponentProps {
  gap?: string;
  align?: 'start' | 'center' | 'end' | 'stretch' | string;
}

/**
 * Stack Component
 * A vertical layout container that stacks children with consistent spacing.
 *
 * @element dev-stack
 *
 * @attr {string} [gap] - The gap between stacked items (CSS length value or design token)
 * @attr {'start' | 'center' | 'end' | 'stretch'} [align='stretch'] - Alignment of items within the stack
 *
 * @slot - The items to stack vertically
 *
 * @cssprop --dev-stack-gap - Gap between stacked items
 *
 * @example
 * ```html
 * <dev-stack gap="16px" align="center">
 *   <div>Item 1</div>
 *   <div>Item 2</div>
 *   <div>Item 3</div>
 * </dev-stack>
 * ```
 */
export class Stack extends BaseComponent {
  // Gap and alignment controls for the grid-based stack.
  private _gap: string = spacing[4];
  private _align: string = 'stretch';

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'gap', 'align'];
  }

  /**
   * The gap between stacked items
   * @type {string}
   * @default spacing[4]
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
   * Alignment of items within the stack
   * @type {string}
   * @default 'stretch'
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

  attributeChangedCallback(name: string, oldValue: string, newValue:string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    if (name === 'gap') {
      this._gap = newValue || spacing[4];
      this.render();
    }
    if (name === 'align') {
      this._align = newValue || 'stretch';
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
          gap: var(--dev-stack-gap, ${this._gap});
          align-items: ${this._align};
        }
      </style>
      <slot></slot>
    `;
  }
}

customElements.define('dev-stack', Stack);
