/**
 * Alert Dialog Component
 * Modal dialog for destructive or critical actions
 * - Requires explicit user confirmation
 * - Backdrop overlay prevents interaction with page
 * - Accessible with keyboard navigation and focus trapping
 */

import { BaseComponent } from '../../base';
import { colors, spacing, borderRadius, typography } from '../../tokens';

export type AlertDialogVariant = 'default' | 'destructive' | 'warning';

export class AlertDialog extends BaseComponent {
  private _open: boolean = false;
  private _variant: AlertDialogVariant = 'default';
  private _closeOnBackdrop: boolean = false; // Alert dialogs should not close on backdrop click by default
  private _closeOnEscape: boolean = true;

  static get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'open',
      'variant',
      'close-on-backdrop',
      'close-on-escape',
    ];
  }

  connectedCallback() {
    super.connectedCallback();

    // Handle escape key
    this.handleEscape = this.handleEscape.bind(this);
    document.addEventListener('keydown', this.handleEscape);
  }

  disconnectedCallback() {
    document.removeEventListener('keydown', this.handleEscape);
    this.handleBodyScroll(false);
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'open':
        this._open = newValue !== null;
        this.render();
        this.handleBodyScroll(this._open);
        if (this._open) {
          this.focusFirstElement();
        }
        break;
      case 'variant':
        this._variant = (newValue as AlertDialogVariant) || 'default';
        this.render();
        break;
      case 'close-on-backdrop':
        this._closeOnBackdrop = newValue !== 'false';
        break;
      case 'close-on-escape':
        this._closeOnEscape = newValue !== 'false';
        break;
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

  get variant(): AlertDialogVariant {
    return this._variant;
  }

  set variant(value: AlertDialogVariant) {
    this.setAttribute('variant', value);
  }

  private handleEscape(e: KeyboardEvent): void {
    if (e.key === 'Escape' && this._open && this._closeOnEscape) {
      this.close();
    }
  }

  private handleBodyScroll(shouldLock: boolean): void {
    if (shouldLock) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  private close(): void {
    this._open = false;
    this.removeAttribute('open');

    this.dispatchEvent(
      new CustomEvent('alert-dialog-close', {
        bubbles: true,
        composed: true,
      })
    );
  }

  private handleBackdropClick(e: MouseEvent): void {
    if (this._closeOnBackdrop && e.target === e.currentTarget) {
      this.close();
    }
  }

  private focusFirstElement(): void {
    setTimeout(() => {
      const content = this._shadowRoot.querySelector('.dialog-content');
      if (content) {
        const firstFocusable = content.querySelector(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        ) as HTMLElement;

        if (firstFocusable) {
          firstFocusable.focus();
        }
      }
    }, 100);
  }

  protected render(): void {
    const theme = colors[this._theme];
    const variantStyles = this.getVariantStyles();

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
          background: rgba(0, 0, 0, 0.6);
          animation: fadeIn 0.15s ease-out;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: ${spacing[4]};
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .dialog {
          background: ${theme.background.primary};
          border-radius: ${borderRadius.lg};
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
          max-width: 500px;
          width: 100%;
          animation: scaleIn 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          overflow: hidden;
          ${variantStyles}
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .dialog-header {
          padding: ${spacing[6]};
          border-bottom: 1px solid ${theme.border.default};
        }

        .dialog-content {
          padding: ${spacing[6]};
        }

        .dialog-footer {
          padding: ${spacing[6]};
          border-top: 1px solid ${theme.border.default};
          display: flex;
          justify-content: flex-end;
          gap: ${spacing[3]};
        }

        ::slotted([slot="title"]) {
          font-family: ${typography.fonts.sans};
          font-size: ${typography.sizes.lg};
          font-weight: ${typography.weights.semibold};
          color: ${theme.text.primary};
          margin: 0;
        }

        ::slotted([slot="description"]) {
          font-family: ${typography.fonts.sans};
          font-size: ${typography.sizes.sm};
          color: ${theme.text.secondary};
          margin: ${spacing[2]} 0 0;
        }

        ::slotted([slot="actions"]) {
          display: flex;
          gap: ${spacing[3]};
        }
      </style>
      <div class="backdrop">
        <div class="dialog" role="alertdialog" aria-modal="true" aria-labelledby="dialog-title">
          <div class="dialog-header">
            <slot name="title"></slot>
            <slot name="description"></slot>
          </div>
          <div class="dialog-content">
            <slot></slot>
          </div>
          <div class="dialog-footer">
            <slot name="actions"></slot>
          </div>
        </div>
      </div>
    `;

    // Setup backdrop click handler
    const backdrop = this._shadowRoot.querySelector('.backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', (e) => this.handleBackdropClick(e as MouseEvent));
    }

    // Prevent clicks on dialog from closing
    const dialog = this._shadowRoot.querySelector('.dialog');
    if (dialog) {
      dialog.addEventListener('click', (e) => e.stopPropagation());
    }
  }

  private getVariantStyles(): string {
    const theme = colors[this._theme];

    const variants = {
      default: '',
      destructive: `
        border-top: 4px solid ${theme.status.danger.border};
      `,
      warning: `
        border-top: 4px solid ${theme.status.warning.border};
      `,
    };

    return variants[this._variant];
  }

  /**
   * Public method to close the alert dialog
   */
  public closeDialog(): void {
    this.close();
  }
}

customElements.define('dev-alert-dialog', AlertDialog);
