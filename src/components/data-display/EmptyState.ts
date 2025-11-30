import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import type { BaseComponentProps } from '../props';
import { escapeHtml } from '../../utils';

export interface EmptyStateProps extends BaseComponentProps {
  title?: string;
  description?: string;
  icon?: string;
}

export class EmptyState extends BaseComponent {
  // Text/icon content for the empty state surface.
  private _title: string = '';
  private _description: string = '';
  private _icon: string = 'O';

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'title', 'description', 'icon'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    if (name === 'title') this._title = newValue || '';
    if (name === 'description') this._description = newValue || '';
    if (name === 'icon') this._icon = newValue || this._icon;
    this.render();
  }

  connectedCallback() {
    super.connectedCallback();
    this.render();
  }

  protected render(): void {
    const theme = colors[this._theme];
    // Re-render to apply content/theme updates; slot reserved for actions.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: ${typography.fonts.serif};
        }

        .empty {
          text-align: center;
          padding: ${spacing[10]};
          border: 1px dashed ${theme.border.subtle};
          border-radius: ${borderRadius.lg};
          background: ${theme.background.primary};
          color: ${theme.text.secondary};
          display: grid;
          gap: ${spacing[3]};
          justify-items: center;
        }

        .icon {
          font-size: ${typography.sizes['3xl']};
          color: ${theme.text.secondary};
        }

        .title {
          margin: 0;
          color: ${theme.text.primary};
          font-size: ${typography.sizes['2xl']};
          font-weight: ${typography.weights.semibold};
        }

        .description {
          margin: 0;
          color: ${theme.text.secondary};
          font-size: ${typography.sizes.base};
          line-height: ${typography.lineHeights.normal};
        }

        .actions {
          display: inline-flex;
          gap: ${spacing[2]};
        }
      </style>
      <div class="empty" role="status" aria-live="polite" aria-atomic="true">
        <div class="icon" aria-hidden="true">${escapeHtml(this._icon)}</div>
        ${this._title ? `<h3 class="title">${escapeHtml(this._title)}</h3>` : ''}
        ${this._description ? `<p class="description">${escapeHtml(this._description)}</p>` : ''}
        <div class="actions">
          <slot name="actions"></slot>
        </div>
      </div>
    `;
  }
}

customElements.define('dev-empty-state', EmptyState);
