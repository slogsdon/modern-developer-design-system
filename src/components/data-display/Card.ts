import { BaseComponent } from '../../base';
import { colors, spacing, borderRadius, getShadow, type ShadowLevel } from '../../tokens';
import type { BaseComponentProps } from '../props';

export type CardElevation = ShadowLevel;

export interface CardProps extends BaseComponentProps {
  elevation?: CardElevation | string;
  padding?: string | keyof typeof spacing;
}

/**
 * Card Component
 * A flexible and extensible content container.
 *
 * @element dev-card
 *
 * @attr {CardElevation} [elevation='subtle'] - The shadow level of the card.
 * @attr {keyof typeof spacing} [padding=6] - The padding level of the card.
 *
 * @slot - The main content of the card.
 * @slot header - The header content of the card.
 * @slot footer - The footer content of the card.
 *
 * @csspart card - The main card container.
 *
 * @cssprop --dev-card-bg - The background color of the card.
 * @cssprop --dev-card-border-color - The border color of the card.
 * @cssprop --dev-card-radius - The border radius of the card.
 * @cssprop --dev-card-padding - The padding of the card.
 * @cssprop --dev-card-shadow - The box shadow of the card.
 * @cssprop --dev-card-transition - The transition for the card.
 * @cssprop --dev-card-header-margin-bottom - The margin-bottom for the header slot.
 * @cssprop --dev-card-footer-margin-top - The margin-top for the footer slot.
 *
 * @example
 * ```html
 * <dev-card>
 *   <div slot="header">Header</div>
 *   Body
 *   <div slot="footer">Footer</div>
 * </dev-card>
 * ```
 */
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

  /**
   * The shadow level of the card.
   * @type {CardElevation}
   * @default 'subtle'
   */
  get elevation(): CardElevation {
    return this._elevation;
  }

  set elevation(value: CardElevation) {
    this.setAttribute('elevation', value);
  }

  /**
   * The padding level of the card.
   * @type {keyof typeof spacing}
   * @default 6
   */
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
          background: var(--dev-card-bg, ${theme.background.elevated});
          border: 1px solid var(--dev-card-border-color, var(--dev-card-border-color, ${theme.border.subtle}));
          border-radius: var(--dev-card-radius, ${borderRadius.md});
          padding: var(--dev-card-padding, ${spacing[this._padding]});
          box-shadow: var(--dev-card-shadow, ${shadow});
          transition: var(--dev-card-transition, all 150ms ease);
        }

        ::slotted([slot="header"]) {
          margin-bottom: var(--dev-card-header-margin-bottom, ${spacing[4]});
        }

        ::slotted([slot="footer"]) {
          margin-top: var(--dev-card-footer-margin-top, ${spacing[4]});
        }
      </style>
      <div class="card" part="card">
        <slot name="header"></slot>
        <slot></slot>
        <slot name="footer"></slot>
      </div>
    `;
  }
}

customElements.define('dev-card', Card);
