/**
 * Keyboard navigation utilities for accessible components
 *
 * Provides roving tabindex pattern implementation and arrow key navigation
 * for composite widgets like tabs, accordions, radio groups, and menus.
 *
 * @module utils/keyboard
 */

import { restoreFocus } from './focus';

/**
 * Orientation for keyboard navigation
 */
export type NavigationOrientation = 'horizontal' | 'vertical' | 'both';

/**
 * Options for roving tabindex configuration
 */
export interface RovingTabindexOptions {
  /**
   * Navigation orientation (determines which arrow keys work)
   * @default 'horizontal'
   */
  orientation?: NavigationOrientation;

  /**
   * Whether to wrap around from last to first item
   * @default true
   */
  wrap?: boolean;

  /**
   * Selector for navigable items within the container
   * @default '[role="tab"], [role="option"], [role="radio"], [role="menuitem"]'
   */
  itemSelector?: string;

  /**
   * Callback when focus changes to a new item
   */
  onNavigate?: (index: number, element: HTMLElement) => void;

  /**
   * Callback when Home key is pressed
   */
  onHome?: () => void;

  /**
   * Callback when End key is pressed
   */
  onEnd?: () => void;

  /**
   * Whether to prevent default on handled keys
   * @default true
   */
  preventDefault?: boolean;
}

/**
 * Controller for roving tabindex pattern
 *
 * Implements ARIA roving tabindex for composite widgets where arrow keys
 * move focus between items and only one item is in tab sequence at a time.
 *
 * @see https://www.w3.org/WAI/ARIA/apg/patterns/radio/examples/radio/
 */
export class RovingTabindex {
  private container: HTMLElement | ShadowRoot;
  private options: Required<Omit<RovingTabindexOptions, 'onNavigate' | 'onHome' | 'onEnd'>> & {
    onNavigate?: (index: number, element: HTMLElement) => void;
    onHome?: () => void;
    onEnd?: () => void;
  };
  private currentIndex: number = 0;
  private boundHandleKeyDown: (event: KeyboardEvent) => void;

  /**
   * Create a new roving tabindex controller
   *
   * @param {HTMLElement | ShadowRoot} container - Container holding navigable items
   * @param {RovingTabindexOptions} options - Configuration options
   *
   * @example
   * ```typescript
   * // In a tabs component
   * const roving = new RovingTabindex(this._shadowRoot, {
   *   orientation: 'horizontal',
   *   itemSelector: '[role="tab"]',
   *   onNavigate: (index, element) => {
   *     this.selectTab(index);
   *   }
   * });
   *
   * roving.activate();
   * ```
   */
  constructor(
    container: HTMLElement | ShadowRoot,
    options: RovingTabindexOptions = {}
  ) {
    this.container = container;
    this.options = {
      orientation: options.orientation ?? 'horizontal',
      wrap: options.wrap ?? true,
      itemSelector:
        options.itemSelector ??
        '[role="tab"], [role="option"], [role="radio"], [role="menuitem"]',
      onNavigate: options.onNavigate,
      onHome: options.onHome,
      onEnd: options.onEnd,
      preventDefault: options.preventDefault ?? true,
    };

    this.boundHandleKeyDown = this.handleKeyDown.bind(this);
  }

  /**
   * Activate roving tabindex
   *
   * Sets up tabindex attributes and begins listening for keyboard events.
   */
  activate(): void {
    this.updateTabindexes();
    this.container.addEventListener('keydown', this.boundHandleKeyDown as EventListener);
  }

  /**
   * Deactivate roving tabindex
   *
   * Stops listening for keyboard events.
   */
  deactivate(): void {
    this.container.removeEventListener('keydown', this.boundHandleKeyDown as EventListener);
  }

  /**
   * Get all navigable items
   *
   * @returns {HTMLElement[]} Array of navigable elements
   */
  getItems(): HTMLElement[] {
    return Array.from(
      this.container.querySelectorAll<HTMLElement>(this.options.itemSelector)
    );
  }

  /**
   * Update tabindex attributes for all items
   *
   * Sets tabindex="0" on current item and tabindex="-1" on all others.
   * Should be called after items are added/removed.
   */
  updateTabindexes(): void {
    const items = this.getItems();
    items.forEach((item, index) => {
      item.setAttribute('tabindex', index === this.currentIndex ? '0' : '-1');
    });
  }

