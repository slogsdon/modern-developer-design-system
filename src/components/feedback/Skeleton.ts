/**
 * Skeleton Component
 * Animated placeholder for loading content
 * - Multiple shape variants (rectangle, circle, text)
 * - Configurable dimensions
 * - Smooth shimmer animation
 */

import { BaseComponent } from '../../base';
import { colors, spacing, borderRadius } from '../../tokens';
import type { BaseComponentProps, Numberish } from '../props';

export type SkeletonVariant = 'rectangle' | 'circle' | 'text';
export type SkeletonAnimation = 'pulse' | 'wave' | 'none';

export interface SkeletonProps extends BaseComponentProps {
  variant?: SkeletonVariant;
  animation?: SkeletonAnimation;
  width?: string;
  height?: string;
  count?: Numberish;
}

export class Skeleton extends BaseComponent {
  private _variant: SkeletonVariant = 'rectangle';
  private _animation: SkeletonAnimation = 'wave';
  private _width: string = '100%';
  private _height: string = spacing[4];
  private _count: number = 1;

  static get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'variant',
      'animation',
      'width',
      'height',
      'count',
    ];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'variant':
        this._variant = (newValue as SkeletonVariant) || 'rectangle';
        this.render();
        break;
      case 'animation':
        this._animation = (newValue as SkeletonAnimation) || 'wave';
        this.render();
        break;
      case 'width':
        this._width = newValue || '100%';
        this.render();
        break;
      case 'height':
        this._height = newValue || spacing[4];
        this.render();
        break;
      case 'count': {
        const parsed = parseInt(newValue, 10);
        if (!Number.isNaN(parsed) && parsed > 0) {
          this._count = parsed;
        }
        this.render();
        break;
      }
    }
  }

  get variant(): SkeletonVariant {
    return this._variant;
  }

  set variant(value: SkeletonVariant) {
    this.setAttribute('variant', value);
  }

  get animation(): SkeletonAnimation {
    return this._animation;
  }

  set animation(value: SkeletonAnimation) {
    this.setAttribute('animation', value);
  }

  protected render(): void {
    const theme = colors[this._theme];
    const variantStyles = this.getVariantStyles();
    const animationClass = this._animation !== 'none' ? `animate-${this._animation}` : '';

    // Generate multiple skeleton items if count > 1
    const items = Array.from({ length: this._count }, (_, i) => {
      const marginBottom = i < this._count - 1 ? `margin-bottom: ${spacing[2]};` : '';
      return `<div class="skeleton ${animationClass}" style="${marginBottom}"></div>`;
    }).join('');

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }

        .skeleton-container {
          width: 100%;
        }

        .skeleton {
          ${variantStyles}
          background-color: ${theme.background.elevated};
          position: relative;
          overflow: hidden;
        }

        /* Pulse animation */
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }

        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }

        /* Wave/shimmer animation */
        @keyframes wave {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        .animate-wave::after {
          content: '';
          position: absolute;
          top: 0;
          right: 0;
          bottom: 0;
          left: 0;
          transform: translateX(-100%);
          background: linear-gradient(
            90deg,
            ${theme.background.elevated}00 0%,
            ${theme.background.primary}40 20%,
            ${theme.background.primary}60 60%,
            ${theme.background.elevated}00 100%
          );
          animation: wave 2s ease-in-out infinite;
        }
      </style>
      <div class="skeleton-container">
        ${items}
      </div>
    `;
  }

  private getVariantStyles(): string {
    const variants = {
      rectangle: `
        width: ${this._width};
        height: ${this._height};
        border-radius: var(--dev-skeleton-radius, ${borderRadius.sm});
      `,
      circle: `
        width: ${this._width};
        height: ${this._width}; /* Force square for circle */
        border-radius: 50%;
      `,
      text: `
        width: ${this._width};
        height: ${this._height};
        border-radius: var(--dev-skeleton-radius, ${borderRadius.sm});
      `,
    };

    return variants[this._variant];
  }
}

customElements.define('dev-skeleton', Skeleton);
