import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import type { BaseComponentProps } from '../props';

export type KbdSize = 'sm' | 'md' | 'lg';

export interface KbdProps extends BaseComponentProps {
  size?: KbdSize;
  keys?: string;
}

/**
 * Kbd (Keyboard) Component
 * Displays keyboard shortcuts and key combinations.
 *
 * @element dev-kbd
 *
 * @attr {'sm' | 'md' | 'lg'} [size='md'] - The size of the key.
 * @attr {string} [keys] - A `+` separated list of keys to display.
 *
 * @csspart container - The main container for the keys.
 * @csspart key - A single key.
 * @csspart separator - The separator between keys.
 *
 * @cssprop --dev-kbd-gap - The gap between keys.
 * @cssprop --dev-kbd-font-family - The font family for the keys.
 * @cssprop --dev-kbd-font-weight - The font weight for the keys.
 * @cssprop --dev-kbd-color - The text color of the keys.
 * @cssprop --dev-kbd-bg - The background color of the keys.
 * @cssprop --dev-kbd-border-color - The border color of the keys.
 * @cssprop --dev-kbd-radius - The border radius of the keys.
 * @cssprop --dev-kbd-padding - The padding of the keys.
 * @cssprop --dev-kbd-font-size - The font size of the keys.
 *
 * @example
 * ```html
 * <dev-kbd keys="cmd+k"></dev-kbd>
 * ```
 */
export class Kbd extends BaseComponent {
  private _size: KbdSize = 'md';
  private _keys: string[] = [];

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'size', 'keys'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'size':
        this._size = (newValue as KbdSize) || 'md';
        this.render();
        break;
      case 'keys':
        this._keys = newValue ? newValue.split('+').map(k => k.trim()) : [];
        this.render();
        break;
    }
  }

  /**
   * The size of the key.
   * @type {KbdSize}
   * @default 'md'
   */
  get size(): KbdSize {
    return this._size;
  }

  set size(value: KbdSize) {
    this.setAttribute('size', value);
  }

  /**
   * A `+` separated list of keys to display.
   * @type {string}
   * @default ''
   */
  get keys(): string {
    return this._keys.join('+');
  }

  set keys(value: string) {
    this.setAttribute('keys', value);
  }

  protected render(): void {
    const theme = colors[this._theme];
    const sizeStyles = this.getSizeStyles();

    // Get keys from attribute or slot content
    const keysToDisplay = this._keys.length > 0
      ? this._keys
      : [this.textContent?.trim() || ''];

    // Map common key names to symbols
    const keySymbols: Record<string, string> = {
      'cmd': '⌘',
      'command': '⌘',
      'ctrl': '⌃',
      'control': '⌃',
      'alt': '⌥',
      'option': '⌥',
      'shift': '⇧',
      'enter': '↵',
      'return': '↵',
      'delete': '⌫',
      'backspace': '⌫',
      'tab': '⇥',
      'esc': '⎋',
      'escape': '⎋',
      'up': '↑',
      'down': '↓',
      'left': '←',
      'right': '→',
      'space': '␣',
    };

    const displayKeys = keysToDisplay.map(key => {
      const normalized = key.toLowerCase();
      return keySymbols[normalized] || key;
    });

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-flex;
          align-items: center;
          gap: var(--dev-kbd-gap, ${spacing[1]});
        }

        .kbd-container {
          display: inline-flex;
          align-items: center;
          gap: var(--dev-kbd-gap, ${spacing[1]});
        }

        .key {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-family: var(--dev-kbd-font-family, ${typography.fonts.mono});
          font-weight: var(--dev-kbd-font-weight, ${typography.weights.medium});
          color: var(--dev-kbd-color, ${theme.text.primary});
          background: var(--dev-kbd-bg, ${theme.background.elevated});
          border: 1px solid var(--dev-kbd-border-color, ${theme.border.default});
          border-radius: var(--dev-kbd-radius, ${borderRadius.sm});
          box-shadow: 0 1px 0 ${theme.border.default},
                      0 2px 2px ${theme.background.secondary};
          ${sizeStyles}
          text-transform: uppercase;
          user-select: none;
          position: relative;
        }

        .key::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(
            180deg,
            ${theme.background.primary}00 0%,
            ${theme.background.secondary}20 100%
          );
          border-radius: var(--dev-kbd-radius, ${borderRadius.sm});
          pointer-events: none;
        }

        .separator {
          color: var(--dev-kbd-color, ${theme.text.secondary});
          font-size: var(--dev-kbd-font-size, ${typography.sizes.sm});
          user-select: none;
        }
      </style>
      <span class="kbd-container" part="container">
        ${displayKeys
          .map((key, index) => {
            const separator = index < displayKeys.length - 1
              ? '<span class="separator" part="separator">+</span>'
              : '';
            return `<kbd class="key" part="key">${key}</kbd>${separator}`;
          })
          .join('')}
      </span>
    `;
  }

  private getSizeStyles(): string {
    const sizes = {
      sm: `
        padding: var(--dev-kbd-padding, ${spacing[2]}) ${spacing[6]};
        font-size: var(--dev-kbd-font-size, ${typography.sizes.xs});
        min-width: ${spacing[5]};
        min-height: ${spacing[5]};
      `,
      md: `
        padding: var(--dev-kbd-padding, ${spacing[4]}) ${spacing[8]};
        font-size: var(--dev-kbd-font-size, ${typography.sizes.sm});
        min-width: ${spacing[6]};
        min-height: ${spacing[6]};
      `,
      lg: `
        padding: var(--dev-kbd-padding, ${spacing[6]}) ${spacing[12]};
        font-size: var(--dev-kbd-font-size, ${typography.sizes.base});
        min-width: ${spacing[8]};
        min-height: ${spacing[8]};
      `,
    };

    return sizes[this._size];
  }
}

customElements.define('dev-kbd', Kbd);
