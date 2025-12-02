/**
 * Item Component
 * Generic list/menu item component
 * - Icon/label/description layout
 * - Selected/disabled states
 * - Click handling
 * - Flexible slot-based content
 */

import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import type { BaseComponentProps, Booleanish } from '../props';

export interface ItemProps extends BaseComponentProps {
  label?: string;
  description?: string;
  icon?: string;
  selected?: Booleanish;
  disabled?: Booleanish;
  value?: string;
}

export interface ItemEventMap extends ComponentEventMap {
  'dev-item:click': CustomEvent<{
    label: string;
    value: string;
    selected: boolean;
  }>;
}

export class Item extends BaseComponent<ItemEventMap> {
  private _selected: boolean = false;
  private _disabled: boolean = false;
  private _label: string = '';
  private _description: string = '';
  private _icon: string = '';
  private _value: string = '';

  static get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'selected',
      'disabled',
      'label',
      'description',
      'icon',
      'value',
    ];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'selected':
        this._selected = newValue !== null;
        this.render();
        break;
      case 'disabled':
        this._disabled = newValue !== null;
        this.render();
        break;
      case 'label':
        this._label = newValue || '';
        this.render();
        break;
      case 'description':
        this._description = newValue || '';
        this.render();
        break;
      case 'icon':
        this._icon = newValue || '';
        this.render();
        break;
      case 'value':
        this._value = newValue || '';
        break;
    }
  }

  connectedCallback() {
    super.connectedCallback();
  }

  get selected(): boolean {
    return this._selected;
  }

  set selected(value: boolean) {
    if (value) {
      this.setAttribute('selected', '');
    } else {
      this.removeAttribute('selected');
    }
  }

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

  get label(): string {
    return this._label;
  }

  set label(value: string) {
    this.setAttribute('label', value);
  }

  get description(): string {
    return this._description;
  }

  set description(value: string) {
    this.setAttribute('description', value);
  }

  get icon(): string {
    return this._icon;
  }

  set icon(value: string) {
    this.setAttribute('icon', value);
  }

  get value(): string {
    return this._value;
  }

  set value(val: string) {
    this.setAttribute('value', val);
  }

  private handleClick = () => {
    if (this._disabled) return;

    this.emit('dev-item:click', {
      label: this._label,
      value: this._value,
      selected: this._selected,
    });
  };

  protected render(): void {
    const theme = colors[this._theme];

    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }

        .item {
          display: flex;
          align-items: center;
          gap: var(--dev-item-gap, ${spacing[3]});
          padding: var(--dev-item-padding, ${spacing[3]}) ${spacing[4]};
          background: ${this._selected ? `${theme.accent.primary}15` : 'transparent'};
          border-radius: var(--dev-item-radius, ${borderRadius.sm});
          color: ${this._selected ? theme.accent.primary : theme.text.primary};
          cursor: ${this._disabled ? 'not-allowed' : 'pointer'};
          font-family: var(--dev-item-font-family, ${typography.fonts.serif});
          font-size: var(--dev-item-font-size, ${typography.sizes.base});
          transition: background 0.15s ease, color 0.15s ease;
          opacity: ${this._disabled ? '0.5' : '1'};
          user-select: none;
        }

        .item:hover:not(.disabled) {
          background: ${this._selected ? `${theme.accent.primary}22` : theme.background.primary};
        }

        .item.disabled {
          cursor: not-allowed;
        }

        .item-icon {
          flex-shrink: 0;
          font-size: var(--dev-item-font-size, ${typography.sizes.xl});
          display: ${this._icon ? 'block' : 'none'};
        }

        .item-content {
          flex: 1;
          min-width: 0;
        }

        .item-label {
          font-weight: var(--dev-item-font-weight, ${typography.weights.medium});
          color: inherit;
          display: ${this._label ? 'block' : 'none'};
        }

        .item-description {
          font-size: var(--dev-item-font-size, ${typography.sizes.sm});
          color: var(--dev-item-color, ${theme.text.secondary});
          margin-top: ${spacing[1]};
          display: ${this._description ? 'block' : 'none'};
        }

        .item-trailing {
          flex-shrink: 0;
          color: var(--dev-item-color, ${theme.text.secondary});
        }

        .item-checkmark {
          font-size: var(--dev-item-font-size, ${typography.sizes.base});
          color: ${theme.accent.primary};
          display: ${this._selected ? 'block' : 'none'};
        }

        ::slotted([slot="icon"]) {
          flex-shrink: 0;
          font-size: var(--dev-item-font-size, ${typography.sizes.xl});
        }

        ::slotted([slot="trailing"]) {
          flex-shrink: 0;
          font-size: var(--dev-item-font-size, ${typography.sizes.sm});
          color: var(--dev-item-color, ${theme.text.secondary});
        }
      </style>
      <div
        class="item${this._disabled ? ' disabled' : ''}"
        role="option"
        aria-selected="${this._selected}"
        aria-disabled="${this._disabled}"
      >
        ${this._icon ? `<span class="item-icon">${this._icon}</span>` : '<slot name="icon"></slot>'}

        <div class="item-content">
          ${this._label ? `<div class="item-label">${this._label}</div>` : ''}
          ${this._description ? `<div class="item-description">${this._description}</div>` : ''}
          <slot></slot>
        </div>

        <div class="item-trailing">
          <slot name="trailing"></slot>
          ${this._selected ? '<span class="item-checkmark">✓</span>' : ''}
        </div>
      </div>
    `;

    // Attach event listeners
    const item = this._shadowRoot.querySelector('.item');
    if (item) {
      item.addEventListener('click', this.handleClick);
    }
  }
}

customElements.define('dev-item', Item);
