import { BaseComponent } from '../../base';
import { colors, typography, spacing, getShadow } from '../../tokens';
import type { BaseComponentProps, Booleanish } from '../props';

export interface StickyFooterProps extends BaseComponentProps {
  shadow?: Booleanish;
}

export class StickyFooter extends BaseComponent {
  connectedCallback() {
    super.connectedCallback();
    this.render();
  }

  protected render(): void {
    const theme = colors[this._theme];
    // Re-render to apply token-driven styling for content/actions within the sticky bar.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          position: sticky;
          bottom: 0;
          z-index: 900;
        }

        .bar {
          background: var(--dev-sticky-footer-bg, ${theme.background.primary});
          border-top: 1px solid ${theme.border.subtle};
          padding: var(--dev-sticky-footer-padding, ${spacing[3]}) ${spacing[4]};
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--dev-sticky-footer-gap, ${spacing[3]});
          box-shadow: var(--dev-sticky-footer-shadow, ${getShadow(this._theme, 'subtle')});
        }

        .content {
          color: var(--dev-sticky-footer-color, ${theme.text.secondary});
          font-family: var(--dev-sticky-footer-font-family, ${typography.fonts.serif});
        }

        .actions {
          display: inline-flex;
          gap: var(--dev-sticky-footer-gap, ${spacing[2]});
        }
      </style>
      <div class="bar">
        <div class="content"><slot></slot></div>
        <div class="actions"><slot name="actions"></slot></div>
      </div>
    `;
  }
}

customElements.define('dev-sticky-footer', StickyFooter);
