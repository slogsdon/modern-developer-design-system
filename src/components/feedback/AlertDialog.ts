import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, spacing, borderRadius, typography } from '../../tokens';
import { createFocusTrap, onClickOutside, reducedMotionStyles } from '../../utils';

export type AlertDialogVariant = 'default' | 'destructive' | 'warning';

export interface AlertDialogEventMap extends ComponentEventMap {
  'dev-alert-dialog:close': CustomEvent<{
    reason: 'escape' | 'backdrop' | 'programmatic';
  }>;
}

/**
 * Alert Dialog Component
 * A modal dialog for critical or destructive actions that requires explicit user confirmation.
 *
 * @element dev-alert-dialog
 *
 * @fires {CustomEvent<{ reason: 'escape' | 'backdrop' | 'programmatic' }>} dev-alert-dialog:close - Emitted when the dialog is closed.
 *
 * @attr {boolean} [open=false] - Controls the visibility of the dialog.
 * @attr {'default' | 'destructive' | 'warning'} [variant='default'] - Visual variant for the dialog, often indicating severity.
 * @attr {boolean} [close-on-backdrop=false] - If true, the dialog closes when the backdrop is clicked. Default is false for alert dialogs.
 * @attr {boolean} [close-on-escape=true] - If true, the dialog closes when the Escape key is pressed.
 *
 * @slot title - The title of the alert dialog.
 * @slot description - A more detailed description or message for the alert dialog.
 * @slot - Default slot for main content.
 * @slot actions - Slot for action buttons (e.g., confirm, cancel).
 *
 * @csspart backdrop - The overlay that darkens the background and prevents interaction.
 * @csspart dialog - The main dialog container.
 * @csspart header - The header section of the dialog.
 * @csspart content - The main content section of the dialog.
 * @csspart footer - The footer section of the dialog, typically for action buttons.
 *
 * @cssprop --dev-alert-dialog-padding - The padding used around various sections of the dialog.
 * @cssprop --dev-alert-dialog-bg - The background color of the dialog.
 * @cssprop --dev-alert-dialog-radius - The border radius of the dialog.
 * @cssprop --dev-alert-dialog-gap - The gap between elements in the footer.
 * @cssprop --dev-alert-dialog-font-family - The font family for dialog text.
 * @cssprop --dev-alert-dialog-font-size - The font size for title and description.
 * @cssprop --dev-alert-dialog-font-weight - The font weight for the title.
 * @cssprop --dev-alert-dialog-color - The text color for dialog content.
 *
 * @example
 * ```html
 * <dev-alert-dialog open variant="destructive">
 *   <h3 slot="title">Delete Item</h3>
 *   <p slot="description">Are you sure you want to delete this item? This action cannot be undone.</p>
 *   <p>Additional content or details about the action.</p>
 *   <div slot="actions">
 *     <dev-button variant="ghost" onclick="this.closest('dev-alert-dialog').open = false">Cancel</dev-button>
 *     <dev-button variant="danger" onclick="this.closest('dev-alert-dialog').open = false">Delete</dev-button>
 *   </div>
 * </dev-alert-dialog>
 * ```
 */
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

  /**
   * Controls the visibility of the dialog.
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
   * Visual variant for the dialog, often indicating severity.
   * @type {AlertDialogVariant}
   * @default 'default'
   */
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
      <div class="backdrop" part="backdrop">
        <div class="dialog" part="dialog" role="alertdialog" aria-modal="true" aria-labelledby="dialog-title">
          <div class="dialog-header" part="header">
            <slot name="title"></slot>
            <slot name="description"></slot>
          </div>
          <div class="dialog-content" part="content">
            <slot></slot>
          </div>
          <div class="dialog-footer" part="footer">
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
