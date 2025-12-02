import { BaseComponent, ComponentEventMap } from '../../base/BaseComponent';
import { colors, spacing, typography, borderRadius, getShadow, shadows } from '../../tokens';
import { escapeHtml } from '../../utils';
import type { BaseComponentProps, Booleanish } from '../props';

type PickerMode = 'single' | 'multiple' | 'range';

type SelectionPayload =
  | { mode: 'single'; value: string | null }
  | { mode: 'multiple'; value: string[] }
  | { mode: 'range'; value: { start: string | null; end: string | null } };

export interface DatePickerProps extends BaseComponentProps {
  label?: string;
  mode?: PickerMode | string;
  value?: string;
  placeholder?: string;
  disabled?: Booleanish;
}

export interface DatePickerEventMap extends ComponentEventMap {
  'dev-date-picker:change': CustomEvent<SelectionPayload>;
}

export class DatePicker extends BaseComponent<DatePickerEventMap> {
  // Mode flag, normalized values, and open state for the calendar overlay.
  private _mode: PickerMode = 'single';
  private _value: Date[] = [];
  private _open: boolean = false;
  private _placeholder: string = 'Select date';
  private _label: string = '';
  private _disabled: boolean = false;

  static get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'mode',
      'value',
      'placeholder',
      'label',
      'disabled',
    ];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    if (oldValue === newValue) return;

    switch (name) {
      case 'mode':
        this._mode = this.parseMode(newValue);
        this.render();
        break;
      case 'value':
        this._value = this.parseValue(newValue);
        this.render();
        break;
      case 'placeholder':
        this._placeholder = newValue || 'Select date';
        this.render();
        break;
      case 'label':
        this._label = newValue || '';
        this.render();
        break;
      case 'disabled':
        this._disabled = newValue !== null;
        this.render();
        break;
    }
  }

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('click', this.handleOutside);
    this.render();
  }

  disconnectedCallback() {
    document.removeEventListener('click', this.handleOutside);
  }

  private parseMode(value: string | null): PickerMode {
    if (value === 'multiple' || value === 'range') return value;
    return 'single';
  }

  // Accept ISO string for single, JSON array for multi/range.
  private parseValue(value: string | null): Date[] {
    if (!value) return [];
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) {
        return parsed
          .map(v => this.normalizeDate(new Date(v)))
          .filter(date => !Number.isNaN(date.getTime()));
      }
    } catch {
      const single = this.normalizeDate(new Date(value));
      return Number.isNaN(single.getTime()) ? [] : [single];
    }
    return [];
  }

  private normalizeDate(date: Date): Date {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }

  private formatValue(): string {
    if (!this._value.length) return '';
    const fmt = (date: Date) => date.toLocaleDateString();
    if (this._mode === 'single') return fmt(this._value[0]);
    if (this._mode === 'multiple') {
      return this._value.map(fmt).join(', ');
    }
    if (this._value.length === 1) return fmt(this._value[0]);
    const [start, end] = this._value;
    return `${fmt(start)} – ${fmt(end)}`;
  }

  protected render(): void {
    const theme = colors[this._theme];
    const display = this.formatValue();
    const selectedAttr =
      this._mode === 'single'
        ? this._value[0]
          ? this.toIso(this._value[0])
          : ''
        : JSON.stringify(this._value.map(date => this.toIso(date)));

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: var(--dev-date-picker-font-family, ${typography.fonts.serif});
          color: var(--dev-date-picker-color, ${theme.text.primary});
          position: relative;
        }

        .label {
          display: block;
          margin-bottom: ${spacing[1]};
          font-size: var(--dev-date-picker-font-size, ${typography.sizes.sm});
          color: var(--dev-date-picker-color, ${theme.text.secondary});
        }

        .field {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--dev-date-picker-gap, ${spacing[2]});
          padding: var(--dev-date-picker-padding, ${spacing[2]}) ${spacing[3]};
          border: 1px solid var(--dev-date-picker-border-color, ${theme.border.subtle});
          border-radius: var(--dev-date-picker-radius, ${borderRadius.md});
          background: var(--dev-date-picker-bg, ${theme.background.primary});
          cursor: ${this._disabled ? 'not-allowed' : 'pointer'};
          opacity: ${this._disabled ? 0.6 : 1};
          box-shadow: ${shadows.light.none};
        }

        .field:focus-within {
          outline: 2px solid ${theme.accent.primary};
          outline-offset: 2px;
        }

        .value {
          flex: 1;
          color: ${display ? theme.text.primary : theme.text.secondary};
          font-size: var(--dev-date-picker-font-size, ${typography.sizes.base});
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .placeholder {
          color: var(--dev-date-picker-color, ${theme.text.secondary});
        }

        .chevron {
          font-size: var(--dev-date-picker-font-size, ${typography.sizes.sm});
          color: var(--dev-date-picker-color, ${theme.text.secondary});
        }

        .popover {
          position: absolute;
          top: calc(100% + ${spacing[2]});
          left: 0;
          z-index: 1000;
          width: max-content;
          max-width: 420px;
          display: ${this._open ? 'block' : 'none'};
          background: var(--dev-date-picker-bg, ${theme.background.primary});
          border: 1px solid var(--dev-date-picker-border-color, ${theme.border.subtle});
          border-radius: var(--dev-date-picker-radius, ${borderRadius.lg});
          box-shadow: var(--dev-date-picker-shadow, ${getShadow(this._theme, 'subtle')});
        }
      </style>
      <div class="picker">
        ${this._label ? `<label class="label">${escapeHtml(this._label)}</label>` : ''}
        <button class="field" type="button" ${this._disabled ? 'disabled' : ''} aria-haspopup="dialog" aria-expanded="${this._open}">
          <span class="value">${display ? escapeHtml(display) : `<span class="placeholder">${escapeHtml(this._placeholder)}</span>`}</span>
          <span class="chevron" aria-hidden="true">${this._open ? '▲' : '▼'}</span>
        </button>
        <div class="popover" role="dialog">
          <dev-calendar theme="${this._theme}" mode="${this._mode}" ${selectedAttr ? `selected='${escapeHtml(selectedAttr)}'` : ''}></dev-calendar>
        </div>
      </div>
    `;

    this.attachEvents();
  }

  private attachEvents(): void {
    const trigger = this._shadowRoot.querySelector<HTMLButtonElement>('.field');
    const calendar = this._shadowRoot.querySelector<HTMLElement>('dev-calendar');

    trigger?.addEventListener('click', () => {
      if (this._disabled) return;
      this._open = !this._open;
      this.render();
    });

    calendar?.addEventListener('date-select', (event: Event) => {
      if (!(event instanceof CustomEvent)) return;
      event.stopPropagation();
      this.handleSelection(event.detail as SelectionPayload);
    });
  }

  private handleSelection(payload: SelectionPayload): void {
    if (payload.mode === 'single') {
      this._value = payload.value ? [this.normalizeDate(new Date(payload.value))] : [];
    } else if (payload.mode === 'multiple') {
      this._value = payload.value.map(v => this.normalizeDate(new Date(v)));
    } else {
      const start = payload.value.start ? this.normalizeDate(new Date(payload.value.start)) : null;
      const end = payload.value.end ? this.normalizeDate(new Date(payload.value.end)) : null;
      this._value = [start, end].filter(Boolean) as Date[];
    }
    this.syncValueAttribute();
    if (this._mode === 'multiple') {
      this._open = true;
    } else if (this._mode === 'range' && this._value.length < 2) {
      this._open = true;
    } else {
      this._open = false;
    }
    this.emitChange(payload);
    this.render();
  }

  private syncValueAttribute(): void {
    const serialized =
      this._mode === 'single'
        ? this._value[0]
          ? this.toIso(this._value[0])
          : ''
        : JSON.stringify(this._value.map(date => this.toIso(date)));
    if (serialized) {
      this.setAttribute('value', serialized);
    } else {
      this.removeAttribute('value');
    }
  }

  private emitChange(detail: SelectionPayload): void {
    this.emit('dev-date-picker:change', detail);
  }

  private toIso(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  private handleOutside = (event: Event) => {
    if (!this._open) return;
    const path = event.composedPath();
    if (!path.includes(this)) {
      this._open = false;
      this.render();
    }
  };
}

customElements.define('dev-date-picker', DatePicker);
