# Design System Utilities

Comprehensive utility library for building accessible, performant Web Components. These utilities extract common patterns from across the 75 components to reduce code duplication and ensure consistency.

## Table of Contents

- [Motion Utilities](#motion-utilities) - Reduced motion support & animations
- [Focus Utilities](#focus-utilities) - Focus traps, restoration, focusable detection
- [Keyboard Utilities](#keyboard-utilities) - Roving tabindex & arrow navigation
- [Event Utilities](#event-utilities) - Click outside, delegation, debouncing
- [ARIA Utilities](#aria-utilities) - Live announcements & accessible patterns
- [Observer Utilities](#observer-utilities) - Slot, resize, intersection observers
- [Attribute Utilities](#attribute-utilities) - Attribute/property sync & parsing

---

## Motion Utilities

Handle animations with respect to user preferences, particularly `prefers-reduced-motion`.

### Key Functions

#### `prefersReducedMotion(): boolean`

Check if user has reduced motion preference enabled.

```typescript
import { prefersReducedMotion } from '../utils';

if (prefersReducedMotion()) {
  // Skip animations
  element.style.transition = 'none';
}
```

#### `getAnimationDuration(defaultMs: number): number`

Get animation duration respecting reduced motion (returns 0 if preferred).

```typescript
const duration = getAnimationDuration(300);
element.animate([...], { duration });
```

#### `reducedMotionStyles(): string`

Generate CSS media query to disable animations when reduced motion is preferred.

```typescript
protected render(): void {
  this._shadowRoot.innerHTML = `
    <style>
      .spinner { animation: spin 1s linear infinite; }
      ${reducedMotionStyles()}
    </style>
  `;
}
```

#### `animateIfAllowed(element, keyframes, options): Animation | null`

Conditionally apply animation based on reduced motion preference.

```typescript
animateIfAllowed(element, [
  { opacity: 0, transform: 'translateY(20px)' },
  { opacity: 1, transform: 'translateY(0)' }
], { duration: 300, easing: 'ease-out' });
```

---

## Focus Utilities

Manage focus for accessible keyboard navigation and modal dialogs.

### Key Functions

#### `FocusTrap` Class

Trap focus within a container (for modals, drawers, sheets).

```typescript
import { FocusTrap } from '../utils';

export class Modal extends BaseComponent {
  private focusTrap: FocusTrap;

  connectedCallback() {
    super.connectedCallback();
    this.focusTrap = new FocusTrap(this._shadowRoot, {
      allowEscape: true,
      onEscape: () => this.close(),
      restoreFocus: true
    });
  }

  open() {
    this._open = true;
    this.focusTrap.activate();
  }

  close() {
    this.focusTrap.deactivate();
    this._open = false;
  }
}
```

#### `createFocusTrap(container, options)`

Simpler function-based API for focus trapping.

```typescript
const trap = createFocusTrap(this._shadowRoot, {
  onEscape: () => this.close()
});

trap.activate();
trap.deactivate();
```

#### `findFocusableElements(container): HTMLElement[]`

Find all focusable elements in Shadow DOM and light DOM.

```typescript
const focusables = findFocusableElements(this._shadowRoot);
if (focusables.length > 0) {
  focusables[0].focus();
}
```

#### `restoreFocus(resolver, options?)`

Restore focus to an element after next frame (already existed, now re-exported).

```typescript
restoreFocus(() => this._shadowRoot.querySelector('button'));
```

---

## Keyboard Utilities

Implement ARIA roving tabindex pattern and arrow key navigation.

### Key Functions

#### `RovingTabindex` Class

Manage keyboard navigation in composite widgets (tabs, radios, menus).

```typescript
import { RovingTabindex } from '../utils';

export class Tabs extends BaseComponent {
  private rovingTabindex: RovingTabindex;

  protected render(): void {
    // ... render tabs

    this.rovingTabindex = new RovingTabindex(this._shadowRoot, {
      orientation: 'horizontal',
      itemSelector: '[role="tab"]',
      onNavigate: (index, element) => {
        this.selectTab(index);
      }
    });

    this.rovingTabindex.activate();
  }

  disconnectedCallback() {
    this.rovingTabindex?.destroy();
  }
}
```

#### `createRovingTabindex(container, options)`

Simpler function-based API for roving tabindex.

```typescript
const nav = createRovingTabindex(this._shadowRoot, {
  itemSelector: '.tab',
  onNavigate: (index) => this.selectTab(index)
});

nav.activate();
```

#### `createArrowHandler(callbacks)`

Create simple arrow key handler without full roving tabindex.

```typescript
const handleArrows = createArrowHandler({
  up: () => this.previous(),
  down: () => this.next(),
  home: () => this.first(),
  end: () => this.last()
});

element.addEventListener('keydown', handleArrows);
```

---

## Event Utilities

Common event handling patterns.

### Key Functions

#### `onClickOutside(element, callback, options?)`

Listen for clicks outside an element (for closing popovers/dropdowns).

```typescript
import { onClickOutside } from '../utils';

const cleanup = onClickOutside(
  this._shadowRoot.querySelector('.popover'),
  () => this.close(),
  { ignoreElements: [this.triggerElement] }
);

// Later
cleanup();
```

#### `delegateEvent(container, eventType, selector, callback)`

Event delegation for dynamic children.

```typescript
const cleanup = delegateEvent(
  this._shadowRoot,
  'click',
  'button[data-action]',
  (event, target) => {
    const action = target.dataset.action;
    this.handleAction(action);
  }
);
```

#### `debounce(func, wait, immediate?)`

Debounce function calls (for search inputs, resize handlers).

```typescript
const search = debounce((query: string) => {
  this.performSearch(query);
}, 300);

input.addEventListener('input', (e) => search(e.target.value));
```

#### `throttle(func, limit)`

Throttle function calls (for scroll, mousemove).

```typescript
const handleScroll = throttle(() => {
  this.updateScrollPosition();
}, 100);

window.addEventListener('scroll', handleScroll);
```

#### `emit(element, eventType, detail?, options?)`

Emit custom events with typed detail.

```typescript
emit(this, 'change', { value: 'new-value', index: 2 }, {
  bubbles: true,
  composed: true
});
```

---

## ARIA Utilities

Accessible Rich Internet Applications utilities.

### Key Functions

#### `announce(message, priority?, clearDelay?)`

Announce messages to screen readers using live regions.

```typescript
import { announce } from '../utils';

// Polite announcement
announce('Item added to cart');

// Assertive (interrupts)
announce('Error: Payment failed', 'assertive');
```

#### `generateAriaId(prefix?): string`

Generate unique IDs for ARIA relationships.

```typescript
const labelId = generateAriaId('label');
const inputId = generateAriaId('input');

label.id = labelId;
input.setAttribute('aria-labelledby', labelId);
```

#### `linkLabel(element, label, fallbackId?)`

Link element to label using `aria-labelledby`.

```typescript
const input = this._shadowRoot.querySelector('input');
const label = this._shadowRoot.querySelector('label');
linkLabel(input, label);
```

#### `linkDescription(element, description, fallbackId?)`

Link element to description using `aria-describedby`.

```typescript
const input = this._shadowRoot.querySelector('input');
const help = this._shadowRoot.querySelector('.help-text');
linkDescription(input, help);
```

#### ARIA State Helpers

```typescript
setExpanded(button, true, panel);    // aria-expanded + aria-controls
setPressed(button, this._active);    // aria-pressed
setChecked(checkbox, 'mixed');       // aria-checked (indeterminate)
setSelected(tab, true);              // aria-selected
setCurrent(navItem, 'page');         // aria-current
setInvalid(input, true, 'Required'); // aria-invalid + error message
setBusy(container, this._loading);   // aria-busy
setDisabled(element, true);          // aria-disabled
```

#### `createSROnly(text): HTMLElement`

Create visually hidden element for screen readers.

```typescript
const hint = createSROnly('Press Enter to select');
button.appendChild(hint);
```

---

## Observer Utilities

Reactive DOM observation utilities.

### Key Functions

#### `observeSlot(slot, options)`

Watch slot content changes.

```typescript
import { observeSlot } from '../utils';

const slot = this._shadowRoot.querySelector('slot');
const cleanup = observeSlot(slot, {
  onChange: (elements) => {
    this._items = elements.map((el, i) => ({
      label: el.getAttribute('data-label'),
      index: i
    }));
    this.render();
  },
  filter: (el) => el.hasAttribute('data-label')
});
```

#### `observeSlots(shadowRoot, slotCallbacks)`

Watch multiple named slots.

```typescript
const cleanup = observeSlots(this._shadowRoot, {
  header: (elements) => this._header = elements[0],
  default: (elements) => this._content = elements,
  footer: (elements) => this._footer = elements[0]
});
```

#### `observeResize(element, options)`

Watch element size changes (efficient ResizeObserver).

```typescript
const cleanup = observeResize(this, {
  onResize: (entry) => {
    const { width } = entry.contentRect;
    this._isNarrow = width < 600;
    this.render();
  },
  debounce: 100
});
```

#### `observeIntersection(element, options)`

Watch element intersection with viewport (for lazy loading).

```typescript
const cleanup = observeIntersection(this, {
  onIntersect: (entry, isIntersecting) => {
    if (isIntersecting && !this._loaded) {
      this.loadImage();
    }
  },
  threshold: 0.1
});
```

#### `observeMutations(element, options)`

Watch DOM mutations.

```typescript
const cleanup = observeMutations(this, {
  onMutate: (mutations) => this.updateLayout(),
  childList: true,
  subtree: true
});
```

---

## Attribute Utilities

Attribute/property synchronization and parsing.

### Key Functions

#### `parseAttributeValue(value, type, defaultValue, validValues?)`

Parse attribute values to appropriate types.

```typescript
import { parseAttributeValue } from '../utils';

// String
const name = parseAttributeValue(this.getAttribute('name'), 'string', '');

// Number
const count = parseAttributeValue(this.getAttribute('count'), 'number', 0);

// Boolean (presence = true)
const disabled = parseAttributeValue(this.getAttribute('disabled'), 'boolean', false);

// JSON
const data = parseAttributeValue(this.getAttribute('data'), 'json', {});

// CSV (comma-separated values)
const tags = parseAttributeValue(this.getAttribute('tags'), 'csv', []);

// Enum
const size = parseAttributeValue(
  this.getAttribute('size'),
  'enum',
  'md',
  ['sm', 'md', 'lg']
);
```

#### `setAttributeValue(element, name, value, type)`

Set attribute from JavaScript value.

```typescript
setAttributeValue(this, 'disabled', true, 'boolean');
setAttributeValue(this, 'count', 42, 'number');
setAttributeValue(this, 'data', { foo: 'bar' }, 'json');
setAttributeValue(this, 'tags', ['a', 'b', 'c'], 'csv');
```

#### `toggleAttribute(element, name, condition, value?)`

Toggle attribute based on condition.

```typescript
toggleAttribute(button, 'disabled', this._isDisabled);
toggleAttribute(button, 'aria-expanded', this._isOpen, 'true');
```

#### `updateAttributes(element, attributes)`

Batch update multiple attributes.

```typescript
updateAttributes(button, {
  'aria-expanded': 'true',
  'aria-controls': 'panel-1',
  'disabled': null // Remove attribute
});
```

#### Case Conversion

```typescript
toKebabCase('backgroundColor');  // 'background-color'
toCamelCase('aria-label');       // 'ariaLabel'
```

#### `parseBoolean(value, defaultValue?): boolean`

Parse boolean-like strings.

```typescript
parseBoolean('true');    // true
parseBoolean('false');   // false
parseBoolean('1');       // true
parseBoolean('');        // true (presence)
parseBoolean(null);      // false
```

---

## Migration Guide

### Before (Duplicated Code)

```typescript
// Modal.ts - focus trap implemented manually
private handleKeyDown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') this.close();
  if (event.key !== 'Tab') return;

  const focusables = this.getFocusableElements();
  // ... 40 lines of focus cycling logic
};

// Tabs.ts - similar keyboard navigation
private handleKeyDown = (event: KeyboardEvent) => {
  const tabs = this._shadowRoot.querySelectorAll('[role="tab"]');
  // ... 30 lines of arrow key navigation
};

// Tooltip.ts - click outside detection
document.addEventListener('click', (e) => {
  if (!this.contains(e.target)) this.close();
  // ... edge cases for Shadow DOM
});
```

### After (Using Utilities)

```typescript
// Modal.ts
import { createFocusTrap } from '../utils';

connectedCallback() {
  super.connectedCallback();
  this.focusTrap = createFocusTrap(this._shadowRoot, {
    onEscape: () => this.close()
  });
}

// Tabs.ts
import { createRovingTabindex } from '../utils';

protected render(): void {
  // ... render tabs
  this.nav = createRovingTabindex(this._shadowRoot, {
    itemSelector: '[role="tab"]',
    onNavigate: (index) => this.selectTab(index)
  });
  this.nav.activate();
}

// Tooltip.ts
import { onClickOutside } from '../utils';

connectedCallback() {
  super.connectedCallback();
  this.cleanup = onClickOutside(this, () => this.close());
}
```

**Result:** ~500 lines of duplicated code eliminated, consistent behavior across all 75 components.

---

## Best Practices

### 1. Always Check Reduced Motion

```typescript
// ✅ Good
import { reducedMotionStyles } from '../utils';

protected render(): void {
  this._shadowRoot.innerHTML = `
    <style>
      .element { transition: transform 300ms; }
      ${reducedMotionStyles()}
    </style>
  `;
}

// ❌ Bad - no motion consideration
protected render(): void {
  this._shadowRoot.innerHTML = `
    <style>
      .element { transition: transform 300ms; }
    </style>
  `;
}
```

### 2. Announce State Changes to Screen Readers

```typescript
// ✅ Good
import { announce } from '../utils';

private addToCart() {
  this.cart.push(item);
  announce('Item added to cart');
}

// ❌ Bad - silent to screen readers
private addToCart() {
  this.cart.push(item);
  // Visual feedback only
}
```

### 3. Use Roving Tabindex for Composite Widgets

```typescript
// ✅ Good - follows ARIA pattern
import { createRovingTabindex } from '../utils';

this.nav = createRovingTabindex(this._shadowRoot, {
  itemSelector: '[role="tab"]'
});

// ❌ Bad - all tabs in tab sequence
tabs.forEach(tab => tab.setAttribute('tabindex', '0'));
```

### 4. Clean Up Observers in disconnectedCallback

```typescript
// ✅ Good
private slotCleanup: (() => void) | null = null;

connectedCallback() {
  super.connectedCallback();
  const slot = this._shadowRoot.querySelector('slot');
  this.slotCleanup = observeSlot(slot, (elements) => {
    this.updateItems(elements);
  });
}

disconnectedCallback() {
  this.slotCleanup?.();
}

// ❌ Bad - observer leaks
connectedCallback() {
  observeSlot(slot, ...); // Never cleaned up
}
```

### 5. Debounce Expensive Operations

```typescript
// ✅ Good
import { debounce } from '../utils';

private updateSearch = debounce((query: string) => {
  this.performExpensiveSearch(query);
}, 300);

// ❌ Bad - search on every keystroke
private updateSearch(query: string) {
  this.performExpensiveSearch(query); // Too frequent!
}
```

---

## Performance Benefits

Using these utilities provides significant performance improvements:

1. **Reduced Re-renders**: Observer utilities enable surgical updates instead of full re-renders
2. **Debouncing**: Event utilities prevent thrashing on high-frequency events
3. **Efficient Observers**: Native APIs (ResizeObserver, IntersectionObserver) instead of polling
4. **Code Splitting**: Utilities are tree-shakeable - only import what you use
5. **Smaller Bundles**: Eliminating ~500 lines of duplicated code across components

## Accessibility Benefits

1. **WCAG Compliance**: Reduced motion support (2.3.3), live announcements (4.1.3)
2. **Focus Management**: Proper focus trapping and restoration
3. **Keyboard Navigation**: ARIA-compliant roving tabindex patterns
4. **Screen Reader Support**: Announcement utilities and ARIA helpers

---

## TypeScript Support

All utilities are fully typed with comprehensive JSDoc comments:

```typescript
import { createFocusTrap, announce, debounce } from '../utils';

// Full autocomplete and type safety
const trap = createFocusTrap(this._shadowRoot, {
  allowEscape: true,
  onEscape: () => this.close()
});

// TypeScript knows the parameter types
const search = debounce((query: string) => {
  this.performSearch(query);
}, 300);

// Enum types for ARIA
announce('Success!', 'polite'); // ✅
announce('Error!', 'invalid');  // ❌ Type error
```

---

## Contributing

When adding new utilities:

1. **Add to appropriate module** (motion, focus, keyboard, etc.)
2. **Include comprehensive JSDoc** with examples
3. **Export from `/utils/index.ts`**
4. **Update this README** with usage examples
5. **Add to migration guide** showing before/after

---

## Questions?

See the [Senior Review](../../SENIOR_REVIEW.md) for architectural decisions and rationale behind these utilities.
