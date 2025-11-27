/**
 * Base class for all web components in the design system
 * Provides common functionality for theme handling and lifecycle management
 */

import { ColorTheme } from '../tokens';

export abstract class BaseComponent extends HTMLElement {
  // Current theme reflected on the host; defaults to light until a `theme` attribute is set.
  protected _theme: ColorTheme = 'light';
  // Shared open shadow root for all components to encapsulate styles and markup.
  protected _shadowRoot: ShadowRoot;

  constructor() {
    super();
    this._shadowRoot = this.attachShadow({ mode: 'open' });
  }

  static get observedAttributes(): string[] {
    return ['theme'];
  }

  connectedCallback() {
    // Initial render happens on connect so subclasses can set up their shadow DOM once attached.
    this.render();
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    if (oldValue === newValue) return;

    switch (name) {
      case 'theme':
        // Keep internal theme in sync with the host attribute and re-render to apply token changes.
        this._theme = (newValue as ColorTheme) || 'light';
        this.render();
        break;
    }
  }

  get theme(): ColorTheme {
    return this._theme;
  }

  set theme(value: ColorTheme) {
    // Writing via the property updates the attribute so attributeChangedCallback drives renders.
    this.setAttribute('theme', value);
  }

  /**
   * Contract for subclasses: render shadow DOM content and styles.
   * Should be idempotent since lifecycle and theme changes call it repeatedly.
   */
  protected abstract render(): void;

  /**
   * Lightweight tagged template helper to build inline CSS strings without extra dependencies.
   */
  protected css(strings: TemplateStringsArray, ...values: unknown[]): string {
    return strings.reduce(
      (result, str, i) => result + str + (values[i] || ''),
      ''
    );
  }
}
