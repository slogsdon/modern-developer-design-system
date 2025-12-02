/**
 * Alert Dialog Component
 * Modal dialog for destructive or critical actions
 * - Requires explicit user confirmation
 * - Backdrop overlay prevents interaction with page
 * - Accessible with keyboard navigation and focus trapping
 */

import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, spacing, borderRadius, typography } from '../../tokens';
import { createFocusTrap, onClickOutside, reducedMotionStyles } from '../../utils';

export type AlertDialogVariant = 'default' | 'destructive' | 'warning';

export interface AlertDialogEventMap extends ComponentEventMap {
  'dev-alert-dialog:close': CustomEvent<{
    reason: 'escape' | 'backdrop' | 'programmatic';
  }>;
}

export class AlertDialog extends BaseComponent<AlertDialogEventMap> {
  private _open: boolean = false;
  private _variant: AlertDialogVariant = 'default';
  private _closeOnBackdrop: boolean = false; // Alert dialogs should not close on backdrop click by default
  private _closeOnEscape: boolean = true;
  private _focusTrap: ReturnType<typeof createFocusTrap> | null = null;
  private _cleanupClickOutside: (() => void) | null = null;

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

  private handleBodyScroll(shouldLock: boolean): void {
    if (shouldLock) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  private close(
    reason: AlertDialogEventMap['dev-alert-dialog:close']['detail']['reason'] = 'programmatic'
  ): void {
    this._open = false;
    this.removeAttribute('open');

    this.emit('dev-alert-dialog:close', { reason });
  }

  private handleBackdropClick(e: MouseEvent): void {
    if (this._closeOnBackdrop && e.target === e.currentTarget) {
      this.close();
    }
  }

  private handleOpenChange(): void {
    this.render();
    this.handleBodyScroll(this._open);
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
          padding: var(--dev-alert-dialog-padding, ${spacing[4]});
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
          background: var(--dev-alert-dialog-bg, ${theme.background.primary});
          border-radius: var(--dev-alert-dialog-radius, ${borderRadius.lg});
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
          padding: var(--dev-alert-dialog-padding, ${spacing[6]});
          border-bottom: 1px solid ${theme.border.default};
        }

        .dialog-content {
          padding: var(--dev-alert-dialog-padding, ${spacing[6]});
        }

        .dialog-footer {
          padding: var(--dev-alert-dialog-padding, ${spacing[6]});
          border-top: 1px solid ${theme.border.default};
          display: flex;
          justify-content: flex-end;
          gap: var(--dev-alert-dialog-gap, ${spacing[3]});
        }

        ::slotted([slot="title"]) {
          font-family: var(--dev-alert-dialog-font-family, ${typography.fonts.serif});
          font-size: var(--dev-alert-dialog-font-size, ${typography.sizes.lg});
          font-weight: var(--dev-alert-dialog-font-weight, ${typography.weights.semibold});
          color: var(--dev-alert-dialog-color, ${theme.text.primary});
          margin: 0;
        }

        ::slotted([slot="description"]) {
          font-family: var(--dev-alert-dialog-font-family, ${typography.fonts.serif});
          font-size: var(--dev-alert-dialog-font-size, ${typography.sizes.sm});
          color: var(--dev-alert-dialog-color, ${theme.text.secondary});
          margin: ${spacing[2]} 0 0;
        }

        ::slotted([slot="actions"]) {
          display: flex;
          gap: var(--dev-alert-dialog-gap, ${spacing[3]});
        }
        ${reducedMotionStyles()}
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
    this.close('programmatic');
  }

  private ensureFocusTrap(): void {
    if (this._focusTrap) return;
    const dialog = this._shadowRoot.querySelector('.dialog') as HTMLElement;
    if (!dialog) return;
    this._focusTrap = createFocusTrap(dialog, {
      allowEscape: this._closeOnEscape,
      onEscape: () => this.close('escape'),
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
    if (!this._closeOnBackdrop || this._cleanupClickOutside) return;
    const dialog = this._shadowRoot.querySelector('.dialog') as HTMLElement | null;
    if (!dialog) return;
    this._cleanupClickOutside = onClickOutside(dialog, () => this.close('backdrop'));
  }

  private removeClickOutside(): void {
    this._cleanupClickOutside?.();
    this._cleanupClickOutside = null;
  }
}

customElements.define('dev-alert-dialog', AlertDialog);
