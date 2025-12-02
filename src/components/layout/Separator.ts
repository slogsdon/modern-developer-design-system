/**
 * Separator Component
 * Visual divider for content sections
 * - Horizontal or vertical orientation
 * - Configurable spacing and thickness
 * - Decorative or semantic role
 */

import { BaseComponent } from '../../base';
import { colors, spacing } from '../../tokens';
import type { BaseComponentProps, Booleanish } from '../props';

export type SeparatorOrientation = 'horizontal' | 'vertical';

export interface SeparatorProps extends BaseComponentProps {
  orientation?: SeparatorOrientation | string;
  decorative?: Booleanish;
  spacing?: string;
}

export class Separator extends BaseComponent {
  private _orientation: SeparatorOrientation = 'horizontal';
  private _decorative: boolean = true;
  private _spacing: string = spacing[4];

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'orientation', 'decorative', 'spacing'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'orientation':
        this._orientation = (newValue as SeparatorOrientation) || 'horizontal';
        this.render();
        break;
      case 'decorative':
        this._decorative = newValue !== 'false';
        this.render();
        break;
      case 'spacing':
        this._spacing = newValue || spacing[4];
        this.render();
        break;
    }
  }

  get orientation(): SeparatorOrientation {
    return this._orientation;
  }

  set orientation(value: SeparatorOrientation) {
    this.setAttribute('orientation', value);
  }

  get decorative(): boolean {
    return this._decorative;
  }

  set decorative(value: boolean) {
    this.setAttribute('decorative', String(value));
  }

  protected render(): void {
    const theme = colors[this._theme];
    const isHorizontal = this._orientation === 'horizontal';

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          ${isHorizontal ? `width: 100%;` : `height: 100%;`}
        }

        .separator {
          ${isHorizontal
            ? `
            width: 100%;
            height: 1px;
            margin: ${this._spacing} 0;
          `
            : `
            width: 1px;
            height: 100%;
            margin: 0 ${this._spacing};
          `}
          background-color: var(--dev-separator-color, ${theme.border.default});
          border: none;
        }
      </style>
      <hr
        class="separator"
        ${this._decorative ? 'role="presentation"' : 'role="separator"'}
        aria-orientation="${this._orientation}"
      />
    `;
  }
}

customElements.define('dev-separator', Separator);
