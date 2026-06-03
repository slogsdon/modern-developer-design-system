import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import { escapeHtml, createRovingTabindex } from '../../utils';
import type { BaseComponentProps } from '../props';

export type RadioVariant = 'radio' | 'segmented';
export type RadioOrientation = 'horizontal' | 'vertical';

type RadioOption = {
  label: string;
  value: string;
  disabled: boolean;
  hint?: string;
};

export interface RadioGroupProps extends BaseComponentProps {
  value?: string;
  variant?: RadioVariant;
  orientation?: RadioOrientation;
  name?: string;
}

export interface RadioGroupEventMap extends ComponentEventMap {
  'dev-radio-group:change': CustomEvent<{ value: string }>;
}

/**
 * Radio Group Component
 * A group of radio buttons that allows a user to select one option from a set.
 *
 * @element dev-radio-group
 *
 * @fires {CustomEvent<{ value: string }>} dev-radio-group:change - Emitted when the selected value changes.
 *
 * @attr {string} [value] - The currently selected value.
 * @attr {'radio' | 'segmented'} [variant='radio'] - The visual variant of the radio group.
 * @attr {'horizontal' | 'vertical'} [orientation='horizontal'] - The orientation of the radio group.
 * @attr {string} [name] - The name of the radio group, used for form submission.
 *
 * @slot - `option` elements to populate the radio group. The `value` attribute of the option is used as the selection value, and the `data-hint` attribute can be used for a hint.
 *
 * @csspart group - The main container for the radio group.
 * @csspart segment - An individual radio button or segment.
 * @csspart dot - The circular indicator for the 'radio' variant.
 * @csspart label - The label for an option.
 * @csspart hint - The hint text for an option.
 *
 * @cssprop --dev-radio-group-gap - The gap between radio buttons.
 * @cssprop --dev-radio-group-font-family - The font family for the radio group.
 * @cssprop --dev-radio-group-segment-gap - The gap within a segment.
 * @cssprop --dev-radio-group-segment-border-width - The border width of a segment.
 * @cssprop --dev-radio-group-segment-border-color - The border color of a segment.
 * @cssprop --dev-radio-group-segment-bg - The background color of a segment.
 * @cssprop --dev-radio-group-segment-text - The text color of a segment.
 * @cssprop --dev-radio-group-segment-padding - The padding of a segment.
 * @cssprop --dev-radio-group-segment-radius - The border radius of a segment.
 * @cssprop --dev-radio-group-segment-transition - The transition for a segment.
 * @cssprop --dev-radio-group-segment-min-width - The minimum width of a segment.
 * @cssprop --dev-radio-group-segment-checked-border-color - The border color of a checked segment.
 * @cssprop --dev-radio-group-segment-checked-bg - The background color of a checked segment.
 * @cssprop --dev-radio-group-segment-focus-outline-width - The focus outline width.
 * @cssprop --dev-radio-group-segment-focus-outline-color - The focus outline color.
 * @cssprop --dev-radio-group-segment-focus-outline-offset - The focus outline offset.
 * @cssprop --dev-radio-group-segment-disabled-opacity - The opacity of a disabled segment.
 * @cssprop --dev-radio-group-dot-size - The size of the radio dot.
 * @cssprop --dev-radio-group-dot-border-width - The border width of the radio dot.
 * @cssprop --dev-radio-group-dot-border-color - The border color of the radio dot.
 * @cssprop --dev-radio-group-dot-inner-size - The size of the inner radio dot.
 * @cssprop --dev-radio-group-dot-checked-bg - The background of the checked inner dot.
 * @cssprop --dev-radio-group-dot-transition - The transition for the radio dot.
 * @cssprop --dev-radio-group-dot-checked-transform - The transform of the checked inner dot.
 * @cssprop --dev-radio-group-label-font-size - The font size of the label.
 * @cssprop --dev-radio-group-label-text - The text color of the label.
 * @cssprop --dev-radio-group-label-gap - The gap within the label.
 * @cssprop --dev-radio-group-hint-font-size - The font size of the hint.
 * @cssprop --dev-radio-group-hint-text - The text color of the hint.
 *
 * @example
 * ```html
 * <dev-radio-group value="2">
 *   <option value="1">Option 1</option>
 *   <option value="2">Option 2</option>
 *   <option value="3" data-hint="This is a hint">Option 3</option>
 * </dev-radio-group>
 * ```
 */
