/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * Event handling utilities for component interactions
 *
 * Provides utilities for click-outside detection, event delegation,
 * debouncing, throttling, and other common event patterns.
 *
 * @module utils/events
 */

/**
 * Options for click-outside detection
 */
export interface ClickOutsideOptions {
  /**
   * Additional elements to consider as "inside" (e.g., related dropdowns)
   */
  ignoreElements?: HTMLElement[];

  /**
   * Event type to listen for
   * @default 'mousedown'
   */
  eventType?: 'mousedown' | 'mouseup' | 'click';

  /**
   * Whether to include Shadow DOM boundaries in detection
   * @default true
   */
  includeShadowDOM?: boolean;
}

/**
 * Listen for clicks outside an element
 *
 * Useful for closing popovers, dropdowns, tooltips, and modals when
 * user clicks elsewhere on the page.
 *
 * @param {HTMLElement} element - Element to monitor
 * @param {function} callback - Function to call when click outside occurs
 * @param {ClickOutsideOptions} options - Configuration options
 * @returns {function} Cleanup function to remove listener
 *
 * @example
 * ```typescript
 * // In a popover component
 * const cleanup = onClickOutside(
 *   this._shadowRoot.querySelector('.popover'),
 *   () => this.close(),
 *   { ignoreElements: [this.triggerElement] }
 * );
 *
 * // Later, cleanup
 * cleanup();
 * ```
 */
export function onClickOutside(
  element: HTMLElement,
  callback: (event: MouseEvent) => void,
  options: ClickOutsideOptions = {}
): () => void {
  const {
    ignoreElements = [],
    eventType = 'mousedown',
    includeShadowDOM = true,
  } = options;

  const handleClick = (event: MouseEvent) => {
    const target = event.target as Node;

    // Check if click is inside the element
    if (element.contains(target)) {
      return;
    }

    // Check if click is in ignored elements
    if (ignoreElements.some(el => el.contains(target))) {
      return;
    }

    // Check Shadow DOM if enabled
    if (includeShadowDOM) {
      let current = event.composedPath?.()?.[0] as Node | undefined;
      while (current) {
        if (current === element) {
          return;
        }
        if (ignoreElements.some(el => el === current)) {
          return;
        }
        current = (current as any).parentNode || (current as any).host;
      }
    }

    callback(event);
  };

  document.addEventListener(eventType, handleClick);

  return () => {
    document.removeEventListener(eventType, handleClick);
  };
}

/**
 * Options for event delegation
 */
export interface DelegateOptions {
  /**
   * Whether to call preventDefault on matched events
   * @default false
   */
  preventDefault?: boolean;

  /**
   * Whether to stop event propagation
   * @default false
   */
  stopPropagation?: boolean;

  /**
   * Whether to capture events
   * @default false
   */
  capture?: boolean;
}

/**
 * Delegate event handling to child elements
 *
 * Attaches a single listener to a container that handles events from
 * child elements matching a selector. More efficient than adding listeners
 * to each child.
 *
 * @param {HTMLElement | ShadowRoot} container - Container element
 * @param {string} eventType - Event type to listen for (e.g., 'click')
 * @param {string} selector - CSS selector for target elements
 * @param {function} callback - Handler function
 * @param {DelegateOptions} options - Configuration options
 * @returns {function} Cleanup function to remove listener
 *
 * @example
 * ```typescript
 * // Handle clicks on any button in container
 * const cleanup = delegateEvent(
 *   this._shadowRoot,
 *   'click',
 *   'button[data-action]',
 *   (event, target) => {
 *     const action = target.dataset.action;
 *     this.handleAction(action);
 *   }
 * );
 * ```
 */
