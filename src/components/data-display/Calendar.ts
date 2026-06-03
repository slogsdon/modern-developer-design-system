import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import { escapeHtml } from '../../utils';
import type { BaseComponentProps } from '../props';

type CalendarMode = 'single' | 'multiple' | 'range';

type SelectionPayload =
  | { mode: 'single'; value: string | null }
  | { mode: 'multiple'; value: string[] }
  | { mode: 'range'; value: { start: string | null; end: string | null } };

type CalendarDay = {
  date: Date;
  iso: string;
  inCurrentMonth: boolean;
  isToday: boolean;
};

const DAYS_IN_GRID = 42; // 6 weeks to keep layout stable across months.

/**
 * A calendar component for date selection.
 *
 * @element dev-calendar
 *
 * @fires {CustomEvent<SelectionPayload>} dev-calendar:select - Fired when a date is selected. The payload depends on the `mode`.
 *
 * @attr {'single' | 'multiple' | 'range'} [mode='single'] - The selection mode.
 * @attr {string} [selected] - The selected date(s) in ISO 8601 format. For `multiple` or `range` mode, this should be a JSON string array.
 * @attr {string} [month] - The month to display in `YYYY-MM` format.
 *
 * @csspart calendar - The main calendar container.
 * @csspart header - The header containing the title and navigation buttons.
 * @csspart title - The title displaying the current month and year.
 * @csspart prev-button - The button to navigate to the previous month.
 * @csspart next-button - The button to navigate to the next month.
 * @csspart grid - The grid containing the days of the month.
 * @csspart weekday - A weekday name in the calendar grid.
 * @csspart day - A day in the calendar grid.
 *
 * @cssprop --dev-calendar-font-family - Font family for the calendar.
 * @cssprop --dev-calendar-text - Default text color.
 * @cssprop --dev-calendar-border-width - Border width for the calendar.
 * @cssprop --dev-calendar-border-color - Border color for the calendar.
 * @cssprop --dev-calendar-radius - Border radius for the calendar.
 * @cssprop --dev-calendar-bg - Background color for the calendar.
 * @cssprop --dev-calendar-padding - Padding for the calendar.
 * @cssprop --dev-calendar-gap - Gap between elements in the calendar.
 * @cssprop --dev-calendar-header-gap - Gap in the header.
 * @cssprop --dev-calendar-title-font-size - Font size for the title.
 * @cssprop --dev-calendar-title-font-weight - Font weight for the title.
 * @cssprop --dev-calendar-nav-gap - Gap for the navigation buttons.
 * @cssprop --dev-calendar-button-bg - Background for buttons.
 * @cssprop --dev-calendar-button-text - Text color for buttons.
 * @cssprop --dev-calendar-button-border-width - Border width for buttons.
 * @cssprop --dev-calendar-button-border-color - Border color for buttons.
 * @cssprop --dev-calendar-button-radius - Border radius for buttons.
 * @cssprop --dev-calendar-button-padding - Padding for buttons.
 * @cssprop --dev-calendar-button-transition - Transition for buttons.
 * @cssprop --dev-calendar-button-hover-opacity - Opacity for buttons on hover.
 * @cssprop --dev-calendar-button-focus-outline-width - Focus outline width for buttons.
 * @cssprop --dev-calendar-button-focus-outline-color - Focus outline color for buttons.
 * @cssprop --dev-calendar-button-focus-outline-offset - Focus outline offset for buttons.
 * @cssprop --dev-calendar-grid-gap - Gap in the grid.
 * @cssprop --dev-calendar-weekday-font-size - Font size for weekdays.
 * @cssprop --dev-calendar-weekday-text - Text color for weekdays.
 * @cssprop --dev-calendar-day-bg - Background for a day.
 * @cssprop --dev-calendar-day-border-width - Border width for a day.
 * @cssprop --dev-calendar-day-border-color - Border color for a day.
 * @cssprop --dev-calendar-day-text - Text color for a day.
 * @cssprop --dev-calendar-day-radius - Border radius for a day.
 * @cssprop --dev-calendar-day-outside-text - Text color for a day outside the current month.
 * @cssprop --dev-calendar-day-outside-opacity - Opacity for a day outside the current month.
 * @cssprop --dev-calendar-day-today-dot-bottom - Position of the 'today' dot.
 * @cssprop --dev-calendar-day-today-dot-size - Size of the 'today' dot.
 * @cssprop --dev-calendar-day-today-dot-color - Color of the 'today' dot.
 * @cssprop --dev-calendar-day-today-dot-opacity - Opacity of the 'today' dot.
 * @cssprop --dev-calendar-day-selected-bg - Background for a selected day.
 * @cssprop --dev-calendar-day-selected-text - Text color for a selected day.
 * @cssprop --dev-calendar-day-selected-border - Border color for a selected day.
 * @cssprop --dev-calendar-day-in-range-bg - Background for a day in a selected range.
 * @cssprop --dev-calendar-day-in-range-text - Text color for a day in a selected range.
 * @cssprop --dev-calendar-day-in-range-border - Border color for a day in a selected range.
 *
 * @example
 * ```html
 * <dev-calendar mode="single" selected="2023-12-25"></dev-calendar>
 * ```
 */
