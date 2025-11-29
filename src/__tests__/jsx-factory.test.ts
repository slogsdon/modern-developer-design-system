import { describe, it, expect } from 'vitest';
import { h, Fragment } from '../catalog/jsx-factory';

describe('JSX Factory', () => {
  describe('Boolean attribute handling', () => {
    it('should handle boolean true as present attribute with empty value', () => {
      const el = h('input', { checked: true }) as HTMLInputElement;
      expect(el.hasAttribute('checked')).toBe(true);
      expect(el.getAttribute('checked')).toBe('');
      expect(el.checked).toBe(true);
    });

    it('should handle boolean false as absent attribute', () => {
      const el = h('input', { checked: false }) as HTMLInputElement;
      expect(el.hasAttribute('checked')).toBe(false);
      expect(el.checked).toBe(false);
    });

    it('should handle multiple boolean attributes correctly', () => {
      const el = h('input', {
        required: true,
        disabled: false,
        readonly: true
      }) as HTMLInputElement;

      expect(el.hasAttribute('required')).toBe(true);
      expect(el.hasAttribute('disabled')).toBe(false);
      expect(el.hasAttribute('readonly')).toBe(true);
    });
  });

  describe('Attribute handling', () => {
    it('should handle numeric attributes as strings', () => {
      const el = h('input', { rows: 4 }) as HTMLInputElement;
      expect(el.getAttribute('rows')).toBe('4');
    });

    it('should handle string attributes', () => {
      const el = h('input', { placeholder: 'Enter text' }) as HTMLInputElement;
      expect(el.getAttribute('placeholder')).toBe('Enter text');
    });

    it('should ignore null and undefined attributes', () => {
      const el = h('input', {
        'data-test': null,
        'data-other': undefined
      }) as HTMLInputElement;

      expect(el.hasAttribute('data-test')).toBe(false);
      expect(el.hasAttribute('data-other')).toBe(false);
    });
  });

  describe('Style handling', () => {
    it('should handle style objects', () => {
      const el = h('div', {
        style: {
          color: 'red',
          fontSize: '16px'
        }
      }) as HTMLDivElement;

      expect(el.style.color).toBe('red');
      expect(el.style.fontSize).toBe('16px');
    });
  });

  describe('Event handler handling', () => {
    it('should attach event handlers', () => {
      let clicked = false;
      const el = h('button', {
        onClick: () => { clicked = true; }
      }) as HTMLButtonElement;

      el.click();
      expect(clicked).toBe(true);
    });

    it('should handle multiple event handlers', () => {
      let clickCount = 0;
      let mouseEntered = false;

      const el = h('button', {
        onClick: () => { clickCount++; },
        onMouseenter: () => { mouseEntered = true; }
      }) as HTMLButtonElement;

      el.click();
      el.dispatchEvent(new Event('mouseenter'));

      expect(clickCount).toBe(1);
      expect(mouseEntered).toBe(true);
    });
  });

  describe('Children handling', () => {
    it('should handle text children', () => {
      const el = h('div', {}, 'Hello World') as HTMLDivElement;
      expect(el.textContent).toBe('Hello World');
    });

    it('should sanitize text children (no XSS)', () => {
      const el = h('div', {}, '<script>alert(1)</script>') as HTMLDivElement;
      expect(el.textContent).toBe('<script>alert(1)</script>');
      expect(el.querySelector('script')).toBeNull();
    });

    it('should handle multiple children', () => {
      const el = h('div', {},
        'Text 1',
        h('span', {}, 'Nested'),
        'Text 2'
      ) as HTMLDivElement;

      expect(el.childNodes.length).toBe(3);
      expect(el.textContent).toBe('Text 1NestedText 2');
    });

    it('should handle Node children', () => {
      const span = document.createElement('span');
      span.textContent = 'Test';

      const el = h('div', {}, span) as HTMLDivElement;
      expect(el.querySelector('span')).toBe(span);
    });
  });

  describe('Fragment', () => {
    it('should create a document fragment', () => {
      const frag = Fragment({ children: ['Hello', 'World'] });
      expect(frag instanceof DocumentFragment).toBe(true);
    });

    it('should handle empty fragments', () => {
      const frag = Fragment({});
      expect(frag instanceof DocumentFragment).toBe(true);
      expect(frag.childNodes.length).toBe(0);
    });

    it('should handle fragment children', () => {
      const frag = Fragment({
        children: [
          'Text',
          h('span', {}, 'Nested')
        ]
      });

      expect(frag.childNodes.length).toBe(2);
    });
  });

  describe('Custom element tags', () => {
    it('should create custom elements', () => {
      const el = h('dev-button', { theme: 'light' }) as HTMLElement;
      expect(el.tagName.toLowerCase()).toBe('dev-button');
      expect(el.getAttribute('theme')).toBe('light');
    });

    it('should handle custom element boolean attributes', () => {
      const el = h('dev-checkbox', { checked: true }) as HTMLElement;
      expect(el.hasAttribute('checked')).toBe(true);
      expect(el.getAttribute('checked')).toBe('');
    });
  });

  describe('Function components', () => {
    it('should handle function components', () => {
      const Component = (props: { text: string }) => {
        return h('div', {}, props.text);
      };

      const el = h(Component, { text: 'Hello' }) as HTMLDivElement;
      expect(el.textContent).toBe('Hello');
    });

    it('should pass children to function components', () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const Component = (props: { children?: any }) => {
        return h('div', {}, ...(Array.isArray(props.children) ? props.children : [props.children]));
      };

      const el = h(Component, {}, 'Child text') as HTMLDivElement;
      expect(el.textContent).toBe('Child text');
    });
  });
});
