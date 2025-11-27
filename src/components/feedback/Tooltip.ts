import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius, shadows } from '../../tokens';

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

export class Tooltip extends BaseComponent {
  // Tooltip content, placement, open flag, and id for aria-describedby wiring.
  private _text: string = '';
  private _placement: TooltipPlacement = 'top';
  private _open: boolean = false;
  private _id: string = `tooltip-${Math.random().toString(36).slice(2)}`;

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
        this.render();
        break;
    }
  }

  connectedCallback() {
    super.connectedCallback();
    this.render();
  }

  protected render(): void {
    const theme = colors[this._theme];
    const placements: Record<TooltipPlacement, string> = {
      top: 'translate(-50%, -8px)',
      bottom: 'translate(-50%, 8px)',
      left: 'translate(calc(-100% - 8px), -50%)',
      right: 'translate(calc(100% + 8px), -50%)',
    };

    const positionStyles: Record<TooltipPlacement, string> = {
      top: `
        bottom: calc(100% + ${spacing[2]});
        left: 50%;
        transform: ${placements.top};
      `,
      bottom: `
        top: calc(100% + ${spacing[2]});
        left: 50%;
        transform: ${placements.bottom};
      `,
      left: `
        right: calc(100% + ${spacing[2]});
        top: 50%;
        transform: ${placements.left};
      `,
      right: `
        left: calc(100% + ${spacing[2]});
        top: 50%;
        transform: ${placements.right};
      `,
    };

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
          position: absolute;
          padding: ${spacing[2]} ${spacing[3]};
          background: ${theme.background.code};
          color: ${theme.text.inverse};
          border-radius: ${borderRadius.sm};
          font-family: ${typography.fonts.sans};
          font-size: ${typography.sizes.sm};
          line-height: ${typography.lineHeights.normal};
          white-space: nowrap;
          pointer-events: none;
          opacity: ${this._open ? '1' : '0'};
          transform-origin: 50% 50%;
          transform: ${this._open ? 'translate(0,0)' : 'translate(0,4px)'};
          transition: opacity 0.15s ease, transform 0.15s ease;
          border: 1px solid ${theme.border.subtle};
          box-shadow: ${shadows.sm};
          z-index: 10;
          ${positionStyles[this._placement]}
        }
      </style>
      <span class="trigger" part="trigger">
        <slot name="trigger"></slot>
      </span>
      <div class="tooltip" role="tooltip" id="${this._id}">
        ${this._text ? this.escapeHtml(this._text) : '<slot></slot>'}
      </div>
    `;

    this.attachEvents();
  }

  // Wire trigger slot elements for hover/focus show/hide and aria-describedby linkage.
  private attachEvents(): void {
    const triggerSlot = this._shadowRoot.querySelector(
      'slot[name="trigger"]'
    ) as HTMLSlotElement | null;
    const tooltip = this._shadowRoot.querySelector('.tooltip') as
      | HTMLElement
      | null;

    const show = () => {
      this._open = true;
      if (tooltip) tooltip.style.opacity = '1';
    };
    const hide = () => {
      this._open = false;
      if (tooltip) tooltip.style.opacity = '0';
    };

    const assignAria = () => {
      const assigned = triggerSlot?.assignedElements({ flatten: true }) || [];
      assigned.forEach(node => {
        if (node instanceof HTMLElement) {
          node.setAttribute('aria-describedby', this._id);
          node.addEventListener('mouseenter', show);
          node.addEventListener('mouseleave', hide);
          node.addEventListener('focus', show);
          node.addEventListener('blur', hide);
        }
      });
    };

    assignAria();
    triggerSlot?.addEventListener('slotchange', assignAria);
  }

  private escapeHtml(text: string): string {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

customElements.define('dev-tooltip', Tooltip);