  /**
   * Set the current focused item by index
   *
   * @param {number} index - Index of item to focus
   * @param {boolean} focus - Whether to actually move focus
   */
  setCurrentIndex(index: number, focus: boolean = false): void {
    const items = this.getItems();
    if (index < 0 || index >= items.length) return;

    this.currentIndex = index;
    this.updateTabindexes();

    if (focus) {
      const item = items[index];
      if (item) {
        restoreFocus(() => item);
      }
    }
  }

  /**
   * Navigate to next item
   *
   * @param {boolean} focus - Whether to move focus to the item
   */
  next(focus: boolean = true): void {
    const items = this.getItems();
    let nextIndex = this.currentIndex + 1;

    if (nextIndex >= items.length) {
      nextIndex = this.options.wrap ? 0 : items.length - 1;
    }

    this.setCurrentIndex(nextIndex, focus);
    if (this.options.onNavigate) {
      this.options.onNavigate(nextIndex, items[nextIndex]);
    }
  }

  /**
   * Navigate to previous item
   *
   * @param {boolean} focus - Whether to move focus to the item
   */
  previous(focus: boolean = true): void {
    const items = this.getItems();
    let prevIndex = this.currentIndex - 1;

    if (prevIndex < 0) {
      prevIndex = this.options.wrap ? items.length - 1 : 0;
    }

    this.setCurrentIndex(prevIndex, focus);
    if (this.options.onNavigate) {
      this.options.onNavigate(prevIndex, items[prevIndex]);
    }
  }

  /**
   * Navigate to first item
   *
   * @param {boolean} focus - Whether to move focus to the item
   */
  first(focus: boolean = true): void {
    const items = this.getItems();
    this.setCurrentIndex(0, focus);
    if (this.options.onNavigate) {
      this.options.onNavigate(0, items[0]);
    }
    if (this.options.onHome) {
      this.options.onHome();
    }
  }

  /**
   * Navigate to last item
   *
   * @param {boolean} focus - Whether to move focus to the item
   */
  last(focus: boolean = true): void {
    const items = this.getItems();
    const lastIndex = items.length - 1;
    this.setCurrentIndex(lastIndex, focus);
    if (this.options.onNavigate) {
      this.options.onNavigate(lastIndex, items[lastIndex]);
    }
    if (this.options.onEnd) {
      this.options.onEnd();
    }
  }

  /**
   * Handle keyboard events for navigation
   */
  private handleKeyDown(event: KeyboardEvent): void {
    const { orientation, preventDefault } = this.options;
    let handled = false;

    switch (event.key) {
      case 'ArrowRight':
        if (orientation === 'horizontal' || orientation === 'both') {
          this.next();
          handled = true;
        }
        break;

      case 'ArrowLeft':
        if (orientation === 'horizontal' || orientation === 'both') {
          this.previous();
          handled = true;
        }
        break;

      case 'ArrowDown':
        if (orientation === 'vertical' || orientation === 'both') {
          this.next();
          handled = true;
        }
        break;

      case 'ArrowUp':
        if (orientation === 'vertical' || orientation === 'both') {
          this.previous();
          handled = true;
        }
        break;

      case 'Home':
        this.first();
        handled = true;
        break;

      case 'End':
        this.last();
        handled = true;
        break;
    }

    if (handled && preventDefault) {
      event.preventDefault();
    }
  }

  /**
   * Get current index
   *
   * @returns {number} Current focused item index
   */
  get current(): number {
    return this.currentIndex;
  }

  /**
   * Destroy the controller and clean up
   */
  destroy(): void {
    this.deactivate();
  }
}

/**
 * Create a roving tabindex controller with simpler API
 *
 * @param {HTMLElement | ShadowRoot} container - Container holding navigable items
 * @param {RovingTabindexOptions} options - Configuration options
 * @returns {object} Controller with navigation methods
 *
 * @example
 * ```typescript
 * const nav = createRovingTabindex(this._shadowRoot, {
 *   itemSelector: '.tab',
 *   onNavigate: (index) => this.selectTab(index)
 * });
 *
 * nav.activate();
 * ```
 */
