import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius, getShadow } from '../../tokens';
import { escapeHtml, onClickOutside, reducedMotionStyles } from '../../utils';
import type { BaseComponentProps, Booleanish } from '../props';

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipProps extends BaseComponentProps {
  text?: string;
  placement?: TooltipPlacement | string;
  open?: Booleanish;
}

/**
 * Tooltip Component
 * Displays a small, informational pop-up when an element is hovered or focused.
 *
 * @element dev-tooltip
 *
 * @attr {string} [text] - The text content of the tooltip.
 * @attr {'top' | 'bottom' | 'left' | 'right'} [placement='top'] - The placement of the tooltip relative to its trigger.
 * @attr {boolean} [open=false] - Controls the open/closed state of the tooltip.
 *
 * @slot trigger - The element that triggers the tooltip.
 * @slot - The content of the tooltip (if `text` attribute is not used).
 *
 * @csspart trigger - The container for the trigger element.
 * @csspart tooltip - The main tooltip content container.
 *
 * @cssprop --dev-tooltip-padding - The padding of the tooltip.
 * @cssprop --dev-tooltip-bg - The background color of the tooltip.
 * @cssprop --dev-tooltip-color - The text color of the tooltip.
 * @cssprop --dev-tooltip-radius - The border radius of the tooltip.
 * @cssprop --dev-tooltip-font-family - The font family for the tooltip text.
 * @cssprop --dev-tooltip-font-size - The font size for the tooltip text.
 * @cssprop --dev-tooltip-border-color - The border color of the tooltip.
 * @cssprop --dev-tooltip-shadow - The box shadow of the tooltip.
 *
 * @example
 * ```html
 * <dev-tooltip text="This is a tooltip">
 *   <dev-button slot="trigger">Hover me</dev-button>
 * </dev-tooltip>
 *
 * <dev-tooltip placement="bottom">
 *   <dev-button slot="trigger">Another trigger</dev-button>
 *   <div style="padding: 8px;">Rich <b>HTML</b> content</div>
 * </dev-tooltip>
 * ```
 */
