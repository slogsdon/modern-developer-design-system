import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, typography, spacing, borderRadius, getShadow } from '../../tokens';
import type { BaseComponentProps, Booleanish, Numberish } from '../props';

export interface CarouselProps extends BaseComponentProps {
  'current-index'?: Numberish;
  'auto-play'?: Booleanish;
  interval?: Numberish;
  loop?: Booleanish;
  'show-indicators'?: Booleanish;
  'show-controls'?: Booleanish;
}

export interface CarouselEventMap extends ComponentEventMap {
  'dev-carousel:change': CustomEvent<{
    currentIndex: number;
    slideCount: number;
  }>;
}

/**
 * Carousel Component
 * Content slider/carousel for cycling through items.
 *
 * @element dev-carousel
 *
 * @fires {CustomEvent<{ currentIndex: number; slideCount: number; }>} dev-carousel:change - Fired when the current slide changes.
 *
 * @attr {number} [current-index=0] - The index of the currently active slide.
 * @attr {boolean} [auto-play=false] - Whether the carousel should automatically advance to the next slide.
 * @attr {number} [interval=3000] - The time in milliseconds between automatic slide transitions.
 * @attr {boolean} [loop=false] - Whether the carousel should loop back to the beginning when it reaches the end.
 * @attr {boolean} [show-indicators=true] - Whether to display the slide indicators.
 * @attr {boolean} [show-controls=true] - Whether to display the next/previous slide controls.
 *
 * @slot - The slides of the carousel. Each direct child element is treated as a slide.
 *
 * @csspart container - The main container of the carousel.
 * @csspart track - The track that holds the slides.
 * @csspart controls - The container for the next/previous buttons.
 * @csspart prev-button - The button to go to the previous slide.
 * @csspart next-button - The button to go to the next slide.
 * @csspart indicators - The container for the slide indicators.
 * @csspart indicator - A single slide indicator.
 *
 * @cssprop --dev-carousel-radius - The border radius of the carousel.
 * @cssprop --dev-carousel-bg - The background color of the carousel.
 * @cssprop --dev-carousel-button-size - The size of the next/previous buttons.
 * @cssprop --dev-carousel-button-bg - The background color of the next/previous buttons.
 * @cssprop --dev-carousel-button-border-color - The border color of the next/previous buttons.
 * @cssprop --dev-carousel-button-radius - The border radius of the next/previous buttons.
 * @cssprop --dev-carousel-button-color - The text color of the next/previous buttons.
 * @cssprop --dev-carousel-button-font-size - The font size of the next/previous buttons.
 * @cssprop --dev-carousel-button-transition - The transition for the next/previous buttons.
 * @cssprop --dev-carousel-button-shadow - The box shadow for the next/previous buttons.
 * @cssprop --dev-carousel-button-hover-bg - The background color of the next/previous buttons on hover.
 * @cssprop --dev-carousel-button-hover-color - The text color of the next/previous buttons on hover.
 * @cssprop --dev-carousel-button-hover-border-color - The border color of the next/previous buttons on hover.
 * @cssprop --dev-carousel-gap - The gap between the slide indicators.
 *
 * @example
 * ```html
 * <dev-carousel auto-play loop>
 *   <div>Slide 1</div>
 *   <div>Slide 2</div>
 *   <div>Slide 3</div>
 * </dev-carousel>
 * ```
 */
export class Carousel extends BaseComponent<CarouselEventMap> {
  private _currentIndex: number = 0;
  private _autoPlay: boolean = false;
  private _interval: number = 3000;
  private _loop: boolean = false;
  private _showIndicators: boolean = true;
  private _showControls: boolean = true;
  private autoPlayInterval?: number;
  private slideCount: number = 0;
  private touchStartX: number = 0;
  private touchEndX: number = 0;
  private _ignoreSlotChange: boolean = false;