export function createRovingTabindex(
  container: HTMLElement | ShadowRoot,
  options: RovingTabindexOptions = {}
) {
  const controller = new RovingTabindex(container, options);

  return {
    activate: () => controller.activate(),
    deactivate: () => controller.deactivate(),
    next: (focus?: boolean) => controller.next(focus),
    previous: (focus?: boolean) => controller.previous(focus),
    first: (focus?: boolean) => controller.first(focus),
    last: (focus?: boolean) => controller.last(focus),
    setCurrentIndex: (index: number, focus?: boolean) =>
      controller.setCurrentIndex(index, focus),
    updateTabindexes: () => controller.updateTabindexes(),
    getItems: () => controller.getItems(),
    get current() {
      return controller.current;
    },
    destroy: () => controller.destroy(),
  };
}

/**
 * Arrow key directions
 */
export enum ArrowKey {
  Up = 'ArrowUp',
  Down = 'ArrowDown',
  Left = 'ArrowLeft',
  Right = 'ArrowRight',
}

/**
 * Check if event is an arrow key press
 *
 * @param {KeyboardEvent} event - Keyboard event to test
 * @returns {boolean} True if arrow key was pressed
 */
export function isArrowKey(event: KeyboardEvent): boolean {
  return Object.values(ArrowKey).includes(event.key as ArrowKey);
}

/**
 * Get arrow key direction from event
 *
 * @param {KeyboardEvent} event - Keyboard event
 * @returns {ArrowKey | null} Arrow key direction or null
 */
export function getArrowDirection(event: KeyboardEvent): ArrowKey | null {
  if (Object.values(ArrowKey).includes(event.key as ArrowKey)) {
    return event.key as ArrowKey;
  }
  return null;
}

/**
 * Create a simple arrow key navigation handler
 *
 * Convenience function for handling arrow keys without full roving tabindex.
 *
 * @param {object} callbacks - Callbacks for each arrow direction
 * @returns {function} Event handler function
 *
 * @example
 * ```typescript
 * const handleArrows = createArrowHandler({
 *   up: () => this.previous(),
 *   down: () => this.next(),
 *   left: () => this.previous(),
 *   right: () => this.next()
 * });
 *
 * element.addEventListener('keydown', handleArrows);
 * ```
 */
export function createArrowHandler(callbacks: {
  up?: () => void;
  down?: () => void;
  left?: () => void;
  right?: () => void;
  home?: () => void;
  end?: () => void;
}): (event: KeyboardEvent) => void {
  return (event: KeyboardEvent) => {
    let handled = false;

    switch (event.key) {
      case ArrowKey.Up:
        if (callbacks.up) {
          callbacks.up();
          handled = true;
        }
        break;
      case ArrowKey.Down:
        if (callbacks.down) {
          callbacks.down();
          handled = true;
        }
        break;
      case ArrowKey.Left:
        if (callbacks.left) {
          callbacks.left();
          handled = true;
        }
        break;
      case ArrowKey.Right:
        if (callbacks.right) {
          callbacks.right();
          handled = true;
        }
        break;
      case 'Home':
        if (callbacks.home) {
          callbacks.home();
          handled = true;
        }
        break;
      case 'End':
        if (callbacks.end) {
          callbacks.end();
          handled = true;
        }
        break;
    }

    if (handled) {
      event.preventDefault();
    }
  };
}

/**
 * Check if modifier keys are pressed
 *
 * @param {KeyboardEvent} event - Keyboard event
 * @returns {boolean} True if any modifier key is pressed
 */
export function hasModifierKey(event: KeyboardEvent): boolean {
  return event.ctrlKey || event.altKey || event.metaKey || event.shiftKey;
}

/**
 * Check if only specific modifier is pressed
 *
 * @param {KeyboardEvent} event - Keyboard event
 * @param {'ctrl' | 'alt' | 'meta' | 'shift'} modifier - Modifier to check
 * @returns {boolean} True if only that modifier is pressed
 */
export function hasOnlyModifier(
  event: KeyboardEvent,
  modifier: 'ctrl' | 'alt' | 'meta' | 'shift'
): boolean {
  const modifiers = {
    ctrl: event.ctrlKey,
    alt: event.altKey,
    meta: event.metaKey,
    shift: event.shiftKey,
  };

  return (
    modifiers[modifier] &&
    Object.entries(modifiers)
      .filter(([key]) => key !== modifier)
      .every(([, value]) => !value)
  );
}
