import { BaseComponent } from '../../base';
import { colors } from '../../tokens';
import type { BaseComponentProps } from '../props';

export type AspectRatioPreset = '1/1' | '4/3' | '16/9' | '21/9' | '3/4' | '9/16';

export interface AspectRatioProps extends BaseComponentProps {
  ratio?: string;
}

/**
 * Aspect Ratio Component
 * Maintains a consistent aspect ratio for content.
 *
 * @element dev-aspect-ratio
 *
 * @attr {string} ratio - The aspect ratio of the component, written as a string (e.g., "16/9", "1.77"). Defaults to "16/9".
 *
 * @slot - The content to be rendered within the aspect ratio container.
 *
 * @csspart container - The main container element that maintains the aspect ratio.
 * @csspart content - The content wrapper inside the container.
 *
 * @cssprop --dev-aspect-ratio-bg - The background color of the aspect ratio container.
 *
 * @example
 * ```html
 * <dev-aspect-ratio ratio="16/9">
 *   <img src="https://via.placeholder.com/1600x900" alt="Placeholder">
 * </dev-aspect-ratio>
 * ```
 */
export class AspectRatio extends BaseComponent {
  private _ratio: number = 16 / 9;

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'ratio'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    if (name === 'ratio') {
      this._ratio = this.parseRatio(newValue);
      this.render();
    }
  }

  /**
   * The aspect ratio of the component.
   * @type {string}
   * @default '16/9'
   */
  get ratio(): string {
    return this.getAttribute('ratio') || '16/9';
  }

  set ratio(value: string) {
    this.setAttribute('ratio', value);
  }

  private parseRatio(ratioString: string): number {
    if (!ratioString) return 16 / 9;

    // Handle fraction format (e.g., "16/9")
    if (ratioString.includes('/')) {
      const [width, height] = ratioString.split('/').map(Number);
      if (width && height) {
        return width / height;
      }
    }

    // Handle decimal format (e.g., "1.77")
    const decimal = parseFloat(ratioString);
    if (!isNaN(decimal) && decimal > 0) {
      return decimal;
    }

    return 16 / 9;
  }

  protected render(): void {
    const theme = colors[this._theme];
    const paddingBottom = `${(1 / this._ratio) * 100}%`;

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          position: relative;
          width: 100%;
        }

        .aspect-ratio-container {
          position: relative;
          width: 100%;
          padding-bottom: ${paddingBottom};
          overflow: hidden;
          background: var(--dev-aspect-ratio-bg, ${theme.background.elevated});
        }

        .aspect-ratio-content {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        ::slotted(*) {
          max-width: 100%;
          max-height: 100%;
          object-fit: contain;
        }

        ::slotted(img),
        ::slotted(video) {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      </style>
      <div class="aspect-ratio-container" part="container">
        <div class="aspect-ratio-content" part="content">
          <slot></slot>
        </div>
      </div>
    `;
  }
}

customElements.define('dev-aspect-ratio', AspectRatio);
