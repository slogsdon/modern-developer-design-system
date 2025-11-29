/**
 * DOM observation utilities for reactive component behaviors
 *
 * Provides utilities for observing slot changes, element resize,
 * intersection with viewport, and mutation events.
 *
 * @module utils/observers
 */

/**
 * Options for slot change observation
 */
export interface SlotObserverOptions {
  /**
   * Callback when slot content changes
   */
  onChange: (elements: Element[]) => void;

  /**
   * Whether to flatten nested slots
   * @default true
   */
  flatten?: boolean;

  /**
   * Filter function for assigned elements
   */
  filter?: (element: Element) => boolean;
}

/**
 * Observe changes to slot content
 *
 * Watches a slot element for changes to its assigned nodes and calls
 * a callback with the current elements.
 *
 * @param {HTMLSlotElement} slot - Slot element to observe
 * @param {SlotObserverOptions | function} options - Configuration or onChange callback
 * @returns {function} Cleanup function to stop observing
 *
 * @example
 * ```typescript
 * // In a tabs component
 * const slot = this._shadowRoot.querySelector('slot');
 * const cleanup = observeSlot(slot, {
 *   onChange: (elements) => {
 *     this._items = elements.map((el, i) => ({
 *       label: el.getAttribute('data-label'),
 *       index: i
 *     }));
 *     this.render();
 *   },
 *   filter: (el) => el.hasAttribute('data-label')
 * });
 * ```
 */
export function observeSlot(
  slot: HTMLSlotElement,
  options: SlotObserverOptions | ((elements: Element[]) => void)
): () => void {
  const config: SlotObserverOptions =
    typeof options === 'function'
      ? { onChange: options, flatten: true }
      : { flatten: true, ...options };

  const handleSlotChange = () => {
    let elements = slot.assignedElements({ flatten: config.flatten });

    if (config.filter) {
      elements = elements.filter(config.filter);
    }

    config.onChange(elements);
  };

  // Call initially
  handleSlotChange();

  // Listen for changes
  slot.addEventListener('slotchange', handleSlotChange);

  return () => {
    slot.removeEventListener('slotchange', handleSlotChange);
  };
}

/**
 * Observe multiple slots
 *
 * Watches multiple named slots and provides aggregated callback.
 *
 * @param {ShadowRoot} shadowRoot - Shadow root containing slots
 * @param {object} slotCallbacks - Map of slot names to callbacks
 * @returns {function} Cleanup function
 *
 * @example
 * ```typescript
 * const cleanup = observeSlots(this._shadowRoot, {
 *   header: (elements) => this._header = elements[0],
 *   default: (elements) => this._content = elements,
 *   footer: (elements) => this._footer = elements[0]
 * });
 * ```
 */
export function observeSlots(
  shadowRoot: ShadowRoot,
  slotCallbacks: Record<string, (elements: Element[]) => void>
): () => void {
  const cleanups: Array<() => void> = [];

  for (const [name, callback] of Object.entries(slotCallbacks)) {
    const selector = name === 'default' ? 'slot:not([name])' : `slot[name="${name}"]`;
    const slot = shadowRoot.querySelector<HTMLSlotElement>(selector);

    if (slot) {
      cleanups.push(observeSlot(slot, callback));
    }
  }

  return () => {
    cleanups.forEach(cleanup => cleanup());
  };
}

/**
 * Options for resize observation
 */
export interface ResizeObserverOptions {
  /**
   * Callback when element size changes
   */
  onResize: (entry: ResizeObserverEntry) => void;

  /**
   * Debounce delay in milliseconds
   * @default 0
   */
  debounce?: number;
}

/**
 * Observe element resize events
 *
 * Uses ResizeObserver API to efficiently detect size changes.
 *
 * @param {HTMLElement} element - Element to observe
 * @param {ResizeObserverOptions | function} options - Configuration or onResize callback
 * @returns {function} Cleanup function
 *
 * @example
 * ```typescript
 * // In a responsive component
 * const cleanup = observeResize(this, {
 *   onResize: (entry) => {
 *     const { width, height } = entry.contentRect;
 *     this._isNarrow = width < 600;
 *     this.render();
 *   },
 *   debounce: 100
 * });
 * ```
 */
