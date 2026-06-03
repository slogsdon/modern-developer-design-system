import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, typography, spacing, borderRadius, getShadow } from '../../tokens';
import { createFocusTrap, onClickOutside, reducedMotionStyles } from '../../utils';
import type { BaseComponentProps, Booleanish } from '../props';

export type SheetSide = 'left' | 'right' | 'top' | 'bottom';

export interface SheetProps extends BaseComponentProps {
  side?: SheetSide | string;
  title?: string;
  open?: Booleanish;
}

export interface SheetEventMap extends ComponentEventMap {
  'dev-sheet:close': CustomEvent<{
    reason: 'escape' | 'backdrop' | 'button' | 'programmatic';
  }>;
}

/**
 * Sheet Component
 * A side or bottom sheet overlay for displaying additional content.
 *
 * @element dev-sheet
 *
 * @fires {CustomEvent<{ reason: 'escape' | 'backdrop' | 'button' | 'programmatic' }>} dev-sheet:close - Emitted when the sheet is closed.
 *
 * @attr {'left' | 'right' | 'top' | 'bottom'} [side='right'] - The side from which the sheet appears.
 * @attr {string} [title] - An optional title to display in the sheet's header.
 * @attr {boolean} [open=false] - Controls the open/closed state of the sheet.
 *
 * @slot - The main content of the sheet.
 *
 * @csspart backdrop - The overlay that darkens the background.
 * @csspart content - The main sheet panel container.
 * @csspart header - The header section of the sheet.
 * @csspart title - The title element within the header.
 * @csspart close-button - The close button in the header.
 * @csspart body - The main content area of the sheet.
 *
 * @cssprop --dev-sheet-bg - The background color of the sheet.
 * @cssprop --dev-sheet-shadow - The box shadow of the sheet.
 * @cssprop --dev-sheet-padding - The padding for the header and body.
 * @cssprop --dev-sheet-font-family - The font family for the sheet text.
 * @cssprop --dev-sheet-font-size - The font size for the title and close button.
 * @cssprop --dev-sheet-font-weight - The font weight for the title.
 * @cssprop --dev-sheet-color - The text color for the sheet.
 * @cssprop --dev-sheet-radius - The border radius for the close button.
 *
 * @example
 * ```html
 * <dev-sheet open side="left" title="My Sheet">
 *   <p>This is the content of the sheet.</p>
 * </dev-sheet>
 * ```
 */
