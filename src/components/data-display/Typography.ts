import { BaseComponent } from '../../base';
import { colors, typography } from '../../tokens';
import type { BaseComponentProps } from '../props';

export type TypographyElement = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div' | 'blockquote' | 'code';
export type TypographyVariant = 'display' | 'heading' | 'body' | 'caption' | 'overline';
export type TypographyWeight = 'normal' | 'medium' | 'semibold' | 'bold';
export type TypographyAlign = 'left' | 'center' | 'right' | 'justify';

export interface TypographyProps extends BaseComponentProps {
  as?: TypographyElement;
  variant?: TypographyVariant;
  weight?: TypographyWeight;
  align?: TypographyAlign;
  color?: string;
}

/**
 * Typography Component
 * Standardized text styles for consistent typography.
 *
 * @element dev-typography
 *
 * @attr {'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div' | 'blockquote' | 'code'} [as='p'] - The HTML element to render as.
 * @attr {'display' | 'heading' | 'body' | 'caption' | 'overline'} [variant='body'] - The visual style variant of the text.
 * @attr {'normal' | 'medium' | 'semibold' | 'bold'} [weight='normal'] - The font weight of the text.
 * @attr {'left' | 'center' | 'right' | 'justify'} [align='left'] - The text alignment.
 * @attr {string} [color] - Custom color for the text (e.g., 'red', '#ff0000', 'var(--my-color)').
 * @attr {boolean} [truncate=false] - If true, text will truncate with ellipsis if it overflows.
 *
 * @slot - The content of the typography component.
 *
 * @csspart typography - The root element of the typography component.
 *
 * @cssprop --dev-typography-font-family - The font family of the text.
 * @cssprop --dev-typography-font-size - The font size of the text.
 * @cssprop --dev-typography-color - The color of the text.
 * @cssprop --dev-typography-bg - The background color for inline code.
 * @cssprop --dev-typography-font-weight - The font weight for bold text.
 *
 * @example
 * ```html
 * <dev-typography as="h1" variant="display">Display Title</dev-typography>
 * <dev-typography as="p" variant="body" truncate>This is a very long paragraph that will be truncated.</dev-typography>
 * ```
 */
export class Typography extends BaseComponent {
  private _as: TypographyElement = 'p';
  private _variant: TypographyVariant = 'body';
  private _weight: TypographyWeight = 'normal';
  private _align: TypographyAlign = 'left';
  private _color: string = '';
  private _truncate: boolean = false;

  static get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'as',
      'variant',
      'weight',
      'align',
      'color',
      'truncate',
    ];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'as':
        this._as = (newValue as TypographyElement) || 'p';
        this.render();
        break;
      case 'variant':
        this._variant = (newValue as TypographyVariant) || 'body';
        this.render();
        break;
      case 'weight':
        this._weight = (newValue as TypographyWeight) || 'normal';
        this.render();
        break;
      case 'align':
        this._align = (newValue as TypographyAlign) || 'left';
        this.render();
        break;
      case 'color':
        this._color = newValue || '';
        this.render();
        break;
      case 'truncate':
        this._truncate = newValue !== null;
        this.render();
        break;
    }
  }

  /**
   * The HTML element to render as.
   * @type {TypographyElement}
   * @default 'p'
   */
  get as(): TypographyElement {
    return this._as;
  }

  set as(value: TypographyElement) {
    this.setAttribute('as', value);
  }

  /**
   * The visual style variant of the text.
   * @type {TypographyVariant}
   * @default 'body'
   */
  get variant(): TypographyVariant {
    return this._variant;
  }

  set variant(value: TypographyVariant) {
    this.setAttribute('variant', value);
  }

  protected render(): void {
    const theme = colors[this._theme];
    const variantStyles = this.getVariantStyles();
    const weightValue = this.getWeightValue();
    const colorValue = this.getColorValue();

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }

        .typography {
          font-family: var(--dev-typography-font-family, ${typography.fonts.serif});
          color: ${colorValue};
          text-align: ${this._align};
          font-weight: ${weightValue};
          margin: 0;
          ${variantStyles}
          ${this._truncate ? `
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          ` : ''}
        }

        /* Code element specific styles */
        code {
          font-family: var(--dev-typography-font-family, ${typography.fonts.mono});
          background: var(--dev-typography-bg, ${theme.background.elevated});
          padding: 0.125em 0.25em;
          border-radius: 0.25em;
          font-size: 0.9em;
        }

        /* Blockquote specific styles */
        blockquote {
          border-left: 4px solid ${theme.accent.primary};
          padding-left: 1em;
          font-style: italic;
          color: var(--dev-typography-color, ${theme.text.secondary});
        }

        ::slotted(a) {
          color: ${theme.accent.primary};
          text-decoration: underline;
        }

        ::slotted(a:hover) {
          opacity: 0.8;
        }

        ::slotted(strong),
        ::slotted(b) {
          font-weight: var(--dev-typography-font-weight, ${typography.weights.bold});
        }

        ::slotted(em),
        ::slotted(i) {
          font-style: italic;
        }

        ::slotted(code) {
          font-family: var(--dev-typography-font-family, ${typography.fonts.mono});
          background: var(--dev-typography-bg, ${theme.background.elevated});
          padding: 0.125em 0.25em;
          border-radius: 0.25em;
          font-size: 0.9em;
        }
      </style>
      <${this._as} class="typography" part="typography">
        <slot></slot>
      </${this._as}>
    `;
  }

  private getVariantStyles(): string {
    const theme = colors[this._theme];

    const variants = {
      display: `
        font-size: ${typography.sizes['5xl']};
        line-height: ${typography.lineHeights.tight};
        letter-spacing: -0.02em;
      `,
      heading: `
        font-size: ${typography.sizes['2xl']};
        line-height: ${typography.lineHeights.tight};
        letter-spacing: -0.01em;
      `,
      body: `
        font-size: var(--dev-typography-font-size, ${typography.sizes.base});
        line-height: ${typography.lineHeights.normal};
      `,
      caption: `
        font-size: var(--dev-typography-font-size, ${typography.sizes.sm});
        line-height: ${typography.lineHeights.normal};
        color: var(--dev-typography-color, ${theme.text.secondary});
      `,
      overline: `
        font-size: var(--dev-typography-font-size, ${typography.sizes.xs});
        line-height: ${typography.lineHeights.normal};
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--dev-typography-color, ${theme.text.secondary});
      `,
    };

    return variants[this._variant];
  }

  private getWeightValue(): string {
    const weights = {
      normal: typography.weights.normal,
      medium: typography.weights.medium,
      semibold: typography.weights.semibold,
      bold: typography.weights.bold,
    };

    return weights[this._weight];
  }

  private getColorValue(): string {
    if (this._color) {
      return this._color;
    }

    const theme = colors[this._theme];
    return theme.text.primary;
  }
}

customElements.define('dev-typography', Typography);
