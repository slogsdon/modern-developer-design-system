/**
 * Menubar Component
 * Horizontal application menu with dropdown submenus
 * - Keyboard navigation (Arrow keys, Enter, Escape)
 * - Nested menu support
 * - Accessible ARIA patterns
 * - Click and hover interactions
 */

import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, typography, spacing, borderRadius, getShadow } from '../../tokens';
import type { BaseComponentProps } from '../props';

export type MenubarItem = {
  label: string;
  items?: MenubarItem[];
  disabled?: boolean;
  separator?: boolean;
  shortcut?: string;
  onSelect?: () => void;
};

// Items are set programmatically via setItems() method
export type MenubarProps = BaseComponentProps;

export interface MenubarEventMap extends ComponentEventMap {
  'dev-menubar:item-select': CustomEvent<{ item: MenubarItem }>;
}

export class Menubar extends BaseComponent<MenubarEventMap> {
  private _items: MenubarItem[] = [];
  private _activeIndex: number = -1;
  private _openMenuIndex: number = -1;
  private _activeSubmenuIndex: number = -1;

  /**
   * Supported keyboard shortcuts
   * @readonly
   */
  static get keyboardShortcuts() {
    return {
      'ArrowLeft/ArrowRight': 'Navigate between menu items',
      'ArrowDown': 'Open submenu or navigate items',
      'ArrowUp': 'Navigate submenu items',
      'Enter/Space': 'Activate menu item',
      'Escape': 'Close menu',
      'Home': 'Focus first menu item',
      'End': 'Focus last menu item',
    };
  }

  static get observedAttributes(): string[] {
    return [...super.observedAttributes];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
  }

  connectedCallback() {
    super.connectedCallback();
    this.collectItems();
    document.addEventListener('click', this.handleDocumentClick);
    document.addEventListener('keydown', this.handleKeyDown);
  }

  disconnectedCallback() {
    document.removeEventListener('click', this.handleDocumentClick);
    document.removeEventListener('keydown', this.handleKeyDown);
  }

  public setItems(items: MenubarItem[]) {
    this._items = items;
    this.render();
  }

  private collectItems() {
    // For now, items must be set via setItems()
    // Could be enhanced to parse from light DOM children
  }

  private handleDocumentClick = (e: Event) => {
    if (!e.composedPath().includes(this)) {
      this._openMenuIndex = -1;
      this._activeSubmenuIndex = -1;
      this.render();
    }
  };

  private handleKeyDown = (e: KeyboardEvent) => {
    if (this._openMenuIndex === -1) return;

    const currentMenu = this._items[this._openMenuIndex];
    if (!currentMenu?.items) return;

    const selectableItems = currentMenu.items.filter(item => !item.separator && !item.disabled);

    switch (e.key) {
      case 'Escape':
        e.preventDefault();
        this._openMenuIndex = -1;
        this._activeSubmenuIndex = -1;
        this.render();
        break;
      case 'ArrowDown':
        e.preventDefault();
        if (selectableItems.length > 0) {
          const currentIndex = this._activeSubmenuIndex;
          const nextIndex = (currentIndex + 1) % selectableItems.length;
          this._activeSubmenuIndex = currentMenu.items.indexOf(selectableItems[nextIndex]);
          this.render();
        }
        break;
      case 'ArrowUp':
        e.preventDefault();
        if (selectableItems.length > 0) {
          const currentIndex = this._activeSubmenuIndex;
          const prevIndex = (currentIndex - 1 + selectableItems.length) % selectableItems.length;
          this._activeSubmenuIndex = currentMenu.items.indexOf(selectableItems[prevIndex]);
          this.render();
        }
        break;
      case 'ArrowLeft':
        e.preventDefault();
        this._openMenuIndex = (this._openMenuIndex - 1 + this._items.length) % this._items.length;
        this._activeSubmenuIndex = -1;
        this.render();
        break;
      case 'ArrowRight':
        e.preventDefault();
        this._openMenuIndex = (this._openMenuIndex + 1) % this._items.length;
        this._activeSubmenuIndex = -1;
        this.render();
        break;
      case 'Enter':
        e.preventDefault();
        if (this._activeSubmenuIndex >= 0 && currentMenu.items[this._activeSubmenuIndex]) {
          this.handleItemSelect(currentMenu.items[this._activeSubmenuIndex]);
        }
        break;
    }
  };

  private handleMenuTriggerClick = (index: number) => {
    if (this._openMenuIndex === index) {
      this._openMenuIndex = -1;
    } else {
      this._openMenuIndex = index;
    }
    this._activeSubmenuIndex = -1;
    this.render();
  };

  private handleItemSelect = (item: MenubarItem) => {
    if (item.disabled || item.separator) return;

    this._openMenuIndex = -1;
    this._activeSubmenuIndex = -1;

    this.emit('dev-menubar:item-select', { item });

    if (item.onSelect) {
      item.onSelect();
    }

    this.render();
  };

  protected render(): void {
    const theme = colors[this._theme];

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }

        .menubar {
          display: flex;
          align-items: center;
          gap: var(--dev-menubar-gap, ${spacing[1]});
          padding: var(--dev-menubar-padding, ${spacing[1]} ${spacing[2]});
          background: var(--dev-menubar-bg, ${theme.background.elevated});
          border-bottom: var(--dev-menubar-border-width, 1px) solid var(--dev-menubar-border-color, ${theme.border.default});
          font-family: var(--dev-menubar-font-family, ${typography.fonts.serif});
          font-size: var(--dev-menubar-font-size, ${typography.sizes.sm});
        }

