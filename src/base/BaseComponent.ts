/**
 * Base class for all web components in the design system
 * Provides common functionality for theme handling and lifecycle management
 */

import { ColorTheme } from '../tokens';

export abstract class BaseComponent extends HTMLElement {
  protected _theme: ColorTheme = 'light';
  protected _shadowRoot: ShadowRoot;

  constructor() {
    super();
    this._shadowRoot = this.attachShadow({ mode: 'open' });
  }

  static get observedAttributes(): string[] {
    return ['theme'];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    if (oldValue === newValue) return;

    switch (name) {
      case 'theme':
        this._theme = (newValue as ColorTheme) || 'light';
        this.render();
        break;
    }
  }

  get theme(): ColorTheme {
    return this._theme;
  }

  set theme(value: ColorTheme) {
    this.setAttribute('theme', value);
  }

  /**
   * Abstract method that must be implemented by child components
   * Renders the component's HTML and styles
   */
  protected abstract render(): void;

  /**
   * Helper to create CSS from template literals
   */
  protected css(strings: TemplateStringsArray, ...values: unknown[]): string {
    return strings.reduce(
      (result, str, i) => result + str + (values[i] || ''),
      ''
    );
  }
}
