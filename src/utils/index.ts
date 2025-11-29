/**
 * Design System Utilities
 *
 * Comprehensive utility library for building accessible, performant Web Components.
 * Organized into focused modules for different concerns.
 *
 * @module utils
 */

// =============================================================================
// Core Utilities (Legacy - kept for backwards compatibility)
// =============================================================================

/**
 * Escape HTML string to prevent XSS attacks
 *
 * @param {string} text - Text to escape
 * @returns {string} HTML-safe string
 *
 * @example
 * ```typescript
 * const safe = escapeHtml(userInput);
 * element.innerHTML = `<div>${safe}</div>`;
 * ```
 */
export function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/**
 * Get ElementInternals for form-associated custom elements
 *
 * @param {HTMLElement} host - Custom element host
 * @returns {ElementInternals | null} ElementInternals instance or null
 */
export function getFormInternals(
  host: HTMLElement & { attachInternals?: () => ElementInternals }
): ElementInternals | null {
  const ctor = host.constructor as typeof HTMLElement & {
    formAssociated?: boolean;
  };
  if (!ctor.formAssociated || typeof host.attachInternals !== 'function') {
    return null;
  }

  try {
    return host.attachInternals();
  } catch {
    return null;
  }
}

/**
 * Set form value via ElementInternals
 *
 * @param {ElementInternals | null} internals - ElementInternals instance
 * @param {FormDataEntryValue | null} value - Form value to set
 */
export function setFormValue(
  internals: ElementInternals | null,
  value: FormDataEntryValue | null
): void {
  if (!internals) return;
  internals.setFormValue(value);
}

/**
 * Set form validity state via ElementInternals
 *
 * @param {ElementInternals | null} internals - ElementInternals instance
 * @param {ValidityStateFlags} flags - Validity flags
 * @param {string} message - Validation message
 */
export function setFormValidity(
  internals: ElementInternals | null,
  flags: ValidityStateFlags = {},
  message: string = ''
): void {
  if (!internals) return;
  internals.setValidity(flags, message);
}

// =============================================================================
// Module Exports
// =============================================================================

// Motion utilities - Animation and reduced motion support
export * from './motion';

// Focus utilities - Focus trap, restoration, and focusable element detection
export * from './focus';

// Keyboard utilities - Roving tabindex and arrow key navigation
export * from './keyboard';

// Event utilities - Click outside, delegation, debouncing, throttling
export * from './events';

// ARIA utilities - Live announcements, accessible patterns
export * from './aria';

// Observer utilities - Slot, resize, intersection, mutation observers
export * from './observers';

// Attribute utilities - Attribute/property sync, parsing, conversion
export * from './attributes';