export interface CalendarProps extends BaseComponentProps {
  mode?: CalendarMode | string;
  month?: string;
  selected?: string;
}

export interface CalendarEventMap extends ComponentEventMap {
  'dev-calendar:select': CustomEvent<SelectionPayload>;
}

export class Calendar extends BaseComponent<CalendarEventMap> {
  // Mode flag, selected dates, and the month currently in view.
  private _mode: CalendarMode = 'single';
  private _selected: Date[] = [];
  private _viewDate: Date = new Date();

  /**
   * Supported keyboard shortcuts
   * @readonly
   */
  static get keyboardShortcuts() {
    return {
      'ArrowKeys': 'Navigate between dates (in grid)',
      'Enter/Space': 'Select focused date',
      'PageUp': 'Previous month',
      'PageDown': 'Next month',
    };
  }

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'mode', 'selected', 'month'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    if (oldValue === newValue) return;

    switch (name) {
      case 'mode': {
        const parsed = this.parseMode(newValue);
        this._mode = parsed;
        this.render();
        break;
      }
      case 'selected': {
        this._selected = this.parseSelected(newValue);
        this.render();
        break;
      }
      case 'month': {
        const parsed = this.parseMonth(newValue);
        if (parsed) {
          this._viewDate = parsed;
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

  private parseMode(value: string | null): CalendarMode {
    if (value === 'multiple' || value === 'range') return value;
    return 'single';
  }

  // Normalize incoming selected values; accepts JSON arrays or single ISO strings.
  private parseSelected(value: string | null): Date[] {
    if (!value) return [];
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) {
        return parsed
          .map(v => this.normalizeDate(new Date(v)))
          .filter(date => !Number.isNaN(date.getTime()));
      }
      if (typeof parsed === 'string') {
        const single = this.normalizeDate(new Date(parsed));
        return Number.isNaN(single.getTime()) ? [] : [single];
      }
    } catch {
      const single = this.normalizeDate(new Date(value));
      return Number.isNaN(single.getTime()) ? [] : [single];
    }
    return [];
  }

  // Parse `YYYY-MM` or any date string to anchor the visible month.
  private parseMonth(value: string | null): Date | null {
    if (!value) return null;
    if (/^\d{4}-\d{2}$/.test(value)) {
      const [year, month] = value.split('-').map(part => parseInt(part, 10));
      return new Date(year, month - 1, 1);
    }
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? null : new Date(parsed.getFullYear(), parsed.getMonth(), 1);
  }

  private normalizeDate(date: Date): Date {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }

  private daysForView(): CalendarDay[] {
    const start = new Date(this._viewDate.getFullYear(), this._viewDate.getMonth(), 1);
    const startOffset = start.getDay(); // Sunday = 0
    const gridStart = new Date(start);
    gridStart.setDate(start.getDate() - startOffset);

    const todayIso = this.toIso(new Date());
    return Array.from({ length: DAYS_IN_GRID }, (_, index) => {
      const date = new Date(gridStart);
      date.setDate(gridStart.getDate() + index);
      const iso = this.toIso(date);
      return {
        date,
        iso,
        inCurrentMonth: date.getMonth() === this._viewDate.getMonth(),
        isToday: iso === todayIso,
      };
    });
  }

  private toIso(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  protected render(): void {
    const theme = colors[this._theme];
    const days = this.daysForView();
    const monthLabel = this._viewDate.toLocaleString('default', {
      month: 'long',
      year: 'numeric',
    });

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: var(--dev-calendar-font-family, ${typography.fonts.serif});
          color: var(--dev-calendar-text, ${theme.text.primary});
        }

        .calendar {
          border: var(--dev-calendar-border-width, 1px) solid var(--dev-calendar-border-color, ${theme.border.subtle});
          border-radius: var(--dev-calendar-radius, ${borderRadius.lg});
          background: var(--dev-calendar-bg, ${theme.background.primary});
          padding: var(--dev-calendar-padding, ${spacing[4]});
          display: grid;
          gap: var(--dev-calendar-gap, ${spacing[4]});
        }

        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--dev-calendar-header-gap, ${spacing[2]});
        }

