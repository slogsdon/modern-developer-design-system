import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import { escapeHtml, renderEmptyState } from '../../utils';
import type { BaseComponentProps, Booleanish } from '../props';

type ColumnConfig = {
  key: string;
  label: string;
  sortable?: boolean;
  type?: 'string' | 'number' | 'date';
};

type SortDirection = 'asc' | 'desc' | null;

export interface TableProps extends BaseComponentProps {
  columns?: string;
  rows?: string;
  loading?: Booleanish;
  'empty-text'?: string;
}

/**
 * A simple table component for displaying tabular data.
 *
 * @element dev-table
 *
 * @attr {string} columns - A JSON string representing the column configuration.
 * @attr {string} rows - A JSON string representing the row data.
 * @attr {boolean} [loading=false] - Whether the table is in a loading state.
 * @attr {string} [empty-text='No data available'] - The text to display when there is no data.
 *
 * @slot empty-action - A slot for an action to be displayed when the table is empty.
 *
 * @csspart table - The main table element.
 * @csspart thead - The table header.
 * @csspart th - A table header cell.
 * @csspart sort-button - The sort button in a table header cell.
 * @csspart sort-arrow - The sort arrow icon.
 * @csspart tbody - The table body.
 * @csspart tr - A table row.
 * @csspart td - A table data cell.
 * @csspart status-row - A row used to display loading or empty messages.
 * @csspart pill - A pill-shaped element for displaying default values in empty cells.
 *
 * @cssprop --dev-table-font-family - The font family for the table.
 * @cssprop --dev-table-bg - The background color for the table.
 * @cssprop --dev-table-color - The text color for the table.
 * @cssprop --dev-table-font-size - The font size for the table.
 * @cssprop --dev-table-padding - The padding for table cells.
 * @cssprop --dev-table-border-color - The border color for the table and cells.
 * @cssprop --dev-table-radius - The border radius for the empty state.
 * @cssprop --dev-table-gap - The gap for sort icons.
 *
 * @example
 * ```html
 * <dev-table
 *   columns='[{"key": "name", "label": "Name", "sortable": true}, {"key": "age", "label": "Age", "type": "number"}]'
 *   rows='[{"name": "John Doe", "age": 30}, {"name": "Jane Smith", "age": 24}]'
 * ></dev-table>
 * ```
 */
export class Table extends BaseComponent {
  // Column definitions, row data, loading/empty states, and current sort state.
  private _columns: ColumnConfig[] = [];
  private _rows: Record<string, unknown>[] = [];
  private _loading: boolean = false;
  private _emptyText: string = 'No data available';
  private _sortKey: string | null = null;
  private _sortDirection: SortDirection = null;