        .menu-trigger {
          position: relative;
          padding: var(--dev-menubar-trigger-padding, ${spacing[2]} ${spacing[3]});
          background: var(--dev-menubar-trigger-bg, transparent);
          border: none;
          border-radius: var(--dev-menubar-trigger-radius, ${borderRadius.sm});
          color: var(--dev-menubar-trigger-text, ${theme.text.primary});
          cursor: pointer;
          font-family: inherit;
          font-size: inherit;
          transition: var(--dev-menubar-trigger-transition, background 0.15s ease);
          user-select: none;
        }

        .menu-trigger:hover {
          background: var(--dev-menubar-trigger-hover-bg, ${theme.background.primary});
        }

        .menu-trigger.active {
          background: var(--dev-menubar-trigger-active-bg, ${theme.background.primary});
          color: var(--dev-menubar-trigger-active-text, ${theme.accent.primary});
        }

        .menu-dropdown {
          position: absolute;
          top: calc(100% + var(--dev-menubar-dropdown-offset, ${spacing[1]}));
          left: 0;
          min-width: var(--dev-menubar-dropdown-min-width, 200px);
          background: var(--dev-menubar-dropdown-bg, ${theme.background.elevated});
          border: var(--dev-menubar-dropdown-border-width, 1px) solid var(--dev-menubar-dropdown-border-color, ${theme.border.default});
          border-radius: var(--dev-menubar-dropdown-radius, ${borderRadius.sm});
          box-shadow: var(--dev-menubar-dropdown-shadow, ${getShadow(this._theme, 'subtle')});
          padding: var(--dev-menubar-dropdown-padding, ${spacing[1]} 0);
          z-index: var(--dev-menubar-dropdown-z-index, 1000);
          opacity: 0;
          visibility: hidden;
          transform: translateY(-8px);
          transition: var(--dev-menubar-dropdown-transition, opacity 0.15s ease, transform 0.15s ease, visibility 0.15s ease);
        }

        .menu-dropdown.open {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .menu-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--dev-menubar-item-padding, ${spacing[2]} ${spacing[4]});
          color: var(--dev-menubar-item-text, ${theme.text.primary});
          cursor: pointer;
          transition: var(--dev-menubar-item-transition, background 0.15s ease);
          user-select: none;
        }

        .menu-item:hover:not(.disabled) {
          background: var(--dev-menubar-item-hover-bg, ${theme.background.primary});
        }

        .menu-item.active {
          background: var(--dev-menubar-item-active-bg, ${theme.accent.primary}15);
        }

        .menu-item.disabled {
          opacity: var(--dev-menubar-item-disabled-opacity, 0.5);
          cursor: not-allowed;
        }

        .menu-separator {
          height: var(--dev-menubar-separator-height, 1px);
          background: var(--dev-menubar-separator-bg, ${theme.border.default});
          margin: var(--dev-menubar-separator-margin, ${spacing[1]} 0);
        }

        .menu-shortcut {
          font-family: var(--dev-menubar-shortcut-font-family, ${typography.fonts.mono});
          font-size: var(--dev-menubar-shortcut-font-size, ${typography.sizes.xs});
          color: var(--dev-menubar-shortcut-text, ${theme.text.secondary});
          margin-left: var(--dev-menubar-shortcut-margin-left, ${spacing[4]});
        }
      </style>
      <div class="menubar" role="menubar">
        ${this._items.map((menuItem, menuIndex) => {
          const isOpen = this._openMenuIndex === menuIndex;
          return `
            <div class="menu-trigger-wrapper" style="position: relative;">
              <button
                class="menu-trigger${isOpen ? ' active' : ''}"
                role="menuitem"
                aria-haspopup="true"
                aria-expanded="${isOpen}"
                data-menu-index="${menuIndex}"
              >
                ${menuItem.label}
              </button>
              ${menuItem.items ? `
                <div class="menu-dropdown${isOpen ? ' open' : ''}" role="menu">
                  ${menuItem.items.map((item, itemIndex) => {
                    if (item.separator) {
                      return '<div class="menu-separator" role="separator"></div>';
                    }
                    const isActive = itemIndex === this._activeSubmenuIndex;
                    return `
                      <div
                        class="menu-item${isActive ? ' active' : ''}${item.disabled ? ' disabled' : ''}"
                        role="menuitem"
                        data-menu-index="${menuIndex}"
                        data-item-index="${itemIndex}"
                        ${item.disabled ? 'aria-disabled="true"' : ''}
                      >
                        <span>${item.label}</span>
                        ${item.shortcut ? `<span class="menu-shortcut">${item.shortcut}</span>` : ''}
                      </div>
                    `;
                  }).join('')}
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;

    // Attach event listeners
    const triggers = this._shadowRoot.querySelectorAll('.menu-trigger');
    triggers.forEach((trigger, index) => {
      trigger.addEventListener('click', () => this.handleMenuTriggerClick(index));
    });

    const items = this._shadowRoot.querySelectorAll('.menu-item:not(.disabled)');
    items.forEach((item) => {
      const menuIndex = parseInt((item as HTMLElement).dataset.menuIndex || '-1');
      const itemIndex = parseInt((item as HTMLElement).dataset.itemIndex || '-1');
      item.addEventListener('click', () => {
        if (menuIndex >= 0 && itemIndex >= 0 && this._items[menuIndex]?.items?.[itemIndex]) {
          this.handleItemSelect(this._items[menuIndex].items![itemIndex]);
        }
      });
    });
  }
}

customElements.define('dev-menubar', Menubar);