export function observeResize(
  element: HTMLElement,
  options: ResizeObserverOptions | ((entry: ResizeObserverEntry) => void)
): () => void {
  const config: ResizeObserverOptions =
    typeof options === 'function'
      ? { onResize: options, debounce: 0 }
      : { debounce: 0, ...options };

  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  const handleResize = (entries: ResizeObserverEntry[]) => {
    const entry = entries[0];
    if (!entry) return;

    if (config.debounce) {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        config.onResize(entry);
      }, config.debounce);
    } else {
      config.onResize(entry);
    }
  };

  const observer = new ResizeObserver(handleResize);
  observer.observe(element);

  return () => {
    if (timeoutId) clearTimeout(timeoutId);
    observer.disconnect();
  };
}

/**
 * Options for intersection observation
 */
export interface IntersectionObserverOptions {
  /**
   * Callback when intersection state changes
   */
  onIntersect: (entry: IntersectionObserverEntry, isIntersecting: boolean) => void;

  /**
   * Root element for intersection (viewport if not specified)
   */
  root?: HTMLElement | null;

  /**
   * Root margin (e.g., "0px 0px -100px 0px")
   * @default "0px"
   */
  rootMargin?: string;

  /**
   * Threshold(s) for triggering callback (0-1)
   * @default 0
   */
  threshold?: number | number[];
}

/**
 * Observe element intersection with viewport
 *
 * Uses IntersectionObserver API to detect when element enters/exits viewport.
 * Useful for lazy loading, animations, infinite scroll.
 *
 * @param {HTMLElement} element - Element to observe
 * @param {IntersectionObserverOptions | function} options - Configuration or onIntersect callback
 * @returns {function} Cleanup function
 *
 * @example
 * ```typescript
 * // Lazy load images
 * const cleanup = observeIntersection(this, {
 *   onIntersect: (entry, isIntersecting) => {
 *     if (isIntersecting && !this._loaded) {
 *       this.loadImage();
 *     }
 *   },
 *   threshold: 0.1
 * });
 *
 * // Trigger animation on scroll
 * observeIntersection(element, (entry, isIntersecting) => {
 *   element.classList.toggle('visible', isIntersecting);
 * });
 * ```
 */
export function observeIntersection(
  element: HTMLElement,
  options:
    | IntersectionObserverOptions
    | ((entry: IntersectionObserverEntry, isIntersecting: boolean) => void)
): () => void {
  const config: IntersectionObserverOptions =
    typeof options === 'function'
      ? {
          onIntersect: options,
          root: null,
          rootMargin: '0px',
          threshold: 0,
        }
      : {
          root: null,
          rootMargin: '0px',
          threshold: 0,
          ...options,
        };

  const handleIntersect = (entries: IntersectionObserverEntry[]) => {
    entries.forEach(entry => {
      config.onIntersect(entry, entry.isIntersecting);
    });
  };

  const observer = new IntersectionObserver(handleIntersect, {
    root: config.root,
    rootMargin: config.rootMargin,
    threshold: config.threshold,
  });

  observer.observe(element);

  return () => {
    observer.disconnect();
  };
}

/**
 * Options for mutation observation
 */
export interface MutationObserverOptions {
  /**
   * Callback when mutations occur
   */
  onMutate: (mutations: MutationRecord[]) => void;

  /**
   * Observe child list changes
   * @default true
   */
  childList?: boolean;

  /**
   * Observe attribute changes
   * @default false
   */
  attributes?: boolean;

  /**
   * Observe character data changes
   * @default false
   */
  characterData?: boolean;

  /**
   * Observe subtree changes
   * @default false
   */
  subtree?: boolean;

  /**
   * Specific attributes to observe (requires attributes: true)
   */
  attributeFilter?: string[];

  /**
   * Debounce delay in milliseconds
   * @default 0
   */
  debounce?: number;
}

/**
 * Observe DOM mutations
 *
 * Uses MutationObserver API to watch for changes to element or its descendants.
 *
 * @param {HTMLElement | ShadowRoot} element - Element to observe
 * @param {MutationObserverOptions | function} options - Configuration or onMutate callback
 * @returns {function} Cleanup function
 *
 * @example
 * ```typescript
 * // Watch for child additions/removals
 * const cleanup = observeMutations(this, {
 *   onMutate: (mutations) => {
 *     this.updateLayout();
 *   },
 *   childList: true,
 *   subtree: true
 * });
 *
 * // Watch specific attribute
 * observeMutations(element, {
 *   onMutate: () => this.handleClassChange(),
 *   attributes: true,
 *   attributeFilter: ['class']
 * });
 * ```
 */
