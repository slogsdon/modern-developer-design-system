/**
 * Context Menu Component
 * Right-click menu with customizable items
 * - Opens on right-click/long-press
 * - Keyboard navigation
 * - Separators and disabled items
 * - Nested submenus support
 */

import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, typography, spacing, borderRadius, getShadow } from '../../tokens';
import type { BaseComponentProps, Booleanish } from '../props';

export type ContextMenuItem = {
  label: string;
  icon?: string;
  disabled?: boolean;
  separator?: boolean;
  shortcut?: string;
  onSelect?: () => void;
};

export interface ContextMenuProps extends BaseComponentProps {
  open?: Booleanish;
}

export interface ContextMenuEventMap extends ComponentEventMap {
  'dev-context-menu:item-select': CustomEvent<{ item: ContextMenuItem }>;
}

export class ContextMenu extends BaseComponent<ContextMenuEventMap> {
  private _open: boolean = false;
  private _items: ContextMenuItem[] = [];
  private _activeIndex: number = -1;
  private _position: { x: number; y: number } = { x: 0, y: 0 };
  private triggerElement: HTMLElement | null = null;

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'open'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    if (name === 'open') {
      this._open = newValue !== null;
      this.render();
    }
  }

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('click', this.handleDocumentClick);
    document.addEventListener('keydown', this.handleEscape);
  }

  disconnectedCallback() {
    document.removeEventListener('click', this.handleDocumentClick);
    document.removeEventListener('keydown', this.handleEscape);
    if (this.triggerElement) {
      this.triggerElement.removeEventListener('contextmenu', this.handleContextMenu);
    }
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

  public setTrigger(element: HTMLElement) {
    if (this.triggerElement) {
      this.triggerElement.removeEventListener('contextmenu', this.handleContextMenu);
    }

    this.triggerElement = element;
    this.triggerElement.addEventListener('contextmenu', this.handleContextMenu);
  }

  public addItem(item: ContextMenuItem) {
    this._items.push(item);
    this.render();
  }

  public clearItems() {
    this._items = [];
    this.render();
  }

  public setItems(items: ContextMenuItem[]) {
    this._items = items;
    this.render();
  }

  private handleContextMenu = (e: MouseEvent) => {
    e.preventDefault();
    this._position = { x: e.clientX, y: e.clientY };
    this.open = true;
  };

  private handleDocumentClick = (e: Event) => {
    if (this._open && !e.composedPath().includes(this)) {
      this.open = false;
    }
  };

  private handleEscape = (e: KeyboardEvent) => {
    if (this._open && e.key === 'Escape') {
      e.preventDefault();
      this.open = false;
    }
  };

  private handleItemClick = (item: ContextMenuItem) => {
    if (item.disabled || item.separator) return;

    this.open = false;

    this.emit('dev-context-menu:item-select', { item });

    if (item.onSelect) {
      item.onSelect();
    }
  };

  private handleKeyDown = (e: KeyboardEvent) => {
    const selectableItems = this._items.filter(item => !item.separator && !item.disabled);

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        if (selectableItems.length > 0) {
          const currentSelectableIndex = selectableItems.findIndex((_, i) =>
            this._items.indexOf(selectableItems[i]) === this._activeIndex
          );
          const nextIndex = (currentSelectableIndex + 1) % selectableItems.length;
          this._activeIndex = this._items.indexOf(selectableItems[nextIndex]);
          this.render();
        }
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (selectableItems.length > 0) {
          const currentSelectableIndex = selectableItems.findIndex((_, i) =>
            this._items.indexOf(selectableItems[i]) === this._activeIndex
          );
          const prevIndex = (currentSelectableIndex - 1 + selectableItems.length) % selectableItems.length;
          this._activeIndex = this._items.indexOf(selectableItems[prevIndex]);
          this.render();
        }
        break;
      case 'Enter':
        e.preventDefault();
        if (this._activeIndex >= 0 && this._items[this._activeIndex]) {
          this.handleItemClick(this._items[this._activeIndex]);
        }
        break;
    }
  };

  protected render(): void {
    const theme = colors[this._theme];

    // Adjust position to keep menu on screen
    const adjustPosition = () => {
      const menu = this._shadowRoot.querySelector('.context-menu') as HTMLElement;
      if (!menu) return;

      const rect = menu.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      let { x, y } = this._position;

      if (x + rect.width > viewportWidth) {
        x = viewportWidth - rect.width - 8;
      }
      if (y + rect.height > viewportHeight) {
        y = viewportHeight - rect.height - 8;
      }

      menu.style.left = `${x}px`;
      menu.style.top = `${y}px`;
    };

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: ${this._open ? 'block' : 'none'};
        }

        .context-menu {
          position: fixed;
          background: var(--dev-context-menu-bg, ${theme.background.elevated});
          border: 1px solid var(--dev-context-menu-border-color, ${theme.border.default});
          border-radius: var(--dev-context-menu-radius, ${borderRadius.sm});
          box-shadow: var(--dev-context-menu-shadow, ${getShadow(this._theme, 'subtle')});
          min-width: 200px;
          z-index: 1000;
          padding: var(--dev-context-menu-padding, ${spacing[1]}) 0;
          opacity: ${this._open ? '1' : '0'};
          transform: ${this._open ? 'scale(1)' : 'scale(0.95)'};
          transform-origin: top left;
          transition: opacity 0.15s ease, transform 0.15s ease;
        }

        .context-menu-item {
          display: flex;
          align-items: center;
          gap: var(--dev-context-menu-gap, ${spacing[3]});
          padding: var(--dev-context-menu-padding, ${spacing[2]}) ${spacing[4]};
          font-family: var(--dev-context-menu-font-family, ${typography.fonts.serif});
          font-size: var(--dev-context-menu-font-size, ${typography.sizes.sm});
          color: var(--dev-context-menu-color, ${theme.text.primary});
          cursor: pointer;
          transition: background 0.15s ease;
          user-select: none;
        }

        .context-menu-item:hover:not(.disabled) {
          background: var(--dev-context-menu-bg, ${theme.background.primary});
        }

        .context-menu-item.active {
          background: ${theme.accent.primary}15;
        }

        .context-menu-item.disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .context-menu-separator {
          height: 1px;
          background: ${theme.border.default};
          margin: ${spacing[1]} 0;
        }

        .context-menu-icon {
          flex-shrink: 0;
          font-size: var(--dev-context-menu-font-size, ${typography.sizes.base});
        }

        .context-menu-label {
          flex: 1;
        }

        .context-menu-shortcut {
          font-family: var(--dev-context-menu-font-family, ${typography.fonts.mono});
          font-size: var(--dev-context-menu-font-size, ${typography.sizes.xs});
          color: var(--dev-context-menu-color, ${theme.text.secondary});
        }
      </style>
      <div
        class="context-menu"
        role="menu"
        tabindex="-1"
        style="left: ${this._position.x}px; top: ${this._position.y}px;"
      >
        ${this._items.map((item, index) => {
          if (item.separator) {
            return '<div class="context-menu-separator" role="separator"></div>';
          }

          const isActive = index === this._activeIndex;
          return `
            <div
              class="context-menu-item${isActive ? ' active' : ''}${item.disabled ? ' disabled' : ''}"
              role="menuitem"
              data-index="${index}"
              ${item.disabled ? 'aria-disabled="true"' : ''}
            >
              ${item.icon ? `<span class="context-menu-icon">${item.icon}</span>` : ''}
              <span class="context-menu-label">${item.label}</span>
              ${item.shortcut ? `<span class="context-menu-shortcut">${item.shortcut}</span>` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;

    // Attach event listeners
    const items = this._shadowRoot.querySelectorAll('.context-menu-item:not(.disabled)');
    items.forEach((item) => {
      item.addEventListener('click', () => {
        const index = parseInt((item as HTMLElement).dataset.index || '-1');
        if (index >= 0 && this._items[index]) {
          this.handleItemClick(this._items[index]);
        }
      });
    });

    const menu = this._shadowRoot.querySelector('.context-menu');
    if (menu) {
      menu.addEventListener('keydown', (e) => this.handleKeyDown(e as KeyboardEvent));
      requestAnimationFrame(() => adjustPosition());
    }

    // Focus menu for keyboard navigation
    if (this._open) {
      requestAnimationFrame(() => {
        const menuEl = this._shadowRoot.querySelector('.context-menu') as HTMLElement;
        if (menuEl) {
          menuEl.focus();
        }
      });
    }
  }
}

customElements.define('dev-context-menu', ContextMenu);
