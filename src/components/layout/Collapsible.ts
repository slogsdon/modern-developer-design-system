/**
 * Collapsible Component
 * Show/hide content with smooth animation
 * - Controlled or uncontrolled mode
 * - Smooth height transitions
 * - Trigger slot for custom toggle buttons
 */

import { BaseComponent, ComponentEventMap } from '../../base';
import { spacing } from '../../tokens';
import type { BaseComponentProps, Booleanish } from '../props';

export interface CollapsibleProps extends BaseComponentProps {
  open?: Booleanish;
  'default-open'?: Booleanish;
  disabled?: Booleanish;
  animated?: Booleanish;
}

export interface CollapsibleEventMap extends ComponentEventMap {
  'dev-collapsible:change': CustomEvent<{ open: boolean }>;
}

export class Collapsible extends BaseComponent<CollapsibleEventMap> {
  private _open: boolean = false;
  private _defaultOpen: boolean = false;
  private _disabled: boolean = false;
  private _animated: boolean = true;

  static get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'open',
      'default-open',
      'disabled',
      'animated',
    ];
  }

  connectedCallback() {
    super.connectedCallback();

    // Set initial open state from default-open if not controlled
    if (!this.hasAttribute('open') && this.hasAttribute('default-open')) {
      this._open = this._defaultOpen;
    }
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'open':
        this._open = newValue !== null;
        this.render();
        this.updateContentVisibility();
        break;
      case 'default-open':
        this._defaultOpen = newValue !== null;
        if (!this.hasAttribute('open')) {
          this._open = this._defaultOpen;
          this.render();
        }
        break;
      case 'disabled':
        this._disabled = newValue !== null;
        this.render();
        break;
      case 'animated':
        this._animated = newValue !== 'false';
        this.render();
        break;
    }
  }

  get open(): boolean {
    return this._open;
  }

  set open(value: boolean) {
    if (value) {
      this.setAttribute('open', '');
    } else {
      this.removeAttribute('open');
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

  private toggleOpen(): void {
    if (this._disabled) return;

    this._open = !this._open;

    // Update attribute to reflect state change
    if (this._open) {
      this.setAttribute('open', '');
    } else {
      this.removeAttribute('open');
    }

    // Emit event
    this.emit('dev-collapsible:change', { open: this._open });
  }

  protected render(): void {
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }

        .collapsible-root {
          width: 100%;
        }

        .trigger-wrapper {
          cursor: ${this._disabled ? 'not-allowed' : 'pointer'};
          user-select: none;
        }

        .content-wrapper {
          overflow: hidden;
          ${this._animated ? 'transition: height 0.2s ease-out;' : ''}
          height: 0;
        }

        .content-wrapper.open {
          height: auto;
        }

        .content {
          padding-top: ${spacing[2]};
        }

        ::slotted([slot="trigger"]) {
          opacity: ${this._disabled ? '0.5' : '1'};
        }
      </style>
      <div class="collapsible-root">
        <div class="trigger-wrapper" part="trigger">
          <slot name="trigger"></slot>
        </div>
        <div class="content-wrapper ${this._open ? 'open' : ''}" part="content-wrapper">
          <div class="content">
            <slot></slot>
          </div>
        </div>
      </div>
    `;

    // Setup trigger click handler
    const triggerWrapper = this._shadowRoot.querySelector('.trigger-wrapper');
    if (triggerWrapper) {
      triggerWrapper.addEventListener('click', () => this.toggleOpen());
    }

    // Apply initial visibility state
    setTimeout(() => this.updateContentVisibility(), 0);
  }

  private updateContentVisibility(): void {
    const contentWrapper = this._shadowRoot.querySelector('.content-wrapper') as HTMLElement;
    const content = this._shadowRoot.querySelector('.content') as HTMLElement;

    if (!contentWrapper || !content) return;

    if (this._open) {
      if (this._animated) {
        // Get the full height
        contentWrapper.style.height = '0';
        const fullHeight = content.scrollHeight;

        // Trigger reflow
        (() => contentWrapper.offsetHeight)();

        // Animate to full height
        contentWrapper.style.height = `${fullHeight}px`;

        // Set to auto after animation completes
        setTimeout(() => {
          if (this._open) {
            contentWrapper.style.height = 'auto';
          }
        }, 200);
      } else {
        contentWrapper.style.height = 'auto';
      }
      contentWrapper.classList.add('open');
    } else {
      if (this._animated) {
        // Get current height
        const currentHeight = content.scrollHeight;
        contentWrapper.style.height = `${currentHeight}px`;

        // Trigger reflow
        (() => contentWrapper.offsetHeight)();

        // Animate to 0
        contentWrapper.style.height = '0';
      } else {
        contentWrapper.style.height = '0';
      }
      contentWrapper.classList.remove('open');
    }
  }

  /**
   * Public method to toggle the collapsible
   */
  public toggle(): void {
    this.toggleOpen();
  }
}

customElements.define('dev-collapsible', Collapsible);
