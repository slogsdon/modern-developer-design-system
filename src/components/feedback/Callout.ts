import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import { escapeHtml, announce } from '../../utils';
import type { BaseComponentProps } from '../props';

export type CalloutTone = 'info' | 'success' | 'warning' | 'danger' | 'neutral';

export interface CalloutProps extends BaseComponentProps {
  tone?: CalloutTone | string;
  title?: string;
}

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
      <section class="callout" role="status">
        ${this._title ? `<h2 class="title">${escapeHtml(this._title)}</h2>` : ''}
        <div class="body"><slot></slot></div>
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
