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

  get variant(): AlertVariant {
    return this._variant;
  }

  set variant(val: AlertVariant) {
    this.setAttribute('variant', val);
  }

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
      <div class="alert">
        <div class="content">
          ${this._heading ? `<p class="heading">${escapeHtml(this._heading)}</p>` : ''}
          <div class="body"><slot></slot></div>
        </div>
        ${this._closable ? `<button class="dismiss" aria-label="Dismiss alert" type="button">&times;</button>` : ''}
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