export class Tooltip extends BaseComponent {
  // Tooltip content, placement, open flag, and id for aria-describedby wiring.
  private _text: string = '';
  private _placement: TooltipPlacement = 'top';
  private _open: boolean = false;
  private _id: string = `tooltip-${Math.random().toString(36).slice(2)}`;
  private _triggerElements: HTMLElement[] = [];
  private _cleanupClickOutside: (() => void) | null = null;
  private showTooltip = () => this.setOpenState(true);
  private hideTooltip = () => this.setOpenState(false);
  private handleResize = () => this.positionTooltip();

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'text', 'placement', 'open'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    switch (name) {
      case 'text':
        this._text = newValue || '';
        this.render();
        break;
      case 'placement':
        this._placement = (newValue as TooltipPlacement) || 'top';
        this.render();
        break;
      case 'open':
        this._open = newValue !== null;
        this.updateTooltipState();
        break;
    }
  }

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('resize', this.handleResize);
  }

  disconnectedCallback() {
    this.detachTriggerEvents();
    this.removeClickOutside();
    window.removeEventListener('resize', this.handleResize);
  }

  protected render(): void {
    const theme = colors[this._theme];
    // Re-render to apply placement, text, and theme tokens to the tooltip UI.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-block;
          position: relative;
        }

        .trigger {
          display: inline-flex;
          align-items: center;
        }

        .tooltip {
          position: fixed;
          inset: 0 auto auto 0;
          transform: translate(-9999px, -9999px);
          padding: var(--dev-tooltip-padding, ${spacing[2]}) ${spacing[3]};
          background: var(--dev-tooltip-bg, ${theme.background.code});
          color: var(--dev-tooltip-color, ${theme.text.inverse});
          border-radius: var(--dev-tooltip-radius, ${borderRadius.sm});
          font-family: var(--dev-tooltip-font-family, ${typography.fonts.serif});
          font-size: var(--dev-tooltip-font-size, ${typography.sizes.sm});
          line-height: ${typography.lineHeights.normal};
          white-space: nowrap;
          pointer-events: none;
          opacity: 0;
          transform-origin: 50% 50%;
          transform: var(--tooltip-transform) translateY(4px);
          transition: opacity 0.15s ease, transform 0.15s ease;
          border: 1px solid var(--dev-tooltip-border-color, ${theme.border.subtle});
          box-shadow: var(--dev-tooltip-shadow, ${getShadow(this._theme, 'subtle')});
          z-index: 10;
        }

        .tooltip.open {
          opacity: 1;
        }
        ${reducedMotionStyles()}
      </style>
      <span class="trigger" part="trigger">
        <slot name="trigger"></slot>
      </span>
      <div class="tooltip${this._open ? ' open' : ''}" part="tooltip" role="tooltip" id="${this._id}" aria-hidden="${this._open ? 'false' : 'true'}">
        ${this._text ? escapeHtml(this._text) : '<slot></slot>'}
      </div>
    `;

    this.attachEvents();
    this.updateTooltipState();
  }

  // Wire trigger slot elements for hover/focus show/hide and aria-describedby linkage.
  private attachEvents(): void {
    const triggerSlot = this._shadowRoot.querySelector(
      'slot[name="trigger"]'
    ) as HTMLSlotElement | null;
    const assignAria = () => {
      this.detachTriggerEvents();
      const assigned = triggerSlot?.assignedElements({ flatten: true }) || [];
      assigned.forEach(node => {
        if (node instanceof HTMLElement) {
          node.setAttribute('aria-describedby', this._id);
          node.addEventListener('mouseenter', this.showTooltip);
          node.addEventListener('mouseleave', this.hideTooltip);
          node.addEventListener('focus', this.showTooltip);
          node.addEventListener('blur', this.hideTooltip);
          this._triggerElements.push(node);
        }
      });
      this.positionTooltip();
    };

    assignAria();
    triggerSlot?.addEventListener('slotchange', assignAria);
  }

  private detachTriggerEvents(): void {
    this._triggerElements.forEach(node => {
      node.removeEventListener('mouseenter', this.showTooltip);
      node.removeEventListener('mouseleave', this.hideTooltip);
      node.removeEventListener('focus', this.showTooltip);
      node.removeEventListener('blur', this.hideTooltip);
    });
    this._triggerElements = [];
  }

  private setOpenState(isOpen: boolean): void {
    this._open = isOpen;
    this.updateTooltipState();
  }

  private updateTooltipState(): void {
    const tooltip = this._shadowRoot.querySelector('.tooltip') as
      | HTMLElement
      | null;
    if (tooltip) {
      tooltip.classList.toggle('open', this._open);
      tooltip.setAttribute('aria-hidden', this._open ? 'false' : 'true');
      this.positionTooltip();
    }
    if (this._open) {
      this.bindClickOutside();
    } else {
      this.removeClickOutside();
    }
  }

  private positionTooltip(): void {
    const tooltip = this._shadowRoot.querySelector('.tooltip') as
      | HTMLElement
      | null;
    if (!tooltip) return;

    const trigger = this._triggerElements[0];
    const anchor = trigger || this;
    const hostRect = anchor.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();
    const rootFont =
      parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const gap = (parseFloat(spacing[2]) || 0.5) * rootFont;
    const margin = 8;

    let top = 0;
    let left = 0;

    switch (this._placement) {
      case 'top':
        top = hostRect.top - tooltipRect.height - gap;
        left = hostRect.left + hostRect.width / 2 - tooltipRect.width / 2;
        break;
      case 'bottom':
        top = hostRect.bottom + gap;
        left = hostRect.left + hostRect.width / 2 - tooltipRect.width / 2;
        break;
      case 'left':
        top = hostRect.top + hostRect.height / 2 - tooltipRect.height / 2;
        left = hostRect.left - tooltipRect.width - gap;
        break;
      case 'right':
      default:
        top = hostRect.top + hostRect.height / 2 - tooltipRect.height / 2;
        left = hostRect.right + gap;
        break;
    }

    // Clamp to viewport with a small margin to avoid off-screen positioning.
    left = Math.max(margin, Math.min(left, window.innerWidth - tooltipRect.width - margin));
    top = Math.max(margin, Math.min(top, window.innerHeight - tooltipRect.height - margin));

    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;

    // Small translate for the fade/slide interaction.
    const translateY = this._open ? 0 : 4;
    tooltip.style.transform = `translate(0, ${translateY}px)`;
  }

  private bindClickOutside(): void {
    const tooltip = this._shadowRoot.querySelector('.tooltip') as HTMLElement | null;
    if (!tooltip || this._cleanupClickOutside) return;
    this._cleanupClickOutside = onClickOutside(tooltip, () => this.setOpenState(false), {
      ignoreElements: this._triggerElements,
    });
  }

  private removeClickOutside(): void {
    this._cleanupClickOutside?.();
    this._cleanupClickOutside = null;
  }

}

customElements.define('dev-tooltip', Tooltip);
