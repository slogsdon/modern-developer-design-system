/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * Attribute and property synchronization utilities
 *
 * Provides utilities for syncing HTML attributes with JavaScript properties,
 * parsing attribute values, and managing boolean/numeric attributes.
 *
 * @module utils/attributes
 */

/**
 * Attribute value types for parsing
 */
export type AttributeType =
  | 'string'
  | 'number'
  | 'boolean'
  | 'json'
  | 'csv' // Comma-separated values
  | 'enum';

/**
 * Parse attribute value to appropriate JavaScript type
 *
 * @param {string | null} value - Attribute value
 * @param {AttributeType} type - Expected type
 * @param {any} defaultValue - Default value if attribute is null
 * @param {string[]} validValues - Valid values for enum type
 * @returns {any} Parsed value
 *
 * @example
 * ```typescript
 * // String (default)
 * const name = parseAttributeValue(this.getAttribute('name'), 'string', '');
 *
 * // Number
 * const count = parseAttributeValue(this.getAttribute('count'), 'number', 0);
 *
 * // Boolean (presence = true)
 * const disabled = parseAttributeValue(this.getAttribute('disabled'), 'boolean', false);
 *
 * // JSON
 * const data = parseAttributeValue(this.getAttribute('data'), 'json', {});
 *
 * // CSV
 * const tags = parseAttributeValue(this.getAttribute('tags'), 'csv', []);
 *
 * // Enum
 * const size = parseAttributeValue(
 *   this.getAttribute('size'),
 *   'enum',
 *   'md',
 *   ['sm', 'md', 'lg']
 * );
 * ```
 */
export function parseAttributeValue(
  value: string | null,
  type: AttributeType = 'string',
  defaultValue: any = null,
  validValues?: string[]
): any {
  if (value === null) {
    return defaultValue;
  }

  switch (type) {
    case 'string':
      return value || defaultValue;

    case 'number': {
      const parsed = parseFloat(value);
      return Number.isNaN(parsed) ? defaultValue : parsed;
    }

    case 'boolean':
      // Presence of attribute = true, regardless of value
      return value !== null;

    case 'json': {
      try {
        return JSON.parse(value);
      } catch {
        console.warn(`Failed to parse JSON attribute: ${value}`);
        return defaultValue;
      }
    }

    case 'csv':
      return value
        ? value.split(',').map(v => v.trim()).filter(Boolean)
        : defaultValue;

    case 'enum':
      if (validValues && validValues.includes(value)) {
        return value;
      }
      console.warn(
        `Invalid enum value "${value}". Expected one of: ${validValues?.join(', ')}`
      );
      return defaultValue;

    default:
      return value || defaultValue;
  }
}

/**
 * Set attribute value from JavaScript value
 *
 * Converts JavaScript values to appropriate attribute string representations.
 *
 * @param {HTMLElement} element - Element to set attribute on
 * @param {string} name - Attribute name
 * @param {any} value - Value to set
 * @param {AttributeType} type - Value type
 *
 * @example
 * ```typescript
 * // Boolean: presence vs absence
 * setAttributeValue(this, 'disabled', true, 'boolean');
 * setAttributeValue(this, 'disabled', false, 'boolean');
 *
 * // Number
 * setAttributeValue(this, 'count', 42, 'number');
 *
 * // JSON
 * setAttributeValue(this, 'data', { foo: 'bar' }, 'json');
 *
 * // CSV
 * setAttributeValue(this, 'tags', ['foo', 'bar', 'baz'], 'csv');
 * ```
 */
export function setAttributeValue(
  element: HTMLElement,
  name: string,
  value: any,
  type: AttributeType = 'string'
): void {
  switch (type) {
    case 'boolean':
      if (value) {
        element.setAttribute(name, '');
      } else {
        element.removeAttribute(name);
      }
      break;

    case 'number':
      element.setAttribute(name, String(value));
      break;

    case 'json':
      try {
        element.setAttribute(name, JSON.stringify(value));
      } catch {
        console.warn(`Failed to stringify JSON value for attribute ${name}`);
      }
      break;

    case 'csv':
      if (Array.isArray(value)) {
        element.setAttribute(name, value.join(','));
      } else {
        element.setAttribute(name, String(value));
      }
      break;

    default:
      if (value == null) {
        element.removeAttribute(name);
      } else {
        element.setAttribute(name, String(value));
      }
  }
}

