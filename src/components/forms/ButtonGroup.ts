import { BaseComponent } from '../../base';
import { borderRadius } from '../../tokens';
import type { BaseComponentProps } from '../props';

export type ButtonGroupOrientation = 'horizontal' | 'vertical';

export interface ButtonGroupProps extends BaseComponentProps {
  orientation?: ButtonGroupOrientation;
}

/**
 * Button Group Component
 * Groups multiple buttons together with connected styling.
 *
 * @element dev-button-group
 *
 * @attr {'horizontal' | 'vertical'} [orientation='horizontal'] - The orientation of the button group.
 *
 * @slot - The `dev-button` elements to be grouped.
 *
 * @csspart group - The main container for the button group.
 *
 * @cssprop --dev-button-group-radius - The border radius for the first and last buttons in the group.
 *
 * @example
 * ```html
 * <dev-button-group>
 *   <dev-button>Left</dev-button>
 *   <dev-button>Middle</dev-button>
 *   <dev-button>Right</dev-button>
 * </dev-button-group>
 *
 * <dev-button-group orientation="vertical">
 *   <dev-button>Top</dev-button>
 *   <dev-button>Middle</dev-button>
 *   <dev-button>Bottom</dev-button>
 * </dev-button-group>
 * ```
 */
export class ButtonGroup extends BaseComponent {
  private _orientation: ButtonGroupOrientation = 'horizontal';

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'orientation'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    if (name === 'orientation') {
      this._orientation = (newValue as ButtonGroupOrientation) || 'horizontal';
      this.render();
    }
  }

  /**
   * The orientation of the button group.
   * @type {ButtonGroupOrientation}
   * @default 'horizontal'
   */
  get orientation(): ButtonGroupOrientation {
    return this._orientation;
  }

  set orientation(value: ButtonGroupOrientation) {
    this.setAttribute('orientation', value);
  }

  protected render(): void {
    const isVertical = this._orientation === 'vertical';

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-flex;
          flex-direction: ${isVertical ? 'column' : 'row'};
        }

        .button-group {
          display: flex;
          flex-direction: ${isVertical ? 'column' : 'row'};
          gap: 0;
          position: relative;
        }

        ::slotted(dev-button) {
          flex-shrink: 0;
        }

        ::slotted(dev-button:not(:first-child):not(:last-child)) {
          border-radius: 0 !important;
        }

        ${isVertical ? `
          ::slotted(dev-button:first-child) {
            border-radius: var(--dev-button-group-radius, ${borderRadius.sm}) ${borderRadius.sm} 0 0 !important;
          }

          ::slotted(dev-button:last-child) {
            border-radius: 0 0 ${borderRadius.sm} ${borderRadius.sm} !important;
          }

          ::slotted(dev-button:not(:last-child)) {
            margin-bottom: -1px;
          }
        ` : `
          ::slotted(dev-button:first-child) {
            border-radius: var(--dev-button-group-radius, ${borderRadius.sm}) 0 0 ${borderRadius.sm} !important;
          }

          ::slotted(dev-button:last-child) {
            border-radius: 0 ${borderRadius.sm} ${borderRadius.sm} 0 !important;
          }

          ::slotted(dev-button:not(:last-child)) {
            margin-right: -1px;
          }
        `}

        ::slotted(dev-button:only-child) {
          border-radius: var(--dev-button-group-radius, ${borderRadius.sm}) !important;
          margin: 0 !important;
        }

        ::slotted(dev-button:focus-visible) {
          position: relative;
          z-index: 1;
        }
      </style>
      <div class="button-group" part="group" role="group">
        <slot></slot>
      </div>
    `;
  }
}

customElements.define('dev-button-group', ButtonGroup);
