import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import { escapeHtml } from '../../utils';
import type { BaseComponentProps, Booleanish } from '../props';

type ColumnConfig = {
  key: string;
  label: string;
  sortable?: boolean;
};

type SortDirection = 'asc' | 'desc' | null;

export interface TableProps extends BaseComponentProps {
  columns?: string;
  rows?: string;
  loading?: Booleanish;
  'empty-text'?: string;
}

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

    // Re-render to reflect sorted data, status rows, and token-styled headers/body.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: ${typography.fonts.serif};
          overflow-x: auto;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          background: ${theme.background.primary};
          color: ${theme.text.primary};
        }

        thead {
          text-align: left;
          font-size: ${typography.sizes.sm};
          color: ${theme.text.secondary};
        }

        th, td {
          padding: ${spacing[3]} ${spacing[4]};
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
          gap: ${spacing[1]};
          cursor: pointer;
          padding: 0;
        }

        th button:hover {
          color: ${theme.text.primary};
        }

        .arrow {
          font-size: ${typography.sizes.sm};
          opacity: 0.7;
        }

        tbody tr:hover {
          background: ${theme.background.secondary};
        }

        .status-row {
          text-align: center;
          padding: ${spacing[6]};
          color: ${theme.text.secondary};
        }

        .pill {
          display: inline-block;
          background: ${theme.background.secondary};
          color: ${theme.text.secondary};
          padding: ${spacing[1]} ${spacing[2]};
          border-radius: ${borderRadius.full};
          font-size: ${typography.sizes.sm};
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

  // Sort rows lexically by the active column; leaves unsorted when no sort set.
  private getSortedRows(): Record<string, unknown>[] {
    if (!this._sortKey || !this._sortDirection) return this._rows;
    const sorted = [...this._rows].sort((a, b) => {
      const aVal = a[this._sortKey!];
      const bVal = b[this._sortKey!];
      if (aVal === bVal) return 0;
      if (aVal === undefined || aVal === null) return -1;
      if (bVal === undefined || bVal === null) return 1;
      return String(aVal).localeCompare(String(bVal));
    });
    return this._sortDirection === 'asc' ? sorted : sorted.reverse();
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
