/**
 * Focus management utilities for accessible component interactions
 *
 * Provides utilities for focus trapping (modals/dialogs), focus restoration,
 * and finding focusable elements within Shadow DOM contexts.
 *
 * @module utils/focus
 */

/**
 * Selector for all potentially focusable elements
 * Includes native focusable elements and elements with tabindex
 */
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]), audio[controls], video[controls], [contenteditable]:not([contenteditable="false"])';

/**
 * Options for focus trap configuration
 */
export interface FocusTrapOptions {
  /**
   * Element to receive initial focus when trap activates
   * If not provided, focuses first focusable element
   */
  initialFocus?: HTMLElement | null;

  /**
   * Element to restore focus to when trap deactivates
   * If not provided, restores to previously focused element
   */
  restoreFocus?: HTMLElement | boolean;

  /**
   * Whether to allow escape key to deactivate trap
   * @default true
   */
  allowEscape?: boolean;

  /**
   * Callback when escape key is pressed (if allowEscape is true)
   */
  onEscape?: () => void;

  /**
   * Whether trap is initially active
   * @default false
   */
  initiallyActive?: boolean;
}

/**
 * Focus trap controller for managing focus within a container
 *
 * Used by modal dialogs, drawers, sheets, and other overlay components
 * to ensure keyboard navigation stays within the component.
 */
export class FocusTrap {
  private container: HTMLElement | ShadowRoot;
  private options: Required<Omit<FocusTrapOptions, 'onEscape'>> & {
    onEscape?: () => void;
  };
  private previouslyFocused: HTMLElement | null = null;
  private isActive: boolean = false;
  private boundHandleKeyDown: (event: KeyboardEvent) => void;

  /**
   * Create a new focus trap
   *
   * @param {HTMLElement | ShadowRoot} container - Container to trap focus within
   * @param {FocusTrapOptions} options - Configuration options
   *
   * @example
   * ```typescript
   * // In a modal component
   * const trap = new FocusTrap(this._shadowRoot, {
   *   allowEscape: true,
   *   onEscape: () => this.close(),
   *   restoreFocus: true
   * });
   *
   * trap.activate();
   * ```
   */
  constructor(
    container: HTMLElement | ShadowRoot,
    options: FocusTrapOptions = {}
  ) {
    this.container = container;
    this.options = {
      initialFocus: options.initialFocus ?? null,
      restoreFocus: options.restoreFocus ?? true,
      allowEscape: options.allowEscape ?? true,
      onEscape: options.onEscape,
      initiallyActive: options.initiallyActive ?? false,
    };

    this.boundHandleKeyDown = this.handleKeyDown.bind(this);

    if (this.options.initiallyActive) {
      this.activate();
    }
  }

  /**
   * Activate the focus trap
   *
   * Saves currently focused element and moves focus into the trap container.
   * Begins listening for Tab key to cycle focus.
   */
  activate(): void {
    if (this.isActive) return;

    // Save previously focused element
    this.previouslyFocused = document.activeElement as HTMLElement | null;

    // Focus initial element or first focusable
    const initialFocus =
      this.options.initialFocus || this.getFirstFocusable();
    if (initialFocus) {
      restoreFocus(() => initialFocus);
    }

    // Start listening for keyboard events
    document.addEventListener('keydown', this.boundHandleKeyDown);
    this.isActive = true;
  }

  /**
   * Deactivate the focus trap
   *
   * Stops trapping focus and optionally restores focus to the element
   * that was focused before the trap activated.
   */
  deactivate(): void {
    if (!this.isActive) return;

    document.removeEventListener('keydown', this.boundHandleKeyDown);
    this.isActive = false;

    // Restore focus if configured
    if (this.options.restoreFocus && this.previouslyFocused) {
      restoreFocus(() => this.previouslyFocused);
    }
  }

  /**
   * Update the trap container
   *
   * Useful when the container content changes and focusable elements shift.
   *
   * @param {HTMLElement | ShadowRoot} newContainer - New container element
   */
  updateContainer(newContainer: HTMLElement | ShadowRoot): void {
    this.container = newContainer;
  }

  /**
   * Get all focusable elements within the trap
   *
   * Searches both Shadow DOM and light DOM for focusable elements.
   *
   * @returns {HTMLElement[]} Array of focusable elements
   */
  getFocusableElements(): HTMLElement[] {
    return findFocusableElements(this.container);
  }

  /**
   * Get the first focusable element in the trap
   *
   * @returns {HTMLElement | null} First focusable element or null
   */
  private getFirstFocusable(): HTMLElement | null {
    const focusables = this.getFocusableElements();
    return focusables[0] || null;
  }

  /**
   * Get the last focusable element in the trap
   *
   * @returns {HTMLElement | null} Last focusable element or null
   */
  private getLastFocusable(): HTMLElement | null {
    const focusables = this.getFocusableElements();
    return focusables[focusables.length - 1] || null;
  }

  /**
   * Handle keyboard events for focus cycling
   *
   * Intercepts Tab key to cycle focus within the trap.
   * Intercepts Escape key if configured.
   */
  private handleKeyDown(event: KeyboardEvent): void {
    // Handle Escape
    if (event.key === 'Escape' && this.options.allowEscape) {
      event.preventDefault();
      if (this.options.onEscape) {
        this.options.onEscape();
      }
      return;
    }

    // Only handle Tab key
    if (event.key !== 'Tab') return;

    const focusables = this.getFocusableElements();
    if (focusables.length === 0) {
      event.preventDefault();
      return;
    }

    const firstFocusable = focusables[0];
    const lastFocusable = focusables[focusables.length - 1];
    const activeElement =
      (this.container as ShadowRoot).activeElement ||
      document.activeElement;

    // Shift+Tab on first element -> focus last
    if (event.shiftKey && activeElement === firstFocusable) {
      event.preventDefault();
      lastFocusable.focus();
      return;
    }

    // Tab on last element -> focus first
    if (!event.shiftKey && activeElement === lastFocusable) {
      event.preventDefault();
      firstFocusable.focus();
      return;
    }
  }

