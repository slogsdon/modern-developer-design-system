/**
 * Command Component
 * Command palette for keyboard-driven navigation and actions
 * - Search/filter functionality
 * - Keyboard navigation
 * - Grouped commands
 * - Icon and shortcut support
 */

import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, typography, spacing, borderRadius, getShadow } from '../../tokens';
import type { BaseComponentProps, Booleanish } from '../props';

export type CommandItem = {
  id: string;
  label: string;
  icon?: string;
  shortcut?: string;
  group?: string;
  disabled?: boolean;
  onSelect?: () => void;
};

export interface CommandProps extends BaseComponentProps {
  placeholder?: string;
  open?: Booleanish;
}

export interface CommandEventMap extends ComponentEventMap {
  'dev-command:select': CustomEvent<{ item: CommandItem }>;
}

export class Command extends BaseComponent<CommandEventMap> {
  private _open: boolean = false;
  private _placeholder: string = 'Type a command...';
  private _searchQuery: string = '';
  private _items: CommandItem[] = [];
  private _filteredItems: CommandItem[] = [];
  private _activeIndex: number = 0;
  private _ignoreOutsideClick: boolean = false;

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'open', 'placeholder'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'open':
        this._open = newValue !== null;
        if (this._open) {
          this._ignoreOutsideClick = true;
          requestAnimationFrame(() => {
            this._ignoreOutsideClick = false;
          });
        } else {
          this._ignoreOutsideClick = false;
        }
        this.render();
        if (this._open) {
          this.focusInput();
        }
        break;
      case 'placeholder':
        this._placeholder = newValue || 'Type a command...';
        this.render();
        break;
    }
  }

  connectedCallback() {
    this.collectItems();
    this._filteredItems = [...this._items];
    super.connectedCallback();
    document.addEventListener('keydown', this.handleGlobalKeyDown);
    document.addEventListener('click', this.handleClickOutside);
  }

  disconnectedCallback() {
    document.removeEventListener('keydown', this.handleGlobalKeyDown);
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

  get placeholder(): string {
    return this._placeholder;
  }

  set placeholder(value: string) {
    this.setAttribute('placeholder', value);
  }

  public addItem(item: CommandItem) {
    this._items.push(item);
    this.filterItems(this._searchQuery);
    this.render();
  }

  public clearItems() {
    this._items = [];
    this._filteredItems = [];
    this.render();
  }

  private collectItems() {
    // Collect items from slot children with data attributes
    this._items = [];
    const children = Array.from(this.querySelectorAll('[data-command-item]'));
    children.forEach(child => {
      const item: CommandItem = {
        id: child.getAttribute('data-id') || '',
        label: child.getAttribute('data-label') || child.textContent?.trim() || '',
        icon: child.getAttribute('data-icon') || undefined,
        shortcut: child.getAttribute('data-shortcut') || undefined,
        group: child.getAttribute('data-group') || undefined,
        disabled: child.hasAttribute('data-disabled'),
      };
      this._items.push(item);
    });
  }

  private filterItems(query: string) {
    if (!query) {
      this._filteredItems = [...this._items];
    } else {
      const lowerQuery = query.toLowerCase();
      this._filteredItems = this._items.filter(item =>
        item.label.toLowerCase().includes(lowerQuery) ||
        item.group?.toLowerCase().includes(lowerQuery)
      );
    }
    this._activeIndex = 0;
  }

  private handleGlobalKeyDown = (e: KeyboardEvent) => {
    // Cmd+K or Ctrl+K to toggle
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      this.open = !this.open;
    }
  };

  private handleClickOutside = (e: Event) => {
    if (!this._open || this._ignoreOutsideClick) return;
    if (!e.composedPath().includes(this)) {
      this.open = false;
    }
  };

  private handleInputChange = (e: Event) => {
    const input = e.target as HTMLInputElement;
    this._searchQuery = input.value;
    this.filterItems(this._searchQuery);
    this.render();
  };

  private handleItemClick = (item: CommandItem) => {
    if (item.disabled) return;

    this.open = false;
    this._searchQuery = '';

    this.emit('dev-command:select', { item });

    if (item.onSelect) {
      item.onSelect();
    }
  };

  private handleKeyDown = (e: KeyboardEvent) => {
    switch (e.key) {
      case 'Escape':
        e.preventDefault();
        this.open = false;
        break;
      case 'ArrowDown':
        e.preventDefault();
        this._activeIndex = Math.min(this._activeIndex + 1, this._filteredItems.length - 1);
        this.render();
        this.scrollToActiveItem();
        break;
      case 'ArrowUp':
        e.preventDefault();
        this._activeIndex = Math.max(this._activeIndex - 1, 0);
        this.render();
        this.scrollToActiveItem();
        break;
      case 'Enter':
        e.preventDefault();
        if (this._filteredItems[this._activeIndex]) {
          this.handleItemClick(this._filteredItems[this._activeIndex]);
        }
        break;
    }
  };

  private scrollToActiveItem() {
    const list = this._shadowRoot.querySelector('.command-list');
    const activeItem = this._shadowRoot.querySelector('.command-item.active');

    if (list && activeItem) {
      const listRect = list.getBoundingClientRect();
      const itemRect = activeItem.getBoundingClientRect();

      if (itemRect.bottom > listRect.bottom) {
        activeItem.scrollIntoView({ block: 'nearest' });
      } else if (itemRect.top < listRect.top) {
        activeItem.scrollIntoView({ block: 'nearest' });
      }
    }
  }

  private focusInput() {
    requestAnimationFrame(() => {
      const input = this._shadowRoot.querySelector('.command-input') as HTMLInputElement;
      if (input) {
        input.focus();
      }
    });
  }

  protected render(): void {
    const theme = colors[this._theme];

    // Group items
    const groups = new Map<string, CommandItem[]>();
    this._filteredItems.forEach(item => {
      const groupName = item.group || 'Commands';
      if (!groups.has(groupName)) {
        groups.set(groupName, []);
      }
      groups.get(groupName)!.push(item);
    });

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: ${this._open ? 'block' : 'none'};
        }

        .command-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 999;
          animation: fadeIn 0.2s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .command-palette {
          position: fixed;
          top: 20%;
          left: 50%;
          transform: translateX(-50%);
          width: min(90vw, 600px);
          max-height: 60vh;
          background: var(--dev-command-bg, ${theme.background.elevated});
          border: 1px solid var(--dev-command-border-color, ${theme.border.default});
          border-radius: var(--dev-command-radius, ${borderRadius.md});
          box-shadow: var(--dev-command-shadow, ${getShadow(this._theme, 'subtle')});
          z-index: 1000;
          display: flex;
          flex-direction: column;
          animation: slideIn 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
          }
        }

        .command-input {
          width: 100%;
          padding: var(--dev-command-padding, ${spacing[4]}) ${spacing[5]};
          border: none;
          border-bottom: 1px solid ${theme.border.default};
          background: transparent;
          font-family: var(--dev-command-font-family, ${typography.fonts.serif});
          font-size: var(--dev-command-font-size, ${typography.sizes.lg});
          color: var(--dev-command-color, ${theme.text.primary});
          outline: none;
        }

        .command-input::placeholder {
          color: var(--dev-command-color, ${theme.text.secondary});
        }

        .command-list {
          overflow-y: auto;
          max-height: 400px;
        }

        .command-group {
          padding: var(--dev-command-padding, ${spacing[3]}) 0;
        }

        .command-group:not(:last-child) {
          border-bottom: 1px solid ${theme.border.default};
        }

        .command-group-title {
          padding: 0 ${spacing[5]} ${spacing[2]};
          font-family: var(--dev-command-font-family, ${typography.fonts.serif});
          font-size: var(--dev-command-font-size, ${typography.sizes.xs});
          font-weight: var(--dev-command-font-weight, ${typography.weights.semibold});
          color: var(--dev-command-color, ${theme.text.secondary});
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .command-item {
          display: flex;
          align-items: center;
          gap: var(--dev-command-gap, ${spacing[3]});
          padding: var(--dev-command-padding, ${spacing[2]}) ${spacing[5]};
          font-family: var(--dev-command-font-family, ${typography.fonts.serif});
          font-size: var(--dev-command-font-size, ${typography.sizes.base});
          color: var(--dev-command-color, ${theme.text.primary});
          cursor: pointer;
          transition: background 0.15s ease;
        }

        .command-item:hover:not(.disabled) {
          background: var(--dev-command-bg, ${theme.background.primary});
        }

        .command-item.active {
          background: ${theme.accent.primary}15;
        }

        .command-item.disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .command-icon {
          flex-shrink: 0;
          font-size: var(--dev-command-font-size, ${typography.sizes.lg});
        }

        .command-label {
          flex: 1;
        }

        .command-shortcut {
          display: flex;
          gap: var(--dev-command-gap, ${spacing[1]});
          font-family: var(--dev-command-font-family, ${typography.fonts.mono});
          font-size: var(--dev-command-font-size, ${typography.sizes.xs});
          color: var(--dev-command-color, ${theme.text.secondary});
        }

        .command-key {
          padding: var(--dev-command-padding, ${spacing[1]}) ${spacing[2]};
          background: var(--dev-command-bg, ${theme.background.primary});
          border: 1px solid var(--dev-command-border-color, ${theme.border.default});
          border-radius: var(--dev-command-radius, ${borderRadius.sm});
        }

        .command-empty {
          padding: var(--dev-command-padding, ${spacing[8]}) ${spacing[5]};
          text-align: center;
          color: var(--dev-command-color, ${theme.text.secondary});
          font-family: var(--dev-command-font-family, ${typography.fonts.serif});
          font-size: var(--dev-command-font-size, ${typography.sizes.sm});
        }

        /* Custom scrollbar */
        .command-list::-webkit-scrollbar {
          width: 12px;
        }

        .command-list::-webkit-scrollbar-track {
          background: var(--dev-command-bg, ${theme.background.elevated});
        }

        .command-list::-webkit-scrollbar-thumb {
          background: ${theme.border.default};
          border-radius: var(--dev-command-radius, ${borderRadius.sm});
        }

        .command-list::-webkit-scrollbar-thumb:hover {
          background: ${theme.text.secondary};
        }
      </style>
      <div class="command-backdrop"></div>
      <div class="command-palette" role="dialog" aria-modal="true">
        <input
          type="text"
          class="command-input"
          placeholder="${this._placeholder}"
          value="${this._searchQuery}"
          aria-label="Command search"
        />
        <div class="command-list" role="listbox">
          ${this._filteredItems.length === 0 ? `
            <div class="command-empty">No commands found</div>
          ` : Array.from(groups.entries()).map(([groupName, items]) => `
            <div class="command-group">
              <div class="command-group-title">${groupName}</div>
              ${items.map((item) => {
                const globalIndex = this._filteredItems.indexOf(item);
                const isActive = globalIndex === this._activeIndex;
                return `
                  <div
                    class="command-item${isActive ? ' active' : ''}${item.disabled ? ' disabled' : ''}"
                    role="option"
                    aria-selected="${isActive}"
                    data-id="${item.id}"
                  >
                    ${item.icon ? `<span class="command-icon">${item.icon}</span>` : ''}
                    <span class="command-label">${item.label}</span>
                    ${item.shortcut ? `
                      <span class="command-shortcut">
                        ${item.shortcut.split('+').map(key => `<span class="command-key">${key}</span>`).join('')}
                      </span>
                    ` : ''}
                  </div>
                `;
              }).join('')}
            </div>
          `).join('')}
        </div>
      </div>
    `;

    // Attach event listeners
    const input = this._shadowRoot.querySelector('.command-input') as HTMLInputElement;
    if (input) {
      input.addEventListener('input', this.handleInputChange);
      input.addEventListener('keydown', this.handleKeyDown);
    }

    const items = this._shadowRoot.querySelectorAll('.command-item:not(.disabled)');
    items.forEach((item) => {
      item.addEventListener('click', () => {
        const id = (item as HTMLElement).dataset.id;
        const commandItem = this._items.find(i => i.id === id);
        if (commandItem) {
          this.handleItemClick(commandItem);
        }
      });
    });

    const backdrop = this._shadowRoot.querySelector('.command-backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', () => {
        this.open = false;
      });
    }
  }
}

customElements.define('dev-command', Command);