export class RadioGroup extends BaseComponent<RadioGroupEventMap> {
  // Currently selected value and visual presentation flags.
  private _value: string = '';
  private _variant: RadioVariant = 'radio';
  private _orientation: RadioOrientation = 'horizontal';
  // Shared name for the native-like grouping semantics.
  private _name: string = `radio-${Math.random().toString(36).slice(2)}`;
  // Options are derived from slotted <option> children on each render.
  private _options: RadioOption[] = [];
  private _roving: ReturnType<typeof createRovingTabindex> | null = null;
  private _rovingOrientation: RadioOrientation = 'horizontal';

  /**
   * Supported keyboard shortcuts
   * @readonly
   */
  static get keyboardShortcuts() {
    return {
      'ArrowUp/ArrowDown': 'Navigate between options (vertical)',
      'ArrowLeft/ArrowRight': 'Navigate between options (horizontal)',
      'Space': 'Select focused option',
    };
  }

  static get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'value',
      'variant',
      'orientation',
      'name',
    ];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    switch (name) {
      case 'value':
        this._value = newValue || '';
        this.render();
        break;
      case 'variant':
        this._variant = (newValue as RadioVariant) || 'radio';
        this.render();
        break;
      case 'orientation':
        this._orientation = (newValue as RadioOrientation) || 'horizontal';
        this.render();
        break;
      case 'name':
        this._name = newValue || this._name;
        this.render();
        break;
    }
  }

  connectedCallback() {
    super.connectedCallback();
    this.render();
  }

  /**
   * The currently selected value.
   * @type {string}
   * @default ''
   */
  get value(): string {
    return this._value;
  }

  set value(val: string) {
    this.setAttribute('value', val);
  }

  protected render(): void {
    const theme = colors[this._theme];
    this._options = this.collectOptions();
    if (!this._value && this._options.length) {
      const checked = this._options.find(option =>
        (this.querySelector(`option[value="${option.value}"]`) as HTMLOptionElement | null)?.selected
      );
      this._value = checked?.value || this._options[0]?.value || '';
    }

    const isSegmented = this._variant === 'segmented';

    // Re-render the entire group to keep aria/checked state aligned with children.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: var(--dev-radio-group-font-family, ${typography.fonts.serif});
        }

        .group {
          display: ${this._orientation === 'horizontal' ? 'inline-flex' : 'grid'};
          gap: var(--dev-radio-group-gap, ${spacing[3]});
          align-items: stretch;
        }

        .segment {
          display: inline-flex;
          align-items: center;
          gap: var(--dev-radio-group-segment-gap, ${spacing[2]});
          border: var(--dev-radio-group-segment-border-width, 1px) solid var(--dev-radio-group-segment-border-color, ${theme.border.subtle});
          background: var(--dev-radio-group-segment-bg, ${theme.background.primary});
          color: var(--dev-radio-group-segment-text, ${theme.text.primary});
          padding: var(--dev-radio-group-segment-padding, ${spacing[3]} ${spacing[4]});
          border-radius: var(--dev-radio-group-segment-radius, ${borderRadius.md});
          cursor: pointer;
          transition: var(--dev-radio-group-segment-transition, border-color 0.15s ease, background-color 0.15s ease);
          min-width: var(--dev-radio-group-segment-min-width, 96px);
        }

        .segment[aria-checked="true"] {
          border-color: var(--dev-radio-group-segment-checked-border-color, ${theme.accent.primary});
          background: var(--dev-radio-group-segment-checked-bg, ${theme.background.secondary});
        }

        .segment:focus-visible {
          outline: var(--dev-radio-group-segment-focus-outline-width, 2px) solid var(--dev-radio-group-segment-focus-outline-color, ${theme.accent.primary});
          outline-offset: var(--dev-radio-group-segment-focus-outline-offset, 2px);
        }

        .segment[data-disabled="true"] {
          opacity: var(--dev-radio-group-segment-disabled-opacity, 0.6);
          cursor: not-allowed;
        }

        .dot {
          width: var(--dev-radio-group-dot-size, 14px);
          height: var(--dev-radio-group-dot-size, 14px);
          border-radius: 50%;
          border: var(--dev-radio-group-dot-border-width, 1px) solid var(--dev-radio-group-dot-border-color, ${theme.border.default});
          display: inline-flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .dot::after {
          content: '';
          width: var(--dev-radio-group-dot-inner-size, 8px);
          height: var(--dev-radio-group-dot-inner-size, 8px);
          border-radius: 50%;
          background: var(--dev-radio-group-dot-checked-bg, ${theme.accent.primary});
          transform: scale(0);
          transition: var(--dev-radio-group-dot-transition, transform 0.15s ease);
        }

        .segment[aria-checked="true"] .dot::after {
          transform: var(--dev-radio-group-dot-checked-transform, scale(1));
        }

        .label {
          font-size: var(--dev-radio-group-label-font-size, ${typography.sizes.base});
          color: var(--dev-radio-group-label-text, ${theme.text.primary});
          display: grid;
          gap: var(--dev-radio-group-label-gap, ${spacing[1]});
        }

        .hint {
          font-size: var(--dev-radio-group-hint-font-size, ${typography.sizes.sm});
          color: var(--dev-radio-group-hint-text, ${theme.text.secondary});
        }

        .segmented {
          border-radius: var(--dev-radio-group-segmented-radius, ${borderRadius.md});
          padding: var(--dev-radio-group-segmented-padding, ${spacing[3]} ${spacing[4]});
          background: var(--dev-radio-group-segmented-bg, ${theme.background.secondary});
          border: var(--dev-radio-group-segmented-border-width, 1px) solid var(--dev-radio-group-segmented-border-color, ${theme.border.subtle});
        }

        .segmented[aria-checked="true"] {
          border-color: var(--dev-radio-group-segmented-checked-border-color, ${theme.accent.primary});
          background: var(--dev-radio-group-segmented-checked-bg, ${theme.background.elevated});
        }
      </style>
      <div class="group" part="group" role="radiogroup" aria-orientation="${this._orientation}" aria-keyshortcuts="ArrowUp ArrowDown ArrowLeft ArrowRight">
        ${this._options
          .map(
            (option, index) => `
              <button
                class="${isSegmented ? 'segment segmented' : 'segment'}"
                part="segment"
                role="radio"
                data-index="${index}"
                data-value="${escapeHtml(option.value)}"
                aria-checked="${option.value === this._value}"
                data-disabled="${option.disabled}"
                type="button"
                name="${this._name}"
              >
                ${isSegmented ? '' : '<span class="dot" part="dot" aria-hidden="true"></span>'}
                <span class="label" part="label">
                  ${escapeHtml(option.label)}
                  ${option.hint ? `<span class="hint" part="hint">${escapeHtml(option.hint)}</span>` : ''}
                </span>
              </button>
            `
          )
          .join('')}
      </div>
    `;

    this.ensureRovingTabindex();
    this.attachEvents();
  }

  // Pull option metadata from light DOM <option> children each render.
  private collectOptions(): RadioOption[] {
    const options = Array.from(this.querySelectorAll('option'));
    return options.map(option => ({
      label: option.label || option.textContent?.trim() || option.value,
      value: option.value || option.textContent?.trim() || '',
      disabled: option.disabled,
      hint: option.getAttribute('data-hint') || undefined,
    }));
  }

  // Wire click/keyboard handlers to mimic native radio keyboarding and update value.
  private attachEvents(): void {
    const buttons = Array.from(
      this._shadowRoot.querySelectorAll<HTMLButtonElement>('button')
    );

    buttons.forEach(button => {
      button.addEventListener('click', () => {
        const value = button.dataset.value || '';
        const disabled = button.dataset.disabled === 'true';
        if (disabled) return;
        this.updateValue(value);
      });
    });
  }

  private ensureRovingTabindex(): void {
    const selectedIndex = this._options.findIndex(
      option => option.value === this._value
    );
    const fallbackIndex = selectedIndex >= 0 ? selectedIndex : 0;
    const orientation = this._orientation === 'vertical' ? 'vertical' : 'horizontal';
    if (this._roving && this._rovingOrientation !== this._orientation) {
      this._roving.destroy();
      this._roving = null;
    }

    if (!this._roving) {
      this._roving = createRovingTabindex(this._shadowRoot, {
        orientation,
        itemSelector: 'button[role="radio"]',
        onNavigate: index => {
          const buttons = Array.from(
            this._shadowRoot.querySelectorAll<HTMLButtonElement>('button')
          );
          const button = buttons[index];
          if (button) {
            const value = button.dataset.value || '';
            this.updateValue(value);
          }
        },
      });
      this._roving.activate();
      this._rovingOrientation = this._orientation;
    }

    this._roving.setCurrentIndex(fallbackIndex, false);
    this._roving.updateTabindexes();
  }

  // Update selected value, mirror to child <option> selection, emit change, and re-render.
  private updateValue(value: string): void {
    this._value = value;
    Array.from(this.querySelectorAll('option')).forEach(option => {
      option.selected = option.value === value;
    });
    this.emit('dev-radio-group:change', { value });
    this.render();
  }

}

customElements.define('dev-radio-group', RadioGroup);
