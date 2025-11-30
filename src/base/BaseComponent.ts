import { ColorTheme } from '../tokens';

// Typed event map used by components to describe their CustomEvent payloads.
export interface ComponentEventMap extends Record<string, CustomEvent<unknown>> {
  [key: string]: CustomEvent<unknown>;
};

/**
 * Base class for all web components in the design system.
 * Provides theme handling, lifecycle management, and standardized event emission.
 */
export abstract class BaseComponent<
  Events extends ComponentEventMap = ComponentEventMap
> extends HTMLElement {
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

  /**
   * Emit a CustomEvent with consistent defaults (bubbles + composed).
   * Components should prefer this to ensure predictable event behavior across the library.
   */
  protected emit<K extends keyof Events>(
    type: K,
    detail: Events[K]['detail'],
    options: Omit<CustomEventInit<Events[K]['detail']>, 'detail'> = {}
  ): Events[K] {
    const event = new CustomEvent(String(type), {
      bubbles: true,
      composed: true,
      ...options,
      detail,
    }) as Events[K];
    this.dispatchEvent(event);
    return event;
  }

  // Overload 1: For strongly-typed custom events
  addEventListener<K extends keyof Events>(
    type: K,
    listener: (this: this, ev: Events[K]) => void,
    options?: boolean | AddEventListenerOptions
  ): void;

  // Overload 2: Standard HTMLElement event map (e.g., 'click', 'mouseover')
  addEventListener<K extends keyof HTMLElementEventMap>(
    type: K,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    listener: (this: HTMLElement, ev: HTMLElementEventMap[K]) => any,
    options?: boolean | AddEventListenerOptions
  ): void;

  // Overload 3: Fallback for generic string event types and EventListenerOrEventListenerObject
  addEventListener(
    type: string,
    listener: EventListenerOrEventListenerObject,
    options?: boolean | AddEventListenerOptions
  ): void;

  // Implementation of all overloads
  addEventListener(
    type: string, // Broadest type for 'type' parameter
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    listener: EventListenerOrEventListenerObject | ((this: any, ev: any) => any), // Broadest type for 'listener'
    options?: boolean | AddEventListenerOptions
  ): void {
    // Call the superclass's addEventListener
    // Type assertion is necessary here because TypeScript can't always reconcile
    // the specific listener types of the overloads with this single implementation signature.
    super.addEventListener(type, listener as EventListenerOrEventListenerObject, options);
  }
}
