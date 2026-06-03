import { BaseComponent } from '../../base';
import { colors, spacing, borderRadius, getShadow } from '../../tokens';
import { onClickOutside, reducedMotionStyles } from '../../utils';
import type { BaseComponentProps, Booleanish } from '../props';

export type PopoverPlacement =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'left'
  | 'left-start'
  | 'left-end'
  | 'right'
  | 'right-start'
  | 'right-end';

export interface PopoverProps extends BaseComponentProps {
  placement?: PopoverPlacement | string;
  open?: Booleanish;
}

/**
 * Popover Component
 * Displays floating content anchored to a trigger element.
 *
 * @element dev-popover
 *
 * @attr {'top' | 'bottom' | 'left' | 'right' | 'top-start' | ...} [placement='bottom'] - The placement of the popover relative to its trigger.
 * @attr {boolean} [open=false] - Controls the open/closed state of the popover.
 * @attr {number} [offset=8] - The distance in pixels between the popover and its trigger.
 *
 * @slot - The content to be displayed inside the popover.
 *
 * @csspart content - The main popover content container.
 *
 * @cssprop --dev-popover-bg - The background color of the popover.
 * @cssprop --dev-popover-border-color - The border color of the popover.
 * @cssprop --dev-popover-radius - The border radius of the popover.
 * @cssprop --dev-popover-shadow - The box shadow of the popover.
 * @cssprop --dev-popover-padding - The padding of the popover content.
 *
 * @example
 * ```html
 * <button id="popover-trigger">Toggle Popover</button>
 * <dev-popover placement="bottom-start">
 *   <p>This is the popover content.</p>
 * </dev-popover>
 *
 * <script>
 *   const popover = document.querySelector('dev-popover');
 *   const trigger = document.getElementById('popover-trigger');
 *   popover.setTrigger(trigger);
 *   trigger.addEventListener('click', () => popover.toggle());
 * </script>
 * ```
 */
