import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import type { BaseComponentProps, Booleanish } from '../props';

export interface SidebarShellProps extends BaseComponentProps {
  collapsed?: Booleanish;
  width?: string;
}

export interface SidebarEventMap extends ComponentEventMap {
  'dev-sidebar:toggle': CustomEvent<{ collapsed: boolean }>;
}

export class SidebarShell extends BaseComponent<SidebarEventMap> {
  // Collapsed flag and sidebar width token; collapsed overrides width to compact size.
  private _collapsed: boolean = false;
  private _width: string = '260px';

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'collapsed', 'width'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    if (name === 'collapsed') {
      this._collapsed = newValue !== null;
      this.render();
    }
    if (name === 'width' && newValue) {
      this._width = newValue;
      this.render();
    }
  }

  connectedCallback() {
    super.connectedCallback();
    this.render();
  }

  protected render(): void {
    const theme = colors[this._theme];
    // Re-render to sync layout grid, toggle label, and token-driven colors when state changes.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: grid;
          grid-template-columns: ${this._collapsed ? '64px' : this._width} 1fr;
          min-height: 100vh;
          background: var(--dev-sidebar-shell-bg, ${theme.background.primary});
          color: var(--dev-sidebar-shell-color, ${theme.text.primary});
          font-family: var(--dev-sidebar-shell-font-family, ${typography.fonts.serif});
        }

        nav {
          border-right: 1px solid ${theme.border.subtle};
          padding: var(--dev-sidebar-shell-padding, ${spacing[4]}) ${spacing[3]};
          display: grid;
          gap: var(--dev-sidebar-shell-gap, ${spacing[3]});
        }

        .toggle {
          background: transparent;
          border: none;
          color: var(--dev-sidebar-shell-color, ${theme.text.secondary});
          justify-self: ${this._collapsed ? 'center' : 'end'};
          cursor: pointer;
          padding: var(--dev-sidebar-shell-padding, ${spacing[2]});
          border-radius: var(--dev-sidebar-shell-radius, ${borderRadius.sm});
        }

        .toggle:focus-visible {
          outline: 2px solid ${theme.accent.primary};
          outline-offset: 2px;
        }

        .nav a {
          display: grid;
          gap: var(--dev-sidebar-shell-gap, ${spacing[2]});
        }

        ::slotted(a) {
          text-decoration: none;
          color: var(--dev-sidebar-shell-color, ${theme.text.secondary});
          padding: var(--dev-sidebar-shell-padding, ${spacing[2]}) ${spacing[3]};
          border-radius: var(--dev-sidebar-shell-radius, ${borderRadius.md});
          display: block;
        }

        ::slotted(a[data-active="true"]) {
          color: ${theme.accent.primary};
          background: var(--dev-sidebar-shell-bg, ${theme.background.secondary});
        }

        main {
          padding: var(--dev-sidebar-shell-padding, ${spacing[6]});
          background: var(--dev-sidebar-shell-bg, ${theme.background.secondary});
        }
      </style>
      <nav>
        <button class="toggle" type="button" aria-label="Toggle sidebar">${this._collapsed ? '&gt;' : '&lt;'}</button>
        <div class="nav">
          <slot name="nav"></slot>
        </div>
      </nav>
      <main>
        <slot></slot>.
      </main>
    `;

    const toggle = this._shadowRoot.querySelector('.toggle');
    toggle?.addEventListener('click', () => {
      this._collapsed = !this._collapsed;
      if (this._collapsed) {
        this.setAttribute('collapsed', '');
      } else {
        this.removeAttribute('collapsed');
      }
      this.emit('dev-sidebar:toggle', { collapsed: this._collapsed });
      this.render();
    });
  }
}

customElements.define('dev-sidebar', SidebarShell);
