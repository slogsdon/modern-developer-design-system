import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import { escapeHtml, announce } from '../../utils';
import type { BaseComponentProps } from '../props';

export type CalloutTone = 'info' | 'success' | 'warning' | 'danger' | 'neutral';

export interface CalloutProps extends BaseComponentProps {
  tone?: CalloutTone | string;
  title?: string;
}

/**
 * Callout component to highlight important information.
 *
 * @element dev-callout
 *
 * @attr {'info' | 'success' | 'warning' | 'danger' | 'neutral'} [tone='info'] - The visual tone of the callout, mapping to status colors.
 * @attr {string} [title] - An optional title to display at the top of the callout.
 *
 * @slot - The main content of the callout.
 *
 * @csspart callout - The main container for the callout.
 * @csspart title - The title element of the callout.
 * @csspart body - The body content area (where the default slot is).
 *
 * @cssprop --dev-callout-font-family - The font family for the callout.
 * @cssprop --dev-callout-radius - The border radius of the callout.
 * @cssprop --dev-callout-padding - The padding of the callout.
 * @cssprop --dev-callout-gap - The gap between elements within the callout.
 * @cssprop --dev-callout-font-weight - The font weight for the title.
 * @cssprop --dev-callout-font-size - The font size for the body.
 *
 * @example
 * ```html
 * <dev-callout tone="info" title="Heads up!">
 *   This is an important message for the user.
 * </dev-callout>
 * ```
 */
export class Callout extends BaseComponent {
  // Tone drives status palette selection.
  private _tone: CalloutTone = 'info';
  // Optional heading displayed above the body slot.
  private _title: string = '';

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'tone', 'title'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    if (name === 'tone') {
      this._tone = (newValue as CalloutTone) || 'info';
      this.render();
    }
    if (name === 'title') {
      this._title = newValue || '';
      this.render();
    }
  }

  connectedCallback() {
    super.connectedCallback();
    this.render();
  }

  protected render(): void {
    const palette = this.getToneColors();
    const message =
      this._title || this.textContent?.trim() || `Callout ${this._tone}`;
    // Re-render to apply tone/title changes and keep styles token-driven.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: var(--dev-callout-font-family, ${typography.fonts.serif});
        }

        .callout {
          border-radius: var(--dev-callout-radius, ${borderRadius.lg});
          border: 1px solid ${palette.border};
          background: ${palette.background};
          padding: var(--dev-callout-padding, ${spacing[5]});
          display: grid;
          gap: var(--dev-callout-gap, ${spacing[2]});
        }

        .title {
          margin: 0;
          font-size: ${typography.sizes['2xl']};
          font-weight: var(--dev-callout-font-weight, ${typography.weights.semibold});
          color: ${palette.text};
        }

        .body {
          color: ${palette.text};
          font-size: var(--dev-callout-font-size, ${typography.sizes.base});
          line-height: ${typography.lineHeights.normal};
        }
      </style>
      <section class="callout" part="callout" role="status">
        ${this._title ? `<h2 class="title" part="title">${escapeHtml(this._title)}</h2>` : ''}
        <div class="body" part="body"><slot></slot></div>
      </section>
    `;

    if (message) {
      announce(message, 'polite');
    }
  }

  private getToneColors() {
    const theme = colors[this._theme];
    const map = {
      info: theme.status.info,
      success: theme.status.success,
      warning: theme.status.warning,
      danger: theme.status.danger,
      neutral: theme.status.neutral,
    };
    return map[this._tone] || theme.status.info;
  }

}

customElements.define('dev-callout', Callout);
