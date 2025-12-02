import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import type { BaseComponentProps, Numberish } from '../props';
import { announce } from '../../utils';

export interface PaginationProps extends BaseComponentProps {
  page?: Numberish;
  'total-pages'?: Numberish;
}

export interface PaginationEventMap extends ComponentEventMap {
  'dev-pagination:change': CustomEvent<{ page: number; previousPage: number }>;
}

export class Pagination extends BaseComponent<PaginationEventMap> {
  // Total page count and current page position.
  private _totalPages: number = 1;
  private _page: number = 1;

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'total-pages', 'page'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    if (name === 'total-pages') {
      const parsed = parseInt(newValue, 10);
      if (!Number.isNaN(parsed)) {
        this._totalPages = Math.max(parsed, 1);
        this.render();
      }
    }
    if (name === 'page') {
      const parsed = parseInt(newValue, 10);
      if (!Number.isNaN(parsed)) {
        this._page = Math.min(Math.max(parsed, 1), this._totalPages);
        this.render();
      }
    }
  }

  connectedCallback() {
    super.connectedCallback();
    this.render();
  }

  get totalPages(): number {
    return this._totalPages;
  }

  set totalPages(val: number) {
    this.setAttribute('total-pages', String(val));
  }

  get page(): number {
    return this._page;
  }

  set page(val: number) {
    this.setAttribute('page', String(val));
  }

  protected render(): void {
    const theme = colors[this._theme];
    // Re-render to rebuild page buttons/ellipses based on current pagination state.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-flex;
          align-items: center;
          gap: var(--dev-pagination-gap, ${spacing[2]});
          font-family: var(--dev-pagination-font-family, ${typography.fonts.serif});
        }

        .pager {
          display: inline-flex;
          align-items: center;
          gap: var(--dev-pagination-gap, ${spacing[2]});
        }

        button {
          border: 1px solid var(--dev-pagination-border-color, ${theme.border.subtle});
          background: var(--dev-pagination-bg, ${theme.background.primary});
          color: var(--dev-pagination-color, ${theme.text.primary});
          padding: var(--dev-pagination-padding, ${spacing[2]}) ${spacing[3]};
          border-radius: var(--dev-pagination-radius, ${borderRadius.sm});
          min-width: 36px;
          cursor: pointer;
          transition: border-color 0.15s ease, background-color 0.15s ease;
        }

        button:hover:not(:disabled) {
          border-color: ${theme.border.default};
        }

        button:focus-visible {
          outline: 2px solid ${theme.accent.primary};
          outline-offset: 2px;
        }

        button[aria-current="page"] {
          border-color: ${theme.accent.primary};
          background: var(--dev-pagination-bg, ${theme.background.secondary});
          font-weight: var(--dev-pagination-font-weight, ${typography.weights.semibold});
        }

        button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      </style>
      <div class="pager" role="navigation" aria-label="Pagination">
        <button type="button" data-action="prev" ${this._page === 1 ? 'disabled' : ''} aria-label="Previous page">&lt;</button>
        ${this.renderPages()}
        <button type="button" data-action="next" ${this._page === this._totalPages ? 'disabled' : ''} aria-label="Next page">&gt;</button>
      </div>
    `;

    this.attachEvents();
  }

  // Build a compact page list with leading/trailing pages and ellipses around the current page.
  private renderPages(): string {
    const pages: number[] = [];
    const total = this._totalPages;
    const current = this._page;
    for (let i = 1; i <= total; i++) {
      if (i === 1 || i === total || Math.abs(i - current) <= 1) {
        pages.push(i);
      } else if (pages[pages.length - 1] !== -1) {
        pages.push(-1);
      }
    }

    return pages
      .map(page =>
        page === -1
          ? `<span aria-hidden="true">...</span>`
          : `<button type="button" aria-current="${
              page === current ? 'page' : 'false'
            }" data-page="${page}">${page}</button>`
      )
      .join('');
  }

  // Wire navigation/button handlers after each render.
  private attachEvents(): void {
    const buttons = Array.from(
      this._shadowRoot.querySelectorAll<HTMLButtonElement>('button')
    );
    buttons.forEach(button => {
      const action = button.dataset.action;
      if (action === 'prev') {
        button.addEventListener('click', () => this.changePage(this._page - 1));
      } else if (action === 'next') {
        button.addEventListener('click', () => this.changePage(this._page + 1));
      } else if (button.dataset.page) {
        button.addEventListener('click', () =>
          this.changePage(Number(button.dataset.page))
        );
      }
    });
  }

  // Clamp page changes, emit composed change events, and re-render.
  private changePage(next: number): void {
    const clamped = Math.min(Math.max(next, 1), this._totalPages);
    if (clamped === this._page) return;
    const previousPage = this._page;
    this._page = clamped;

    // Announce page change to screen readers
    const announcement = `Page ${clamped} of ${this._totalPages}`;
    announce(announcement, 'polite');

    this.emit('dev-pagination:change', { page: clamped, previousPage });
    this.render();
  }
}

customElements.define('dev-pagination', Pagination);
