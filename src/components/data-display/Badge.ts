import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import type { BaseComponentProps } from '../props';

export type BadgeVariant =
  | 'neutral'
  | 'accent'
  | 'info'
  | 'success'
  | 'warning'
  | 'danger';

export interface BadgeProps extends BaseComponentProps {
  variant?: BadgeVariant | string;
}

/**
 * Badge component for displaying status or labels.
 *
 * @element dev-badge
 *
 * @attr {BadgeVariant} variant - The color variant of the badge.
 *
 * @slot - The content to be displayed inside the badge.
 *
 * @csspart badge - The main badge element.
 *
 * @cssprop --dev-badge-font-family - The font family of the badge.
 * @cssprop --dev-badge-gap - The gap between the content and the badge's border.
 * @cssprop --dev-badge-padding-y - The vertical padding of the badge.
 * @cssprop --dev-badge-padding-x - The horizontal padding of the badge.
 * @cssprop --dev-badge-radius - The border radius of the badge.
 * @cssprop --dev-badge-bg - The background color of the badge.
 * @cssprop --dev-badge-border-color - The border color of the badge.
 * @cssprop --dev-badge-text - The text color of the badge.
 * @cssprop --dev-badge-font-size - The font size of the badge.
 * @cssprop --dev-badge-font-weight - The font weight of the badge.
 * @cssprop --dev-badge-line-height - The line height of the badge.
 *
 * @example
 * ```html
 * <dev-badge variant="success">Active</dev-badge>
 * ```
 */
export class Badge extends BaseComponent {
  // Visual tone of the badge surface/text.
  private _variant: BadgeVariant = 'neutral';

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'variant'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    if (name === 'variant') {
      this._variant = (newValue as BadgeVariant) || 'neutral';
      this.render();
    }
  }

  /**
   * The color variant of the badge.
   * @type {BadgeVariant}
   * @default 'neutral'
   */
  get variant(): BadgeVariant {
    return this._variant;
  }

  set variant(val: BadgeVariant) {
    this.setAttribute('variant', val);
  }

  protected render(): void {
    const palette = this.getVariantColors();

    // Re-render to apply tone/theme updates; simple slot for inline content.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-block;
          font-family: var(--dev-badge-font-family, ${typography.fonts.serif});
        }

        .badge {
          display: inline-flex;
          align-items: center;
          gap: var(--dev-badge-gap, ${spacing[2]});
          padding: var(--dev-badge-padding-y, ${spacing[1]}) var(--dev-badge-padding-x, ${spacing[3]});
          border-radius: var(--dev-badge-radius, ${borderRadius.md});
          background: var(--dev-badge-${this._variant}-bg, var(--dev-badge-bg, ${palette.background}));
          border: 1px solid var(--dev-badge-${this._variant}-border-color, var(--dev-badge-border-color, ${palette.border}));
          color: var(--dev-badge-${this._variant}-text, var(--dev-badge-text, ${palette.text}));
          font-size: var(--dev-badge-font-size, ${typography.sizes.sm});
          font-weight: var(--dev-badge-font-weight, ${typography.weights.medium});
          line-height: var(--dev-badge-line-height, ${typography.lineHeights.normal});
          white-space: nowrap;
        }
      </style>
      <span class="badge" part="badge">
        <slot></slot>
      </span>
    `;
  }

  private getVariantColors(): {
    background: string;
    border: string;
    text: string;
  } {
    const theme = colors[this._theme];
    const map = {
      neutral: theme.status.neutral,
      accent: {
        background: theme.accent.primary,
        border: theme.accent.primary,
        text: '#FFFFFF',
      },
      info: theme.status.info,
      success: theme.status.success,
      warning: theme.status.warning,
      danger: theme.status.danger,
    };

    return map[this._variant] || theme.status.neutral;
  }
}

customElements.define('dev-badge', Badge);