        .title {
          margin: 0;
          font-size: var(--dev-calendar-title-font-size, ${typography.sizes.lg});
          font-weight: var(--dev-calendar-title-font-weight, ${typography.weights.semibold});
        }

        .nav {
          display: inline-flex;
          align-items: center;
          gap: var(--dev-calendar-nav-gap, ${spacing[2]});
        }

        button {
          font: inherit;
          background: var(--dev-calendar-button-bg, ${theme.background.secondary});
          color: var(--dev-calendar-button-text, ${theme.text.primary});
          border: var(--dev-calendar-button-border-width, 1px) solid var(--dev-calendar-button-border-color, ${theme.border.subtle});
          border-radius: var(--dev-calendar-button-radius, ${borderRadius.md});
          padding: var(--dev-calendar-button-padding, ${spacing[2]} ${spacing[3]});
          cursor: pointer;
          transition: var(--dev-calendar-button-transition, opacity 0.15s ease);
        }

        button:hover {
          opacity: var(--dev-calendar-button-hover-opacity, 0.9);
        }

        button:focus-visible {
          outline: var(--dev-calendar-button-focus-outline-width, 2px) solid var(--dev-calendar-button-focus-outline-color, ${theme.accent.primary});
          outline-offset: var(--dev-calendar-button-focus-outline-offset, 2px);
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(7, minmax(0, 1fr));
          gap: var(--dev-calendar-grid-gap, ${spacing[2]});
        }

        .weekday {
          text-align: center;
          font-size: var(--dev-calendar-weekday-font-size, ${typography.sizes.sm});
          color: var(--dev-calendar-weekday-text, ${theme.text.secondary});
        }

