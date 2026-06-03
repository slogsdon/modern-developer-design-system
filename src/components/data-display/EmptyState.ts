import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import type { BaseComponentProps } from '../props';
import { escapeHtml } from '../../utils';

export interface EmptyStateProps extends BaseComponentProps {
  title?: string;
  description?: string;
  icon?: string;
}

/**
 * A component to be displayed when there is no data to show.
 *
 * @element dev-empty-state
 *
 * @attr {string} [title] - The title to display.
 * @attr {string} [description] - The description to display.
 * @attr {string} [icon='O'] - The icon to display.
 *
 * @slot actions - A slot for action buttons.
 *
 * @csspart empty - The main container for the empty state.
 * @csspart icon - The icon container.
 * @csspart title - The title container.
 * @csspart description - The description container.
 * @csspart actions - The container for the action buttons.
 *
 * @cssprop --dev-empty-state-font-family - The font family of the empty state.
 * @cssprop --dev-empty-state-padding - The padding of the empty state.
 * @cssprop --dev-empty-state-border-color - The border color of the empty state.
 * @cssprop --dev-empty-state-radius - The border radius of the empty state.
 * @cssprop --dev-empty-state-bg - The background color of the empty state.
 * @cssprop --dev-empty-state-color - The text color of the empty state.
 * @cssprop --dev-empty-state-gap - The gap between elements in the empty state.
 * @cssprop --dev-empty-state-font-weight - The font weight of the title.
 * @cssprop --dev-empty-state-font-size - The font size of the description.
 *
 * @example
 * ```html
 * <dev-empty-state title="No results" description="No results were found.">
 *   <button slot="actions">Retry</button>
 * </dev-empty-state>
 * ```
 */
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
          font-family: var(--dev-empty-state-font-family, ${typography.fonts.serif});
        }

        .empty {
          text-align: center;
          padding: var(--dev-empty-state-padding, ${spacing[10]});
          border: 1px dashed var(--dev-empty-state-border-color, ${theme.border.subtle});
          border-radius: var(--dev-empty-state-radius, ${borderRadius.lg});
          background: var(--dev-empty-state-bg, ${theme.background.primary});
          color: var(--dev-empty-state-color, ${theme.text.secondary});
          display: grid;
          gap: var(--dev-empty-state-gap, ${spacing[3]});
          justify-items: center;
        }

        .icon {
          font-size: ${typography.sizes['3xl']};
          color: var(--dev-empty-state-color, ${theme.text.secondary});
        }

        .title {
          margin: 0;
          color: var(--dev-empty-state-color, ${theme.text.primary});
          font-size: ${typography.sizes['2xl']};
          font-weight: var(--dev-empty-state-font-weight, ${typography.weights.semibold});
        }

        .description {
          margin: 0;
          color: var(--dev-empty-state-color, ${theme.text.secondary});
          font-size: var(--dev-empty-state-font-size, ${typography.sizes.base});
          line-height: ${typography.lineHeights.normal};
        }

        .actions {
          display: inline-flex;
          gap: var(--dev-empty-state-gap, ${spacing[2]});
        }
      </style>
      <div class="empty" part="empty" role="status" aria-live="polite" aria-atomic="true">
        <div class="icon" part="icon" aria-hidden="true">${escapeHtml(this._icon)}</div>
        ${this._title ? `<h3 class="title" part="title">${escapeHtml(this._title)}</h3>` : ''}
        ${this._description ? `<p class="description" part="description">${escapeHtml(this._description)}</p>` : ''}
        <div class="actions" part="actions">
          <slot name="actions"></slot>
        </div>
      </div>
    `;
  }
}

customElements.define('dev-empty-state', EmptyState);
