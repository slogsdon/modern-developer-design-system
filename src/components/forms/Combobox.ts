/**
 * Combobox Component
 * Searchable select component with filtering
 * - Text input with dropdown suggestions
 * - Real-time filtering of options
 * - Keyboard navigation support
 * - Accessible ARIA combobox pattern
 */

import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, typography, spacing, borderRadius, getShadow } from '../../tokens';
import { renderEmptyState } from '../../utils';
import type { BaseComponentProps, Booleanish } from '../props';

export type ComboboxOption = {
  label: string;
  value: string;
  disabled?: boolean;
};

export interface ComboboxProps extends BaseComponentProps {
  placeholder?: string;
  value?: string;
  disabled?: Booleanish;
}

export interface ComboboxEventMap extends ComponentEventMap {
  'dev-combobox:change': CustomEvent<{ value: string; label: string }>;
}

export class Combobox extends BaseComponent<ComboboxEventMap> {
  private _open: boolean = false;
  private _value: string = '';
  private _searchQuery: string = '';
  private _placeholder: string = 'Search...';
  private _disabled: boolean = false;
  private _options: ComboboxOption[] = [];
  private _filteredOptions: ComboboxOption[] = [];
  private _activeIndex: number = -1;

  /**
   * Supported keyboard shortcuts
   * @readonly
   */
  static get keyboardShortcuts() {
    return {
      'ArrowDown': 'Navigate to next option',
      'ArrowUp': 'Navigate to previous option',
      'Enter': 'Select focused option',
      'Escape': 'Close dropdown',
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
        this._value = newValue || '';
        this.render();
        break;
      case 'placeholder':
        this._placeholder = newValue || 'Search...';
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
    this.collectOptions();
    this._filteredOptions = [...this._options];
    document.addEventListener('click', this.handleClickOutside);
  }

  disconnectedCallback() {
    document.removeEventListener('click', this.handleClickOutside);
  }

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

  get value(): string {
    return this._value;
  }

  set value(val: string) {
    this.setAttribute('value', val);
  }

  get placeholder(): string {
    return this._placeholder;
  }

  set placeholder(value: string) {
    this.setAttribute('placeholder', value);
  }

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

  private collectOptions() {
    const optionElements = Array.from(this.querySelectorAll('option'));
    this._options = optionElements.map(el => ({
      label: el.textContent?.trim() || '',
      value: el.value || el.textContent?.trim() || '',
      disabled: el.hasAttribute('disabled'),
    }));
  }

  private filterOptions(query: string) {
    if (!query) {
      this._filteredOptions = [...this._options];
    } else {
      const lowerQuery = query.toLowerCase();
      this._filteredOptions = this._options.filter(option =>
        option.label.toLowerCase().includes(lowerQuery) ||
        option.value.toLowerCase().includes(lowerQuery)
      );
    }
    this._activeIndex = this._filteredOptions.length > 0 ? 0 : -1;
  }

  private handleClickOutside = (e: Event) => {
    if (!e.composedPath().includes(this)) {
      this.open = false;
    }
  };

  private handleInputFocus = () => {
    if (!this._disabled) {
      this.open = true;
    }
  };

  private handleInputChange = (e: Event) => {
    const input = e.target as HTMLInputElement;
    this._searchQuery = input.value;
    this.filterOptions(this._searchQuery);
    this.open = true;
    this.render();
  };

  private handleOptionClick = (optionValue: string, optionLabel: string) => {
    this.value = optionValue;
    this._searchQuery = optionLabel;
    this.open = false;

    this.emit('dev-combobox:change', { value: this._value, label: optionLabel });

    this.render();
  };

  private handleKeyDown = (e: KeyboardEvent) => {
    if (this._disabled) return;

    switch (e.key) {
      case 'Enter':
        if (this._open && this._activeIndex >= 0 && this._filteredOptions[this._activeIndex]) {
          e.preventDefault();
          const option = this._filteredOptions[this._activeIndex];
          this.handleOptionClick(option.value, option.label);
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
          this._activeIndex = Math.min(this._activeIndex + 1, this._filteredOptions.length - 1);
          this.render();
          this.scrollToActiveOption();
        }
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (this._open) {
          this._activeIndex = Math.max(this._activeIndex - 1, 0);
          this.render();
          this.scrollToActiveOption();
        }
        break;
    }
  };

  private scrollToActiveOption() {
    const dropdown = this._shadowRoot.querySelector('.combobox-dropdown');
    const activeOption = this._shadowRoot.querySelector('.combobox-option.active');

    if (dropdown && activeOption) {
      const dropdownRect = dropdown.getBoundingClientRect();
      const optionRect = activeOption.getBoundingClientRect();

      if (optionRect.bottom > dropdownRect.bottom) {
        activeOption.scrollIntoView({ block: 'nearest' });
      } else if (optionRect.top < dropdownRect.top) {
        activeOption.scrollIntoView({ block: 'nearest' });
      }
    }
  }

  protected render(): void {
    const theme = colors[this._theme];
    this.collectOptions();

    const selectedOption = this._options.find(opt => opt.value === this._value);
    const displayValue = this._searchQuery || selectedOption?.label || '';

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          position: relative;
        }

        .combobox-input {
          width: 100%;
          padding: ${spacing[3]} ${spacing[4]};
          background: ${theme.background.primary};
          border: 1px solid ${theme.border.default};
          border-radius: ${borderRadius.sm};
          font-family: ${typography.fonts.serif};
          font-size: ${typography.sizes.base};
          color: ${theme.text.primary};
          transition: all 0.2s ease;
        }

        .combobox-input:hover:not(:disabled) {
          border-color: ${theme.text.secondary};
        }

        .combobox-input:focus {
          outline: none;
          border-color: ${theme.accent.primary};
          box-shadow: 0 0 0 1px ${theme.accent.primary};
        }

        .combobox-input:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          background: ${theme.background.elevated};
        }

