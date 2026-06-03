import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, spacing } from '../../tokens';
import { createFocusTrap, onClickOutside, reducedMotionStyles } from '../../utils';

export type DrawerSide = 'left' | 'right' | 'top' | 'bottom';

export interface DrawerEventMap extends ComponentEventMap {
  'dev-drawer:close': CustomEvent<{ reason: 'backdrop' | 'escape' | 'programmatic' }>;
}

/**
 * Drawer Component
 * A slide-out panel that appears from an edge of the screen.
 *
 * @element dev-drawer
 *
 * @fires {CustomEvent<{ reason: 'backdrop' | 'escape' | 'programmatic' }>} dev-drawer:close - Emitted when the drawer is closed.
 *
 * @attr {boolean} [open=false] - Controls the open/closed state of the drawer.
 * @attr {'left' | 'right' | 'top' | 'bottom'} [side='right'] - The side of the screen the drawer slides out from.
 * @attr {boolean} [close-on-backdrop=true] - If true, the drawer closes when the backdrop is clicked.
 * @attr {boolean} [show-backdrop=true] - If true, a backdrop overlay is shown behind the drawer.
 *
 * @slot - The main content of the drawer.
 * @slot close - A slot for a close button, typically positioned inside the drawer.
 *
 * @csspart backdrop - The overlay that darkens the background and prevents interaction.
 * @csspart drawer - The main drawer panel container.
 * @csspart content - The content area within the drawer.
 *
 * @cssprop --dev-drawer-bg - The background color of the drawer.
 * @cssprop --dev-drawer-padding - The padding of the drawer content.
 *
 * @example
 * ```html
 * <dev-drawer side="right" open>
 *   <h3>Drawer Title</h3>
 *   <p>This is the content of the drawer.</p>
 *   <dev-button slot="close" onclick="this.closest('dev-drawer').open = false">Close</dev-button>
 * </dev-drawer>
 * ```
 */
export class Drawer extends BaseComponent<DrawerEventMap> {
  private _open: boolean = false;
  private _side: DrawerSide = 'right';
  private _closeOnBackdrop: boolean = true;
  private _showBackdrop: boolean = true;
  private _focusTrap: ReturnType<typeof createFocusTrap> | null = null;
  private _cleanupClickOutside: (() => void) | null = null;

