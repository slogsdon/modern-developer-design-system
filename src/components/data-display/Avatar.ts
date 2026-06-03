import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius, getShadow } from '../../tokens';
import { escapeHtml } from '../../utils';
import type { BaseComponentProps, Numberish } from '../props';

type AvatarSize = 'sm' | 'md' | 'lg';

export interface AvatarProps extends BaseComponentProps {
  name?: string;
  src?: string;
  size?: AvatarSize;
}

export interface AvatarGroupProps extends BaseComponentProps {
  max?: Numberish;
}

/**
 * Avatar component to display a user's image or initials.
 *
 * @element dev-avatar
 *
 * @attr {string} src - The URL of the image to display.
 * @attr {string} name - The name of the user. Used for initials fallback and ARIA label.
 * @attr {'sm' | 'md' | 'lg'} size - The size of the avatar.
 *
 * @csspart avatar - The main avatar container.
 * @csspart initials - The container for the initials text.
 *
 * @cssprop --dev-avatar-size - The width and height of the avatar.
 * @cssprop --dev-avatar-radius - The border radius of the avatar.
 * @cssprop --dev-avatar-border-color - The border color of the avatar.
 * @cssprop --dev-avatar-bg - The background color of the avatar.
 * @cssprop --dev-avatar-color - The text color for the initials.
 * @cssprop --dev-avatar-font-family - The font family for the initials.
 * @cssprop --dev-avatar-font-size - The font size for the initials.
 * @cssprop --dev-avatar-font-weight - The font weight for the initials.
 * @cssprop --dev-avatar-shadow - The box shadow for the avatar.
 *
 * @example
 * ```html
 * <dev-avatar name="John Doe" src="https://example.com/avatar.png"></dev-avatar>
 * <dev-avatar name="Jane Doe"></dev-avatar>
 * ```
 */
export class Avatar extends BaseComponent {
  // Source image, fallback name for initials/aria, and size token.
  private _src: string = '';
  private _name: string = '';
  private _size: AvatarSize = 'md';

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'src', 'name', 'size'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    switch (name) {
      case 'src':
        this._src = newValue || '';
        this.render();
        break;
      case 'name':
        this._name = newValue || '';
        this.render();
        break;
      case 'size':
        this._size = (newValue as AvatarSize) || 'md';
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
    const dimension = {
      sm: '32px',
      md: '44px',
      lg: '56px',
    }[this._size];

    // Re-render to apply theme, size, and source/name changes to the avatar surface.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-flex;
        }