  static get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'current-index',
      'auto-play',
      'interval',
      'loop',
      'show-indicators',
      'show-controls',
    ];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'current-index':
        this._currentIndex = parseInt(newValue) || 0;
        this.render();
        break;
      case 'auto-play':
        this._autoPlay = newValue !== null;
        if (this._autoPlay) {
          this.startAutoPlay();
        } else {
          this.stopAutoPlay();
        }
        break;
      case 'interval':
        this._interval = parseInt(newValue) || 3000;
        if (this._autoPlay) {
          this.stopAutoPlay();
          this.startAutoPlay();
        }
        break;
      case 'loop':
        this._loop = newValue !== null;
        this.render();
        break;
      case 'show-indicators':
        this._showIndicators = newValue !== null;
        this.render();
        break;
      case 'show-controls':
        this._showControls = newValue !== null;
        this.render();
        break;
    }
  }

  connectedCallback() {
    super.connectedCallback();
    this.countSlides();
    if (this._autoPlay) {
      this.startAutoPlay();
    }
    document.addEventListener('keydown', this.handleKeyDown);
  }

  disconnectedCallback() {
    this.stopAutoPlay();
    document.removeEventListener('keydown', this.handleKeyDown);
  }

  /**
   * The index of the currently active slide.
   * @type {number}
   * @default 0
   */
  get currentIndex(): number {
    return this._currentIndex;
  }

  set currentIndex(value: number) {
    this.setAttribute('current-index', String(value));
  }

  /**
   * Whether the carousel should automatically advance to the next slide.
   * @type {boolean}
   * @default false
   */
  get autoPlay(): boolean {
    return this._autoPlay;
  }

  set autoPlay(value: boolean) {
    if (value) {
      this.setAttribute('auto-play', '');
    } else {
      this.removeAttribute('auto-play');
    }
  }

  /**
   * The time in milliseconds between automatic slide transitions.
   * @type {number}
   * @default 3000
   */
  get interval(): number {
    return this._interval;
  }

  set interval(value: number) {
    this.setAttribute('interval', String(value));
  }

  /**
   * Whether the carousel should loop back to the beginning when it reaches the end.
   * @type {boolean}
   * @default false
   */
  get loop(): boolean {
    return this._loop;
  }

  set loop(value: boolean) {
    if (value) {
      this.setAttribute('loop', '');
    } else {
      this.removeAttribute('loop');
    }
  }

  private countSlides() {
    const slot = this._shadowRoot.querySelector('slot');
    if (slot) {
      const nodes = slot.assignedElements();
      this.slideCount = nodes.length;
    }
  }

  private startAutoPlay() {
    this.stopAutoPlay();
    this.autoPlayInterval = window.setInterval(() => {
      this.next();
    }, this._interval);
  }

  private stopAutoPlay() {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
      this.autoPlayInterval = undefined;
    }
  }

  public next() {
    if (this._currentIndex < this.slideCount - 1) {
      this.currentIndex = this._currentIndex + 1;
    } else if (this._loop) {
      this.currentIndex = 0;
    }
  }

  public previous() {
    if (this._currentIndex > 0) {
      this.currentIndex = this._currentIndex - 1;
    } else if (this._loop) {
      this.currentIndex = this.slideCount - 1;
    }
  }

  public goToSlide(index: number) {
    if (index >= 0 && index < this.slideCount) {
      this.currentIndex = index;
    }
  }

  private handleKeyDown = (e: KeyboardEvent) => {
    if (!this.matches(':focus-within')) return;

    switch (e.key) {
      case 'ArrowLeft':
        e.preventDefault();
        this.previous();
        break;
      case 'ArrowRight':
        e.preventDefault();
        this.next();
        break;
    }
  };

  private handleTouchStart = (e: TouchEvent) => {
    this.touchStartX = e.touches[0].clientX;
  };

  private handleTouchMove = (e: TouchEvent) => {
    this.touchEndX = e.touches[0].clientX;
  };

  private handleTouchEnd = () => {
    const swipeThreshold = 50;
    const diff = this.touchStartX - this.touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        this.next();
      } else {
        this.previous();
      }
    }

    this.touchStartX = 0;
    this.touchEndX = 0;
  };

  private handleSlotChange = () => {
    if (this._ignoreSlotChange) return;

    const previousCount = this.slideCount;
    this.countSlides();

    const maxIndex = Math.max(0, this.slideCount - 1);
    if (this._currentIndex > maxIndex) {
      this.currentIndex = maxIndex;
      return;
    }

    if (previousCount !== this.slideCount) {
      this.render();
    }
  };

  protected render(): void {
    this._ignoreSlotChange = true;
    const theme = colors[this._theme];
    this.countSlides();

    const canGoPrevious = this._loop || this._currentIndex > 0;
    const canGoNext = this._loop || this._currentIndex < this.slideCount - 1;

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          position: relative;
        }

        .carousel-container {
          position: relative;
          overflow: hidden;
          border-radius: var(--dev-carousel-radius, ${borderRadius.md});
          background: var(--dev-carousel-bg, ${theme.background.primary});
        }

        .carousel-track {
          display: flex;
          transition: transform 0.3s ease-in-out;
          transform: translateX(-${this._currentIndex * 100}%);
        }

        ::slotted(*) {
          flex: 0 0 100%;
          min-width: 100%;
        }

        .carousel-controls {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 100%;
          display: flex;
          justify-content: space-between;
          padding: 0 ${spacing[4]};
          pointer-events: none;
          z-index: 10;
        }

        .carousel-button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: var(--dev-carousel-button-size, 2.5rem);
          height: var(--dev-carousel-button-size, 2.5rem);
          background: var(--dev-carousel-button-bg, ${theme.background.elevated});
          border: 1px solid var(--dev-carousel-button-border-color, var(--dev-carousel-border-color, ${theme.border.default}));
          border-radius: var(--dev-carousel-button-radius, 50%);
          color: var(--dev-carousel-button-color, ${theme.text.primary});
          cursor: pointer;
          font-size: var(--dev-carousel-button-font-size, ${typography.sizes.lg});
          pointer-events: auto;
          transition: var(--dev-carousel-button-transition, all 0.2s ease);
          box-shadow: var(--dev-carousel-button-shadow, ${getShadow(this._theme, 'subtle')});
          opacity: ${this._showControls ? '1' : '0'};
          visibility: ${this._showControls ? 'visible' : 'hidden'};
        }

        .carousel-button:hover:not(:disabled) {
          background: var(--dev-carousel-button-hover-bg, ${theme.accent.primary});
          color: var(--dev-carousel-button-hover-color, white);
          border-color: var(--dev-carousel-button-hover-border-color, ${theme.accent.primary});
        }

        .carousel-button:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        .carousel-indicators {
          position: absolute;
          bottom: ${spacing[4]};
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: var(--dev-carousel-gap, ${spacing[2]});
          z-index: 10;
          opacity: ${this._showIndicators ? '1' : '0'};
          visibility: ${this._showIndicators ? 'visible' : 'hidden'};
        }

        .carousel-indicator {
          width: 0.5rem;
          height: 0.5rem;
          background: var(--dev-carousel-bg, ${theme.background.elevated});
          border: 1px solid var(--dev-carousel-border-color, ${theme.border.default});
          border-radius: 50%;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: var(--dev-carousel-shadow, ${getShadow(this._theme, 'subtle')});
        }

        .carousel-indicator.active {
          background: ${theme.accent.primary};
          border-color: ${theme.accent.primary};
          width: 1.5rem;
          border-radius: var(--dev-carousel-radius, ${borderRadius.sm});
        }

        .carousel-indicator:hover:not(.active) {
          background: ${theme.text.secondary};
        }
      </style>
      <div class="carousel-container" part="container">
        <div class="carousel-track" part="track">
          <slot></slot>
        </div>

        <div class="carousel-controls" part="controls">
          <button
            class="carousel-button carousel-prev"
            part="prev-button"
            aria-label="Previous slide"
            ${!canGoPrevious ? 'disabled' : ''}
          >
            ‹
          </button>
          <button
            class="carousel-button carousel-next"
            part="next-button"
            aria-label="Next slide"
            ${!canGoNext ? 'disabled' : ''}
          >
            ›
          </button>
        </div>

        <div class="carousel-indicators" part="indicators">
          ${Array.from({ length: this.slideCount }, (_, i) => `
            <button
              class="carousel-indicator${i === this._currentIndex ? ' active' : ''}"
              part="indicator"
              aria-label="Go to slide ${i + 1}"
              data-index="${i}"
            ></button>
          `).join('')}
        </div>
      </div>
    `;

    // Attach event listeners
    const prevBtn = this._shadowRoot.querySelector('.carousel-prev');
    const nextBtn = this._shadowRoot.querySelector('.carousel-next');
    const indicators = this._shadowRoot.querySelectorAll('.carousel-indicator');
    const container = this._shadowRoot.querySelector('.carousel-container');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => this.previous());
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => this.next());
    }

    indicators.forEach((indicator) => {
      indicator.addEventListener('click', () => {
        const index = parseInt((indicator as HTMLElement).dataset.index || '0');
        this.goToSlide(index);
      });
    });

    if (container) {
      container.addEventListener('touchstart', (e) => this.handleTouchStart(e as TouchEvent), { passive: true });
      container.addEventListener('touchmove', (e) => this.handleTouchMove(e as TouchEvent), { passive: true });
      container.addEventListener('touchend', () => this.handleTouchEnd());
    }

    // // Handle slot changes
    const slot = this._shadowRoot.querySelector('slot');
    if (slot) {
      slot.addEventListener('slotchange', this.handleSlotChange);
    }

    queueMicrotask(() => {
      this._ignoreSlotChange = false;
    });

    this.emit('dev-carousel:change', {
      currentIndex: this._currentIndex,
      slideCount: this.slideCount,
    });
  }
}

customElements.define('dev-carousel', Carousel);