export class Popover extends BaseComponent {
  private _open: boolean = false;
  private _placement: PopoverPlacement = 'bottom';
  private _offset: number = 8;
  private triggerElement: HTMLElement | null = null;
  private _cleanupClickOutside: (() => void) | null = null;

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'open', 'placement', 'offset'];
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
        this._placement = (newValue as PopoverPlacement) || 'bottom';
        if (this._open) {
          this.updatePosition();
        }
        break;
      case 'offset':
        this._offset = parseInt(newValue) || 8;
        if (this._open) {
          this.updatePosition();
        }
        break;
    }
  }

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('keydown', this.handleEscape);
    window.addEventListener('resize', this.updatePosition);
    window.addEventListener('scroll', this.updatePosition, true);
  }

  disconnectedCallback() {
    document.removeEventListener('keydown', this.handleEscape);
    window.removeEventListener('resize', this.updatePosition);
    window.removeEventListener('scroll', this.updatePosition, true);
    this.removeClickOutside();
  }

  /**
   * Controls the open/closed state of the popover.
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
   * The placement of the popover relative to its trigger.
   * @type {PopoverPlacement}
   * @default 'bottom'
   */
  get placement(): PopoverPlacement {
    return this._placement;
  }

  set placement(value: PopoverPlacement) {
    this.setAttribute('placement', value);
  }

  /**
   * The distance in pixels between the popover and its trigger.
   * @type {number}
   * @default 8
   */
  get offset(): number {
    return this._offset;
  }

  set offset(value: number) {
    this.setAttribute('offset', String(value));
  }

  public show() {
    this.open = true;
  }

  public hide() {
    this.open = false;
  }

  public toggle() {
    this.open = !this.open;
  }

  public setTrigger(element: HTMLElement) {
    this.triggerElement = element;
    if (this._open) {
      this.updatePosition();
    }
  }

  private handleEscape = (e: KeyboardEvent) => {
    if (this._open && e.key === 'Escape') {
      e.preventDefault();
      this.hide();
    }
  };

  private updatePosition = () => {
    if (!this._open || !this.triggerElement) return;

    const content = this._shadowRoot.querySelector('.popover-content') as HTMLElement;
    if (!content) return;

    const triggerRect = this.triggerElement.getBoundingClientRect();
    const contentRect = content.getBoundingClientRect();
    const offset = this._offset;

    let top = 0;
    let left = 0;

    // Calculate position based on placement
    switch (this._placement) {
      case 'top':
        top = triggerRect.top - contentRect.height - offset;
        left = triggerRect.left + (triggerRect.width - contentRect.width) / 2;
        break;
      case 'top-start':
        top = triggerRect.top - contentRect.height - offset;
        left = triggerRect.left;
        break;
      case 'top-end':
        top = triggerRect.top - contentRect.height - offset;
        left = triggerRect.right - contentRect.width;
        break;
      case 'bottom':
        top = triggerRect.bottom + offset;
        left = triggerRect.left + (triggerRect.width - contentRect.width) / 2;
        break;
      case 'bottom-start':
        top = triggerRect.bottom + offset;
        left = triggerRect.left;
        break;
      case 'bottom-end':
        top = triggerRect.bottom + offset;
        left = triggerRect.right - contentRect.width;
        break;
      case 'left':
        top = triggerRect.top + (triggerRect.height - contentRect.height) / 2;
        left = triggerRect.left - contentRect.width - offset;
        break;
      case 'left-start':
        top = triggerRect.top;
        left = triggerRect.left - contentRect.width - offset;
        break;
      case 'left-end':
        top = triggerRect.bottom - contentRect.height;
        left = triggerRect.left - contentRect.width - offset;
        break;
      case 'right':
        top = triggerRect.top + (triggerRect.height - contentRect.height) / 2;
        left = triggerRect.right + offset;
        break;
      case 'right-start':
        top = triggerRect.top;
        left = triggerRect.right + offset;
        break;
      case 'right-end':
        top = triggerRect.bottom - contentRect.height;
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

        .popover-content {
          position: fixed;
          z-index: 1000;
          background: var(--dev-popover-bg, ${theme.background.elevated});
          border: 1px solid var(--dev-popover-border-color, ${theme.border.default});
          border-radius: var(--dev-popover-radius, ${borderRadius.md});
          box-shadow: var(--dev-popover-shadow, ${getShadow(this._theme, 'subtle')});
          padding: var(--dev-popover-padding, ${spacing[4]});
          max-width: 320px;
          opacity: ${this._open ? '1' : '0'};
          visibility: ${this._open ? 'visible' : 'hidden'};
          transition: opacity 0.2s ease, visibility 0.2s ease;
          pointer-events: ${this._open ? 'auto' : 'none'};
        }

        .popover-content:focus {
          outline: 2px solid ${theme.accent.primary};
          outline-offset: 2px;
        }
        ${reducedMotionStyles()}
      </style>
      <div
        class="popover-content"
        part="content"
        role="dialog"
        aria-modal="false"
        tabindex="-1"
      >
        <slot></slot>
      </div>
    `;

    if (this._open) {
      // Use requestAnimationFrame to ensure layout is complete
      requestAnimationFrame(() => this.updatePosition());
      this.bindClickOutside();
    } else {
      this.removeClickOutside();
    }
  }

  private bindClickOutside(): void {
    if (this._cleanupClickOutside) return;
    const content = this._shadowRoot.querySelector('.popover-content') as HTMLElement | null;
    if (!content) return;
    const ignore: HTMLElement[] = [];
    if (this.triggerElement) {
      ignore.push(this.triggerElement);
    }
    this._cleanupClickOutside = onClickOutside(content, () => this.hide(), {
      ignoreElements: ignore,
    });
  }

  private removeClickOutside(): void {
    this._cleanupClickOutside?.();
    this._cleanupClickOutside = null;
  }
}

customElements.define('dev-popover', Popover);
