import { BaseComponent, ComponentEventMap } from '../../base/BaseComponent';


import { colors, typography, spacing, borderRadius } from '../../tokens';
import type { BaseComponentProps, Booleanish } from '../props';

export type ToggleGroupType = 'single' | 'multiple';
export type ToggleGroupOrientation = 'horizontal' | 'vertical';

export interface ToggleGroupProps extends BaseComponentProps {
  type?: ToggleGroupType;
  orientation?: ToggleGroupOrientation;
  value?: string;
  disabled?: Booleanish;
}

export interface ToggleGroupEventMap extends ComponentEventMap {
  'dev-toggle-group:change': CustomEvent<{ value: string | string[] }>;
}

/**
 * Toggle Group Component
 * A group of toggle buttons for single or multiple selection.
 *
 * @element dev-toggle-group
 *
 * @fires {CustomEvent<{ value: string | string[] }>} dev-toggle-group:change - Emitted when the selected value(s) change.
 *
 * @attr {'single' | 'multiple'} [type='single'] - The selection type (single or multiple).
 * @attr {'horizontal' | 'vertical'} [orientation='horizontal'] - The orientation of the toggle buttons.
 * @attr {string | string[]} [value] - The currently selected value(s). For multiple selections, a comma-separated string.
 * @attr {boolean} [disabled=false] - Whether the toggle group is disabled.
 *
 * @slot - Button-like elements with a `value` attribute to serve as toggles.
 *
 * @csspart group - The main container for the toggle group.
 * @csspart button - An individual toggle button.
 * @csspart active-button - An active (selected) toggle button.
 *
 * @cssprop --dev-toggle-group-font-family - The font family for the toggle buttons.
 * @cssprop --dev-toggle-group-font-size - The font size for the toggle buttons.
 * @cssprop --dev-toggle-group-font-weight - The font weight for the toggle buttons.
 * @cssprop --dev-toggle-group-padding - The padding of the toggle buttons.
 * @cssprop --dev-toggle-group-border-color - The border color of the toggle buttons.
 * @cssprop --dev-toggle-group-bg - The background color of the toggle buttons.
 * @cssprop --dev-toggle-group-color - The text color of the toggle buttons.
 * @cssprop --dev-toggle-group-radius - The border radius of the toggle group buttons.
 * @cssprop --dev-toggle-group-bg - The background color of the toggle buttons on hover.
 *
 * @example
 * ```html
 * <dev-toggle-group type="single" value="option1">
 *   <button value="option1">Option 1</button>
 *   <button value="option2">Option 2</button>
 *   <button value="option3">Option 3</button>
 * </dev-toggle-group>
 *
 * <dev-toggle-group type="multiple" orientation="vertical" value="optionA,optionC">
 *   <button value="optionA">Option A</button>
 *   <button value="optionB">Option B</button>
 *   <button value="optionC">Option C</button>
 * </dev-toggle-group>
 * ```
 */
export class ToggleGroup extends BaseComponent<ToggleGroupEventMap> {
  private _type: ToggleGroupType = 'single';
  private _orientation: ToggleGroupOrientation = 'horizontal';
  private _value: string | string[] = '';
  private _disabled: boolean = false;
  private _childObserver = new MutationObserver(() => this.render());

