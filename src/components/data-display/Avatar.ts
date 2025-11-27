import { BaseComponent } from '../../base';
import { colors, typography, spacing, borderRadius, shadows } from '../../tokens';

type AvatarSize = 'sm' | 'md' | 'lg';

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
          width: ${dimension};
          height: ${dimension};
          border-radius: ${borderRadius.full};
          overflow: hidden;
          border: 1px solid ${theme.border.subtle};
          background: ${theme.background.secondary};
          color: ${theme.text.primary};
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-family: ${typography.fonts.sans};
          font-size: ${typography.sizes.base};
          font-weight: ${typography.weights.semibold};
          box-shadow: ${shadows.sm};
          position: relative;
        }

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .initials {
          letter-spacing: 0.02em;
        }
      </style>
      <div class="avatar" aria-label="${this.escapeHtml(this._name)}">
        ${this._src ? `<img src="${this.escapeHtml(this._src)}" alt="${this.escapeHtml(this._name)}">` : `<span class="initials">${this.initials()}</span>`}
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

  private escapeHtml(text: string): string {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

export class AvatarGroup extends BaseComponent {
  // Maximum avatars to display before showing a "+N" counter.
  private _max: number = 4;

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'max'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    if (name === 'max') {
      const parsed = parseInt(newValue, 10);
      if (!Number.isNaN(parsed)) {
        this._max = parsed;
        this.render();
      }
    }
  }

  connectedCallback() {
    super.connectedCallback();
    this.render();
  }

  protected render(): void {
    const theme = colors[this._theme];
    const avatars = Array.from(this.children).filter(
      child => child.nodeType === Node.ELEMENT_NODE
    ) as HTMLElement[];
    const visible = avatars.slice(0, this._max);
    const remaining = avatars.length - visible.length;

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
          margin-left: -${spacing[2]};
          box-shadow: ${shadows.md};
        }

        ::slotted(dev-avatar:first-of-type) {
          margin-left: 0;
        }

        .count {
          margin-left: -${spacing[2]};
          width: 44px;
          height: 44px;
          border-radius: ${borderRadius.full};
          background: ${theme.background.secondary};
          border: 1px solid ${theme.border.subtle};
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-family: ${typography.fonts.sans};
          font-size: ${typography.sizes.sm};
          color: ${theme.text.secondary};
        }
      </style>
      <div class="group">
        <slot></slot>
        ${remaining > 0 ? `<span class="count">+${remaining}</span>` : ''}
      </div>
    `;
  }
}

customElements.define('dev-avatar', Avatar);
customElements.define('dev-avatar-group', AvatarGroup);
