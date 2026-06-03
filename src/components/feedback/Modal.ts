import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, typography, spacing, borderRadius, getShadow } from '../../tokens';
import type { BaseComponentProps, Booleanish } from '../props';
import {
  escapeHtml,
  createFocusTrap,
  onClickOutside,
  reducedMotionStyles,
} from '../../utils';

export type ModalSize = 'sm' | 'md' | 'lg';

export interface ModalProps extends BaseComponentProps {
  title?: string;
  open?: Booleanish;
  size?: ModalSize | string;
  closable?: Booleanish;
}

export interface ModalEventMap extends ComponentEventMap {
  'dev-modal:close': CustomEvent<{
    reason: 'escape' | 'overlay' | 'button' | 'programmatic';
  }>;
}

/**
 * Modal Component
 * A flexible, customizable dialog window that appears on top of the current page content.
 *
 * @element dev-modal
 *
 * @fires {CustomEvent<{ reason: 'escape' | 'overlay' | 'button' | 'programmatic' }>} dev-modal:close - Emitted when the modal is closed.
 *
 * @attr {string} [title] - The title of the modal, displayed in the header.
 * @attr {boolean} [open=false] - Controls the visibility of the modal.
 * @attr {'sm' | 'md' | 'lg'} [size='md'] - The size variant of the modal.
 * @attr {boolean} [closable=true] - If true, the modal can be closed by clicking the overlay, pressing Escape, or clicking a close button.
 *
 * @slot - The main content of the modal.
 *
 * @csspart overlay - The background overlay that covers the page when the modal is open.
 * @csspart dialog - The main dialog container.
 * @csspart header - The header section of the modal, containing the title and close button.
 * @csspart title - The title element within the modal header.
 * @csspart close-button - The close button in the modal header.
 * @csspart content - The main content area of the modal.
 *
 * @cssprop --dev-modal-font-family - The font family for the modal.
 * @cssprop --dev-modal-bg - The background color of the modal.
 * @cssprop --dev-modal-color - The text color of the modal.
 * @cssprop --dev-modal-radius - The border radius of the modal.
 * @cssprop --dev-modal-padding - The padding of the modal.
 * @cssprop --dev-modal-shadow - The box shadow of the modal.
 * @cssprop --dev-modal-border-color - The border color of the modal.
 * @cssprop --dev-modal-gap - The gap between elements within the modal.
 * @cssprop --dev-modal-font-weight - The font weight for the title.
 * @cssprop --dev-modal-font-size - The font size for the content.
 *
 * @example
 * ```html
 * <dev-modal title="Welcome to the Modal" open>
 *   <p>This is the content of the modal. You can put any HTML here.</p>
 *   <dev-button onclick="this.closest('dev-modal').open = false">Close Modal</dev-button>
 * </dev-modal>
 * ```
 */
export class Modal extends BaseComponent<ModalEventMap> {
  // Visibility, sizing, dismissability, title text, and id for aria labeling.
  private _open: boolean = false;
  private _size: ModalSize = 'md';
  private _closable: boolean = true;
  private _title: string = '';
  private _id: string = `modal-${Math.random().toString(36).slice(2)}`;
  private _focusTrap: ReturnType<typeof createFocusTrap> | null = null;
  private _cleanupClickOutside: (() => void) | null = null;

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'open', 'size', 'closable', 'title'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    switch (name) {
      case 'open':
        this._open = newValue !== null;
        this.handleOpenChange();
        break;
      case 'size':
        this._size = (newValue as ModalSize) || 'md';
        this.render();
        break;
      case 'closable':
        this._closable = newValue !== null;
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
    this.unlockBodyScroll();
    this.removeClickOutside();
  }

  /**
   * Controls the visibility of the modal.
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
   * The size variant of the modal.
   * @type {ModalSize}
   * @default 'md'
   */
  get size(): ModalSize {
    return this._size;
  }

  set size(value: ModalSize) {
    this.setAttribute('size', value);
  }

  /**
   * If true, the modal can be closed by clicking the overlay, pressing Escape, or clicking a close button.
   * @type {boolean}
   * @default true
   */
  get closable(): boolean {
    return this._closable;
  }

  set closable(value: boolean) {
    if (value) {
      this.setAttribute('closable', '');
    } else {
      this.removeAttribute('closable');
    }
  }

  /**
   * The title of the modal, displayed in the header.
   * @type {string}
   * @default ''
   */
  get title(): string {
    return this._title;
  }

  set title(value: string) {
    this.setAttribute('title', value);
  }

