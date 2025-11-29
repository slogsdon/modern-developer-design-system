/**
 * ARIA (Accessible Rich Internet Applications) utilities
 *
 * Provides utilities for announcing messages to screen readers,
 * managing ARIA attributes, and implementing accessible patterns.
 *
 * @module utils/aria
 */

/**
 * ARIA live region politeness levels
 */
export type AriaLive = 'off' | 'polite' | 'assertive';

/**
 * Global live region singleton for announcements
 * Created lazily on first use
 */
let liveRegion: HTMLElement | null = null;

/**
 * Create or get the global live region element
 *
 * @returns {HTMLElement} Live region element
 */
function getLiveRegion(): HTMLElement {
  if (!liveRegion) {
    liveRegion = document.createElement('div');
    liveRegion.setAttribute('role', 'status');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';

    // Visually hidden but accessible to screen readers
    Object.assign(liveRegion.style, {
      position: 'absolute',
      width: '1px',
      height: '1px',
      padding: '0',
      margin: '-1px',
      overflow: 'hidden',
      clip: 'rect(0, 0, 0, 0)',
      whiteSpace: 'nowrap',
      border: '0',
    });

    document.body.appendChild(liveRegion);
  }

  return liveRegion;
}

/**
 * Announce a message to screen readers
 *
 * Uses ARIA live regions to announce messages without moving focus.
 * Messages are automatically cleared after announcement.
 *
 * @param {string} message - Message to announce
 * @param {AriaLive} priority - Announcement priority level
 * @param {number} clearDelay - Delay before clearing message (ms)
 *
 * @example
 * ```typescript
 * // Polite announcement (won't interrupt current speech)
 * announce('Item added to cart');
 *
 * // Assertive announcement (interrupts current speech)
 * announce('Error: Payment failed', 'assertive');
 *
 * // Keep message longer before clearing
 * announce('Loading complete', 'polite', 2000);
 * ```
 */
export function announce(
  message: string,
  priority: AriaLive = 'polite',
  clearDelay: number = 1000
): void {
  const region = getLiveRegion();

  // Update politeness level
  region.setAttribute('aria-live', priority);

  // Set the message
  region.textContent = message;

  // Clear after delay to allow re-announcement of same message
  setTimeout(() => {
    region.textContent = '';
  }, clearDelay);
}

/**
 * Create a dedicated live region for a component
 *
 * Useful when component needs its own announcement region
 * (e.g., toast stack, progress bar).
 *
 * @param {AriaLive} politeness - Live region politeness level
 * @param {boolean} atomic - Whether changes should be announced atomically
 * @returns {HTMLElement} Live region element
 *
 * @example
 * ```typescript
 * // In a toast component
 * protected render(): void {
 *   const liveRegion = createLiveRegion('assertive', true);
 *   this._shadowRoot.appendChild(liveRegion);
 *   liveRegion.textContent = this._message;
 * }
 * ```
 */
export function createLiveRegion(
  politeness: AriaLive = 'polite',
  atomic: boolean = true
): HTMLElement {
  const region = document.createElement('div');
  region.setAttribute('role', politeness === 'assertive' ? 'alert' : 'status');
  region.setAttribute('aria-live', politeness);
  region.setAttribute('aria-atomic', String(atomic));

  return region;
}

/**
 * Generate a unique ID for ARIA relationships
 *
 * Creates IDs for aria-labelledby, aria-describedby, aria-controls, etc.
 *
 * @param {string} prefix - ID prefix (e.g., 'tab', 'panel', 'label')
 * @returns {string} Unique ID
 *
 * @example
 * ```typescript
 * const labelId = generateAriaId('label');
 * const inputId = generateAriaId('input');
 *
 * // <label id="label-x7k2">Name</label>
 * // <input aria-labelledby="label-x7k2" />
 * ```
 */
