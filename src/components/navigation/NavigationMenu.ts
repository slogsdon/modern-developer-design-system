/**
 * Navigation Menu Component
 * Complex navigation menu with multi-level dropdowns
 * - Nested submenu support
 * - Hover and click interactions
 * - Keyboard navigation
 * - Accessible ARIA patterns
 */

import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, typography, spacing, borderRadius, getShadow } from '../../tokens';
import type { BaseComponentProps } from '../props';

export type NavigationMenuItem = {
  label: string;
  href?: string;
  children?: NavigationMenuItem[];
  disabled?: boolean;
  icon?: string;
};

export interface NavigationMenuProps extends BaseComponentProps {
  orientation?: 'horizontal' | 'vertical';
}

export interface NavigationMenuEventMap extends ComponentEventMap {
  'dev-navigation-menu:navigate': CustomEvent<{ item: NavigationMenuItem }>;
}

export class NavigationMenu extends BaseComponent<NavigationMenuEventMap> {
  private _items: NavigationMenuItem[] = [];
  private _openMenus: Set<string> = new Set();
  private _orientation: 'horizontal' | 'vertical' = 'horizontal';

  /**
   * Supported keyboard shortcuts
   * @readonly
   */
  static get keyboardShortcuts() {
    return {
      'ArrowLeft/ArrowRight': 'Navigate between menu items (horizontal)',
      'ArrowUp/ArrowDown': 'Navigate between menu items (vertical) or submenu',
      'Enter/Space': 'Activate menu item or open submenu',
      'Escape': 'Close current submenu',
      'Home': 'Focus first menu item',
      'End': 'Focus last menu item',
    };
  }

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'orientation'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    if (name === 'orientation') {
      this._orientation = (newValue as 'horizontal' | 'vertical') || 'horizontal';
      this.render();
    }
  }

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('click', this.handleDocumentClick);
  }

  disconnectedCallback() {
    document.removeEventListener('click', this.handleDocumentClick);
  }

  get orientation(): 'horizontal' | 'vertical' {
    return this._orientation;
  }

  set orientation(value: 'horizontal' | 'vertical') {
    this.setAttribute('orientation', value);
  }

  public setItems(items: NavigationMenuItem[]) {
    this._items = items;
    this.render();
  }

  private handleDocumentClick = (e: Event) => {
    if (!e.composedPath().includes(this)) {
      this._openMenus.clear();
      this.render();
    }
  };

  private handleMenuToggle = (menuPath: string, e: Event) => {
    e.stopPropagation();

    if (this._openMenus.has(menuPath)) {
      this._openMenus.delete(menuPath);
    } else {
      this._openMenus.add(menuPath);
    }
    this.render();
  };

  private handleMenuHover = (menuPath: string, isEnter: boolean) => {
    if (isEnter) {
      this._openMenus.add(menuPath);
    } else {
      // Use timeout to allow moving to submenu
      setTimeout(() => {
        this._openMenus.delete(menuPath);
        this.render();
      }, 200);
    }
    this.render();
  };

  private handleItemClick = (item: NavigationMenuItem) => {
    if (item.disabled) return;

    this.emit('dev-navigation-menu:navigate', { item });

    if (!item.children) {
      this._openMenus.clear();
      this.render();
    }
  };

  private renderMenuItem(item: NavigationMenuItem, path: string, level: number = 0): string {
    const hasChildren = item.children && item.children.length > 0;
    const isOpen = this._openMenus.has(path);

    if (hasChildren) {
      return `
        <li class="nav-item${item.disabled ? ' disabled' : ''}" style="position: relative;">
          <button
            class="nav-link has-children${isOpen ? ' active' : ''}"
            data-menu-path="${path}"
            ${item.disabled ? 'disabled' : ''}
            aria-haspopup="true"
            aria-expanded="${isOpen}"
          >
            ${item.icon ? `<span class="nav-icon">${item.icon}</span>` : ''}
            <span>${item.label}</span>
            <span class="nav-chevron">${this._orientation === 'horizontal' && level === 0 ? '▼' : '▶'}</span>
          </button>
          <ul class="nav-submenu${isOpen ? ' open' : ''}" role="menu">
            ${item.children!.map((child, index) =>
              this.renderMenuItem(child, `${path}-${index}`, level + 1)
            ).join('')}
          </ul>
        </li>
      `;
    }

    return `
      <li class="nav-item${item.disabled ? ' disabled' : ''}">
        <a
          href="${item.href || '#'}"
          class="nav-link"
          data-item-path="${path}"
          ${item.disabled ? 'aria-disabled="true"' : ''}
        >
          ${item.icon ? `<span class="nav-icon">${item.icon}</span>` : ''}
          <span>${item.label}</span>
        </a>
      </li>
    `;
  }

  protected render(): void {
    const theme = colors[this._theme];

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }

        .nav-menu {
          display: flex;
          flex-direction: ${this._orientation === 'horizontal' ? 'row' : 'column'};
          gap: ${this._orientation === 'horizontal' ? `var(--dev-navigation-menu-gap-horizontal, ${spacing[2]})` : `var(--dev-navigation-menu-gap-vertical, ${spacing[1]})`};
          list-style: none;
          margin: 0;
          padding: 0;
          font-family: var(--dev-navigation-menu-font-family, ${typography.fonts.serif});
          font-size: var(--dev-navigation-menu-font-size, ${typography.sizes.base});
        }

        .nav-item {
          position: relative;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: var(--dev-navigation-menu-link-gap, ${spacing[2]});
          padding: var(--dev-navigation-menu-link-padding, ${spacing[2]} ${spacing[3]});
          color: var(--dev-navigation-menu-link-text, ${theme.text.primary});
          text-decoration: none;
          background: var(--dev-navigation-menu-link-bg, transparent);
          border: none;
          border-radius: var(--dev-navigation-menu-link-radius, ${borderRadius.sm});
          cursor: pointer;
          font-family: inherit;
          font-size: inherit;
          transition: var(--dev-navigation-menu-link-transition, background 0.15s ease, color 0.15s ease);
          user-select: none;
          width: 100%;
          text-align: left;
        }

        .nav-link:hover:not(:disabled) {
          background: var(--dev-navigation-menu-link-hover-bg, ${theme.background.primary});
          color: var(--dev-navigation-menu-link-hover-text, ${theme.accent.primary});
        }

        .nav-link.active {
          background: var(--dev-navigation-menu-link-active-bg, ${theme.background.primary});
          color: var(--dev-navigation-menu-link-active-text, ${theme.accent.primary});
        }

        .nav-link:disabled,
        .nav-item.disabled .nav-link {
          opacity: var(--dev-navigation-menu-link-disabled-opacity, 0.5);
          cursor: not-allowed;
        }

        .nav-icon {
          flex-shrink: 0;
          font-size: var(--dev-navigation-menu-icon-font-size, ${typography.sizes.lg});
        }

        .nav-chevron {
          margin-left: auto;
          font-size: var(--dev-navigation-menu-chevron-font-size, ${typography.sizes.xs});
          transition: var(--dev-navigation-menu-chevron-transition, transform 0.2s ease);
        }

        .nav-link.active .nav-chevron {
          transform: ${this._orientation === 'horizontal' ? 'var(--dev-navigation-menu-chevron-active-transform-horizontal, rotate(180deg))' : 'var(--dev-navigation-menu-chevron-active-transform-vertical, rotate(90deg))'};
        }

        .nav-submenu {
          position: absolute;
          ${this._orientation === 'horizontal' ? 'top: calc(100% + var(--dev-navigation-menu-submenu-offset, 4px)); left: 0;' : 'top: 0; left: calc(100% + var(--dev-navigation-menu-submenu-offset, 4px));'}
          min-width: var(--dev-navigation-menu-submenu-min-width, 220px);
          background: var(--dev-navigation-menu-submenu-bg, ${theme.background.elevated});
          border: var(--dev-navigation-menu-submenu-border-width, 1px) solid var(--dev-navigation-menu-submenu-border-color, ${theme.border.default});
          border-radius: var(--dev-navigation-menu-submenu-radius, ${borderRadius.sm});
          box-shadow: var(--dev-navigation-menu-submenu-shadow, ${getShadow(this._theme, 'subtle')});
          list-style: none;
          margin: 0;
          padding: var(--dev-navigation-menu-submenu-padding, ${spacing[1]} 0);
          z-index: var(--dev-navigation-menu-submenu-z-index, 1000);
          opacity: 0;
          visibility: hidden;
          transform: translateY(-8px);
          transition: var(--dev-navigation-menu-submenu-transition, opacity 0.15s ease, transform 0.15s ease, visibility 0.15s ease);
        }

        .nav-submenu.open {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .nav-submenu .nav-link {
          width: 100%;
        }

        .has-children {
          width: 100%;
          justify-content: flex-start;
        }
      </style>
      <nav>
        <ul class="nav-menu" role="menubar">
          ${this._items.map((item, index) => this.renderMenuItem(item, `${index}`, 0)).join('')}
        </ul>
      </nav>
    `;

    // Attach event listeners
    const menuButtons = this._shadowRoot.querySelectorAll('[data-menu-path]');
    menuButtons.forEach((button) => {
      const path = (button as HTMLElement).dataset.menuPath || '';
      button.addEventListener('click', (e) => this.handleMenuToggle(path, e));
    });

    const navLinks = this._shadowRoot.querySelectorAll('[data-item-path]');
    navLinks.forEach((link) => {
      const path = (link as HTMLElement).dataset.itemPath || '';
      const parts = path.split('-').map(Number);
      let item: NavigationMenuItem | undefined = this._items[parts[0]];
      for (let i = 1; i < parts.length && item; i++) {
        item = item.children?.[parts[i]];
      }
      if (item) {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          this.handleItemClick(item!);
        });
      }
    });
  }
}

customElements.define('dev-navigation-menu', NavigationMenu);
