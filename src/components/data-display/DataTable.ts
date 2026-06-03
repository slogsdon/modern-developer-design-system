import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import { escapeHtml, renderEmptyState } from '../../utils';
import type { BaseComponentProps, Numberish } from '../props';

type ColumnConfig = {
  key: string;
  label: string;
  sortable?: boolean;
};

type SortDirection = 'asc' | 'desc' | null;

export interface DataTableProps extends BaseComponentProps {
  columns?: string;
  rows?: string;
  'page-size'?: Numberish;
}

/**
 * A data table component with sorting, searching, and pagination.
 *
 * @element dev-data-table
 *
 * @attr {string} columns - A JSON string representing the column configuration.
 * @attr {string} rows - A JSON string representing the row data.
 * @attr {boolean} [loading] - Whether the table is in a loading state.
 * @attr {string} [empty-text='No results found'] - The text to display when there are no rows.
 * @attr {number} [page-size=5] - The number of rows to display per page.
 *
 * @slot empty-action - A slot for an action to be displayed when the table is empty.
 *
 * @csspart wrapper - The main wrapper for the data table.
 * @csspart toolbar - The toolbar containing the search input and item count.
 * @csspart search - The search input container.
 * @csspart table - The table element.
 * @csspart status-row - The row displayed for loading or empty states.
 * @csspart pagination - The pagination container.
 * @csspart pager - The container for the previous/next buttons.
 * @csspart count - The text displaying the item count or page information.
 *
 * @cssprop --dev-data-table-font-family - The font family for the data table.
 * @cssprop --dev-data-table-border-color - The border color for the data table.
 * @cssprop --dev-data-table-radius - The border radius for the data table.
 * @cssprop --dev-data-table-bg - The background color for the data table.
 * @cssprop --dev-data-table-color - The text color for the data table.
 * @cssprop --dev-data-table-padding - The padding for the data table.
 * @cssprop --dev-data-table-gap - The gap between elements in the data table.
 * @cssprop --dev-data-table-font-size - The font size for the data table.
 *
 * @example
 * ```html
 * <dev-data-table
 *   columns='[{"key": "name", "label": "Name", "sortable": true}]'
 *   rows='[{"name": "John Doe"}, {"name": "Jane Doe"}]'
 * ></dev-data-table>
 * ```
 */
export class DataTable extends BaseComponent {
  // Column definitions, rows, search/sort state, and pagination size.
  private _columns: ColumnConfig[] = [];
  private _rows: Record<string, unknown>[] = [];
  private _loading: boolean = false;
  private _emptyText: string = 'No results found';
  private _pageSize: number = 5;
  private _page: number = 1;
  private _searchTerm: string = '';
  private _sortKey: string | null = null;
  private _sortDirection: SortDirection = null;