export function observeMutations(
  element: HTMLElement | ShadowRoot,
  options: MutationObserverOptions | ((mutations: MutationRecord[]) => void)
): () => void {
  const config: MutationObserverOptions =
    typeof options === 'function'
      ? {
          onMutate: options,
          childList: true,
          attributes: false,
          characterData: false,
          subtree: false,
          debounce: 0,
        }
      : {
          childList: true,
          attributes: false,
          characterData: false,
          subtree: false,
          debounce: 0,
          ...options,
        };

  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  const handleMutate = (mutations: MutationRecord[]) => {
    if (config.debounce) {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        config.onMutate(mutations);
      }, config.debounce);
    } else {
      config.onMutate(mutations);
    }
  };

  const observer = new MutationObserver(handleMutate);

  observer.observe(element as HTMLElement, {
    childList: config.childList,
    attributes: config.attributes,
    characterData: config.characterData,
    subtree: config.subtree,
    attributeFilter: config.attributeFilter,
  });

  return () => {
    if (timeoutId) clearTimeout(timeoutId);
    observer.disconnect();
  };
}

/**
 * Watch for element visibility changes
 *
 * Combines IntersectionObserver with ResizeObserver to detect when element
 * becomes visible or hidden (including display:none, visibility:hidden).
 *
 * @param {HTMLElement} element - Element to watch
 * @param {function} onVisibilityChange - Callback with visibility state
 * @returns {function} Cleanup function
 *
 * @example
 * ```typescript
 * const cleanup = observeVisibility(this, (isVisible) => {
 *   if (isVisible) {
 *     this.startAnimation();
 *   } else {
 *     this.stopAnimation();
 *   }
 * });
 * ```
 */
export function observeVisibility(
  element: HTMLElement,
  onVisibilityChange: (isVisible: boolean) => void
): () => void {
  let isVisible = false;

  const checkVisibility = () => {
    const newVisible =
      element.offsetParent !== null && // Not display:none
      element.checkVisibility?.() !== false && // Not visibility:hidden
      element.getBoundingClientRect().width > 0 && // Has dimensions
      element.getBoundingClientRect().height > 0;

    if (newVisible !== isVisible) {
      isVisible = newVisible;
      onVisibilityChange(isVisible);
    }
  };

  const intersectionCleanup = observeIntersection(element, () => {
    checkVisibility();
  });

  const resizeCleanup = observeResize(element, () => {
    checkVisibility();
  });

  const mutationCleanup = observeMutations(element, {
    onMutate: () => checkVisibility(),
    attributes: true,
    attributeFilter: ['style', 'class'],
  });

  // Check initial state
  checkVisibility();

  return () => {
    intersectionCleanup();
    resizeCleanup();
    mutationCleanup();
  };
}

/**
 * Wait for element to match selector
 *
 * Returns a promise that resolves when an element matching the selector
 * appears in the container.
 *
 * @param {HTMLElement | ShadowRoot} container - Container to watch
 * @param {string} selector - CSS selector to match
 * @param {number} timeout - Optional timeout in milliseconds
 * @returns {Promise<HTMLElement>} Promise resolving to matched element
 *
 * @example
 * ```typescript
 * // Wait for dialog to appear
 * try {
 *   const dialog = await waitForElement(document.body, '[role="dialog"]', 5000);
 *   dialog.focus();
 * } catch (error) {
 *   console.error('Dialog did not appear');
 * }
 * ```
 */
export function waitForElement(
  container: HTMLElement | ShadowRoot,
  selector: string,
  timeout?: number
): Promise<HTMLElement> {
  return new Promise((resolve, reject) => {
    // Check if element already exists
    const existing = container.querySelector<HTMLElement>(selector);
    if (existing) {
      resolve(existing);
      return;
    }

    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const cleanup = observeMutations(container, {
      onMutate: () => {
        const element = container.querySelector<HTMLElement>(selector);
        if (element) {
          cleanupAll();
          resolve(element);
        }
      },
      childList: true,
      subtree: true,
    });

    const cleanupAll = () => {
      cleanup();
      if (timeoutId) clearTimeout(timeoutId);
    };

    if (timeout) {
      timeoutId = setTimeout(() => {
        cleanupAll();
        reject(new Error(`Element ${selector} not found within ${timeout}ms`));
      }, timeout);
    }
  });
}
