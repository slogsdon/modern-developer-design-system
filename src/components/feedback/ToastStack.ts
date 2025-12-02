import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius, getShadow } from '../../tokens';
import type { BaseComponentProps } from '../props';
import { escapeHtml } from '../../utils';

type ToastVariant = 'info' | 'success' | 'warning' | 'danger';

export interface ToastStackProps extends BaseComponentProps {
  placement?: 'top' | 'bottom' | string;
}

type ToastItem = {
  id: string;
  title?: string;
  message: string;
  variant: ToastVariant;
  duration: number;
};

export class ToastStack extends BaseComponent {
  // In-memory queue of toast items and timeout handles for auto-dismiss.
  private _toasts: ToastItem[] = [];
  private timeouts: Map<string, number> = new Map();

  connectedCallback() {
    super.connectedCallback();
    this.render();
    // Listen for bubbled queue requests so hosts can dispatch CustomEvents.
    this.addEventListener('queue-toast', this.handleQueueEvent as EventListener);
    document.addEventListener(
      'queue-toast',
      this.handleQueueEvent as EventListener
    );
  }

  disconnectedCallback() {
    this.timeouts.forEach(timeout => window.clearTimeout(timeout));
    this.timeouts.clear();
    this.removeEventListener(
      'queue-toast',
      this.handleQueueEvent as EventListener
    );
    document.removeEventListener(
      'queue-toast',
      this.handleQueueEvent as EventListener
    );
  }

  pushToast(toast: Partial<ToastItem>): void {
    const item: ToastItem = {
      id: `toast-${Math.random().toString(36).slice(2)}`,
      title: toast.title,
      message: toast.message || '',
      variant: toast.variant || 'info',
      duration: toast.duration ?? 4500,
    };

    this._toasts = [item, ...this._toasts].slice(0, 4);
    this.render();
    this.scheduleDismiss(item.id, item.duration);
  }

  protected render(): void {
    const theme = colors[this._theme];
    // Render the current stack; capped to 4, newest first.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          position: fixed;
          top: ${spacing[6]};
          right: ${spacing[6]};
          display: grid;
          gap: var(--dev-toast-stack-gap, ${spacing[3]});
          z-index: 1100;
          max-width: 360px;
          font-family: var(--dev-toast-stack-font-family, ${typography.fonts.serif});
        }

        .toast {
          border-radius: var(--dev-toast-stack-radius, ${borderRadius.md});
          padding: var(--dev-toast-stack-padding, ${spacing[4]});
          border: 1px solid var(--dev-toast-stack-border-color, ${theme.border.subtle});
          background: var(--dev-toast-stack-bg, ${theme.background.elevated});
          color: var(--dev-toast-stack-color, ${theme.text.primary});
          box-shadow: var(--dev-toast-stack-shadow, ${getShadow(this._theme, 'subtle')});
          display: grid;
          gap: var(--dev-toast-stack-gap, ${spacing[2]});
        }

        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--dev-toast-stack-gap, ${spacing[2]});
        }

        .title {
          margin: 0;
          font-size: var(--dev-toast-stack-font-size, ${typography.sizes.base});
          font-weight: var(--dev-toast-stack-font-weight, ${typography.weights.semibold});
        }

        .message {
          margin: 0;
          font-size: var(--dev-toast-stack-font-size, ${typography.sizes.sm});
          color: var(--dev-toast-stack-color, ${theme.text.secondary});
          line-height: ${typography.lineHeights.normal};
        }

        .close {
          background: transparent;
          border: none;
          color: var(--dev-toast-stack-color, ${theme.text.secondary});
          cursor: pointer;
          padding: var(--dev-toast-stack-padding, ${spacing[1]});
          border-radius: var(--dev-toast-stack-radius, ${borderRadius.sm});
          transition: opacity 0.15s ease;
        }

        .close:hover {
          opacity: 0.85;
        }

        .close:focus-visible {
          outline: 2px solid ${theme.accent.primary};
          outline-offset: 2px;
        }

        .bar {
          display: block;
          height: 4px;
          border-radius: var(--dev-toast-stack-radius, ${borderRadius.full});
          background: ${theme.accent.primary};
          width: 100%;
          opacity: 0.3;
        }

        .toast[data-variant="success"] {
          border-color: ${theme.status.success.border};
          color: ${theme.status.success.text};
        }

        .toast[data-variant="warning"] {
          border-color: ${theme.status.warning.border};
          color: ${theme.status.warning.text};
        }

        .toast[data-variant="danger"] {
          border-color: ${theme.status.danger.border};
          color: ${theme.status.danger.text};
        }
      </style>
      ${this._toasts
        .map(
          toast => `
            <div
              class="toast"
              data-id="${toast.id}"
              data-variant="${toast.variant}"
              role="${toast.variant === 'danger' ? 'alert' : 'status'}"
              aria-live="${toast.variant === 'danger' ? 'assertive' : 'polite'}"
              aria-atomic="true"
            >
              <div class="header">
                <p class="title">${escapeHtml(
                  toast.title || toast.variant.toUpperCase()
                )}</p>
                <button class="close" type="button" aria-label="Dismiss notification" data-id="${toast.id}">&times;</button>
              </div>
              <p class="message">${escapeHtml(toast.message)}</p>
              <span class="bar" aria-hidden="true"></span>
            </div>
          `
        )
        .join('')}
    `;

    this.attachEvents();
  }

  // Attach click handlers to dismiss buttons after each render.
  private attachEvents(): void {
    const closes = Array.from(
      this._shadowRoot.querySelectorAll<HTMLButtonElement>('.close')
    );
    closes.forEach(close =>
      close.addEventListener('click', () => {
        const id = close.dataset.id;
        if (id) this.removeToast(id);
      })
    );
  }

  private removeToast(id: string): void {
    this._toasts = this._toasts.filter(toast => toast.id !== id);
    const timeout = this.timeouts.get(id);
    if (timeout) {
      window.clearTimeout(timeout);
      this.timeouts.delete(id);
    }
    this.render();
  }

  // Schedule automatic removal; no-op for non-positive durations.
  private scheduleDismiss(id: string, duration: number): void {
    if (duration <= 0) return;
    const timeout = window.setTimeout(() => this.removeToast(id), duration);
    this.timeouts.set(id, timeout);
  }

  // Handle external queue events to add toasts without directly calling pushToast.
  private handleQueueEvent = (event: Event) => {
    if (!(event instanceof CustomEvent)) return;
    event.stopPropagation();
    this.pushToast((event.detail as Partial<ToastItem>) || {});
  };

}

customElements.define('dev-toast-stack', ToastStack);
