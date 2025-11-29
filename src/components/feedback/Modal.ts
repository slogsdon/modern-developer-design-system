import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius, shadows } from '../../tokens';
import type { BaseComponentProps, Booleanish } from '../props';
import { escapeHtml, restoreFocus } from '../../utils';

export type ModalSize = 'sm' | 'md' | 'lg';

export interface ModalProps extends BaseComponentProps {
  title?: string;
  open?: Booleanish;
  size?: ModalSize | string;
  closable?: Booleanish;
}

export class Modal extends BaseComponent {
  // Visibility, sizing, dismissability, title text, and id for aria labeling.
  private _open: boolean = false;
  private _size: ModalSize = 'md';
  private _closable: boolean = true;
  private _title: string = '';
  private _id: string = `modal-${Math.random().toString(36).slice(2)}`;

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'open', 'size', 'closable', 'title'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    switch (name) {
      case 'open':
        this._open = newValue !== null;
        this.render();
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
    document.addEventListener('keydown', this.handleKeyDown);
  }

  disconnectedCallback() {
    document.removeEventListener('keydown', this.handleKeyDown);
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

  get size(): ModalSize {
    return this._size;
  }

  set size(value: ModalSize) {
    this.setAttribute('size', value);
  }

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

  get title(): string {
    return this._title;
  }

  set title(value: string) {
    this.setAttribute('title', value);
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
          font-family: ${typography.fonts.sans};
        }

        .overlay {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.4);
          backdrop-filter: blur(2px);
        }

        .dialog {
          position: relative;
          background: ${theme.background.primary};
          color: ${theme.text.primary};
          border-radius: ${borderRadius.lg};
          padding: ${spacing[6]};
          box-shadow: ${shadows.md};
          border: 1px solid ${theme.border.subtle};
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
          gap: ${spacing[3]};
          margin-bottom: ${spacing[4]};
        }

        .title {
          font-size: ${typography.sizes['2xl']};
          font-weight: ${typography.weights.semibold};
          margin: 0;
        }

        .close {
          background: transparent;
          border: none;
          color: ${theme.text.secondary};
          cursor: pointer;
          padding: ${spacing[2]};
          border-radius: ${borderRadius.sm};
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
          gap: ${spacing[4]};
          color: ${theme.text.secondary};
          line-height: ${typography.lineHeights.normal};
          font-size: ${typography.sizes.base};
        }
      </style>
      <div class="overlay" part="overlay"></div>
      <div class="dialog" role="dialog" aria-modal="true" aria-labelledby="${this._title ? `${this._id}-title` : ''}">
        ${this._title ? `<div class="header"><h2 class="title" id="${this._id}-title">${escapeHtml(this._title)}</h2>${this.renderClose()}</div>` : `<div class="header" style="justify-content: flex-end;">${this.renderClose()}</div>`}
        <div class="content">
          <slot></slot>
        </div>
      </div>
    `;

    this.bindEvents();
    if (this._open) {
      this.focusInitial();
    }
  }

  private renderClose(): string {
    if (!this._closable) return '';
    return `<button class="close" aria-label="Close dialog" type="button">&times;</button>`;
  }

  // Bind overlay/close interactions and tab-trap handling inside the dialog.
  private bindEvents(): void {
    const overlay = this._shadowRoot.querySelector('.overlay');
    const close = this._shadowRoot.querySelector('.close');
    overlay?.addEventListener('click', () => this.requestClose());
    close?.addEventListener('click', () => this.requestClose());
    const dialog = this._shadowRoot.querySelector('.dialog');
    dialog?.addEventListener('keydown', this.handleTabTrap as EventListener);
  }

  private requestClose(): void {
    if (!this._closable) return;
    this.dispatchEvent(new CustomEvent('close', { bubbles: true, composed: true }));
    this.open = false;
  }

  private handleKeyDown = (event: KeyboardEvent) => {
    if (!this._open) return;
    if (event.key === 'Escape' && this._closable) {
      this.requestClose();
    }
  };

  private handleTabTrap = (event: KeyboardEvent) => {
    if (event.key !== 'Tab') return;
    const focusables = this.getFocusableElements();
    if (!focusables.length) {
      event.preventDefault();
      (this._shadowRoot.querySelector('.dialog') as HTMLElement | null)?.focus();
      return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = this._shadowRoot.activeElement as HTMLElement | null;
    if (event.shiftKey) {
      if (active === first || !focusables.includes(active as HTMLElement)) {
        event.preventDefault();
        last.focus();
      }
    } else {
      if (active === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  // Try to focus the first focusable slotted/inner element after open; fallback to dialog.
  private focusInitial(): void {
    restoreFocus(() => {
      const focusables = this.getFocusableElements();
      if (focusables.length) {
        return focusables[0];
      }
      return this._shadowRoot.querySelector('.dialog') as HTMLElement | null;
    });
  }

  private getFocusableElements(): HTMLElement[] {
    const selector =
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    const assigned = (
      this._shadowRoot.querySelector('slot') as HTMLSlotElement | null
    )?.assignedElements({ flatten: true }) || [];

    const slotted = assigned.flatMap(el => {
      const nodes = Array.from(
        el.querySelectorAll<HTMLElement>(selector)
      ).filter(node => !node.hasAttribute('disabled'));
      if (
        el instanceof HTMLElement &&
        el.matches(selector) &&
        !el.hasAttribute('disabled')
      ) {
        nodes.unshift(el);
      }
      return nodes;
    });

    const internal = Array.from(
      this._shadowRoot.querySelectorAll<HTMLElement>(selector)
    ).filter(node => !node.hasAttribute('disabled'));

    return [...internal, ...slotted];
  }

}

customElements.define('dev-modal', Modal);
