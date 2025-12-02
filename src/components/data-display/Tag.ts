import { BaseComponent, ComponentEventMap } from '../../base';
import { colors, typography, spacing, borderRadius } from '../../tokens';
import type { BaseComponentProps, Booleanish } from '../props';

export type TagVariant = 'solid' | 'outline';

export interface TagProps extends BaseComponentProps {
  variant?: TagVariant | string;
  filter?: Booleanish;
  selected?: Booleanish;
  dismissible?: Booleanish;
}

export interface TagEventMap extends ComponentEventMap {
  'dev-tag:dismiss': CustomEvent<Record<string, never>>;
  'dev-tag:toggle': CustomEvent<{ selected: boolean }>;
}

export class Tag extends BaseComponent<TagEventMap> {
  // Visual style, dismiss affordance, selection state, and filter behavior flag.
  private _variant: TagVariant = 'solid';
  private _dismissible: boolean = false;
  private _selected: boolean = false;
  private _filter: boolean = false;

  static get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'variant',
      'dismissible',
      'selected',
      'filter',
    ];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    switch (name) {
      case 'variant':
        this._variant = (newValue as TagVariant) || 'solid';
        this.render();
        break;
      case 'dismissible':
        this._dismissible = newValue !== null;
        this.render();
        break;
      case 'selected':
        this._selected = newValue !== null;
        this.render();
        break;
      case 'filter':
        this._filter = newValue !== null;
        this.render();
        break;
    }
  }

  connectedCallback() {
    super.connectedCallback();
    this.render();
  }

  protected render(): void {
    const theme = colors[this._theme];
    const styles =
      this._variant === 'outline'
        ? `
            background: transparent;
            color: var(--dev-tag-color, ${theme.text.primary});
            border: 1px solid var(--dev-tag-border-color, ${theme.border.default});
          `
        : `
            background: var(--dev-tag-bg, ${theme.background.secondary});
            color: var(--dev-tag-color, ${theme.text.primary});
            border: 1px solid var(--dev-tag-border-color, ${theme.border.subtle});
          `;

    const selectedStyles = this._selected
      ? `border-color: ${theme.accent.primary}; color: ${theme.accent.primary};`
      : '';

    // Re-render to apply variant/selection/filter states with token-driven styles.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-flex;
        }

        .tag {
          display: inline-flex;
          align-items: center;
          gap: var(--dev-tag-gap, ${spacing[2]});
          padding: var(--dev-tag-padding, ${spacing[2]}) ${spacing[3]};
          border-radius: var(--dev-tag-radius, ${borderRadius.full});
          font-family: var(--dev-tag-font-family, ${typography.fonts.serif});
          font-size: var(--dev-tag-font-size, ${typography.sizes.sm});
          line-height: 1;
          cursor: ${this._filter ? 'pointer' : 'default'};
          transition: border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease;
          ${styles}
          ${selectedStyles}
        }

        .tag:hover {
          border-color: ${theme.border.default};
        }

        .remove {
          background: transparent;
          border: none;
          color: inherit;
          cursor: pointer;
          padding: 0;
          font-size: var(--dev-tag-font-size, ${typography.sizes.sm});
        }

        .remove:focus-visible,
        .tag:focus-visible {
          outline: 2px solid ${theme.accent.primary};
          outline-offset: 2px;
        }
      </style>
      <div class="tag" role="${this._filter ? 'switch' : 'status'}" aria-checked="${this._filter ? this._selected : ''}">
        <slot></slot>
        ${this._dismissible ? '<button class="remove" aria-label="Remove tag" type="button">&times;</button>' : ''}
      </div>
    `;

    const remove = this._shadowRoot.querySelector('.remove');
    remove?.addEventListener('click', () => {
      this.emit('dev-tag:dismiss', {});
      this.remove();
    });

    if (this._filter) {
      const tag = this._shadowRoot.querySelector('.tag');
      tag?.addEventListener('click', () => {
        this._selected = !this._selected;
        if (this._selected) {
          this.setAttribute('selected', '');
        } else {
          this.removeAttribute('selected');
        }
        this.emit('dev-tag:toggle', { selected: this._selected });
        this.render();
      });
    }
  }
}

customElements.define('dev-tag', Tag);
