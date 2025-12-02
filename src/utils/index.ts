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

/**
 * Generate consistent empty state HTML for components
 *
 * @param {Object} options - Empty state configuration
 * @param {string} options.message - Main message to display
 * @param {string} options.icon - SVG icon markup (optional)
 * @param {string} options.size - Size variant: 'sm' | 'md' | 'lg' (default: 'md')
 * @param {boolean} options.hasSlot - Whether to include an action slot (default: false)
 * @param {string} options.slotName - Name of the action slot (default: 'empty-action')
 * @param {string} options.spacing - CSS spacing values
 * @returns {string} HTML markup for empty state
 *
 * @example
 * ```typescript
 * const html = renderEmptyState({
 *   message: 'No items found',
 *   icon: '<svg>...</svg>',
 *   size: 'md',
 *   hasSlot: true
 * });
 * ```
 */
export function renderEmptyState(options: {
  message: string;
  icon?: string;
  size?: 'sm' | 'md' | 'lg';
  hasSlot?: boolean;
  slotName?: string;
  spacing?: { padding?: string; iconSize?: string; gap?: string };
}): string {
  const {
    message,
    icon,
    size = 'md',
    hasSlot = false,
    slotName = 'empty-action',
    spacing = {},
  } = options;

  // Size-based defaults
  const sizeConfig = {
    sm: { padding: '2rem 1rem', iconSize: '24px', gap: '0.5rem' },
    md: { padding: '3rem 1.5rem', iconSize: '32px', gap: '0.75rem' },
    lg: { padding: '4rem 2rem', iconSize: '48px', gap: '1rem' },
  };

  const config = { ...sizeConfig[size], ...spacing };

  const iconMarkup = icon
    ? `<div class="empty-icon" style="width: ${config.iconSize}; height: ${config.iconSize}; margin: 0 auto ${config.gap} auto; opacity: 0.3;">${icon}</div>`
    : '';

  const slotMarkup = hasSlot
    ? `<div class="empty-action" style="margin-top: ${config.gap};"><slot name="${slotName}"></slot></div>`
    : '';

  return `
    <div class="empty-state" role="status" aria-live="polite" style="
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: ${config.padding};
      text-align: center;
    ">
      ${iconMarkup}
      <div>${escapeHtml(message)}</div>
      ${slotMarkup}
    </div>
  `;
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