        .avatar {
          width: var(--dev-avatar-size, ${dimension});
          height: var(--dev-avatar-size, ${dimension});
          border-radius: var(--dev-avatar-radius, ${borderRadius.full});
          overflow: hidden;
          border: 1px solid var(--dev-avatar-border-color, var(--dev-avatar-border-color, ${theme.border.subtle}));
          background: var(--dev-avatar-bg, ${theme.background.secondary});
          color: var(--dev-avatar-color, ${theme.text.primary});
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-family: var(--dev-avatar-font-family, ${typography.fonts.serif});
          font-size: var(--dev-avatar-font-size, ${typography.sizes.base});
          font-weight: var(--dev-avatar-font-weight, ${typography.weights.semibold});
          box-shadow: var(--dev-avatar-shadow, ${getShadow(this._theme, 'subtle')});
          position: relative;
        }

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .initials {
          letter-spacing: var(--dev-avatar-letter-spacing, 0.02em);
        }
      </style>
      <div class="avatar" part="avatar" aria-label="${escapeHtml(this._name)}">
        ${this._src ? `<img src="${escapeHtml(this._src)}" alt="${escapeHtml(this._name)}">` : `<span class="initials" part="initials">${this.initials()}</span>`}
      </div>
    `;

    const img = this._shadowRoot.querySelector('img');
    if (img) {
      // Fallback to initials if the image fails to load.
      img.addEventListener('error', () => {
        img.remove();
        this.render();
      });
    }
  }

  private initials(): string {
    if (!this._name) return '?';
    const parts = this._name.split(' ').filter(Boolean);
    const initials = parts.slice(0, 2).map(part => part[0]?.toUpperCase() || '');
    return initials.join('') || '?';
  }
}

/**
 * AvatarGroup component to display a stack of avatars.
 *
 * @element dev-avatar-group
 *
 * @attr {number} max - The maximum number of avatars to display before showing a count.
 *
 * @slot - The `dev-avatar` elements to be displayed in the group.
 *
 * @csspart group - The main container for the avatar group.
 * @csspart count - The element that displays the count of hidden avatars.
 *
 * @cssprop --dev-avatar-group-overlap - The amount of overlap between avatars.
 * @cssprop --dev-avatar-group-shadow - The box shadow for the avatars in the group.
 * @cssprop --dev-avatar-group-count-overlap - The overlap of the count element.
 * @cssprop --dev-avatar-group-count-size - The width and height of the count element.
 * @cssprop --dev-avatar-group-count-radius - The border radius of the count element.
 * @cssprop --dev-avatar-group-count-bg - The background color of the count element.
 * @cssprop --dev-avatar-group-count-border-color - The border color of the count element.
 * @cssprop --dev-avatar-group-count-font-family - The font family of the count element.
 * @cssprop --dev-avatar-group-count-font-size - The font size of the count element.
 * @cssprop --dev-avatar-group-count-color - The text color of the count element.
 *
 * @example
 * ```html
 * <dev-avatar-group max="3">
 *   <dev-avatar name="User 1"></dev-avatar>
 *   <dev-avatar name="User 2"></dev-avatar>
 *   <dev-avatar name="User 3"></dev-avatar>
 *   <dev-avatar name="User 4"></dev-avatar>
 * </dev-avatar-group>
 * ```
 */
export class AvatarGroup extends BaseComponent {
  // Maximum avatars to display before showing a "+N" counter.
  private _max: number = 4;
  private _observer = new MutationObserver(() => this.render());

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'max'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    if (name === 'max') {
      this._max = newValue !== null ? parseInt(newValue, 10) : 4;
      this.render();
    }
  }

  connectedCallback() {
    super.connectedCallback();
    this._observer.observe(this, { childList: true });
    this.render();
  }

  disconnectedCallback() {
    this._observer.disconnect();
  }

  protected render(): void {
    const theme = colors[this._theme];
    const avatars = Array.from(this.children).filter(
      child => child.nodeType === Node.ELEMENT_NODE
    ) as HTMLElement[];
    const maxVisible = Math.max(0, this._max);
    const visibleCount = Math.min(maxVisible, avatars.length);
    const remaining = Math.max(avatars.length - visibleCount, 0);

    // Re-render to update overlap spacing and overflow count based on children/max.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-flex;
          align-items: center;
        }

        .group {
          display: inline-flex;
        }

        ::slotted(dev-avatar) {
          margin-left: var(--dev-avatar-group-overlap, -${spacing[2]});
          box-shadow: var(--dev-avatar-group-shadow, ${getShadow(this._theme, 'subtle')});
        }

        ::slotted(dev-avatar:first-of-type) {
          margin-left: 0;
        }

        ::slotted(dev-avatar:nth-child(n + ${maxVisible + 1})) {
          display: none;
        }

        .count {
          margin-left: var(--dev-avatar-group-count-overlap, -${spacing[2]});
          width: var(--dev-avatar-group-count-size, 44px);
          height: var(--dev-avatar-group-count-size, 44px);
          border-radius: var(--dev-avatar-group-count-radius, ${borderRadius.full});
          background: var(--dev-avatar-group-count-bg, ${theme.background.secondary});
          border: 1px solid var(--dev-avatar-group-count-border-color, var(--dev-avatar-border-color, ${theme.border.subtle}));
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-family: var(--dev-avatar-group-count-font-family, ${typography.fonts.serif});
          font-size: var(--dev-avatar-group-count-font-size, ${typography.sizes.sm});
          color: var(--dev-avatar-group-count-color, ${theme.text.secondary});
        }
      </style>
      <div class="group" part="group">
        <slot></slot>
        ${remaining > 0 ? `<span class="count" part="count">+${remaining}</span>` : ''}
      </div>
    `;
  }
}

customElements.define('dev-avatar', Avatar);
customElements.define('dev-avatar-group', AvatarGroup);
