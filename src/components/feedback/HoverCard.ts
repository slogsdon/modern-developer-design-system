/**
 * Hover Card Component
 * Displays rich content when hovering over a trigger element
 * - Appears on hover with delay
 * - Supports multiple placement positions
 * - Automatic positioning adjustment
 * - Stays open when hovering the card itself
 */

import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius, getShadow } from '../../tokens';
import { onClickOutside, reducedMotionStyles } from '../../utils';
import type { BaseComponentProps, Booleanish, Numberish } from '../props';

export type HoverCardPlacement = 'top' | 'bottom' | 'left' | 'right';

export interface HoverCardProps extends BaseComponentProps {
  placement?: HoverCardPlacement | string;
  open?: Booleanish;
  'open-delay'?: Numberish;
  'close-delay'?: Numberish;
}

export class HoverCard extends BaseComponent {
  private _open: boolean = false;
  private _placement: HoverCardPlacement = 'top';
  private _openDelay: number = 200;
  private _closeDelay: number = 300;
  private openTimeout: number | null = null;
  private closeTimeout: number | null = null;
  private triggerElement: HTMLElement | null = null;
  private _cleanupClickOutside: (() => void) | null = null;

  static get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'open',
      'placement',
      'open-delay',
      'close-delay',
    ];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'open':
        this._open = newValue !== null;
        this.render();
        if (this._open) {
          this.updatePosition();
        }
        break;
      case 'placement':
        this._placement = (newValue as HoverCardPlacement) || 'top';
        if (this._open) {
          this.updatePosition();
        }
        break;
      case 'open-delay':
        this._openDelay = parseInt(newValue) || 200;
        break;
      case 'close-delay':
        this._closeDelay = parseInt(newValue) || 300;
        break;
    }
  }

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('resize', this.updatePosition);
    window.addEventListener('scroll', this.updatePosition, true);
  }

  disconnectedCallback() {
    this.clearTimeouts();
    window.removeEventListener('resize', this.updatePosition);
    window.removeEventListener('scroll', this.updatePosition, true);
    this.removeClickOutside();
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

  get placement(): HoverCardPlacement {
    return this._placement;
  }

  set placement(value: HoverCardPlacement) {
    this.setAttribute('placement', value);
  }

  get openDelay(): number {
    return this._openDelay;
  }

  set openDelay(value: number) {
    this.setAttribute('open-delay', String(value));
  }

  get closeDelay(): number {
    return this._closeDelay;
  }

  set closeDelay(value: number) {
    this.setAttribute('close-delay', String(value));
  }

  public setTrigger(element: HTMLElement) {
    if (this.triggerElement) {
      this.triggerElement.removeEventListener('mouseenter', this.handleTriggerEnter);
      this.triggerElement.removeEventListener('mouseleave', this.handleTriggerLeave);
    }

    this.triggerElement = element;
    this.triggerElement.addEventListener('mouseenter', this.handleTriggerEnter);
    this.triggerElement.addEventListener('mouseleave', this.handleTriggerLeave);
  }

  private handleTriggerEnter = () => {
    this.clearTimeouts();
    this.openTimeout = window.setTimeout(() => {
      this.open = true;
    }, this._openDelay);
  };

  private handleTriggerLeave = () => {
    this.clearTimeouts();
    this.closeTimeout = window.setTimeout(() => {
      this.open = false;
    }, this._closeDelay);
  };

  private handleCardEnter = () => {
    this.clearTimeouts();
  };

  private handleCardLeave = () => {
    this.clearTimeouts();
    this.closeTimeout = window.setTimeout(() => {
      this.open = false;
    }, this._closeDelay);
  };

  private clearTimeouts() {
    if (this.openTimeout !== null) {
      clearTimeout(this.openTimeout);
      this.openTimeout = null;
    }
    if (this.closeTimeout !== null) {
      clearTimeout(this.closeTimeout);
      this.closeTimeout = null;
    }
  }

  private updatePosition = () => {
    if (!this._open || !this.triggerElement) return;

    const content = this._shadowRoot.querySelector('.hover-card-content') as HTMLElement;
    if (!content) return;

    const triggerRect = this.triggerElement.getBoundingClientRect();
    const contentRect = content.getBoundingClientRect();
    const offset = 8;

    let top = 0;
    let left = 0;

    switch (this._placement) {
      case 'top':
        top = triggerRect.top - contentRect.height - offset;
        left = triggerRect.left + (triggerRect.width - contentRect.width) / 2;
        break;
      case 'bottom':
        top = triggerRect.bottom + offset;
        left = triggerRect.left + (triggerRect.width - contentRect.width) / 2;
        break;
      case 'left':
        top = triggerRect.top + (triggerRect.height - contentRect.height) / 2;
        left = triggerRect.left - contentRect.width - offset;
        break;
      case 'right':
        top = triggerRect.top + (triggerRect.height - contentRect.height) / 2;
        left = triggerRect.right + offset;
        break;
    }

    // Adjust for viewport boundaries
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    if (left + contentRect.width > viewportWidth) {
      left = viewportWidth - contentRect.width - offset;
    }
    if (left < offset) {
      left = offset;
    }
    if (top + contentRect.height > viewportHeight) {
      top = viewportHeight - contentRect.height - offset;
    }
    if (top < offset) {
      top = offset;
    }

    content.style.top = `${top}px`;
    content.style.left = `${left}px`;
  };

  protected render(): void {
    const theme = colors[this._theme];

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: contents;
        }

        .hover-card-trigger {
          display: inline-block;
          cursor: default;
        }

        .hover-card-content {
          position: fixed;
          z-index: 1000;
          background: var(--dev-hover-card-bg, ${theme.background.elevated});
          border: 1px solid var(--dev-hover-card-border-color, ${theme.border.default});
          border-radius: var(--dev-hover-card-radius, ${borderRadius.md});
          box-shadow: var(--dev-hover-card-shadow, ${getShadow(this._theme, 'subtle')});
          padding: var(--dev-hover-card-padding, ${spacing[4]});
          min-width: 240px;
          max-width: 360px;
          opacity: ${this._open ? '1' : '0'};
          visibility: ${this._open ? 'visible' : 'hidden'};
          transform: ${this._open ? 'scale(1)' : 'scale(0.95)'};
          transition: opacity 0.15s ease, visibility 0.15s ease, transform 0.15s ease;
          pointer-events: ${this._open ? 'auto' : 'none'};
        }

        .hover-card-header {
          margin-bottom: ${spacing[3]};
        }

        .hover-card-title {
          font-family: var(--dev-hover-card-font-family, ${typography.fonts.serif});
          font-size: var(--dev-hover-card-font-size, ${typography.sizes.base});
          font-weight: var(--dev-hover-card-font-weight, ${typography.weights.semibold});
          color: var(--dev-hover-card-color, ${theme.text.primary});
          margin: 0 0 ${spacing[1]} 0;
        }

        .hover-card-description {
          font-family: var(--dev-hover-card-font-family, ${typography.fonts.serif});
          font-size: var(--dev-hover-card-font-size, ${typography.sizes.sm});
          color: var(--dev-hover-card-color, ${theme.text.secondary});
          margin: 0;
          line-height: ${typography.lineHeights.relaxed};
        }
        ${reducedMotionStyles()}
      </style>
      <div class="hover-card-trigger">
        <slot name="trigger"></slot>
      </div>
      <div
        class="hover-card-content"
        role="tooltip"
      >
        <div class="hover-card-header">
          <slot name="title"></slot>
          <slot name="description"></slot>
        </div>
        <slot></slot>
      </div>
    `;

    // Add event listeners to card content
    const content = this._shadowRoot.querySelector('.hover-card-content');
    if (content) {
      content.addEventListener('mouseenter', this.handleCardEnter);
      content.addEventListener('mouseleave', this.handleCardLeave);
    }

    if (this._open) {
      requestAnimationFrame(() => this.updatePosition());
      this.bindClickOutside();
    } else {
      this.removeClickOutside();
    }
  }

  private bindClickOutside(): void {
    const content = this._shadowRoot.querySelector('.hover-card-content') as HTMLElement | null;
    if (!content || this._cleanupClickOutside) return;
    const ignore: HTMLElement[] = [];
    if (this.triggerElement) {
      ignore.push(this.triggerElement);
    }
    this._cleanupClickOutside = onClickOutside(content, () => {
      this.clearTimeouts();
      this.open = false;
    }, { ignoreElements: ignore });
  }

  private removeClickOutside(): void {
    this._cleanupClickOutside?.();
    this._cleanupClickOutside = null;
  }
}

customElements.define('dev-hover-card', HoverCard);