  private handleOpenChange(): void {
    this.toggleBodyScroll(this._open);
    this.render();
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
    const sizeStyles = {
      sm: 'max-width: 480px;',
      md: 'max-width: 640px;',
      lg: 'max-width: 840px;',
    }[this._size];

    // Re-render to apply open state, size, title, and theme tokens to the dialog/overlay.
      this._shadowRoot.innerHTML = `
      <style>
        :host {
          position: fixed;
          inset: 0;
          display: ${this._open ? 'flex' : 'none'};
          align-items: center;
          justify-content: center;
          z-index: 1000;
          font-family: var(--dev-modal-font-family, ${typography.fonts.serif});
        }

        .overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(2px);
        }

        .dialog {
          position: relative;
          background: var(--dev-modal-bg, ${theme.background.primary});
          color: var(--dev-modal-color, ${theme.text.primary});
          border-radius: var(--dev-modal-radius, ${borderRadius.lg});
          padding: var(--dev-modal-padding, ${spacing[6]});
          box-shadow: var(--dev-modal-shadow, ${getShadow(this._theme, 'subtle')});
          border: 1px solid var(--dev-modal-border-color, ${theme.border.subtle});
          ${sizeStyles}
          width: calc(100% - ${spacing[8]});
          max-height: calc(100% - ${spacing[12]});
          overflow: auto;
          z-index: 1;
        }

        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--dev-modal-gap, ${spacing[3]});
          margin-bottom: ${spacing[4]};
        }

        .title {
          font-size: ${typography.sizes['2xl']};
          font-weight: var(--dev-modal-font-weight, ${typography.weights.semibold});
          margin: 0;
        }

        .close {
          background: transparent;
          border: none;
          color: var(--dev-modal-color, ${theme.text.secondary});
          cursor: pointer;
          padding: var(--dev-modal-padding, ${spacing[2]});
          border-radius: var(--dev-modal-radius, ${borderRadius.sm});
          transition: opacity 0.15s ease;
        }

        .close:hover {
          opacity: 0.8;
        }

        .close:focus-visible {
          outline: 2px solid ${theme.accent.primary};
          outline-offset: 2px;
        }

        .content {
          display: grid;
          gap: var(--dev-modal-gap, ${spacing[4]});
          color: var(--dev-modal-color, ${theme.text.secondary});
          line-height: ${typography.lineHeights.normal};
          font-size: var(--dev-modal-font-size, ${typography.sizes.base});
        }
        ${reducedMotionStyles()}
      </style>
      <div class="overlay" part="overlay"></div>
      <div class="dialog" part="dialog" role="dialog" aria-modal="true" aria-labelledby="${this._title ? `${this._id}-title` : ''}">
        ${this._title ? `<div class="header" part="header"><h2 class="title" part="title" id="${this._id}-title">${escapeHtml(this._title)}</h2>${this.renderClose()}</div>` : `<div class="header" part="header" style="justify-content: flex-end;">${this.renderClose()}</div>`}
        <div class="content" part="content">
          <slot></slot>
        </div>
      </div>
    `;

    this.bindEvents();
  }

  private renderClose(): string {
    if (!this._closable) return '';
    return `<button class="close" aria-label="Close dialog" type="button">&times;</button>`;
  }

  // Bind overlay/close interactions and tab-trap handling inside the dialog.
  private bindEvents(): void {
    const close = this._shadowRoot.querySelector('.close');
    close?.addEventListener('click', () => this.requestClose('button'));
  }

  private requestClose(
    reason: ModalEventMap['dev-modal:close']['detail']['reason'] = 'programmatic'
  ): void {
    if (!this._closable) return;
    this.emit('dev-modal:close', { reason });
    this.open = false;
  }

  private ensureFocusTrap(): void {
    if (this._focusTrap) return;
    const dialog = this._shadowRoot.querySelector('.dialog') as HTMLElement;
    if (!dialog) return;
    this._focusTrap = createFocusTrap(dialog, {
      allowEscape: this._closable,
      onEscape: () => this.requestClose('escape'),
      restoreFocus: true,
      initialFocus: dialog as HTMLElement,
    });
  }

  private teardownFocusTrap(): void {
    this._focusTrap?.deactivate();
    this._focusTrap?.destroy();
    this._focusTrap = null;
  }

  private bindClickOutside(): void {
    const dialog = this._shadowRoot.querySelector('.dialog') as HTMLElement | null;
    if (!dialog || this._cleanupClickOutside || !this._closable) return;
    this._cleanupClickOutside = onClickOutside(dialog, () => this.requestClose('overlay'), {
      ignoreElements: [],
    });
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

customElements.define('dev-modal', Modal);