  /**
   * Check if trap is currently active
   *
   * @returns {boolean} True if trap is active
   */
  get active(): boolean {
    return this.isActive;
  }

  /**
   * Destroy the focus trap and clean up
   *
   * Deactivates the trap and removes all event listeners.
   */
  destroy(): void {
    this.deactivate();
  }
}

/**
 * Find all focusable elements within a container
 *
 * Searches both Shadow DOM (via slots) and light DOM for focusable elements.
 * Respects disabled state and negative tabindex.
 *
 * @param {HTMLElement | ShadowRoot} container - Container to search
 * @returns {HTMLElement[]} Array of focusable elements in document order
 *
 * @example
 * ```typescript
 * const focusables = findFocusableElements(this._shadowRoot);
 * if (focusables.length > 0) {
 *   focusables[0].focus();
 * }
 * ```
 */
export function findFocusableElements(
  container: HTMLElement | ShadowRoot
): HTMLElement[] {
  const focusables: HTMLElement[] = [];

  // Find elements in shadow DOM
  const shadowElements = Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
  );
  focusables.push(...shadowElements);

  // Find slotted elements (light DOM content)
  const slots = Array.from(container.querySelectorAll('slot'));
  slots.forEach(slot => {
    const assigned = slot.assignedElements({ flatten: true });
    assigned.forEach(element => {
      // Check if element itself is focusable
      if (
        element instanceof HTMLElement &&
        element.matches(FOCUSABLE_SELECTOR)
      ) {
        focusables.push(element);
      }

      // Check descendants
      const descendants = Array.from(
        element.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      );
      focusables.push(...descendants);
    });
  });

  return focusables;
}

/**
 * Restore focus to an element after next frame
 *
 * Waits for next animation frame before focusing, ensuring the target
 * element exists in the DOM after render cycles.
 *
 * @param {() => HTMLElement | null} resolver - Function that returns element to focus
 * @param {FocusOptions} options - Native focus options (preventScroll, etc.)
 *
 * @example
 * ```typescript
 * // After re-rendering a list
 * restoreFocus(() => this._shadowRoot.querySelector('.item[data-index="3"]'));
 *
 * // Focus without scrolling
 * restoreFocus(
 *   () => this._shadowRoot.querySelector('button'),
 *   { preventScroll: true }
 * );
 * ```
 */
export function restoreFocus(
  resolver: () => HTMLElement | null,
  options: FocusOptions = {}
): void {
  requestAnimationFrame(() => {
    const target = resolver();
    if (target) {
      target.focus(options);
    }
  });
}

/**
 * Get the currently focused element, accounting for Shadow DOM
 *
 * Traverses shadow roots to find the actual focused element,
 * not just the shadow host.
 *
 * @param {Document | ShadowRoot} root - Root to start search from
 * @returns {HTMLElement | null} Currently focused element
 *
 * @example
 * ```typescript
 * const focused = getActiveElement(this._shadowRoot);
 * console.log('Currently focused:', focused);
 * ```
 */
export function getActiveElement(
  root: Document | ShadowRoot = document
): HTMLElement | null {
  let activeElement = root.activeElement as HTMLElement | null;

  // Traverse into shadow roots
  while (activeElement?.shadowRoot?.activeElement) {
    activeElement = activeElement.shadowRoot.activeElement as HTMLElement;
  }

  return activeElement;
}

/**
 * Check if an element is focusable
 *
 * Tests if an element matches the focusable selector and is not disabled.
 *
 * @param {HTMLElement} element - Element to test
 * @returns {boolean} True if element is focusable
 *
 * @example
 * ```typescript
 * if (isFocusable(element)) {
 *   element.focus();
 * }
 * ```
 */
export function isFocusable(element: HTMLElement): boolean {
  if (!element || !element.matches(FOCUSABLE_SELECTOR)) {
    return false;
  }

  // Check if disabled
  if (
    'disabled' in element &&
    (element as HTMLButtonElement | HTMLInputElement).disabled
  ) {
    return false;
  }

  // Check for negative tabindex
  const tabindex = element.getAttribute('tabindex');
  if (tabindex === '-1') {
    return false;
  }

  return true;
}

/**
 * Create a simple focus trap from a function-based API
 *
 * Convenience function for creating and managing a focus trap with less boilerplate.
 * Returns an object with activate/deactivate/destroy methods.
 *
 * @param {HTMLElement | ShadowRoot} container - Container to trap focus within
 * @param {FocusTrapOptions} options - Configuration options
 * @returns {object} Trap controller with activate/deactivate/destroy methods
 *
 * @example
 * ```typescript
 * // Simple usage
 * const trap = createFocusTrap(this._shadowRoot, {
 *   onEscape: () => this.close()
 * });
 *
 * // Activate when modal opens
 * trap.activate();
 *
 * // Deactivate when modal closes
 * trap.deactivate();
 * ```
 */
export function createFocusTrap(
  container: HTMLElement | ShadowRoot,
  options: FocusTrapOptions = {}
): {
  activate: () => void;
  deactivate: () => void;
  destroy: () => void;
  active: boolean;
} {
  const trap = new FocusTrap(container, options);

  return {
    activate: () => trap.activate(),
    deactivate: () => trap.deactivate(),
    destroy: () => trap.destroy(),
    get active() {
      return trap.active;
    },
  };
}
