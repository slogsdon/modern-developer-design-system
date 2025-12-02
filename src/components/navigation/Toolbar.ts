import { BaseComponent } from '../../base';
import { colors, typography, spacing } from '../../tokens';
import type { BaseComponentProps } from '../props';

export type ToolbarProps = BaseComponentProps;

export class Toolbar extends BaseComponent {
  connectedCallback() {
    super.connectedCallback();
    this.render();
  }

  protected render(): void {
    const theme = colors[this._theme];
    // Re-render to apply theme tokens to layout and text slots.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: var(--dev-toolbar-font-family, ${typography.fonts.serif});
        }

        .toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--dev-toolbar-gap, ${spacing[3]});
          padding: var(--dev-toolbar-padding, ${spacing[3]}) ${spacing[1]};
          border-bottom: 1px solid ${theme.border.subtle};
        }

        .title {
          font-size: ${typography.sizes['2xl']};
          font-weight: var(--dev-toolbar-font-weight, ${typography.weights.semibold});
          color: var(--dev-toolbar-color, ${theme.text.primary});
          margin: 0;
        }

        .actions {
          display: inline-flex;
          gap: var(--dev-toolbar-gap, ${spacing[2]});
          align-items: center;
        }
      </style>
      <div class="toolbar">
        <div>
          <slot name="eyebrow"></slot>
          <slot name="title" class="title"></slot>
        </div>
        <div class="actions">
          <slot name="actions"></slot>
        </div>
      </div>
    `;
  }
}

customElements.define('dev-toolbar', Toolbar);