        .day {
          width: 100%;
          aspect-ratio: 1 / 1;
          background: var(--dev-calendar-day-bg, ${theme.background.secondary});
          border: var(--dev-calendar-day-border-width, 1px) solid var(--dev-calendar-day-border-color, ${theme.border.subtle});
          color: var(--dev-calendar-day-text, ${theme.text.primary});
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--dev-calendar-day-radius, ${borderRadius.md});
          position: relative;
        }

        .day[data-outside="true"] {
          color: var(--dev-calendar-day-outside-text, ${theme.text.secondary});
          opacity: var(--dev-calendar-day-outside-opacity, 0.6);
        }

        .day[data-today="true"]::after {
          content: '';
          position: absolute;
          bottom: var(--dev-calendar-day-today-dot-bottom, 6px);
          width: var(--dev-calendar-day-today-dot-size, 6px);
          height: var(--dev-calendar-day-today-dot-size, 6px);
          border-radius: ${borderRadius.full};
          background: var(--dev-calendar-day-today-dot-color, ${theme.accent.primary});
          opacity: var(--dev-calendar-day-today-dot-opacity, 0.8);
        }

        .day[data-selected="true"] {
          background: var(--dev-calendar-day-selected-bg, ${theme.accent.primary});
          color: var(--dev-calendar-day-selected-text, ${theme.text.inverse});
          border-color: var(--dev-calendar-day-selected-border, ${theme.accent.primary});
        }

        .day[data-in-range="true"] {
          background: var(--dev-calendar-day-in-range-bg, rgba(46, 125, 110, 0.12));
          color: var(--dev-calendar-day-in-range-text, ${theme.text.primary});
          border-color: var(--dev-calendar-day-in-range-border, ${theme.border.subtle});
        }
      </style>
      <div class="calendar" part="calendar" role="grid" aria-label="Calendar">
        <div class="header" part="header">
          <button type="button" class="prev" part="prev-button" aria-label="Previous month">&larr;</button>
          <p class="title" part="title">${escapeHtml(monthLabel)}</p>
          <button type="button" class="next" part="next-button" aria-label="Next month">&rarr;</button>
        </div>
        <div class="grid" part="grid" aria-hidden="true">
          ${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
            .map(day => `<span class="weekday" part="weekday">${day}</span>`)
            .join('')}
        </div>
        <div class="grid" part="grid">
          ${days
            .map(day => {
              const state = this.getDayState(day.date);
              return `
                <button
                  type="button"
                  class="day"
                  part="day"
                  data-date="${day.iso}"
                  data-outside="${!day.inCurrentMonth}"
                  data-today="${day.isToday}"
                  data-selected="${state.selected}"
                  data-in-range="${state.inRange}"
                  aria-label="${escapeHtml(day.date.toDateString())}"
                  aria-pressed="${state.selected}"
                >
                  ${day.date.getDate()}
                </button>
              `;
            })
            .join('')}
        </div>
      </div>
    `;

    this.attachEvents();
  }

  private attachEvents(): void {
    const prev = this._shadowRoot.querySelector<HTMLButtonElement>('.prev');
    const next = this._shadowRoot.querySelector<HTMLButtonElement>('.next');
    const dayButtons = Array.from(
      this._shadowRoot.querySelectorAll<HTMLButtonElement>('.day')
    );

    prev?.addEventListener('click', () => {
      this._viewDate = new Date(
        this._viewDate.getFullYear(),
        this._viewDate.getMonth() - 1,
        1
      );
      this.render();
    });

    next?.addEventListener('click', () => {
      this._viewDate = new Date(
        this._viewDate.getFullYear(),
        this._viewDate.getMonth() + 1,
        1
      );
      this.render();
    });

    dayButtons.forEach(button =>
      button.addEventListener('click', () => {
        const iso = button.dataset.date;
        if (!iso) return;
        this.handleSelection(this.normalizeDate(new Date(iso)));
      })
    );
  }

  private handleSelection(date: Date): void {
    if (this._mode === 'single') {
      this._selected = [date];
    } else if (this._mode === 'multiple') {
      const iso = this.toIso(date);
      const exists = this._selected.find(item => this.toIso(item) === iso);
      this._selected = exists
        ? this._selected.filter(item => this.toIso(item) !== iso)
        : [...this._selected, date];
    } else {
      if (this._selected.length === 0 || this._selected.length > 1) {
        this._selected = [date];
      } else {
        const first = this._selected[0];
        const range = [first, date].sort((a, b) => a.getTime() - b.getTime());
        this._selected = range;
      }
    }

    this.syncSelectedAttribute();
    this.emitSelection();
    this.render();
  }

  private syncSelectedAttribute(): void {
    const payload = this.serializeSelectedForAttribute();
    if (payload === null) {
      this.removeAttribute('selected');
    } else {
      this.setAttribute('selected', payload);
    }
  }

  private serializeSelectedForAttribute(): string | null {
    if (this._mode === 'single') {
      const value = this._selected[0];
      return value ? this.toIso(value) : null;
    }
    if (this._mode === 'multiple') {
      return JSON.stringify(this._selected.map(date => this.toIso(date)));
    }
    if (this._mode === 'range') {
      const [start, end] = this._selected;
      if (!start && !end) return null;
      return JSON.stringify(
        [start, end].filter(Boolean).map(date => this.toIso(date as Date))
      );
    }
    return null;
  }

  private emitSelection(): void {
    const detail: SelectionPayload =
      this._mode === 'single'
        ? { mode: 'single', value: this._selected[0] ? this.toIso(this._selected[0]) : null }
        : this._mode === 'multiple'
        ? {
            mode: 'multiple',
            value: this._selected.map(date => this.toIso(date)),
          }
        : {
            mode: 'range',
            value: {
              start: this._selected[0] ? this.toIso(this._selected[0]) : null,
              end: this._selected[1] ? this.toIso(this._selected[1]) : null,
            },
          };

    this.emit('dev-calendar:select', detail);
  }

  private getDayState(date: Date): { selected: boolean; inRange: boolean } {
    const iso = this.toIso(date);
    if (this._mode === 'single') {
      return { selected: this._selected[0] ? this.toIso(this._selected[0]) === iso : false, inRange: false };
    }
    if (this._mode === 'multiple') {
      return {
        selected: this._selected.some(item => this.toIso(item) === iso),
        inRange: false,
      };
    }
    const [start, end] = this._selected;
    if (!start) return { selected: false, inRange: false };
    if (!end) {
      return { selected: this.toIso(start) === iso, inRange: false };
    }
    const inRange =
      date.getTime() >= start.getTime() && date.getTime() <= end.getTime();
    const selected = this.toIso(start) === iso || this.toIso(end) === iso;
    return { selected, inRange };
  }
}

customElements.define('dev-calendar', Calendar);
