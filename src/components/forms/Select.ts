import { BaseComponent, ComponentEventMap } from '../../base/BaseComponent';
import { colors, typography, spacing, borderRadius, getShadow } from '../../tokens';
import { renderEmptyState } from '../../utils';
import type { BaseComponentProps, Booleanish } from '../props';

export type SelectOption = {
  label: string;
  value: string;
  disabled?: boolean;
};

export interface SelectProps extends BaseComponentProps {
  placeholder?: string;
  multiple?: Booleanish;
  value?: string;
  disabled?: Booleanish;
}

export interface SelectEventMap extends ComponentEventMap {
  'dev-select:change': CustomEvent<{ value: string | string[] }>;
}

/**
 * Select Component
 * A custom select component that provides a searchable dropdown for selecting options.
 *
 * @element dev-select
 *
 * @fires {CustomEvent<{ value: string | string[] }>} dev-select:change - Emitted when the selected value(s) change.
 *
 * @attr {string} [placeholder='Select option'] - The placeholder text displayed when no option is selected.
 * @attr {boolean} [multiple=false] - If true, allows multiple options to be selected.
 * @attr {string} [value] - The currently selected value(s). For multiple selections, a comma-separated string.
 * @attr {boolean} [disabled=false] - Whether the select is disabled.
 *
 * @slot - `option` elements to populate the dropdown.
 *
 * @csspart trigger - The button that opens/closes the dropdown.
 * @csspart placeholder - The placeholder text displayed in the trigger.
 * @csspart chevron - The dropdown arrow icon.
 * @csspart dropdown - The container for the dropdown options.
 * @csspart option - A single option in the dropdown.
 * @csspart active-option - The currently active (highlighted) option.
 * @csspart selected-option - The currently selected option.
 * @csspart checkmark - The checkmark icon for selected multiple options.
 * @csspart empty-state - The message shown when no options are available.
 *
 * @cssprop --dev-select-trigger-padding - The padding of the select trigger.
 * @cssprop --dev-select-trigger-bg - The background color of the select trigger.
 * @cssprop --dev-select-trigger-border-width - The border width of the select trigger.
 * @cssprop --dev-select-trigger-border-color - The border color of the select trigger.
 * @cssprop --dev-select-trigger-radius - The border radius of the select trigger.
 * @cssprop --dev-select-trigger-font-family - The font family for the select trigger text.
 * @cssprop --dev-select-trigger-font-size - The font size for the select trigger text.
 * @cssprop --dev-select-trigger-text - The text color of the select trigger.
 * @cssprop --dev-select-trigger-transition - The transition for the select trigger.
 * @cssprop --dev-select-trigger-hover-border-color - The border color of the select trigger on hover.
 * @cssprop --dev-select-trigger-focus-outline-width - The focus outline width for the select trigger.
 * @cssprop --dev-select-trigger-focus-outline-color - The focus outline color for the select trigger.
 * @cssprop --dev-select-trigger-focus-outline-offset - The focus outline offset for the select trigger.
 * @cssprop --dev-select-trigger-disabled-opacity - The opacity of the select trigger when disabled.
 * @cssprop --dev-select-trigger-disabled-bg - The background color of the select trigger when disabled.
 * @cssprop --dev-select-trigger-open-border-color - The border color of the select trigger when open.
 * @cssprop --dev-select-trigger-open-shadow - The box shadow of the select trigger when open.
 * @cssprop --dev-select-placeholder-text - The text color of the placeholder.
 * @cssprop --dev-select-chevron-margin-left - The left margin of the chevron icon.
 * @cssprop --dev-select-chevron-transition - The transition for the chevron icon.
 * @cssprop --dev-select-chevron-color - The color of the chevron icon.
 * @cssprop --dev-select-chevron-open-transform - The transform of the chevron icon when the dropdown is open.
 * @cssprop --dev-select-dropdown-offset - The offset of the dropdown from the trigger.
 * @cssprop --dev-select-dropdown-bg - The background color of the dropdown.
 * @cssprop --dev-select-dropdown-border-width - The border width of the dropdown.
 * @cssprop --dev-select-dropdown-border-color - The border color of the dropdown.
 * @cssprop --dev-select-dropdown-radius - The border radius of the dropdown.
 * @cssprop --dev-select-dropdown-shadow - The box shadow of the dropdown.
 * @cssprop --dev-select-dropdown-max-height - The max height of the dropdown.
 * @cssprop --dev-select-dropdown-z-index - The z-index of the dropdown.
 * @cssprop --dev-select-dropdown-transition - The transition for the dropdown.
 * @cssprop --dev-select-option-padding - The padding of dropdown options.
 * @cssprop --dev-select-option-font-family - The font family for dropdown options.
 * @cssprop --dev-select-option-font-size - The font size for dropdown options.
 * @cssprop --dev-select-option-text - The text color of dropdown options.
 * @cssprop --dev-select-option-transition - The transition for dropdown options.
 * @cssprop --dev-select-option-hover-bg - The background color of dropdown options on hover.
 * @cssprop --dev-select-option-active-bg - The background color of the active option.
 * @cssprop --dev-select-option-selected-bg - The background color of the selected option.
 * @cssprop --dev-select-option-selected-text - The text color of the selected option.
 * @cssprop --dev-select-option-selected-font-weight - The font weight of the selected option.
 * @cssprop --dev-select-option-gap - The gap within dropdown options.
 * @cssprop --dev-select-option-disabled-opacity - The opacity of disabled options.
 * @cssprop --dev-select-checkmark-font-size - The font size of the checkmark icon.
 * @cssprop --dev-select-scrollbar-width - The width of the custom scrollbar.
 * @cssprop --dev-select-scrollbar-track-bg - The background color of the scrollbar track.
 * @cssprop --dev-select-scrollbar-thumb-bg - The background color of the scrollbar thumb.
 * @cssprop --dev-select-scrollbar-thumb-radius - The border radius of the scrollbar thumb.
 * @cssprop --dev-select-scrollbar-thumb-hover-bg - The background color of the scrollbar thumb on hover.
 * @cssprop --dev-select-empty-state-text - The text color for the empty state message.
 * @cssprop --dev-select-empty-state-font-size - The font size for the empty state message.
 *
 * @example
 * ```html
 * <dev-select placeholder="Choose a color">
 *   <option value="red">Red</option>
 *   <option value="blue">Blue</option>
 *   <option value="green">Green</option>
 * </dev-select>
 *
 * <dev-select multiple placeholder="Select multiple colors">
 *   <option value="red">Red</option>
 *   <option value="blue">Blue</option>
 *   <option value="green">Green</option>
 * </dev-select>
 * ```
 */