export class Sheet extends BaseComponent<SheetEventMap> {
  private _open: boolean = false;
  private _side: SheetSide = 'right';
  private _title: string = '';
  private _focusTrap: ReturnType<typeof createFocusTrap> | null = null;
  private _cleanupClickOutside: (() => void) | null = null;

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'open', 'side', 'title'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'open':
        this._open = newValue !== null;
        this.handleOpenChange();
        break;
      case 'side':
        this._side = (newValue as SheetSide) || 'right';
        this.render();
        break;
      case 'title':
        this._title = newValue || '';
        this.render();
        break;
    }
  }

  connectedCallback() {
    super.connectedCallback();
  }

  disconnectedCallback() {
    this.teardownFocusTrap();
    this.removeClickOutside();
    this.unlockBodyScroll();
  }

  /**
   * Controls the open/closed state of the sheet.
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
   * The side from which the sheet appears.
   * @type {SheetSide}
   * @default 'right'
   */
  get side(): SheetSide {
    return this._side;
  }

  set side(value: SheetSide) {
    this.setAttribute('side', value);
  }

  /**
   * An optional title to display in the sheet's header.
   * @type {string}
   * @default ''
   */
  get title(): string {
    return this._title;
  }

  set title(value: string) {
    this.setAttribute('title', value);
  }

  private handleBackdropClick = (e: Event) => {
    if (e.target === e.currentTarget) {
      this.close('backdrop');
    }
  };

  public close(
    reason: SheetEventMap['dev-sheet:close']['detail']['reason'] = 'programmatic'
  ) {
    this.open = false;
    this.emit('dev-sheet:close', { reason });
  }

  private handleOpenChange(): void {
    this.render();
    this.toggleBodyScroll(this._open);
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

  protected render(): void {
    const theme = colors[this._theme];

    // Calculate transform based on side
    const getTransform = (isOpen: boolean) => {
      if (isOpen) return 'translate(0, 0)';

      switch (this._side) {
        case 'left':
          return 'translateX(-100%)';
        case 'right':
          return 'translateX(100%)';
        case 'top':
          return 'translateY(-100%)';
        case 'bottom':
          return 'translateY(100%)';
      }
    };

    const isHorizontal = this._side === 'left' || this._side === 'right';

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: ${this._open ? 'block' : 'none'};
        }

        .sheet-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 999;
          opacity: ${this._open ? '1' : '0'};
          transition: opacity 0.3s ease;
        }

        .sheet-content {
          position: fixed;
          ${this._side === 'left' ? 'left: 0;' : ''}
          ${this._side === 'right' ? 'right: 0;' : ''}
          ${this._side === 'top' ? 'top: 0;' : ''}
          ${this._side === 'bottom' ? 'bottom: 0;' : ''}
          ${isHorizontal ? `
            top: 0;
            bottom: 0;
            width: min(80vw, 500px);
          ` : `
            left: 0;
            right: 0;
            height: min(80vh, 500px);
          `}
          background: var(--dev-sheet-bg, ${theme.background.primary});
          box-shadow: var(--dev-sheet-shadow, ${getShadow(this._theme, 'subtle')});
          z-index: 1000;
          display: flex;
          flex-direction: column;
          transform: ${getTransform(this._open)};
          transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          outline: none;
        }

        .sheet-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--dev-sheet-padding, ${spacing[6]}) ${spacing[6]} ${spacing[4]};
          border-bottom: 1px solid ${theme.border.default};
        }

        .sheet-title {
          font-family: var(--dev-sheet-font-family, ${typography.fonts.serif});
          font-size: var(--dev-sheet-font-size, ${typography.sizes.xl});
          font-weight: var(--dev-sheet-font-weight, ${typography.weights.semibold});
          color: var(--dev-sheet-color, ${theme.text.primary});
          margin: 0;
        }

        .sheet-close {
          background: transparent;
          border: none;
          color: var(--dev-sheet-color, ${theme.text.secondary});
          font-size: var(--dev-sheet-font-size, ${typography.sizes.xl});
          cursor: pointer;
          padding: var(--dev-sheet-padding, ${spacing[2]});
          border-radius: var(--dev-sheet-radius, ${borderRadius.sm});
          transition: background 0.2s ease, color 0.2s ease;
          line-height: 1;
        }

        .sheet-close:hover {
          background: var(--dev-sheet-bg, ${theme.background.elevated});
          color: var(--dev-sheet-color, ${theme.text.primary});
        }

        .sheet-close:focus-visible {
          outline: 2px solid ${theme.accent.primary};
          outline-offset: 2px;
        }

        .sheet-body {
          flex: 1;
          overflow-y: auto;
          padding: var(--dev-sheet-padding, ${spacing[6]});
        }

        /* Custom scrollbar */
        .sheet-body::-webkit-scrollbar {
          width: 12px;
        }

        .sheet-body::-webkit-scrollbar-track {
          background: var(--dev-sheet-bg, ${theme.background.elevated});
        }

        .sheet-body::-webkit-scrollbar-thumb {
          background: ${theme.border.default};
          border-radius: var(--dev-sheet-radius, ${borderRadius.sm});
          border: 2px solid ${theme.background.elevated};
        }

        .sheet-body::-webkit-scrollbar-thumb:hover {
          background: ${theme.text.secondary};
        }
        ${reducedMotionStyles()}
      </style>
      <div class="sheet-backdrop" part="backdrop"></div>
      <div class="sheet-content" part="content" role="dialog" aria-modal="true" aria-labelledby="sheet-title" tabindex="-1">
        ${this._title ? `
          <div class="sheet-header" part="header">
            <h2 class="sheet-title" part="title" id="sheet-title">${this._title}</h2>
            <button class="sheet-close" part="close-button" type="button" aria-label="Close">×</button>
          </div>
        ` : ''}
        <div class="sheet-body" part="body">
          <slot></slot>
        </div>
      </div>
    `;

    // Attach event listeners
    const backdrop = this._shadowRoot.querySelector('.sheet-backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', this.handleBackdropClick);
    }

    const closeButton = this._shadowRoot.querySelector('.sheet-close');
    if (closeButton) {
      closeButton.addEventListener('click', () => this.close('button'));
    }
  }

  private ensureFocusTrap(): void {
    if (this._focusTrap) return;
    const sheet = this._shadowRoot.querySelector('.sheet-content') as HTMLElement;
    if (!sheet) return;
    this._focusTrap = createFocusTrap(sheet, {
      allowEscape: true,
      onEscape: () => this.close('escape'),
      restoreFocus: true,
      initialFocus: sheet as HTMLElement,
    });
  }

  private teardownFocusTrap(): void {
    this._focusTrap?.deactivate();
    this._focusTrap?.destroy();
    this._focusTrap = null;
  }

  private bindClickOutside(): void {
    if (this._cleanupClickOutside) return;
    const sheet = this._shadowRoot.querySelector('.sheet-content') as HTMLElement | null;
    if (!sheet) return;
    this._cleanupClickOutside = onClickOutside(sheet, () => this.close('backdrop'));
  }

  private removeClickOutside(): void {
    this._cleanupClickOutside?.();
    this._cleanupClickOutside = null;
  }

  private toggleBodyScroll(lock: boolean): void {
    if (lock) {
      // Calculate scrollbar width before hiding overflow to prevent layout shift
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = 'hidden';
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }
    } else {
      this.unlockBodyScroll();
    }
  }

  private unlockBodyScroll(): void {
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
  }
}

customElements.define('dev-sheet', Sheet);
