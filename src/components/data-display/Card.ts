/**
 * Card Component
 * Clean containers with optional elevation
 * Based on Flowglad/Zed card patterns
 */

import { BaseComponent } from '../../base';
import { colors, spacing, borderRadius, getShadow, type ShadowLevel } from '../../tokens';
import type { BaseComponentProps } from '../props';

export type CardElevation = ShadowLevel;

export interface CardProps extends BaseComponentProps {
  elevation?: CardElevation | string;
  padding?: string | keyof typeof spacing;
}

export class Card extends BaseComponent {
  // Visual depth and padding scale for the container.
  private _elevation: CardElevation = 'subtle';
  private _padding: keyof typeof spacing = 6;

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'elevation', 'padding'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'elevation':
        this._elevation = (newValue as CardElevation) || 'subtle';
        this.render();
        break;
      case 'padding':
        this._padding = (newValue as keyof typeof spacing) || 6;
        this.render();
        break;
    }
  }

  get elevation(): CardElevation {
    return this._elevation;
  }

  set elevation(value: CardElevation) {
    this.setAttribute('elevation', value);
  }

  get padding(): keyof typeof spacing {
    return this._padding;
  }

  set padding(value: keyof typeof spacing) {
    this.setAttribute('padding', String(value));
  }

  protected render(): void {
    const theme = colors[this._theme];
    const shadow = getShadow(this._theme, this._elevation);

    // Re-render to apply elevation, padding, and theme token updates.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }

        .card {
          background: ${theme.background.elevated};
          border: 1px solid ${theme.border.subtle};
          border-radius: ${borderRadius.md};
          padding: ${spacing[this._padding]};
          box-shadow: ${shadow};
          transition: all 150ms ease;
        }

        ::slotted([slot="header"]) {
          margin-bottom: ${spacing[4]};
        }

        ::slotted([slot="footer"]) {
          margin-top: ${spacing[4]};
        }
      </style>
      <div class="card">
        <slot name="header"></slot>
        <slot></slot>
        <slot name="footer"></slot>
      </div>
    `;
  }
}

customElements.define('dev-card', Card);
