import { BaseComponent } from '../../base';
import { spacing } from '../../tokens';
import type { BaseComponentProps } from '../props';

export interface PageSectionProps extends BaseComponentProps {
  maxwidth?: string;
  padding?: string;
}

export class PageSection extends BaseComponent {
  // Max container width and padding around the section.
  private _maxWidth: string = '1280px';
  private _padding: string = `${spacing[20]} ${spacing[4]}`;

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'max-width', 'padding'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);
    if (name === 'max-width' && newValue) this._maxWidth = newValue;
    if (name === 'padding' && newValue) this._padding = newValue;
    this.render();
  }

  connectedCallback() {
    super.connectedCallback();
    this.render();
  }

  protected render(): void {
    // Re-render to apply padding/width updates; inner container centers content.
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          padding: ${this._padding};
          box-sizing: border-box;
        }

        .inner {
          max-width: ${this._maxWidth};
          margin: 0 auto;
          display: grid;
          gap: var(--dev-page-section-gap, ${spacing[4]});
        }
      </style>
      <div class="inner">
        <slot></slot>
      </div>
    `;
  }
}

customElements.define('dev-page-section', PageSection);
