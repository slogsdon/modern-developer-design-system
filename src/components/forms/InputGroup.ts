import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import type { BaseComponentProps, Booleanish } from '../props';

export interface InputGroupProps extends BaseComponentProps {
  disabled?: Booleanish;
}

/**
 * Input Group Component
 * Groups an input with other elements like icons, buttons, or text addons.
 *
 * @element dev-input-group
 *
 * @attr {boolean} [disabled=false] - Whether the input group is disabled.
 *
 * @slot - The main input element (`dev-input` or native `input`).
 * @slot prefix - Content to be placed before the input.
 * @slot suffix - Content to be placed after the input.
 *
 * @csspart group - The main container for the input group.
 * @csspart prefix - The container for the prefix content.
 * @csspart control - The container for the main input control.
 * @csspart suffix - The container for the suffix content.
 *
 * @cssprop --dev-input-group-bg - The background color of the input group.
 * @cssprop --dev-input-group-border-color - The border color of the input group.
 * @cssprop --dev-input-group-radius - The border radius of the input group.
 * @cssprop --dev-input-group-color - The text color for the prefix and suffix.
 * @cssprop --dev-input-group-font-family - The font family for the prefix and suffix.
 * @cssprop --dev-input-group-font-size - The font size for the prefix and suffix.
 *
 * @example
 * ```html
 * <dev-input-group>
 *   <span slot="prefix">@</span>
 *   <dev-input placeholder="username"></dev-input>
 * </dev-input-group>
 *
 * <dev-input-group>
 *   <dev-input type="password"></dev-input>
 *   <dev-button slot="suffix">Show</dev-button>
 * </dev-input-group>
 * ```
 */
export class InputGroup extends BaseComponent {
  private _disabled: boolean = false;

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'disabled'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    if (name === 'disabled') {
      this._disabled = newValue !== null;
      this.render();
    }
  }

  /**
   * Whether the input group is disabled.
   * @type {boolean}
   * @default false
   */
  get disabled(): boolean {
    return this._disabled;
  }

  set disabled(value: boolean) {
    if (value) {
      this.setAttribute('disabled', '');
    } else {
      this.removeAttribute('disabled');
    }
  }

  protected render(): void {
    const theme = colors[this._theme];

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-flex;
          width: 100%;
        }

        .input-group {
          display: flex;
          align-items: stretch;
          width: 100%;
          position: relative;
          background: var(--dev-input-group-bg, ${theme.background.primary});
          border: 1px solid var(--dev-input-group-border-color, ${theme.border.default});
          border-radius: var(--dev-input-group-radius, ${borderRadius.sm});
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }

        .input-group:focus-within {
          border-color: ${theme.accent.primary};
          box-shadow: 0 0 0 1px ${theme.accent.primary};
          outline: none;
        }

        .input-group.disabled {
          opacity: 0.5;
          cursor: not-allowed;
          background: var(--dev-input-group-bg, ${theme.background.elevated});
        }

        .prefix,
        .suffix {
          display: flex;
          align-items: center;
          padding: 0 ${spacing[3]};
          color: var(--dev-input-group-color, ${theme.text.secondary});
          font-family: var(--dev-input-group-font-family, ${typography.fonts.serif});
          font-size: var(--dev-input-group-font-size, ${typography.sizes.sm});
          background: var(--dev-input-group-bg, ${theme.background.elevated});
          user-select: none;
        }

        .prefix {
          border-right: 1px solid ${theme.border.default};
          border-radius: var(--dev-input-group-radius, ${borderRadius.sm}) 0 0 ${borderRadius.sm};
        }

        .suffix {
          border-left: 1px solid ${theme.border.default};
          border-radius: 0 ${borderRadius.sm} ${borderRadius.sm} 0;
        }

        .control {
          flex: 1;
          min-width: 0;
        }

        ::slotted(input),
        ::slotted(dev-input) {
          border: none !important;
          background: transparent !important;
          box-shadow: none !important;
          outline: none !important;
          width: 100%;
        }

        ::slotted(input:focus),
        ::slotted(dev-input:focus) {
          box-shadow: none !important;
        }

        ::slotted([slot="prefix"]),
        ::slotted([slot="suffix"]) {
          flex-shrink: 0;
        }
      </style>
      <div class="input-group${this._disabled ? ' disabled' : ''}" part="group">
        <div class="prefix" part="prefix">
          <slot name="prefix"></slot>
        </div>
        <div class="control" part="control">
          <slot></slot>
        </div>
        <div class="suffix" part="suffix">
          <slot name="suffix"></slot>
        </div>
      </div>
    `;

    // Hide prefix/suffix if empty
    this._shadowRoot.addEventListener('slotchange', this.handleSlotChange);
  }

  private handleSlotChange = (e: Event) => {
    const slot = e.target as HTMLSlotElement;
    const parent = slot.parentElement;

    if (!parent) return;

    const hasContent = slot.assignedNodes().length > 0;
    parent.style.display = hasContent ? 'flex' : 'none';
  };
}

customElements.define('dev-input-group', InputGroup);