export function delegateEvent<K extends keyof HTMLElementEventMap>(
  container: HTMLElement | ShadowRoot,
  eventType: K,
  selector: string,
  callback: (
    event: HTMLElementEventMap[K],
    target: HTMLElement
  ) => void,
  options: DelegateOptions = {}
): () => void {
  const {
    preventDefault = false,
    stopPropagation = false,
    capture = false,
  } = options;

  const handleEvent = (event: HTMLElementEventMap[K]) => {
    const target = (event.target as HTMLElement).closest(selector);

    if (target && target instanceof HTMLElement) {
      if (preventDefault) {
        event.preventDefault();
      }
      if (stopPropagation) {
        event.stopPropagation();
      }

      callback(event, target);
    }
  };

  container.addEventListener(eventType, handleEvent as EventListener, capture);

  return () => {
    container.removeEventListener(eventType, handleEvent as EventListener, capture);
  };
}

/**
 * Debounce a function call
 *
 * Delays function execution until after a period of inactivity.
 * Useful for search inputs, window resize, scroll events.
 *
 * @param {function} func - Function to debounce
 * @param {number} wait - Delay in milliseconds
 * @param {boolean} immediate - Execute on leading edge instead of trailing
 * @returns {function} Debounced function with cancel method
 *
 * @example
 * ```typescript
 * const search = debounce((query: string) => {
 *   this.performSearch(query);
 * }, 300);
 *
 * input.addEventListener('input', (e) => {
 *   search(e.target.value);
 * });
 *
 * // Cancel pending execution
 * search.cancel();
 * ```
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number,
  immediate: boolean = false
): T & { cancel: () => void } {
  let timeout: ReturnType<typeof setTimeout> | null = null;

  const debounced = function (this: any, ...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      if (!immediate) {
        func.apply(this, args);
      }
    };

    const callNow = immediate && !timeout;

    if (timeout) {
      clearTimeout(timeout);
    }

    timeout = setTimeout(later, wait);

    if (callNow) {
      func.apply(this, args);
    }
  } as T & { cancel: () => void };

  debounced.cancel = () => {
    if (timeout) {
      clearTimeout(timeout);
      timeout = null;
    }
  };

  return debounced;
}

/**
 * Throttle a function call
 *
 * Ensures function is called at most once per time period.
 * Useful for scroll, mousemove, and other high-frequency events.
 *
 * @param {function} func - Function to throttle
 * @param {number} limit - Minimum time between calls in milliseconds
 * @returns {function} Throttled function
 *
 * @example
 * ```typescript
 * const handleScroll = throttle(() => {
 *   this.updateScrollPosition();
 * }, 100);
 *
 * window.addEventListener('scroll', handleScroll);
 * ```
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): T {
  let inThrottle: boolean = false;
  let lastResult: ReturnType<T>;

  return function (this: any, ...args: Parameters<T>) {
    if (!inThrottle) {
      lastResult = func.apply(this, args);
      inThrottle = true;

      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }

    return lastResult;
  } as T;
}

/**
 * Create a one-time event listener
 *
 * Listener automatically removes itself after first execution.
 *
 * @param {HTMLElement} element - Element to listen on
 * @param {string} eventType - Event type
 * @param {function} callback - Handler function
 * @param {AddEventListenerOptions} options - Event listener options
 *
 * @example
 * ```typescript
 * once(button, 'click', () => {
 *   console.log('Button clicked once');
 * });
 * ```
 */
export function once<K extends keyof HTMLElementEventMap>(
  element: HTMLElement,
  eventType: K,
  callback: (event: HTMLElementEventMap[K]) => void,
  options?: AddEventListenerOptions
): void {
  const handler = (event: HTMLElementEventMap[K]) => {
    callback(event);
    element.removeEventListener(eventType, handler as EventListener, options);
  };

  element.addEventListener(eventType, handler as EventListener, options);
}

/**
 * Wait for event to occur
 *
 * Returns a promise that resolves when the event fires.
 * Useful for async/await patterns.
 *
 * @param {HTMLElement} element - Element to listen on
 * @param {string} eventType - Event type to wait for
 * @param {object} options - Options with optional timeout
 * @returns {Promise} Promise that resolves with event or rejects on timeout
 *
 * @example
 * ```typescript
 * try {
 *   const event = await waitForEvent(img, 'load', { timeout: 5000 });
 *   console.log('Image loaded');
 * } catch (error) {
 *   console.error('Image load timeout');
 * }
 * ```
 */