  static get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'columns',
      'rows',
      'loading',
      'empty-text',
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
        this._emptyText = newValue || 'No data available';
        this.render();
        break;
    }
  }

  connectedCallback() {
    super.connectedCallback();
    this.render();
  }

  protected render(): void {
    const theme = colors[this._theme];
    const sortedRows = this.getSortedRows();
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
            font-family: var(--dev-table-font-family, ${typography.fonts.serif});
          }

          .empty-state {
            background: var(--dev-table-bg, ${theme.background.primary});
            border: 1px dashed var(--dev-table-border-color, ${theme.border.subtle});
            border-radius: var(--dev-table-radius, ${borderRadius.md});
            color: var(--dev-table-color, ${theme.text.secondary});
          }
        </style>
        ${renderEmptyState({
          message: this._emptyText,
          icon: tableIcon,
          size: 'lg',
          hasSlot: true,
          slotName: 'empty-action',
        })}
      `;
      return;
    }

    // Re-render to reflect sorted data, status rows, and token-styled headers/body.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: var(--dev-table-font-family, ${typography.fonts.serif});
          overflow-x: auto;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          background: var(--dev-table-bg, ${theme.background.primary});
          color: var(--dev-table-color, ${theme.text.primary});
        }

        thead {
          text-align: left;
          font-size: var(--dev-table-font-size, ${typography.sizes.sm});
          color: var(--dev-table-color, ${theme.text.secondary});
        }

        th, td {
          padding: var(--dev-table-padding, ${spacing[3]}) ${spacing[4]};
          border-bottom: 1px solid ${theme.border.subtle};
          vertical-align: middle;
        }

        th button {
          background: transparent;
          border: none;
          color: inherit;
          font: inherit;
          display: inline-flex;
          align-items: center;
          gap: var(--dev-table-gap, ${spacing[1]});
          cursor: pointer;
          padding: 0;
        }

        th button:hover {
          color: var(--dev-table-color, ${theme.text.primary});
        }

        .arrow {
          font-size: var(--dev-table-font-size, ${typography.sizes.sm});
          opacity: 0.7;
        }

        tbody tr:hover {
          background: var(--dev-table-bg, ${theme.background.secondary});
        }

        .status-row {
          text-align: center;
          padding: var(--dev-table-padding, ${spacing[6]});
          color: var(--dev-table-color, ${theme.text.secondary});
        }

        .pill {
          display: inline-block;
          background: var(--dev-table-bg, ${theme.background.secondary});
          color: var(--dev-table-color, ${theme.text.secondary});
          padding: var(--dev-table-padding, ${spacing[1]}) ${spacing[2]};
          border-radius: var(--dev-table-radius, ${borderRadius.full});
          font-size: var(--dev-table-font-size, ${typography.sizes.sm});
        }
      </style>
      <table role="table">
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
                        <span class="arrow" aria-hidden="true">${icon}</span>
                      </button>`
                  : escapeHtml(column.label);
                return `<th scope="col">${content}</th>`;
              })
              .join('')}
          </tr>
        </thead>
        <tbody>
          ${this.renderBody(sortedRows)}
        </tbody>
      </table>
    `;

    this.attachEvents();
  }

  // Render loading/empty placeholders or row cells with simple pill for missing values.
  private renderBody(rows: Record<string, unknown>[]): string {
    if (this._loading) {
      return `<tr><td class="status-row" colspan="${this._columns.length}" role="status" aria-live="polite" aria-busy="true">Loading...</td></tr>`;
    }

    if (!rows.length) {
      return `<tr><td class="status-row" colspan="${this._columns.length}" role="status" aria-live="polite">${escapeHtml(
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
                if (value === undefined || value === null) {
                  return `<td><span class="pill">-</span></td>`;
                }
                return `<td>${escapeHtml(String(value))}</td>`;
              })
              .join('')}
          </tr>
        `
      )
      .join('');
  }

  private attachEvents(): void {
    const headers = Array.from(
      this._shadowRoot.querySelectorAll<HTMLButtonElement>('th button')
    );
    headers.forEach(button =>
      button.addEventListener('click', () => {
        const key = button.dataset.key || '';
        this.toggleSort(key);
      })
    );
  }

  // Toggle sort direction for a column; cycles asc -> desc -> none.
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

  // Sort rows by the active column with type-aware comparison (string, number, or date).
  private getSortedRows(): Record<string, unknown>[] {
    if (!this._sortKey || !this._sortDirection) return this._rows;

    const column = this._columns.find(col => col.key === this._sortKey);
    const type = column?.type || 'string';

    const sorted = [...this._rows].sort((a, b) => {
      const aVal = a[this._sortKey!];
      const bVal = b[this._sortKey!];

      // Handle null/undefined values - always sort to the end
      if (aVal === bVal) return 0;
      if (aVal === undefined || aVal === null) return 1;
      if (bVal === undefined || bVal === null) return -1;

      // Type-aware comparison
      let comparison = 0;
      switch (type) {
        case 'number': {
          const numA = Number(aVal);
          const numB = Number(bVal);
          // Handle NaN cases
          if (isNaN(numA) && isNaN(numB)) return 0;
          if (isNaN(numA)) return 1;
          if (isNaN(numB)) return -1;
          comparison = numA - numB;
          break;
        }
        case 'date': {
          const dateA = new Date(aVal as string | number | Date);
          const dateB = new Date(bVal as string | number | Date);
          // Handle invalid dates
          if (isNaN(dateA.getTime()) && isNaN(dateB.getTime())) return 0;
          if (isNaN(dateA.getTime())) return 1;
          if (isNaN(dateB.getTime())) return -1;
          comparison = dateA.getTime() - dateB.getTime();
          break;
        }
        default:
          // String comparison using locale-aware sorting
          comparison = String(aVal).localeCompare(String(bVal));
      }

      return this._sortDirection === 'asc' ? comparison : -comparison;
    });

    return sorted;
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

customElements.define('dev-table', Table);