  static get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'open',
      'side',
      'close-on-backdrop',
      'show-backdrop',
    ];
  }

  connectedCallback() {
    super.connectedCallback();
  }

  disconnectedCallback() {
    this.teardownFocusTrap();
    this.removeClickOutside();
    this.handleBodyScroll(false);
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'open':
        this._open = newValue !== null;
        this.handleOpenChange();
        break;
      case 'side':
        this._side = (newValue as DrawerSide) || 'right';
        this.render();
        break;
      case 'close-on-backdrop':
        this._closeOnBackdrop = newValue !== 'false';
        break;
      case 'show-backdrop':
        this._showBackdrop = newValue !== 'false';
        this.render();
        break;
    }
  }

  /**
   * Controls the open/closed state of the drawer.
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
   * The side of the screen the drawer slides out from.
   * @type {DrawerSide}
   * @default 'right'
   */
  get side(): DrawerSide {
    return this._side;
  }

  set side(value: DrawerSide) {
    this.setAttribute('side', value);
  }

  private handleBodyScroll(force?: boolean): void {
    const shouldLock = typeof force === 'boolean' ? force : this._open;
    if (shouldLock) {
      // Calculate scrollbar width before hiding overflow to prevent layout shift
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = 'hidden';
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }
    } else {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    }
  }

  private handleOpenChange(): void {
    this.render();
    this.handleBodyScroll();
    if (this._open) {
      this.teardownFocusTrap();
      this.ensureFocusTrap();
      this._focusTrap?.activate();
      this.bindClickOutside();
    } else {
      this.teardownFocusTrap();
      this.removeClickOutside();
    }
  }

  private close(reason: DrawerEventMap['dev-drawer:close']['detail']['reason'] = 'programmatic'): void {
    this._open = false;
    this.removeAttribute('open');
    this.handleBodyScroll();

    this.emit('dev-drawer:close', { reason });
  }

  private handleBackdropClick(e: MouseEvent): void {
    if (this._closeOnBackdrop && e.target === e.currentTarget) {
      this.close();
    }
  }

  protected render(): void {
    const theme = colors[this._theme];
    const drawerStyles = this.getDrawerStyles();

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: ${this._open ? 'block' : 'none'};
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 1000;
        }

        .backdrop {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          animation: fadeIn 0.2s ease-out;
          display: ${this._showBackdrop ? 'block' : 'none'};
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .drawer {
          position: fixed;
          background: var(--dev-drawer-bg, ${theme.background.primary});
          box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
          overflow-y: auto;
          overflow-x: hidden;
          ${drawerStyles}
          animation: slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* Slide animations */
        @keyframes slideIn {
          from {
            transform: ${this.getSlideFrom()};
          }
          to {
            transform: translate(0, 0);
          }
        }

        .drawer-content {
          padding: var(--dev-drawer-padding, ${spacing[6]});
          min-height: 100%;
        }

        /* Close button slot */
        ::slotted([slot="close"]) {
          position: absolute;
          top: ${spacing[4]};
          ${this._side === 'right' ? `left: ${spacing[4]};` : `right: ${spacing[4]};`}
          z-index: 1;
        }
        ${reducedMotionStyles()}
      </style>
      ${this._showBackdrop ? '<div class="backdrop" part="backdrop"></div>' : ''}
      <div class="drawer" part="drawer" role="dialog" aria-modal="true">
        <slot name="close"></slot>
        <div class="drawer-content" part="content">
          <slot></slot>
        </div>
      </div>
    `;

    // Setup backdrop click handler
    if (this._showBackdrop) {
      const backdrop = this._shadowRoot.querySelector('.backdrop');
      if (backdrop) {
        backdrop.addEventListener('click', (e) => this.handleBackdropClick(e as MouseEvent));
      }
    }
  }

  private getDrawerStyles(): string {
    const baseStyles = {
      left: `
        top: 0;
        left: 0;
        bottom: 0;
        width: min(400px, 80vw);
        border-right: 1px solid ${colors[this._theme].border.default};
      `,
      right: `
        top: 0;
        right: 0;
        bottom: 0;
        width: min(400px, 80vw);
        border-left: 1px solid ${colors[this._theme].border.default};
      `,
      top: `
        top: 0;
        left: 0;
        right: 0;
        height: min(400px, 80vh);
        border-bottom: 1px solid ${colors[this._theme].border.default};
      `,
      bottom: `
        bottom: 0;
        left: 0;
        right: 0;
        height: min(400px, 80vh);
        border-top: 1px solid ${colors[this._theme].border.default};
      `,
    };

    return baseStyles[this._side];
  }

  private getSlideFrom(): string {
    const slideFrom = {
      left: 'translateX(-100%)',
      right: 'translateX(100%)',
      top: 'translateY(-100%)',
      bottom: 'translateY(100%)',
    };

    return slideFrom[this._side];
  }

  private ensureFocusTrap(): void {
    if (this._focusTrap) return;
    const drawer = this._shadowRoot.querySelector('.drawer') as HTMLElement;
    if (!drawer) return;
    this._focusTrap = createFocusTrap(drawer, {
      allowEscape: true,
      onEscape: () => this.close('escape'),
      restoreFocus: true,
      initialFocus: drawer as HTMLElement,
    });
  }

  private teardownFocusTrap(): void {
    this._focusTrap?.deactivate();
    this._focusTrap?.destroy();
    this._focusTrap = null;
  }

  private bindClickOutside(): void {
    if (!this._closeOnBackdrop || this._cleanupClickOutside) return;
    const drawer = this._shadowRoot.querySelector('.drawer') as HTMLElement | null;
    if (!drawer) return;
    this._cleanupClickOutside = onClickOutside(
      drawer,
      () => this.close('backdrop'),
      { ignoreElements: [] }
    );
  }

  private removeClickOutside(): void {
    this._cleanupClickOutside?.();
    this._cleanupClickOutside = null;
  }

  /**
   * Public method to close the drawer
   */
  public closeDrawer(): void {
    this.close();
  }
}

customElements.define('dev-drawer', Drawer);
