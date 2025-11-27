import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius, shadows } from '../../tokens';

type DropdownOption = {
  label: string;
  value: string;
  hint?: string;
  selected: boolean;
  disabled: boolean;
};

export class Dropdown extends BaseComponent {
  // UI state and behavior flags.
  private _open: boolean = false;
  private _multiple: boolean = false;
  private _placeholder: string = 'Select';
  // Option cache derived from light DOM <option> children.
  private _options: DropdownOption[] = [];
  // Active index used for keyboard navigation/typeahead.
  private _activeIndex: number = 0;
  // Typeahead buffer/timer for quick jumps.
  private typeaheadBuffer: string = '';
  private typeaheadTimeout: number | null = null;

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'multiple', 'placeholder', 'open'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    if (name === 'multiple') {
      this._multiple = newValue !== null;
      this.render();
    }
    if (name === 'placeholder') {
      this._placeholder = newValue || 'Select';
      this.render();
    }
    if (name === 'open') {
      this._open = newValue !== null;
      this.render();
    }
  }

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('click', this.handleDocumentClick);
    this.render();
  }

  disconnectedCallback() {
    document.removeEventListener('click', this.handleDocumentClick);
  }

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

  get placeholder(): string {
    return this._placeholder;
  }

  set placeholder(value: string) {
    this.setAttribute('placeholder', value);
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

  protected render(): void {
    const theme = colors[this._theme];
    this._options = this.collectOptions();
    const selected = this._options.filter(option => option.selected);
    const displayValue =
      selected.length === 0
        ? `<span class="placeholder">${this.escapeHtml(this._placeholder)}</span>`
        : this._multiple
        ? `${selected.length} selected`
        : this.escapeHtml(selected[0]?.label || '');

    // Re-render shadow DOM to align menu state, selected values, and tokens on changes.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-block;
          font-family: ${typography.fonts.sans};
          position: relative;
          min-width: 200px;
        }

        .control {
          width: 100%;
          border: 1px solid ${theme.border.subtle};
          background: ${theme.background.primary};
          color: ${theme.text.primary};
          border-radius: ${borderRadius.md};
          padding: ${spacing[3]} ${spacing[4]};
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: ${spacing[3]};
          cursor: pointer;
          transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }

        .control:hover {
          border-color: ${theme.border.default};
        }

        .control:focus-visible {
          outline: 2px solid ${theme.accent.primary};
          outline-offset: 2px;
        }

        .value {
          flex: 1;
          display: flex;
          align-items: center;
          gap: ${spacing[2]};
          color: ${theme.text.primary};
          font-size: ${typography.sizes.base};
        }

        .placeholder {
          color: ${theme.text.secondary};
        }

        .chevron {
          font-size: ${typography.sizes.sm};
          color: ${theme.text.secondary};
        }

        .menu {
          position: absolute;
          top: calc(100% + ${spacing[2]});
          left: 0;
          right: 0;
          background: ${theme.background.primary};
          border: 1px solid ${theme.border.subtle};
          border-radius: ${borderRadius.md};
          box-shadow: ${shadows.md};
          padding: ${spacing[2]} 0;
          display: ${this._open ? 'block' : 'none'};
          max-height: 320px;
          overflow: auto;
          z-index: 12;
        }

        .option {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: ${spacing[3]};
          padding: ${spacing[3]} ${spacing[4]};
          background: transparent;
          border: none;
          width: 100%;
          text-align: left;
          cursor: pointer;
          color: ${theme.text.primary};
          font-size: ${typography.sizes.base};
          transition: background-color 0.15s ease, color 0.15s ease;
        }

        .option[data-disabled="true"] {
          color: ${theme.text.secondary};
          cursor: not-allowed;
        }

        .option:hover:not([data-disabled="true"]),
        .option[aria-selected="true"] {
          background: ${theme.background.secondary};
        }

        .option[data-active="true"] {
          outline: 1px solid ${theme.border.default};
        }

        .check {
          font-size: ${typography.sizes.sm};
          color: ${theme.accent.primary};
          visibility: hidden;
        }

        .option[aria-selected="true"] .check {
          visibility: visible;
        }

        .hint {
          display: block;
          color: ${theme.text.secondary};
          font-size: ${typography.sizes.sm};
          margin-top: ${spacing[1]};
        }
      </style>
      <button class="control" aria-haspopup="listbox" aria-expanded="${this._open}" type="button">
        <span class="value">${displayValue}</span>
        <span class="chevron">&#9662;</span>
      </button>
      <div class="menu" role="listbox" ${this._multiple ? 'aria-multiselectable="true"' : ''}>
        ${this._options
          .map(
            (option, index) => `
              <button
                class="option"
                role="option"
                data-index="${index}"
                data-value="${this.escapeHtml(option.value)}"
                data-disabled="${option.disabled}"
                aria-selected="${option.selected}"
                data-active="${index === this._activeIndex}"
                type="button"
              >
                <span>
                  ${this.escapeHtml(option.label)}
                  ${option.hint ? `<span class="hint">${this.escapeHtml(option.hint)}</span>` : ''}
                </span>
                <span class="check">&#10003;</span>
              </button>
            `
          )
          .join('')}
      </div>
    `;

    this.attachEvents();
  }

  // Bind click/keyboard handlers to control/menu options after each render.
  private attachEvents(): void {
    const control = this._shadowRoot.querySelector('.control') as
      | HTMLButtonElement
      | null;
    const options = Array.from(
      this._shadowRoot.querySelectorAll<HTMLButtonElement>('.option')
    );
    control?.addEventListener('click', event => {
      event.stopPropagation();
      this.toggleMenu();
    });

    control?.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        this.open = true;
        this.render();
        requestAnimationFrame(() => this.focusOption(this._activeIndex));
      } else if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        this.toggleMenu();
      }
    });

    options.forEach(option => {
      option.addEventListener('click', event => {
        event.stopPropagation();
        this.selectOption(Number(option.dataset.index));
      });

      option.addEventListener('keydown', event => {
        this.handleOptionKeydown(event, Number(option.dataset.index));
      });
    });
  }

  private toggleMenu(): void {
    this._open = !this._open;
    this.render();
  }

  private handleOptionKeydown(event: KeyboardEvent, index: number): void {
    const key = event.key;
    if (key === 'ArrowDown' || key === 'ArrowUp') {
      event.preventDefault();
      const delta = key === 'ArrowDown' ? 1 : -1;
      const next = (index + delta + this._options.length) % this._options.length;
      this._activeIndex = next;
      this.render();
      requestAnimationFrame(() => this.focusOption(next));
    } else if (key === 'Enter' || key === ' ') {
      event.preventDefault();
      this.selectOption(index);
    } else if (key.length === 1) {
      this.handleTypeahead(key);
    } else if (key === 'Escape') {
      this.closeMenu();
    }
  }

  // Type-to-select support; buffers keystrokes briefly to match option labels.
  private handleTypeahead(char: string): void {
    const letter = char.toLowerCase();
    this.typeaheadBuffer += letter;
    if (this.typeaheadTimeout) window.clearTimeout(this.typeaheadTimeout);
    this.typeaheadTimeout = window.setTimeout(() => {
      this.typeaheadBuffer = '';
    }, 400);

    const matchIndex = this._options.findIndex(option =>
      option.label.toLowerCase().startsWith(this.typeaheadBuffer)
    );
    if (matchIndex >= 0) {
      this._activeIndex = matchIndex;
      this.render();
      requestAnimationFrame(() => this.focusOption(matchIndex));
    }
  }

  // Close without changing selection and remove `open` attribute sync.
  private closeMenu(): void {
    this._open = false;
    this.removeAttribute('open');
    this.render();
  }

  // Apply selection logic (single or multi), sync back to light DOM, emit change, and re-render.
  private selectOption(index: number): void {
    const option = this._options[index];
    if (!option || option.disabled) return;

    if (this._multiple) {
      option.selected = !option.selected;
    } else {
      this._options = this._options.map((opt, idx) => ({
        ...opt,
        selected: idx === index,
      }));
      this._open = false;
    }

    this.syncOptionAttributes();
    this.dispatchEvent(
      new CustomEvent('change', {
        detail: {
          value: option.value,
          values: this._options.filter(o => o.selected).map(o => o.value),
        },
        bubbles: true,
        composed: true,
      })
    );
    this.render();
  }

  private syncOptionAttributes(): void {
    const children = Array.from(this.querySelectorAll('option'));
    children.forEach((child, index) => {
      child.selected = Boolean(this._options[index]?.selected);
    });
  }

  // Collect display/value/disabled data from light DOM <option> elements each render.
  private collectOptions(): DropdownOption[] {
    const options = Array.from(this.querySelectorAll('option'));
    return options.map(option => ({
      label: option.label || option.textContent?.trim() || option.value,
      value: option.value || option.textContent?.trim() || '',
      hint: option.getAttribute('data-hint') || undefined,
      selected: option.selected,
      disabled: option.disabled,
    }));
  }

  private focusOption(index: number): void {
    const list = Array.from(
      this._shadowRoot.querySelectorAll<HTMLButtonElement>('.option')
    );
    list[index]?.focus();
  }

  private handleDocumentClick = (event: MouseEvent) => {
    if (!this._open) return;
    const path = event.composedPath();
    if (!path.includes(this)) {
      this.closeMenu();
    }
  };

  private escapeHtml(text: string): string {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

customElements.define('dev-dropdown', Dropdown);