  static get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'columns',
      'rows',
      'loading',
      'empty-text',
      'page-size',
    ];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    switch (name) {
      case 'columns':
        this._columns = this.parseJson<ColumnConfig[]>(newValue) || [];
        this.render();
        break;
      case 'rows':
        this._rows = this.parseJson<Record<string, unknown>[]>(newValue) || [];
        this.render();
        break;
      case 'loading':
        this._loading = newValue !== null;
        this.render();
        break;
      case 'empty-text':
        this._emptyText = newValue || 'No results found';
        this.render();
        break;
      case 'page-size': {
        const parsed = parseInt(newValue, 10);
        if (!Number.isNaN(parsed) && parsed > 0) {
          this._pageSize = parsed;
          this._page = 1;
          this.render();
        }
        break;
      }
    }
  }

  connectedCallback() {
    super.connectedCallback();
    this.render();
  }

  protected render(): void {
    const theme = colors[this._theme];
    const filtered = this.getFilteredRows();
    const sorted = this.getSortedRows(filtered);
    const totalPages = Math.max(1, Math.ceil(sorted.length / this._pageSize));
    this._page = Math.min(this._page, totalPages);
    const pageRows = this.paginateRows(sorted);
    const isEmpty = !this._rows || this._rows.length === 0;
    const isLoading = this._loading;

    // If empty and not loading, render empty state with slot support
    if (isEmpty && !isLoading) {
      const tableIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18" />
        <path d="M9 21V9" />
      </svg>`;

      this._shadowRoot.innerHTML = `
        <style>
          :host {
            display: block;
            font-family: var(--dev-data-table-font-family, ${typography.fonts.serif});
          }

          .wrapper {
            border: 1px dashed var(--dev-data-table-border-color, ${theme.border.subtle});
            border-radius: var(--dev-data-table-radius, ${borderRadius.lg});
            background: var(--dev-data-table-bg, ${theme.background.primary});
            overflow: hidden;
          }

          .empty-state {
            color: var(--dev-data-table-color, ${theme.text.secondary});
          }
        </style>
        <div class="wrapper" part="wrapper">
          ${renderEmptyState({
            message: this._emptyText,
            icon: tableIcon,
            size: 'lg',
            hasSlot: true,
            slotName: 'empty-action',
          })}
        </div>
      `;
      return;
    }

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: var(--dev-data-table-font-family, ${typography.fonts.serif});
        }

        .wrapper {
          border: 1px solid var(--dev-data-table-border-color, ${theme.border.subtle});
          border-radius: var(--dev-data-table-radius, ${borderRadius.lg});
          background: var(--dev-data-table-bg, ${theme.background.primary});
          overflow: hidden;
        }

        .toolbar {
          padding: var(--dev-data-table-padding, ${spacing[3]}) ${spacing[4]};
          border-bottom: 1px solid ${theme.border.subtle};
          display: flex;
          gap: var(--dev-data-table-gap, ${spacing[2]});
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
        }

        .search input {
          width: 100%;
          padding: var(--dev-data-table-padding, ${spacing[2]}) ${spacing[3]};
          border: 1px solid var(--dev-data-table-border-color, ${theme.border.subtle});
          border-radius: var(--dev-data-table-radius, ${borderRadius.md});
          background: var(--dev-data-table-bg, ${theme.background.secondary});
          color: var(--dev-data-table-color, ${theme.text.primary});
          font: inherit;
        }

        .table {
          width: 100%;
          border-collapse: collapse;
          color: var(--dev-data-table-color, ${theme.text.primary});
        }

        th, td {
          padding: var(--dev-data-table-padding, ${spacing[3]}) ${spacing[4]};
          border-bottom: 1px solid ${theme.border.subtle};
          font-size: var(--dev-data-table-font-size, ${typography.sizes.sm});
          text-align: left;
        }

        thead {
          background: var(--dev-data-table-bg, ${theme.background.secondary});
          color: var(--dev-data-table-color, ${theme.text.secondary});
        }

        th button {
          background: transparent;
          border: none;
          color: inherit;
          font: inherit;
          display: inline-flex;
          align-items: center;
          gap: var(--dev-data-table-gap, ${spacing[1]});
          cursor: pointer;
          padding: 0;
        }

        th button:hover {
          color: var(--dev-data-table-color, ${theme.text.primary});
        }

        .status-row {
          text-align: center;
          padding: var(--dev-data-table-padding, ${spacing[6]}) ${spacing[4]};
          color: var(--dev-data-table-color, ${theme.text.secondary});
        }

        .pagination {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--dev-data-table-padding, ${spacing[3]}) ${spacing[4]};
          gap: var(--dev-data-table-gap, ${spacing[3]});
        }

        .pager {
          display: inline-flex;
          gap: var(--dev-data-table-gap, ${spacing[2]});
        }

        .pager button {
          border: 1px solid var(--dev-data-table-border-color, ${theme.border.subtle});
          background: var(--dev-data-table-bg, ${theme.background.secondary});
          color: var(--dev-data-table-color, ${theme.text.primary});
          padding: var(--dev-data-table-padding, ${spacing[2]}) ${spacing[3]};
          border-radius: var(--dev-data-table-radius, ${borderRadius.md});
          cursor: pointer;
          transition: opacity 0.15s ease;
        }

        .pager button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .pager button:hover:not(:disabled) {
          opacity: 0.9;
        }

        .count {
          margin: 0;
          color: var(--dev-data-table-color, ${theme.text.secondary});
          font-size: var(--dev-data-table-font-size, ${typography.sizes.sm});
        }
      </style>
      <div class="wrapper" part="wrapper">
        <div class="toolbar" part="toolbar">
          <div class="search" part="search">
            <input
              type="search"
              placeholder="Search..."
              value="${escapeHtml(this._searchTerm)}"
              aria-label="Filter rows"
            />
          </div>
          <p class="count" part="count">${sorted.length} items</p>
        </div>
        <table class="table" part="table" role="table">
          <thead>
            <tr>
              ${this._columns
                .map(column => {
                  const direction =
                    this._sortKey === column.key ? this._sortDirection : null;
                  const icon =
                    direction === 'asc'
                      ? '^'
                      : direction === 'desc'
                      ? 'v'
                      : '<>';
                  const content = column.sortable
                    ? `<button type="button" data-key="${escapeHtml(column.key)}">
                        ${escapeHtml(column.label)}
                        <span aria-hidden="true">${icon}</span>
                      </button>`
                    : escapeHtml(column.label);
                  return `<th scope="col">${content}</th>`;
                })
                .join('')}
            </tr>
          </thead>
          <tbody>
            ${this.renderBody(pageRows)}
          </tbody>
        </table>
        <div class="pagination" part="pagination">
          <div class="pager" part="pager">
            <button type="button" class="prev" ${this._page === 1 ? 'disabled' : ''}>Previous</button>
            <button type="button" class="next" ${this._page >= totalPages ? 'disabled' : ''}>Next</button>
          </div>
          <p class="count" part="count">Page ${this._page} of ${totalPages}</p>
        </div>
      </div>
    `;

    this.attachEvents();
  }

  private renderBody(rows: Record<string, unknown>[]): string {
    if (this._loading) {
      return `<tr><td class="status-row" part="status-row" colspan="${this._columns.length}">Loading...</td></tr>`;
    }

    if (!rows.length) {
      return `<tr><td class="status-row" part="status-row" colspan="${this._columns.length}">${escapeHtml(
        this._emptyText
      )}</td></tr>`;
    }

    return rows
      .map(
        row => `
          <tr>
            ${this._columns
              .map(column => {
                const value = row[column.key];
                return `<td>${value === undefined || value === null ? '-' : escapeHtml(String(value))}</td>`;
              })
              .join('')}
          </tr>
        `
      )
      .join('');
  }

  private attachEvents(): void {
    const search = this._shadowRoot.querySelector<HTMLInputElement>('input[type="search"]');
    const headers = Array.from(
      this._shadowRoot.querySelectorAll<HTMLButtonElement>('th button')
    );
    const prev = this._shadowRoot.querySelector<HTMLButtonElement>('.prev');
    const next = this._shadowRoot.querySelector<HTMLButtonElement>('.next');

    search?.addEventListener('input', event => {
      const value = (event.target as HTMLInputElement).value;
      this._searchTerm = value;
      this._page = 1;
      this.render();
    });

    headers.forEach(button =>
      button.addEventListener('click', () => {
        const key = button.dataset.key || '';
        this.toggleSort(key);
      })
    );

    prev?.addEventListener('click', () => {
      if (this._page > 1) {
        this._page -= 1;
        this.render();
      }
    });

    next?.addEventListener('click', () => {
      const totalPages = Math.max(
        1,
        Math.ceil(this.getFilteredRows().length / this._pageSize)
      );
      if (this._page < totalPages) {
        this._page += 1;
        this.render();
      }
    });
  }

  private toggleSort(key: string): void {
    if (this._sortKey === key) {
      this._sortDirection =
        this._sortDirection === 'asc'
          ? 'desc'
          : this._sortDirection === 'desc'
          ? null
          : 'asc';
    } else {
      this._sortKey = key;
      this._sortDirection = 'asc';
    }
    this.render();
  }

  private getFilteredRows(): Record<string, unknown>[] {
    if (!this._searchTerm.trim()) return this._rows;
    const term = this._searchTerm.toLowerCase();
    return this._rows.filter(row =>
      Object.values(row).some(value =>
        value !== undefined && value !== null
          ? String(value).toLowerCase().includes(term)
          : false
      )
    );
  }

  private getSortedRows(rows: Record<string, unknown>[]): Record<string, unknown>[] {
    if (!this._sortKey || !this._sortDirection) return rows;
    const sorted = [...rows].sort((a, b) => {
      const aVal = a[this._sortKey!];
      const bVal = b[this._sortKey!];
      if (aVal === bVal) return 0;
      if (aVal === undefined || aVal === null) return -1;
      if (bVal === undefined || bVal === null) return 1;
      return String(aVal).localeCompare(String(bVal));
    });
    return this._sortDirection === 'asc' ? sorted : sorted.reverse();
  }

  private paginateRows(rows: Record<string, unknown>[]): Record<string, unknown>[] {
    const start = (this._page - 1) * this._pageSize;
    return rows.slice(start, start + this._pageSize);
  }

  private parseJson<T>(value: string | null): T | null {
    if (!value) return null;
    try {
      return JSON.parse(value) as T;
    } catch {
      return null;
    }
  }
}

customElements.define('dev-data-table', DataTable);