        .combobox-input::placeholder {
          color: ${theme.text.secondary};
        }

        .combobox-dropdown {
          position: absolute;
          top: calc(100% + ${spacing[1]});
          left: 0;
          right: 0;
          background: ${theme.background.elevated};
          border: 1px solid ${theme.border.default};
          border-radius: ${borderRadius.sm};
          box-shadow: ${getShadow(this._theme, 'subtle')};
          max-height: 300px;
          overflow-y: auto;
          z-index: 1000;
          opacity: ${this._open ? '1' : '0'};
          visibility: ${this._open ? 'visible' : 'hidden'};
          transform: ${this._open ? 'translateY(0)' : 'translateY(-8px)'};
          transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s ease;
        }

        .combobox-option {
          padding: ${spacing[2]} ${spacing[4]};
          font-family: ${typography.fonts.serif};
          font-size: ${typography.sizes.sm};
          color: ${theme.text.primary};
          cursor: pointer;
          transition: background 0.15s ease;
        }

        .combobox-option:hover:not(.disabled) {
          background: ${theme.background.primary};
        }

        .combobox-option.active {
          background: ${theme.accent.primary}15;
        }

        .combobox-option.selected {
          background: ${theme.accent.primary}15;
          color: ${theme.accent.primary};
          font-weight: ${typography.weights.medium};
        }

        .combobox-option.disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .combobox-empty {
          color: ${theme.text.secondary};
          font-family: ${typography.fonts.serif};
          font-size: ${typography.sizes.sm};
        }

        /* Custom scrollbar */
        .combobox-dropdown::-webkit-scrollbar {
          width: 8px;
        }

        .combobox-dropdown::-webkit-scrollbar-track {
          background: ${theme.background.elevated};
        }

        .combobox-dropdown::-webkit-scrollbar-thumb {
          background: ${theme.border.default};
          border-radius: ${borderRadius.sm};
        }

        .combobox-dropdown::-webkit-scrollbar-thumb:hover {
          background: ${theme.text.secondary};
        }
      </style>
      <input
        type="text"
        class="combobox-input"
        placeholder="${this._placeholder}"
        value="${displayValue}"
        ${this._disabled ? 'disabled' : ''}
        role="combobox"
        aria-expanded="${this._open}"
        aria-autocomplete="list"
        aria-controls="combobox-listbox"
        aria-keyshortcuts="ArrowDown ArrowUp Enter Escape Home End"
      />
      <div class="combobox-dropdown" role="listbox" id="combobox-listbox">
        ${this._filteredOptions.length === 0 ? renderEmptyState({
          message: 'No options found',
          icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>`,
          size: 'sm',
        }) : this._filteredOptions.map((option, index) => {
          const isSelected = option.value === this._value;
          const isActive = index === this._activeIndex;
          return `
            <div
              class="combobox-option${isSelected ? ' selected' : ''}${isActive ? ' active' : ''}${option.disabled ? ' disabled' : ''}"
              role="option"
              aria-selected="${isSelected}"
              data-value="${option.value}"
              data-label="${option.label}"
              data-index="${index}"
            >
              ${option.label}
            </div>
          `;
        }).join('')}
      </div>
    `;

    // Attach event listeners
    const input = this._shadowRoot.querySelector('.combobox-input') as HTMLInputElement;
    if (input) {
      input.addEventListener('input', this.handleInputChange);
      input.addEventListener('focus', this.handleInputFocus);
      input.addEventListener('keydown', this.handleKeyDown);
    }

    const options = this._shadowRoot.querySelectorAll('.combobox-option:not(.disabled)');
    options.forEach((option) => {
      option.addEventListener('click', (e) => {
        const target = e.currentTarget as HTMLElement;
        const value = target.dataset.value;
        const label = target.dataset.label;
        if (value && label) {
          this.handleOptionClick(value, label);
        }
      });
    });
  }
}

customElements.define('dev-combobox', Combobox);
