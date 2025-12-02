import { BaseComponent } from '../../base';
import { colors, typography, spacing } from '../../tokens';
import { escapeHtml, observeSlot } from '../../utils';
import type { BaseComponentProps } from '../props';

type Crumb = {
  label: string;
  href?: string;
};

export interface BreadcrumbsProps extends BaseComponentProps {
  items?: string; // JSON string of Crumb[]
}

export class Breadcrumbs extends BaseComponent {
  private _cleanupSlotObserver: (() => void) | null = null;
  private _lastItemCount: number = 0;

  connectedCallback() {
    super.connectedCallback();
    this.render();
  }

  disconnectedCallback() {
    this._cleanupSlotObserver?.();
  }

  protected render(): void {
    const theme = colors[this._theme];
    const items = this.collectItems();
    this._lastItemCount = items.length;
    // Re-render to reflect current items from light DOM anchors or JSON attr.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: var(--dev-breadcrumbs-font-family, ${typography.fonts.serif});
        }

        nav {
          display: flex;
          gap: var(--dev-breadcrumbs-gap, ${spacing[2]});
          align-items: center;
          color: var(--dev-breadcrumbs-color, ${theme.text.secondary});
          font-size: var(--dev-breadcrumbs-font-size, ${typography.sizes.sm});
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        a:hover {
          color: var(--dev-breadcrumbs-color, ${theme.text.primary});
        }

        .current {
          color: var(--dev-breadcrumbs-color, ${theme.text.primary});
          font-weight: var(--dev-breadcrumbs-font-weight, ${typography.weights.semibold});
        }

        .separator {
          color: var(--dev-breadcrumbs-color, ${theme.text.secondary});
        }

        slot[data-observer="items"] {
          display: none;
        }
      </style>
      <slot data-observer="items"></slot>
      <nav aria-label="Breadcrumb">
        ${items
          .map((item, index) => {
            const isLast = index === items.length - 1;
            const content = item.href && !isLast
              ? `<a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`
              : `<span class="${isLast ? 'current' : ''}">${escapeHtml(item.label)}</span>`;
            const separator = isLast ? '' : `<span class="separator">/</span>`;
            return `${content}${separator}`;
          })
          .join('')}
      </nav>
    `;

    this.ensureSlotObservation();
  }

  // Collect crumbs from slotted <a> children or from JSON in the `items` attribute.
  private collectItems(): Crumb[] {
    const anchors = Array.from(this.querySelectorAll('a'));
    if (anchors.length) {
      return anchors.map(anchor => ({
        label: anchor.textContent?.trim() || anchor.getAttribute('aria-label') || '',
        href: anchor.getAttribute('href') || undefined,
      }));
    }

    const attr = this.getAttribute('items');
    if (attr) {
      try {
        const parsed = JSON.parse(attr);
        if (Array.isArray(parsed)) {
          return parsed
            .map(item => ({
              label: item.label || '',
              href: item.href,
            }))
            .filter(item => item.label);
        }
      } catch {
        return [];
      }
    }
    return [];
  }

  private ensureSlotObservation(): void {
    this._cleanupSlotObserver?.();
    const slot = this._shadowRoot.querySelector<HTMLSlotElement>(
      'slot[data-observer="items"]'
    );
    if (!slot) return;

    let firstRun = true;
    this._cleanupSlotObserver = observeSlot(slot, () => {
      if (firstRun) {
        firstRun = false;
        return;
      }
      const childCount = this.children.length;
      if (childCount !== this._lastItemCount) {
        this.render();
      }
    });
  }

}

customElements.define('dev-breadcrumbs', Breadcrumbs);
