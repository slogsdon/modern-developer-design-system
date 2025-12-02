/**
 * Form Component
 * Form wrapper with validation and state management
 * - Submit/reset handling
 * - Validation state tracking
 * - Loading/disabled states
 * - Event dispatching for form lifecycle
 */

import { BaseComponent, ComponentEventMap } from '../../base';
import { typography } from '../../tokens';
import type { BaseComponentProps, Booleanish } from '../props';

export interface FormProps extends BaseComponentProps {
  disabled?: Booleanish;
  loading?: Booleanish;
  novalidate?: Booleanish;
}

export interface FormEventMap extends ComponentEventMap {
  'dev-form:submit': CustomEvent<{ data: Record<string, FormDataEntryValue>; formData: FormData }>;
  'dev-form:reset': CustomEvent<Record<string, never>>;
}

export class Form extends BaseComponent<FormEventMap> {
  private _disabled: boolean = false;
  private _loading: boolean = false;
  private _novalidate: boolean = false;

  static get observedAttributes(): string[] {
    return [...super.observedAttributes, 'disabled', 'loading', 'novalidate'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    super.attributeChangedCallback(name, oldValue, newValue);

    switch (name) {
      case 'disabled':
        this._disabled = newValue !== null;
        this.updateFormElements();
        this.render();
        break;
      case 'loading':
        this._loading = newValue !== null;
        this.updateFormElements();
        this.render();
        break;
      case 'novalidate':
        this._novalidate = newValue !== null;
        this.render();
        break;
    }
  }

  connectedCallback() {
    super.connectedCallback();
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

  get loading(): boolean {
    return this._loading;
  }

  set loading(value: boolean) {
    if (value) {
      this.setAttribute('loading', '');
    } else {
      this.removeAttribute('loading');
    }
  }

  get novalidate(): boolean {
    return this._novalidate;
  }

  set novalidate(value: boolean) {
    if (value) {
      this.setAttribute('novalidate', '');
    } else {
      this.removeAttribute('novalidate');
    }
  }

  private updateFormElements() {
    const form = this._shadowRoot.querySelector('form');
    if (!form) return;

    const isDisabled = this._disabled || this._loading;

    // Update all form controls in the light DOM
    const formElements = this.querySelectorAll('input, select, textarea, button');
    formElements.forEach((element) => {
      if (isDisabled) {
        element.setAttribute('disabled', '');
      } else {
        element.removeAttribute('disabled');
      }
    });
  }

  private handleSubmit = (e: Event) => {
    e.preventDefault();

    if (this._disabled || this._loading) {
      return;
    }

    const form = e.target as HTMLFormElement;

    // Check native validation unless novalidate is set
    if (!this._novalidate && !form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Gather form data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // Dispatch submit event with form data
    this.emit('dev-form:submit', { data, formData });
  };

  private handleReset = (e: Event) => {
    e.preventDefault();

    if (this._disabled || this._loading) {
      return;
    }

    const form = e.target as HTMLFormElement;
    form.reset();

    // Dispatch reset event
    this.emit('dev-form:reset', {});
  };

  public reset() {
    const form = this._shadowRoot.querySelector('form');
    if (form) {
      form.reset();
    }
  }

  public submit() {
    const form = this._shadowRoot.querySelector('form');
    if (form && !this._disabled && !this._loading) {
      form.requestSubmit();
    }
  }

  protected render(): void {
    this._shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }

        form {
          font-family: var(--dev-form-font-family, ${typography.fonts.serif});
          font-size: var(--dev-form-font-size, ${typography.sizes.base});
        }

        .form-wrapper {
          opacity: ${this._loading ? '0.6' : '1'};
          pointer-events: ${this._loading ? 'none' : 'auto'};
          transition: opacity 0.2s ease;
        }

        ::slotted(*) {
          margin: 0;
        }
      </style>
      <form class="form-wrapper" novalidate="${this._novalidate}">
        <slot></slot>
      </form>
    `;

    // Attach event listeners
    const form = this._shadowRoot.querySelector('form');
    if (form) {
      form.addEventListener('submit', (e) => this.handleSubmit(e));
      form.addEventListener('reset', (e) => this.handleReset(e));
    }

    // Update form elements after render
    this.updateFormElements();
  }
}

customElements.define('dev-form', Form);