/**
 * Create property getter/setter that syncs with attribute
 *
 * Generates a property descriptor that automatically syncs with an HTML attribute.
 * Use with Object.defineProperty or in a class getter/setter.
 *
 * @param {string} attributeName - HTML attribute name (kebab-case)
 * @param {AttributeType} type - Attribute type
 * @param {any} defaultValue - Default value
 * @param {string[]} validValues - Valid values for enum type
 * @returns {PropertyDescriptor} Property descriptor
 *
 * @example
 * ```typescript
 * export class MyComponent extends BaseComponent {
 *   private _size: string = 'md';
 *
 *   static get observedAttributes() {
 *     return ['size'];
 *   }
 *
 *   constructor() {
 *     super();
 *
 *     // Define synced property
 *     Object.defineProperty(this, 'size',
 *       createSyncedProperty('size', 'enum', 'md', ['sm', 'md', 'lg'])
 *     );
 *   }
 * }
 * ```
 */
export function createSyncedProperty(
  attributeName: string,
  type: AttributeType = 'string',
  defaultValue: any = null,
  validValues?: string[]
): PropertyDescriptor {
  const privateProp = `_${attributeName.replace(/-([a-z])/g, (_, letter) =>
    letter.toUpperCase()
  )}`;

  return {
    get(this: HTMLElement): any {
      if (this[privateProp as keyof typeof this] !== undefined) {
        return this[privateProp as keyof typeof this];
      }
      return parseAttributeValue(
        this.getAttribute(attributeName),
        type,
        defaultValue,
        validValues
      );
    },
    set(this: HTMLElement, value: any): void {
      (this as any)[privateProp] = value;
      setAttributeValue(this, attributeName, value, type);
    },
    enumerable: true,
    configurable: true,
  };
}

/**
 * Batch update multiple attributes
 *
 * Updates multiple attributes at once, reducing reflows.
 *
 * @param {HTMLElement} element - Element to update
 * @param {Record<string, any>} attributes - Map of attribute names to values
 *
 * @example
 * ```typescript
 * updateAttributes(button, {
 *   'aria-expanded': 'true',
 *   'aria-controls': 'panel-1',
 *   'disabled': null // Remove attribute
 * });
 * ```
 */
export function updateAttributes(
  element: HTMLElement,
  attributes: Record<string, any>
): void {
  for (const [name, value] of Object.entries(attributes)) {
    if (value == null) {
      element.removeAttribute(name);
    } else if (typeof value === 'boolean') {
      setAttributeValue(element, name, value, 'boolean');
    } else {
      element.setAttribute(name, String(value));
    }
  }
}

/**
 * Check if element has any of the given attributes
 *
 * @param {HTMLElement} element - Element to check
 * @param {...string} attributeNames - Attribute names to check
 * @returns {boolean} True if element has any of the attributes
 *
 * @example
 * ```typescript
 * if (hasAnyAttribute(button, 'disabled', 'aria-disabled')) {
 *   return; // Button is disabled
 * }
 * ```
 */
export function hasAnyAttribute(
  element: HTMLElement,
  ...attributeNames: string[]
): boolean {
  return attributeNames.some(name => element.hasAttribute(name));
}

/**
 * Check if element has all of the given attributes
 *
 * @param {HTMLElement} element - Element to check
 * @param {...string} attributeNames - Attribute names to check
 * @returns {boolean} True if element has all of the attributes
 *
 * @example
 * ```typescript
 * if (hasAllAttributes(input, 'required', 'aria-invalid')) {
 *   // Required field with validation error
 * }
 * ```
 */
export function hasAllAttributes(
  element: HTMLElement,
  ...attributeNames: string[]
): boolean {
  return attributeNames.every(name => element.hasAttribute(name));
}

/**
 * Toggle attribute based on condition
 *
 * @param {HTMLElement} element - Element to update
 * @param {string} attributeName - Attribute name
 * @param {boolean} condition - Whether to add or remove attribute
 * @param {string} value - Optional value when adding attribute
 *
 * @example
 * ```typescript
 * toggleAttribute(button, 'disabled', this._isDisabled);
 * toggleAttribute(button, 'aria-expanded', this._isOpen, 'true');
 * ```
 */
export function toggleAttribute(
  element: HTMLElement,
  attributeName: string,
  condition: boolean,
  value: string = ''
): void {
  if (condition) {
    element.setAttribute(attributeName, value);
  } else {
    element.removeAttribute(attributeName);
  }
}