export class Select extends BaseComponent<SelectEventMap> {
  private _open: boolean = false;
  private _value: string | string[] = '';
  private _placeholder: string = 'Select option';
  private _disabled: boolean = false;
  private _multiple: boolean = false;
  private _options: SelectOption[] = [];
  private _activeIndex: number = -1;

  /**
   * Supported keyboard shortcuts
   * @readonly
   */
  static get keyboardShortcuts() {
    return {
      'Enter/Space': 'Open dropdown or select option',
      'Escape': 'Close dropdown',
      'ArrowDown': 'Navigate to next option',
      'ArrowUp': 'Navigate to previous option',
      'Home': 'Navigate to first option',
      'End': 'Navigate to last option',
    };
  }

  static get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'open',
      'value',
      'placeholder',
      'disabled',
      'multiple',
    ];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'open':
        this._open = newValue !== null;
        this.render();
        break;
      case 'value':
        this._value = this._multiple && newValue
          ? newValue.split(',').map(v => v.trim())
          : newValue || '';
        this.render();
        break;
      case 'placeholder':
        this._placeholder = newValue || 'Select option';
        this.render();
        break;
      case 'disabled':
        this._disabled = newValue !== null;
        this.render();
        break;
      case 'multiple':
        this._multiple = newValue !== null;
        this.render();
        break;
    }
  }

  connectedCallback() {
    super.connectedCallback();
    this.collectOptions();
    document.addEventListener('click', this.handleClickOutside);
  }

  disconnectedCallback() {
    document.removeEventListener('click', this.handleClickOutside);
  }

  /**
   * Controls the open/closed state of the select dropdown.
   * @type {boolean}
   * @default false
   */
  get open(): boolean {
    return this._open;
  }

  set open(value: boolean) {
    if (value) {
      this.setAttribute('open', '');
    } else {
      this.removeAttribute('open');
    }
  }

  /**
   * The currently selected value(s). For multiple selections, a comma-separated string.
   * @type {string | string[]}
   * @default ''
   */
  get value(): string | string[] {
    return this._value;
  }

  set value(val: string | string[]) {
    const stringValue = Array.isArray(val) ? val.join(',') : val;
    this.setAttribute('value', stringValue);
  }

  /**
   * The placeholder text displayed when no option is selected.
   * @type {string}
   * @default 'Select option'
   */
  get placeholder(): string {
    return this._placeholder;
  }

  set placeholder(value: string) {
    this.setAttribute('placeholder', value);
  }

  /**
   * Whether the select is disabled.
   * @type {boolean}
   * @default false
   */
  get disabled(): boolean {
    return this._disabled;
  }

  set disabled(value: boolean) {
    if (value) {
      this.setAttribute('disabled', '');
    } else {
      this.removeAttribute('disabled');
    }
  }

  /**
   * If true, allows multiple options to be selected.
   * @type {boolean}
   * @default false
   */
  get multiple(): boolean {
    return this._multiple;
  }

  set multiple(value: boolean) {
    if (value) {
      this.setAttribute('multiple', '');
    } else {
      this.removeAttribute('multiple');
    }
  }

  private collectOptions() {
    const optionElements = Array.from(this.querySelectorAll('option'));
    this._options = optionElements.map(el => ({
      label: el.textContent?.trim() || '',
      value: el.value || el.textContent?.trim() || '',
      disabled: el.hasAttribute('disabled'),
    }));
  }

  private handleClickOutside = (e: Event) => {
    if (!e.composedPath().includes(this)) {
      this.open = false;
    }
  };

  private handleTriggerClick = () => {
    if (this._disabled) return;
    this.open = !this.open;
  };

  private handleOptionClick = (optionValue: string) => {
    if (this._multiple) {
      const values = Array.isArray(this._value) ? [...this._value] : [];
      const index = values.indexOf(optionValue);

      if (index > -1) {
        values.splice(index, 1);
      } else {
        values.push(optionValue);
      }

      this.value = values;
    } else {
      this.value = optionValue;
      this.open = false;
    }

    this.emit('dev-select:change', { value: this._value });
  };

  private handleKeyDown = (e: KeyboardEvent) => {
    if (this._disabled) return;

    switch (e.key) {
      case 'Enter':
      case ' ':
        if (!this._open) {
          e.preventDefault();
          this.open = true;
        } else if (this._activeIndex >= 0) {
          e.preventDefault();
          this.handleOptionClick(this._options[this._activeIndex].value);
        }
        break;
      case 'Escape':
        if (this._open) {
          e.preventDefault();
          this.open = false;
        }
        break;
      case 'ArrowDown':
        e.preventDefault();
        if (!this._open) {
          this.open = true;
        } else {
          this._activeIndex = Math.min(this._activeIndex + 1, this._options.length - 1);
          this.render();
        }
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (this._open) {
          this._activeIndex = Math.max(this._activeIndex - 1, 0);
          this.render();
        }
        break;
      case 'Home':
        if (this._open) {
          e.preventDefault();
          this._activeIndex = 0;
          this.render();
        }
        break;
      case 'End':
        if (this._open) {
          e.preventDefault();
          this._activeIndex = this._options.length - 1;
          this.render();
        }
        break;
    }
  };

  protected render(): void {
    const theme = colors[this._theme];
    this.collectOptions();

    const selectedValues = Array.isArray(this._value) ? this._value : [this._value].filter(Boolean);
    const selectedOptions = this._options.filter(opt => selectedValues.includes(opt.value));

    const displayText = selectedOptions.length > 0
      ? (this._multiple
        ? `${selectedOptions.length} selected`
        : selectedOptions[0].label)
      : this._placeholder;

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          position: relative;
        }

        .select-trigger {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--dev-select-trigger-padding, ${spacing[3]} ${spacing[4]});
          background: var(--dev-select-trigger-bg, ${theme.background.primary});
          border: var(--dev-select-trigger-border-width, 1px) solid var(--dev-select-trigger-border-color, ${theme.border.default});
          border-radius: var(--dev-select-trigger-radius, ${borderRadius.sm});
          font-family: var(--dev-select-trigger-font-family, ${typography.fonts.serif});
          font-size: var(--dev-select-trigger-font-size, ${typography.sizes.base});
          color: var(--dev-select-trigger-text, ${theme.text.primary});
          cursor: pointer;
          transition: var(--dev-select-trigger-transition, all 0.2s ease);
          user-select: none;
        }

        .select-trigger:hover:not(.disabled) {
          border-color: var(--dev-select-trigger-hover-border-color, ${theme.text.secondary});
        }

        .select-trigger:focus-visible {
          outline: var(--dev-select-trigger-focus-outline-width, 2px) solid var(--dev-select-trigger-focus-outline-color, ${theme.accent.primary});
          outline-offset: var(--dev-select-trigger-focus-outline-offset, 2px);
        }

        .select-trigger.disabled {
          opacity: var(--dev-select-trigger-disabled-opacity, 0.5);
          cursor: not-allowed;
          background: var(--dev-select-trigger-disabled-bg, ${theme.background.elevated});
        }

        .select-trigger.open {
          border-color: var(--dev-select-trigger-open-border-color, ${theme.accent.primary});
          box-shadow: var(--dev-select-trigger-open-shadow, 0 0 0 1px ${theme.accent.primary});
        }

        .placeholder {
          color: var(--dev-select-placeholder-text, ${theme.text.secondary});
        }

        .chevron {
          margin-left: var(--dev-select-chevron-margin-left, ${spacing[2]});
          transition: var(--dev-select-chevron-transition, transform 0.2s ease);
          color: var(--dev-select-chevron-color, ${theme.text.secondary});
        }

        .select-trigger.open .chevron {
          transform: var(--dev-select-chevron-open-transform, rotate(180deg));
        }

        .select-dropdown {
          position: absolute;
          top: calc(100% + var(--dev-select-dropdown-offset, ${spacing[1]}));
          left: 0;
          right: 0;
          background: var(--dev-select-dropdown-bg, ${theme.background.elevated});
          border: var(--dev-select-dropdown-border-width, 1px) solid var(--dev-select-dropdown-border-color, ${theme.border.default});
          border-radius: var(--dev-select-dropdown-radius, ${borderRadius.sm});
          box-shadow: var(--dev-select-dropdown-shadow, ${getShadow(this._theme, 'subtle')});
          max-height: var(--dev-select-dropdown-max-height, 300px);
          overflow-y: auto;
          z-index: var(--dev-select-dropdown-z-index, 1000);
          opacity: ${this._open ? '1' : '0'};
          visibility: ${this._open ? 'visible' : 'hidden'};
          transform: ${this._open ? 'translateY(0)' : 'translateY(-8px)'};
          transition: var(--dev-select-dropdown-transition, opacity 0.2s ease, transform 0.2s ease, visibility 0.2s ease);
        }

        .select-option {
          padding: var(--dev-select-option-padding, ${spacing[2]} ${spacing[4]});
          font-family: var(--dev-select-option-font-family, ${typography.fonts.serif});
          font-size: var(--dev-select-option-font-size, ${typography.sizes.sm});
          color: var(--dev-select-option-text, ${theme.text.primary});
          cursor: pointer;
          transition: var(--dev-select-option-transition, background 0.15s ease);
          display: flex;
          align-items: center;
          gap: var(--dev-select-option-gap, ${spacing[2]});
        }

        .select-option:hover:not(.disabled) {
          background: var(--dev-select-option-hover-bg, ${theme.background.primary});
        }

        .select-option.active {
          background: var(--dev-select-option-active-bg, ${theme.background.primary});
        }

        .select-option.selected {
          background: var(--dev-select-option-selected-bg, ${theme.accent.primary}15);
          color: var(--dev-select-option-selected-text, ${theme.accent.primary});
          font-weight: var(--dev-select-option-selected-font-weight, ${typography.weights.medium});
        }

        .select-option.disabled {
          opacity: var(--dev-select-option-disabled-opacity, 0.5);
          cursor: not-allowed;
        }

        .checkmark {
          margin-left: auto;
          font-size: var(--dev-select-checkmark-font-size, ${typography.sizes.xs});
        }

        /* Custom scrollbar */
        .select-dropdown::-webkit-scrollbar {
          width: var(--dev-select-scrollbar-width, 8px);
        }

        .select-dropdown::-webkit-scrollbar-track {
          background: var(--dev-select-scrollbar-track-bg, ${theme.background.elevated});
        }

        .select-dropdown::-webkit-scrollbar-thumb {
          background: var(--dev-select-scrollbar-thumb-bg, ${theme.border.default});
          border-radius: var(--dev-select-scrollbar-thumb-radius, ${borderRadius.sm});
        }

        .select-dropdown::-webkit-scrollbar-thumb:hover {
          background: var(--dev-select-scrollbar-thumb-hover-bg, ${theme.text.secondary});
        }

        .empty-state {
          color: var(--dev-select-empty-state-text, ${theme.text.secondary});
          font-size: var(--dev-select-empty-state-font-size, ${typography.sizes.sm});
        }
      </style>
      <div
        class="select-trigger${this._disabled ? ' disabled' : ''}${this._open ? ' open' : ''}"
        part="trigger"
        role="combobox"
        aria-expanded="${this._open}"
        aria-haspopup="listbox"
        aria-disabled="${this._disabled}"
        aria-keyshortcuts="Enter Space Escape ArrowDown ArrowUp Home End"
        tabindex="${this._disabled ? '-1' : '0'}"
      >
        <span class="${selectedOptions.length === 0 ? 'placeholder' : ''}" part="placeholder">${displayText}</span>
        <span class="chevron" part="chevron">▼</span>
      </div>
      <div class="select-dropdown" part="dropdown" role="listbox" aria-multiselectable="${this._multiple}">
        ${this._options.length === 0 ? renderEmptyState({
          message: 'No options available',
          icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>`,
          size: 'sm',
        }) : this._options.map((option, index) => {
          const isSelected = selectedValues.includes(option.value);
          const isActive = index === this._activeIndex;
          return `
            <div
              class="select-option${isSelected ? ' selected' : ''}${isActive ? ' active' : ''}${option.disabled ? ' disabled' : ''}"
              part="option${isSelected ? ' selected-option' : ''}${isActive ? ' active-option' : ''}"
              role="option"
              aria-selected="${isSelected}"
              data-value="${option.value}"
              data-index="${index}"
            >
              ${option.label}
              ${isSelected && this._multiple ? '<span class="checkmark" part="checkmark">✓</span>' : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;

    // Attach event listeners
    const trigger = this._shadowRoot.querySelector('.select-trigger');
    if (trigger) {
      trigger.addEventListener('click', this.handleTriggerClick);
      trigger.addEventListener('keydown', (e) => this.handleKeyDown(e as KeyboardEvent));
    }

    const options = this._shadowRoot.querySelectorAll('.select-option:not(.disabled)');
    options.forEach((option) => {
      option.addEventListener('click', (e) => {
        const target = e.currentTarget as HTMLElement;
        const value = target.dataset.value;
        if (value) {
          this.handleOptionClick(value);
        }
      });
    });
  }
}

customElements.define('dev-select', Select);
