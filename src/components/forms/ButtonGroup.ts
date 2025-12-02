/**
 * Button Group Component
 * Groups multiple buttons together with connected styling
 * - Removes gaps between buttons
 * - Adjusts border radius for connected appearance
 * - Supports vertical/horizontal orientation
 */

import { BaseComponent } from '../../base';
import { borderRadius } from '../../tokens';
import type { BaseComponentProps } from '../props';

export type ButtonGroupOrientation = 'horizontal' | 'vertical';

export interface ButtonGroupProps extends BaseComponentProps {
  orientation?: ButtonGroupOrientation;
}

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
      <div class="button-group" role="group">
        <slot></slot>
      </div>
    `;
  }
}

customElements.define('dev-button-group', ButtonGroup);
