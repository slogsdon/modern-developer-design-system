/**
 * Scroll Area Component
 * Provides a scrollable container with custom-styled scrollbars
 * - Custom scrollbar styling matching theme
 * - Horizontal and vertical scrolling support
 * - Optional scroll indicators
 * - Smooth scrolling behavior
 */

import { BaseComponent } from '../../base';
import { colors, spacing, borderRadius } from '../../tokens';
import type { BaseComponentProps } from '../props';

export type ScrollAreaOrientation = 'vertical' | 'horizontal' | 'both';

export interface ScrollAreaProps extends BaseComponentProps {
  'max-height'?: string;
  'max-width'?: string;
  orientation?: ScrollAreaOrientation | string;
}

export class ScrollArea extends BaseComponent {
  private _orientation: ScrollAreaOrientation = 'vertical';
  private _maxHeight: string = '';
  private _maxWidth: string = '';

  static get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'orientation',
      'max-height',
      'max-width',
    ];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'orientation':
        this._orientation = (newValue as ScrollAreaOrientation) || 'vertical';
        this.render();
        break;
      case 'max-height':
        this._maxHeight = newValue || '';
        this.render();
        break;
      case 'max-width':
        this._maxWidth = newValue || '';
        this.render();
        break;
    }
  }

  get orientation(): ScrollAreaOrientation {
    return this._orientation;
  }

  set orientation(value: ScrollAreaOrientation) {
    this.setAttribute('orientation', value);
  }

  get maxHeight(): string {
    return this._maxHeight;
  }

  set maxHeight(value: string) {
    this.setAttribute('max-height', value);
  }

  get maxWidth(): string {
    return this._maxWidth;
  }

  set maxWidth(value: string) {
    this.setAttribute('max-width', value);
  }

  protected render(): void {
    const theme = colors[this._theme];

    const overflowX =
      this._orientation === 'horizontal' || this._orientation === 'both'
        ? 'auto'
        : 'hidden';

    const overflowY =
      this._orientation === 'vertical' || this._orientation === 'both'
        ? 'auto'
        : 'hidden';

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          position: relative;
        }

        .scroll-area {
          width: 100%;
          height: 100%;
          ${this._maxHeight ? `max-height: ${this._maxHeight};` : ''}
          ${this._maxWidth ? `max-width: ${this._maxWidth};` : ''}
          overflow-x: ${overflowX};
          overflow-y: ${overflowY};
          scroll-behavior: smooth;
          position: relative;
        }

        /* Custom scrollbar styling */
        .scroll-area::-webkit-scrollbar {
          width: 12px;
          height: 12px;
        }

        .scroll-area::-webkit-scrollbar-track {
          background: var(--dev-scroll-area-bg, ${theme.background.elevated});
          border-radius: var(--dev-scroll-area-radius, ${borderRadius.sm});
        }

        .scroll-area::-webkit-scrollbar-thumb {
          background: ${theme.border.default};
          border-radius: var(--dev-scroll-area-radius, ${borderRadius.sm});
          border: 2px solid ${theme.background.elevated};
          transition: background 0.2s ease;
        }

        .scroll-area::-webkit-scrollbar-thumb:hover {
          background: ${theme.text.secondary};
        }

        .scroll-area::-webkit-scrollbar-thumb:active {
          background: ${theme.text.primary};
        }

        .scroll-area::-webkit-scrollbar-corner {
          background: var(--dev-scroll-area-bg, ${theme.background.elevated});
        }

        /* Firefox scrollbar styling */
        .scroll-area {
          scrollbar-width: thin;
          scrollbar-color: ${theme.border.default} ${theme.background.elevated};
        }

        /* Content wrapper */
        .scroll-content {
          min-width: min-content;
          padding: var(--dev-scroll-area-padding, ${spacing[1]});
        }

        /* Scroll indicators */
        .scroll-indicator {
          position: absolute;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.2s ease;
          z-index: 1;
        }

        .scroll-indicator.visible {
          opacity: 1;
        }

        .scroll-indicator-top,
        .scroll-indicator-bottom {
          left: 0;
          right: 12px;
          height: 24px;
        }

        .scroll-indicator-top {
          top: 0;
          background: linear-gradient(
            to bottom,
            ${theme.background.primary},
            transparent
          );
        }

        .scroll-indicator-bottom {
          bottom: 0;
          background: linear-gradient(
            to top,
            ${theme.background.primary},
            transparent
          );
        }

        .scroll-indicator-left,
        .scroll-indicator-right {
          top: 0;
          bottom: 12px;
          width: 24px;
        }

        .scroll-indicator-left {
          left: 0;
          background: linear-gradient(
            to right,
            ${theme.background.primary},
            transparent
          );
        }

        .scroll-indicator-right {
          right: 0;
          background: linear-gradient(
            to left,
            ${theme.background.primary},
            transparent
          );
        }
      </style>
      <div class="scroll-indicator scroll-indicator-top"></div>
      <div class="scroll-indicator scroll-indicator-bottom"></div>
      <div class="scroll-indicator scroll-indicator-left"></div>
      <div class="scroll-indicator scroll-indicator-right"></div>
      <div class="scroll-area">
        <div class="scroll-content">
          <slot></slot>
        </div>
      </div>
    `;

    this.setupScrollIndicators();
  }

  private setupScrollIndicators() {
    const scrollArea = this._shadowRoot.querySelector('.scroll-area') as HTMLElement;
    if (!scrollArea) return;

    const updateIndicators = () => {
      const topIndicator = this._shadowRoot.querySelector('.scroll-indicator-top');
      const bottomIndicator = this._shadowRoot.querySelector('.scroll-indicator-bottom');
      const leftIndicator = this._shadowRoot.querySelector('.scroll-indicator-left');
      const rightIndicator = this._shadowRoot.querySelector('.scroll-indicator-right');

      const { scrollTop, scrollHeight, clientHeight, scrollLeft, scrollWidth, clientWidth } = scrollArea;

      // Vertical indicators
      if (this._orientation === 'vertical' || this._orientation === 'both') {
        const canScrollUp = scrollTop > 0;
        const canScrollDown = scrollTop < scrollHeight - clientHeight - 1;

        topIndicator?.classList.toggle('visible', canScrollUp);
        bottomIndicator?.classList.toggle('visible', canScrollDown);
      }

      // Horizontal indicators
      if (this._orientation === 'horizontal' || this._orientation === 'both') {
        const canScrollLeft = scrollLeft > 0;
        const canScrollRight = scrollLeft < scrollWidth - clientWidth - 1;

        leftIndicator?.classList.toggle('visible', canScrollLeft);
        rightIndicator?.classList.toggle('visible', canScrollRight);
      }
    };

    scrollArea.addEventListener('scroll', updateIndicators);

    // Initial check
    requestAnimationFrame(updateIndicators);

    // Observe content changes
    const observer = new ResizeObserver(updateIndicators);
    observer.observe(scrollArea);
  }
}

customElements.define('dev-scroll-area', ScrollArea);