export function waitForEvent<K extends keyof HTMLElementEventMap>(
  element: HTMLElement,
  eventType: K,
  options: { timeout?: number } = {}
): Promise<HTMLElementEventMap[K]> {
  return new Promise((resolve, reject) => {
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const cleanup = () => {
      element.removeEventListener(eventType, handler as EventListener);
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };

    const handler = (event: HTMLElementEventMap[K]) => {
      cleanup();
      resolve(event);
    };

    element.addEventListener(eventType, handler as EventListener, { once: true });

    if (options.timeout) {
      timeoutId = setTimeout(() => {
        cleanup();
        reject(new Error(`Event ${eventType} timeout after ${options.timeout}ms`));
      }, options.timeout);
    }
  });
}

/**
 * Compose multiple event listeners
 *
 * Calls all listeners in sequence when event fires.
 *
 * @param {...function} listeners - Event listener functions
 * @returns {function} Composed event listener
 *
 * @example
 * ```typescript
 * const handleClick = compose(
 *   (e) => console.log('First'),
 *   (e) => console.log('Second'),
 *   (e) => console.log('Third')
 * );
 *
 * button.addEventListener('click', handleClick);
 * ```
 */
export function compose<T extends Event>(
  ...listeners: Array<(event: T) => void>
): (event: T) => void {
  return (event: T) => {
    for (const listener of listeners) {
      listener(event);
    }
  };
}

/**
 * Check if event originated from keyboard
 *
 * Distinguishes keyboard-triggered events from mouse/touch.
 * Useful for showing focus indicators only on keyboard navigation.
 *
 * @param {Event} event - Event to check
 * @returns {boolean} True if event was keyboard-triggered
 */
export function isKeyboardEvent(event: Event): boolean {
  return (
    event instanceof KeyboardEvent ||
    (event instanceof MouseEvent &&
      event.detail === 0 && // Click with detail 0 is from keyboard
      event.clientX === 0 &&
      event.clientY === 0)
  );
}

/**
 * Options for passive event listeners
 */
export interface PassiveListenerOptions extends AddEventListenerOptions {
  passive?: boolean;
}

/**
 * Add passive event listener for better scroll performance
 *
 * Passive listeners can't preventDefault(), allowing browser to optimize scrolling.
 *
 * @param {HTMLElement} element - Element to listen on
 * @param {string} eventType - Event type (usually 'scroll', 'touchstart', 'touchmove')
 * @param {function} callback - Handler function
 * @returns {function} Cleanup function
 *
 * @example
 * ```typescript
 * const cleanup = addPassiveListener(
 *   window,
 *   'scroll',
 *   () => this.handleScroll()
 * );
 * ```
 */
export function addPassiveListener<K extends keyof HTMLElementEventMap>(
  element: HTMLElement | Window,
  eventType: K,
  callback: (event: HTMLElementEventMap[K]) => void
): () => void {
  const options: PassiveListenerOptions = { passive: true };

  element.addEventListener(
    eventType as string,
    callback as EventListener,
    options
  );

  return () => {
    element.removeEventListener(
      eventType as string,
      callback as EventListener,
      options
    );
  };
}

/**
 * Emit a custom event with typed detail
 *
 * Helper for dispatching custom events with full TypeScript support.
 *
 * @param {HTMLElement} element - Element to emit from
 * @param {string} eventType - Event name
 * @param {T} detail - Event detail payload
 * @param {object} options - CustomEvent options
 *
 * @example
 * ```typescript
 * emit(this, 'change', { value: 'new-value', index: 2 }, {
 *   bubbles: true,
 *   composed: true
 * });
 * ```
 */
export function emit<T = any>(
  element: HTMLElement,
  eventType: string,
  detail?: T,
  options: { bubbles?: boolean; composed?: boolean; cancelable?: boolean } = {}
): boolean {
  const event = new CustomEvent(eventType, {
    detail,
    bubbles: options.bubbles ?? true,
    composed: options.composed ?? true,
    cancelable: options.cancelable ?? false,
  });

  return element.dispatchEvent(event);
}