/**
 * Copy attributes from one element to another
 *
 * @param {HTMLElement} source - Source element
 * @param {HTMLElement} target - Target element
 * @param {string[]} attributeNames - Attributes to copy (all if not specified)
 * @param {string[]} exclude - Attributes to exclude
 *
 * @example
 * ```typescript
 * // Copy all data attributes
 * copyAttributes(
 *   this,
 *   shadowButton,
 *   Array.from(this.attributes)
 *     .map(a => a.name)
 *     .filter(n => n.startsWith('data-'))
 * );
 *
 * // Copy specific attributes
 * copyAttributes(input, shadowInput, ['name', 'type', 'placeholder']);
 * ```
 */
export function copyAttributes(
  source: HTMLElement,
  target: HTMLElement,
  attributeNames?: string[],
  exclude: string[] = []
): void {
  const attrsToCopy = attributeNames || Array.from(source.attributes).map(a => a.name);

  for (const name of attrsToCopy) {
    if (exclude.includes(name)) continue;

    const value = source.getAttribute(name);
    if (value !== null) {
      target.setAttribute(name, value);
    }
  }
}

/**
 * Convert camelCase property name to kebab-case attribute name
 *
 * @param {string} propertyName - Property name in camelCase
 * @returns {string} Attribute name in kebab-case
 *
 * @example
 * ```typescript
 * toKebabCase('backgroundColor'); // 'background-color'
 * toKebabCase('ariaLabel'); // 'aria-label'
 * ```
 */
export function toKebabCase(propertyName: string): string {
  return propertyName.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`);
}

/**
 * Convert kebab-case attribute name to camelCase property name
 *
 * @param {string} attributeName - Attribute name in kebab-case
 * @returns {string} Property name in camelCase
 *
 * @example
 * ```typescript
 * toCamelCase('background-color'); // 'backgroundColor'
 * toCamelCase('aria-label'); // 'ariaLabel'
 * ```
 */
export function toCamelCase(attributeName: string): string {
  return attributeName.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
}

/**
 * Parse boolean-like string values
 *
 * Handles various representations of true/false.
 *
 * @param {string | null} value - Value to parse
 * @param {boolean} defaultValue - Default if value is null
 * @returns {boolean} Parsed boolean
 *
 * @example
 * ```typescript
 * parseBoolean('true');    // true
 * parseBoolean('false');   // false
 * parseBoolean('1');       // true
 * parseBoolean('0');       // false
 * parseBoolean('yes');     // true
 * parseBoolean('no');      // false
 * parseBoolean('');        // true (presence)
 * parseBoolean(null);      // false (defaultValue)
 * ```
 */
export function parseBoolean(
  value: string | null,
  defaultValue: boolean = false
): boolean {
  if (value === null) return defaultValue;
  if (value === '') return true; // Presence of attribute

  const normalized = value.toLowerCase().trim();
  if (normalized === 'false' || normalized === '0' || normalized === 'no') {
    return false;
  }

  return true; // Any other value is truthy
}

/**
 * Parse numeric attribute with constraints
 *
 * @param {string | null} value - Value to parse
 * @param {number} defaultValue - Default if value is null or invalid
 * @param {number} min - Minimum allowed value
 * @param {number} max - Maximum allowed value
 * @returns {number} Parsed and clamped number
 *
 * @example
 * ```typescript
 * // Parse with clamping
 * const size = parseNumber(this.getAttribute('size'), 100, 0, 500);
 *
 * // Parse percentage
 * const opacity = parseNumber(this.getAttribute('opacity'), 1, 0, 1);
 * ```
 */
export function parseNumber(
  value: string | null,
  defaultValue: number = 0,
  min: number = -Infinity,
  max: number = Infinity
): number {
  if (value === null) return defaultValue;

  const parsed = parseFloat(value);
  if (Number.isNaN(parsed)) return defaultValue;

  return Math.max(min, Math.min(max, parsed));
}

/**
 * Get all data attributes as an object
 *
 * @param {HTMLElement} element - Element to extract data attributes from
 * @returns {Record<string, string>} Object with data attribute values
 *
 * @example
 * ```typescript
 * // <div data-user-id="123" data-user-name="Alice" data-active>
 * const data = getDataAttributes(div);
 * // { userId: '123', userName: 'Alice', active: '' }
 * ```
 */
export function getDataAttributes(element: HTMLElement): Record<string, string> {
  const data: Record<string, string> = {};

  Array.from(element.attributes).forEach(attr => {
    if (attr.name.startsWith('data-')) {
      const key = toCamelCase(attr.name.slice(5)); // Remove 'data-' prefix
      data[key] = attr.value;
    }
  });

  return data;
}