  static get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'type',
      'orientation',
      'value',
      'disabled',
    ];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'type':
        this._type = (newValue as ToggleGroupType) || 'single';
        this.render();
        break;
      case 'orientation':
        this._orientation = (newValue as ToggleGroupOrientation) || 'horizontal';
        this.render();
        break;
      case 'value':
        this._value = this._type === 'multiple' && newValue
          ? newValue
              .split(',')
              .map(v => v.trim())
              .filter(Boolean)
          : newValue || '';
        this.render();
        break;
      case 'disabled':
        this._disabled = newValue !== null;
        this.render();
        break;
    }
  }

  connectedCallback() {
    super.connectedCallback();
    this._childObserver.observe(this as Node, { childList: true });
    this._shadowRoot.addEventListener('click', this.handleClick);
    this._shadowRoot.addEventListener('keydown', (e) => this.handleKeyDown(e as KeyboardEvent));
  }

  disconnectedCallback() {
    this._childObserver.disconnect();
    this._shadowRoot.removeEventListener('click', this.handleClick);
    this._shadowRoot.addEventListener('keydown', (e) => this.handleKeyDown(e as KeyboardEvent));
  }

  /**
   * The selection type of the toggle group (single or multiple).
   * @type {ToggleGroupType}
   * @default 'single'
   */
  get type(): ToggleGroupType {
    return this._type;
  }

  set type(value: ToggleGroupType) {
    this.setAttribute('type', value);
  }

  /**
   * The orientation of the toggle buttons (horizontal or vertical).
   * @type {ToggleGroupOrientation}
   * @default 'horizontal'
   */
  get orientation(): ToggleGroupOrientation {
    return this._orientation;
  }

  set orientation(value: ToggleGroupOrientation) {
    this.setAttribute('orientation', value);
  }

  /**
   * The currently selected value(s). For multiple selections, a comma-separated string.
   * @type {string | string[]}
   * @default ''
   */
  get value(): string | string[] {
    return this._value;
  }

  set value(val: string | string[]) {
    const stringValue = Array.isArray(val) ? val.join(',') : val;
    this.setAttribute('value', stringValue);
  }

  /**
   * Whether the toggle group is disabled.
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

  private handleClick = (e: Event) => {
    if (this._disabled) return;

    const target = e.target as HTMLElement;
    const button = target.closest('button');

    if (!button) return;

    const buttonValue = button.dataset.value;
    if (!buttonValue) return;

    if (this._type === 'single') {
      this._value = buttonValue;
    } else {
      const values = Array.isArray(this._value) ? this._value : [];
      const index = values.indexOf(buttonValue);

      if (index > -1) {
        values.splice(index, 1);
      } else {
        values.push(buttonValue);
      }

      this._value = values;
    }

    this.value = this._value;
    this.emit('dev-toggle-group:change', { value: this._value });
  };

  private handleKeyDown = (e: KeyboardEvent) => {
    if (this._disabled) return;

    const buttons = Array.from(
      this._shadowRoot.querySelectorAll('button:not([disabled])')
    ) as HTMLButtonElement[];

    const currentIndex = buttons.findIndex(
      btn => btn === this._shadowRoot.activeElement
    );

    let nextIndex = currentIndex;

    const isVertical = this._orientation === 'vertical';

    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        if ((e.key === 'ArrowRight' && !isVertical) ||
            (e.key === 'ArrowDown' && isVertical)) {
          e.preventDefault();
          nextIndex = (currentIndex + 1) % buttons.length;
        }
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        if ((e.key === 'ArrowLeft' && !isVertical) ||
            (e.key === 'ArrowUp' && isVertical)) {
          e.preventDefault();
          nextIndex = (currentIndex - 1 + buttons.length) % buttons.length;
        }
        break;
      case 'Home':
        e.preventDefault();
        nextIndex = 0;
        break;
      case 'End':
        e.preventDefault();
        nextIndex = buttons.length - 1;
        break;
    }

    if (nextIndex !== currentIndex && buttons[nextIndex]) {
      buttons[nextIndex].focus();
    }
  };

  protected render(): void {
    const theme = colors[this._theme];
    const isVertical = this._orientation === 'vertical';
    const currentValues = Array.isArray(this._value)
      ? this._value
      : [this._value].filter(Boolean);
    const items = Array.from(this.children).filter(
      child => child.nodeType === Node.ELEMENT_NODE
    ) as HTMLElement[];

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-flex;
        }

        .toggle-group {
          display: flex;
          flex-direction: ${isVertical ? 'column' : 'row'};
          gap: 0;
          position: relative;
        }

        button {
          font-family: var(--dev-toggle-group-font-family, ${typography.fonts.serif});
          font-size: var(--dev-toggle-group-font-size, ${typography.sizes.sm});
          font-weight: var(--dev-toggle-group-font-weight, ${typography.weights.medium});
          padding: var(--dev-toggle-group-padding, ${spacing[2]}) ${spacing[4]};
          border: 1px solid var(--dev-toggle-group-border-color, ${theme.border.default});
          background: var(--dev-toggle-group-bg, ${theme.background.primary});
          color: var(--dev-toggle-group-color, ${theme.text.primary});
          cursor: pointer;
          transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
          position: relative;
          flex-shrink: 0;
        }

        button:not(:first-child):not(:last-child) {
          border-radius: 0;
        }

        ${isVertical ? `
          button:first-child {
            border-radius: var(--dev-toggle-group-radius, ${borderRadius.sm}) ${borderRadius.sm} 0 0;
          }

          button:last-child {
            border-radius: 0 0 ${borderRadius.sm} ${borderRadius.sm};
          }

          button:not(:last-child) {
            border-bottom: none;
          }
        ` : `
          button:first-child {
            border-radius: var(--dev-toggle-group-radius, ${borderRadius.sm}) 0 0 ${borderRadius.sm};
          }

          button:last-child {
            border-radius: 0 ${borderRadius.sm} ${borderRadius.sm} 0;
          }

          button:not(:last-child) {
            border-right: none;
          }
        `}

        button:only-child {
          border-radius: var(--dev-toggle-group-radius, ${borderRadius.sm});
          border: 1px solid var(--dev-toggle-group-border-color, ${theme.border.default});
        }

        button:hover:not(:disabled):not(.active) {
          background: var(--dev-toggle-group-bg, ${theme.background.elevated});
        }

        button.active {
          background: ${theme.accent.primary};
          color: #FFFFFF;
          border-color: ${theme.accent.primary};
          z-index: 1;
        }

        button:focus-visible {
          outline: 2px solid ${theme.accent.primary};
          outline-offset: 2px;
          z-index: 2;
        }

        button:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }
      </style>
      <div
        class="toggle-group"
        part="group"
        role="${this._type === 'single' ? 'radiogroup' : 'group'}"
        aria-orientation="${this._orientation}"
      ></div>
    `;

    const groupElement = this._shadowRoot.querySelector('.toggle-group');
    items.forEach((item, index) => {
      const button = document.createElement('button');
      const value = item.getAttribute('value') || String(index);
      const isActive = currentValues.includes(value);
      const isFirstFocusable =
        isActive || (currentValues.length === 0 && index === 0);

      button.dataset.value = value;
      button.type = 'button';
      button.setAttribute('part', `button${isActive ? ' active-button' : ''}`);
      button.setAttribute(
        'role',
        this._type === 'single' ? 'radio' : 'checkbox'
      );
      button.setAttribute('aria-checked', String(isActive));
      button.tabIndex = isFirstFocusable ? 0 : -1;

      if (this._disabled) {
        button.disabled = true;
      }

      if (isActive) {
        button.classList.add('active');
      }

      button.appendChild(item.cloneNode(true));

      if (groupElement) {
        groupElement.appendChild(button);
      }
    });
  }
}

customElements.define('dev-toggle-group', ToggleGroup);
