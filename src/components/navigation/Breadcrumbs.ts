import { BaseComponent } from '../../base';
import { colors, typography, spacing } from '../../tokens';

type Crumb = {
  label: string;
  href?: string;
};

export class Breadcrumbs extends BaseComponent {
  connectedCallback() {
    super.connectedCallback();
    this.render();
  }

  protected render(): void {
    const theme = colors[this._theme];
    const items = this.collectItems();
    // Re-render to reflect current items from light DOM anchors or JSON attr.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: ${typography.fonts.sans};
        }

        nav {
          display: flex;
          gap: ${spacing[2]};
          align-items: center;
          color: ${theme.text.secondary};
          font-size: ${typography.sizes.sm};
        }

        a {
          color: inherit;
          text-decoration: none;
        }

        a:hover {
          color: ${theme.text.primary};
        }

        .current {
          color: ${theme.text.primary};
          font-weight: ${typography.weights.semibold};
        }

        .separator {
          color: ${theme.text.secondary};
        }
      </style>
      <nav aria-label="Breadcrumb">
        ${items
          .map((item, index) => {
            const isLast = index === items.length - 1;
            const content = item.href && !isLast
              ? `<a href="${this.escapeHtml(item.href)}">${this.escapeHtml(item.label)}</a>`
              : `<span class="${isLast ? 'current' : ''}">${this.escapeHtml(item.label)}</span>`;
            const separator = isLast ? '' : `<span class="separator">/</span>`;
            return `${content}${separator}`;
          })
          .join('')}
      </nav>
    `;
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

  private escapeHtml(text: string): string {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

customElements.define('dev-breadcrumbs', Breadcrumbs);
