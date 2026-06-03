import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import { escapeHtml, announce } from '../../utils';
import type { BaseComponentProps, Booleanish } from '../props';

export type AlertVariant = 'info' | 'success' | 'warning' | 'danger' | 'neutral';

export interface AlertProps extends BaseComponentProps {
  variant?: AlertVariant | string;
  heading?: string;
  closable?: Booleanish;
}

export interface AlertEventMap extends ComponentEventMap {
  'dev-alert:close': CustomEvent<{ reason: 'button' }>;
}

/**
 * Alert component to display important messages to the user.
 *
 * @element dev-alert
 *
 * @fires {CustomEvent<{ reason: 'button' }>} dev-alert:close - Emitted when the alert is dismissed via the close button.
 *
 * @attr {'info' | 'success' | 'warning' | 'danger' | 'neutral'} [variant='info'] - The visual style of the alert, mapping to status colors.
 * @attr {string} [heading] - A prominent heading for the alert message.
 * @attr {boolean} [closable=false] - If true, a close button is displayed, allowing the user to dismiss the alert.
 *
 * @slot - The main content of the alert message.
 *
 * @csspart alert - The main container for the alert.
 * @csspart content - The content area for the heading and slot.
 * @csspart heading - The heading element of the alert.
 * @csspart body - The body content area (where the default slot is).
 * @csspart dismiss-button - The button to dismiss the alert.
 *
 * @cssprop --dev-alert-font-family - The font family for the alert.
 * @cssprop --dev-alert-gap - The gap between elements within the alert.
 * @cssprop --dev-alert-padding - The padding of the alert.
 * @cssprop --dev-alert-radius - The border radius of the alert.
 * @cssprop --dev-alert-font-size - The font size for the heading and body.
 * @cssprop --dev-alert-font-weight - The font weight for the heading.
 *
 * @example
 * ```html
 * <dev-alert variant="info" heading="Information">
 *   This is an informational message.
 * </dev-alert>
 * <dev-alert variant="success" closable>
 *   This operation was successful.
 * </dev-alert>
 * ```
 */
export class Alert extends BaseComponent<AlertEventMap> {
  // Variant controls palette selection from status tokens.
  private _variant: AlertVariant = 'info';
  // Renders a dismiss button when true.
  private _closable: boolean = false;
  // Optional heading text rendered above the slot content.
  private _heading: string = '';

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'variant', 'closable', 'heading'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    switch (name) {
      case 'variant':
        this._variant = (newValue as AlertVariant) || 'info';
        this.render();
        break;
      case 'closable':
        this._closable = newValue !== null;
        this.render();
        break;
      case 'heading':
        this._heading = newValue || '';
        this.render();
        break;
    }
  }

  /**
   * The visual style of the alert, mapping to status colors.
   * @type {AlertVariant}
   * @default 'info'
   */
  get variant(): AlertVariant {
    return this._variant;
  }

  set variant(val: AlertVariant) {
    this.setAttribute('variant', val);
  }

  /**
   * If true, a close button is displayed, allowing the user to dismiss the alert.
   * @type {boolean}
   * @default false
   */
  get closable(): boolean {
    return this._closable;
  }

  set closable(val: boolean) {
    if (val) {
      this.setAttribute('closable', '');
    } else {
      this.removeAttribute('closable');
    }
  }

  /**
   * A prominent heading for the alert message.
   * @type {string}
   * @default ''
   */
  get heading(): string {
    return this._heading;
  }

  set heading(val: string) {
    this.setAttribute('heading', val);
  }

  protected render(): void {
    const palette = this.getVariantColors();
    const liveTone =
      this._variant === 'danger' || this._variant === 'warning'
        ? 'assertive'
        : 'polite';
    const message =
      this._heading || this.textContent?.trim() || `Alert ${this._variant}`;

    // Re-render shadow DOM to apply palette, heading, and close affordance changes.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: var(--dev-alert-font-family, ${typography.fonts.serif});
        }

        .alert {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: var(--dev-alert-gap, ${spacing[3]});
          padding: var(--dev-alert-padding, ${spacing[5]});
          border-radius: var(--dev-alert-radius, ${borderRadius.md});
          border: 1px solid ${palette.border};
          background: ${palette.background};
          color: ${palette.text};
        }

        .content {
          display: grid;
          gap: var(--dev-alert-gap, ${spacing[2]});
        }

        .heading {
          font-size: var(--dev-alert-font-size, ${typography.sizes.base});
          font-weight: var(--dev-alert-font-weight, ${typography.weights.semibold});
          margin: 0;
          color: ${palette.text};
        }

        .body {
          font-size: var(--dev-alert-font-size, ${typography.sizes.base});
          line-height: ${typography.lineHeights.normal};
          color: ${palette.text};
        }

        button.dismiss {
          align-self: start;
          border: none;
          background: transparent;
          color: ${palette.text};
          cursor: pointer;
          padding: var(--dev-alert-padding, ${spacing[1]});
          font-size: var(--dev-alert-font-size, ${typography.sizes.base});
          border-radius: var(--dev-alert-radius, ${borderRadius.sm});
          transition: opacity 0.15s ease, color 0.15s ease;
        }

        button.dismiss:hover {
          opacity: 0.8;
        }

        button.dismiss:focus-visible {
          outline: 2px solid ${palette.text};
          outline-offset: 2px;
        }
      </style>
      <div class="alert" part="alert">
        <div class="content" part="content">
          ${this._heading ? `<p class="heading" part="heading">${escapeHtml(this._heading)}</p>` : ''}
          <div class="body" part="body"><slot></slot></div>
        </div>
        ${this._closable ? `<button class="dismiss" part="dismiss-button" aria-label="Dismiss alert" type="button">&times;</button>` : ''}
      </div>
    `;

    if (message) {
      announce(message, liveTone);
    }

    const dismiss = this._shadowRoot.querySelector(
      '.dismiss'
    ) as HTMLButtonElement | null;

    if (dismiss) {
      // Emit a composed close event and remove the element when dismissed.
      dismiss.addEventListener('click', () => {
        // Announce dismissal before removal for screen readers
        const dismissMessage = `${this._heading || 'Alert'} dismissed`;
        announce(dismissMessage, 'polite');

        this.emit('dev-alert:close', { reason: 'button' });

        // Delay removal to allow announcement to be heard
        setTimeout(() => this.remove(), 100);
      });
    }
  }

  private getVariantColors(): {
    background: string;
    border: string;
    text: string;
  } {
    const theme = colors[this._theme];
    const map = {
      info: theme.status.info,
      success: theme.status.success,
      warning: theme.status.warning,
      danger: theme.status.danger,
      neutral: theme.status.neutral,
    };
    return map[this._variant] || theme.status.info;
  }

}

customElements.define('dev-alert', Alert);