export function generateAriaId(prefix: string = 'aria'): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 11)}`;
}

/**
 * Link element to label using aria-labelledby
 *
 * Creates or updates the relationship between an element and its label.
 *
 * @param {HTMLElement} element - Element to label
 * @param {HTMLElement} label - Label element
 * @param {string} fallbackId - Optional ID to use if label has none
 *
 * @example
 * ```typescript
 * const input = this._shadowRoot.querySelector('input');
 * const label = this._shadowRoot.querySelector('label');
 * linkLabel(input, label);
 * ```
 */
export function linkLabel(
  element: HTMLElement,
  label: HTMLElement,
  fallbackId?: string
): void {
  if (!label.id) {
    label.id = fallbackId || generateAriaId('label');
  }

  element.setAttribute('aria-labelledby', label.id);
}

/**
 * Link element to description using aria-describedby
 *
 * Creates or updates the relationship between an element and its description.
 *
 * @param {HTMLElement} element - Element to describe
 * @param {HTMLElement} description - Description element
 * @param {string} fallbackId - Optional ID to use if description has none
 *
 * @example
 * ```typescript
 * const input = this._shadowRoot.querySelector('input');
 * const help = this._shadowRoot.querySelector('.help-text');
 * linkDescription(input, help);
 * ```
 */
export function linkDescription(
  element: HTMLElement,
  description: HTMLElement,
  fallbackId?: string
): void {
  if (!description.id) {
    description.id = fallbackId || generateAriaId('desc');
  }

  const existing = element.getAttribute('aria-describedby');
  if (existing && !existing.includes(description.id)) {
    element.setAttribute('aria-describedby', `${existing} ${description.id}`);
  } else if (!existing) {
    element.setAttribute('aria-describedby', description.id);
  }
}

/**
 * Set ARIA expanded state
 *
 * Helper for accordion, disclosure, dropdown patterns.
 *
 * @param {HTMLElement} trigger - Trigger element
 * @param {boolean} expanded - Whether content is expanded
 * @param {HTMLElement} content - Optional content element to link with aria-controls
 *
 * @example
 * ```typescript
 * const button = this._shadowRoot.querySelector('button');
 * const panel = this._shadowRoot.querySelector('.panel');
 * setExpanded(button, true, panel);
 * ```
 */
export function setExpanded(
  trigger: HTMLElement,
  expanded: boolean,
  content?: HTMLElement
): void {
  trigger.setAttribute('aria-expanded', String(expanded));

  if (content) {
    if (!content.id) {
      content.id = generateAriaId('content');
    }
    trigger.setAttribute('aria-controls', content.id);
    content.setAttribute('aria-hidden', String(!expanded));
  }
}

/**
 * Set ARIA pressed state
 *
 * Helper for toggle buttons.
 *
 * @param {HTMLElement} button - Button element
 * @param {boolean | 'mixed'} pressed - Pressed state
 *
 * @example
 * ```typescript
 * const toggleButton = this._shadowRoot.querySelector('button');
 * setPressed(toggleButton, this._isActive);
 * ```
 */
export function setPressed(
  button: HTMLElement,
  pressed: boolean | 'mixed'
): void {
  button.setAttribute('aria-pressed', String(pressed));
}

/**
 * Set ARIA checked state
 *
 * Helper for checkboxes, radio buttons, and switches.
 *
 * @param {HTMLElement} element - Input element
 * @param {boolean | 'mixed'} checked - Checked state
 *
 * @example
 * ```typescript
 * const checkbox = this._shadowRoot.querySelector('[role="checkbox"]');
 * setChecked(checkbox, this._indeterminate ? 'mixed' : this._checked);
 * ```
 */
export function setChecked(
  element: HTMLElement,
  checked: boolean | 'mixed'
): void {
  element.setAttribute('aria-checked', String(checked));
}

/**
 * Set ARIA selected state
 *
 * Helper for tabs, options, and selectable items.
 *
 * @param {HTMLElement} element - Selectable element
 * @param {boolean} selected - Whether element is selected
 *
 * @example
 * ```typescript
 * tabs.forEach((tab, index) => {
 *   setSelected(tab, index === this._selectedIndex);
 * });
 * ```
 */
export function setSelected(element: HTMLElement, selected: boolean): void {
  element.setAttribute('aria-selected', String(selected));
}

/**
 * Set ARIA current state
 *
 * Helper for indicating current item in navigation.
 *
 * @param {HTMLElement} element - Navigation item
 * @param {boolean | 'page' | 'step' | 'location' | 'date' | 'time'} current - Current state
 *
 * @example
 * ```typescript
 * navItems.forEach(item => {
 *   setCurrent(item, item.href === window.location.pathname ? 'page' : false);
 * });
 * ```
 */
export function setCurrent(
  element: HTMLElement,
  current: boolean | 'page' | 'step' | 'location' | 'date' | 'time'
): void {
  if (current === false) {
    element.removeAttribute('aria-current');
  } else {
    element.setAttribute('aria-current', current === true ? 'true' : current);
  }
}

/**
 * Set ARIA invalid state with error message
 *
 * Helper for form validation.
 *
 * @param {HTMLElement} element - Input element
 * @param {boolean} invalid - Whether input is invalid
 * @param {string} errorMessage - Optional error message
 * @param {HTMLElement} errorElement - Optional error message element
 *
 * @example
 * ```typescript
 * const input = this._shadowRoot.querySelector('input');
 * const error = this._shadowRoot.querySelector('.error');
 * setInvalid(input, true, 'Email is required', error);
 * ```
 */
export function setInvalid(
  element: HTMLElement,
  invalid: boolean,
  errorMessage?: string,
  errorElement?: HTMLElement
): void {
  element.setAttribute('aria-invalid', String(invalid));

  if (invalid && errorMessage && errorElement) {
    if (!errorElement.id) {
      errorElement.id = generateAriaId('error');
    }
    errorElement.textContent = errorMessage;
    linkDescription(element, errorElement);
  } else if (!invalid && errorElement) {
    errorElement.textContent = '';
  }
}

/**
 * Set ARIA busy state
 *
 * Helper for loading states.
 *
 * @param {HTMLElement} element - Element that is busy
 * @param {boolean} busy - Whether element is busy
 *
 * @example
 * ```typescript
 * const container = this._shadowRoot.querySelector('.container');
 * setBusy(container, this._loading);
 * ```
 */
export function setBusy(element: HTMLElement, busy: boolean): void {
  element.setAttribute('aria-busy', String(busy));
}

/**
 * Set ARIA disabled state
 *
 * Helper for disabled elements that aren't native form controls.
 *
 * @param {HTMLElement} element - Element to disable
 * @param {boolean} disabled - Whether element is disabled
 *
 * @example
 * ```typescript
 * const button = this._shadowRoot.querySelector('[role="button"]');
 * setDisabled(button, this._disabled);
 * ```
 */
export function setDisabled(element: HTMLElement, disabled: boolean): void {
  element.setAttribute('aria-disabled', String(disabled));

  if (disabled) {
    element.setAttribute('tabindex', '-1');
  } else {
    element.removeAttribute('tabindex');
  }
}

/**
 * Create visually hidden element for screen readers
 *
 * Creates an element that is invisible but accessible to assistive technology.
 * Useful for additional context or instructions.
 *
 * @param {string} text - Text content
 * @returns {HTMLElement} Visually hidden element
 *
 * @example
 * ```typescript
 * const hint = createSROnly('Press Enter to select');
 * button.appendChild(hint);
 * ```
 */
export function createSROnly(text: string): HTMLElement {
  const element = document.createElement('span');
  element.className = 'sr-only';
  element.textContent = text;

  Object.assign(element.style, {
    position: 'absolute',
    width: '1px',
    height: '1px',
    padding: '0',
    margin: '-1px',
    overflow: 'hidden',
    clip: 'rect(0, 0, 0, 0)',
    whiteSpace: 'nowrap',
    border: '0',
  });

  return element;
}

/**
 * Get accessible name for an element
 *
 * Calculates the accessible name using ARIA labels, labelledby, or native labels.
 *
 * @param {HTMLElement} element - Element to get name for
 * @returns {string} Accessible name
 *
 * @example
 * ```typescript
 * const name = getAccessibleName(input);
 * console.log('Input is labeled:', name);
 * ```
 */
export function getAccessibleName(element: HTMLElement): string {
  // Check aria-label
  const ariaLabel = element.getAttribute('aria-label');
  if (ariaLabel) return ariaLabel;

  // Check aria-labelledby
  const labelledby = element.getAttribute('aria-labelledby');
  if (labelledby) {
    const labels = labelledby.split(' ').map(id => {
      const labelEl = document.getElementById(id);
      return labelEl?.textContent?.trim() || '';
    });
    return labels.join(' ');
  }

  // Check native label
  if (element instanceof HTMLInputElement) {
    const label = element.labels?.[0];
    if (label) return label.textContent?.trim() || '';
  }

  // Fallback to text content
  return element.textContent?.trim() || '';
}

/**
 * Announce progress updates to screen readers
 *
 * Helper for progress bars and loading indicators.
 *
 * @param {number} value - Current value
 * @param {number} max - Maximum value
 * @param {string} label - Optional descriptive label
 *
 * @example
 * ```typescript
 * // In a progress component
 * announceProgress(50, 100, 'Upload');
 * // Announces: "Upload 50%"
 * ```
 */
export function announceProgress(
  value: number,
  max: number = 100,
  label?: string
): void {
  const percentage = Math.round((value / max) * 100);
  const message = label
    ? `${label} ${percentage}%`
    : `${percentage}% complete`;

  announce(message, 'polite');
}
