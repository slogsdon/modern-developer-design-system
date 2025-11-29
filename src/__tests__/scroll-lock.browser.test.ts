/**
 * Modal/Drawer/Sheet - Body Scroll Lock Enhancement
 *
 * Tests that overlay components lock body scroll without causing layout shift
 * by compensating for scrollbar width.
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import '../components/feedback/Modal';
import '../components/feedback/Drawer';
import '../components/feedback/Sheet';

describe('Modal - Scroll Lock without Layout Shift', () => {
  let modal: HTMLElement;
  let tallContent: HTMLElement;

  beforeEach(() => {
    // Create content that forces scrollbar
    tallContent = document.createElement('div');
    tallContent.style.width = '100%';
    tallContent.style.height = '2000px';
    tallContent.style.background = 'linear-gradient(red, blue)';
    document.body.appendChild(tallContent);

    modal = document.createElement('dev-modal');
    document.body.appendChild(modal);
  });

  afterEach(() => {
    modal.remove();
    tallContent.remove();
    // Reset body styles
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
  });

  it('prevents layout shift when modal opens', async () => {
    // Ensure scrollbar is visible
    window.scrollTo(0, 100);
    await new Promise(resolve => setTimeout(resolve, 50));

    const initialWidth = document.body.offsetWidth;

    // Open modal
    modal.setAttribute('open', '');
    await new Promise(resolve => setTimeout(resolve, 100));

    const widthWithModal = document.body.offsetWidth;
    const paddingWithModal = getComputedStyle(document.body).paddingRight;

    // Body width should remain the same (padding compensates for scrollbar)
    expect(widthWithModal).toBe(initialWidth);

    // Padding should be added if scrollbar was present
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      expect(paddingWithModal).toBe(`${scrollbarWidth}px`);
    }
  });

  it('locks body scroll when modal opens', async () => {
    modal.setAttribute('open', '');
    await new Promise(resolve => setTimeout(resolve, 100));

    expect(document.body.style.overflow).toBe('hidden');
  });

  it('restores scroll when modal closes', async () => {
    modal.setAttribute('open', '');
    await new Promise(resolve => setTimeout(resolve, 100));

    expect(document.body.style.overflow).toBe('hidden');

    // Close modal
    modal.removeAttribute('open');
    await new Promise(resolve => setTimeout(resolve, 100));

    expect(document.body.style.overflow).toBe('');
    expect(document.body.style.paddingRight).toBe('');
  });

  it('calculates scrollbar width correctly', async () => {
    const expectedScrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    modal.setAttribute('open', '');
    await new Promise(resolve => setTimeout(resolve, 100));

    const appliedPadding = document.body.style.paddingRight;

    if (expectedScrollbarWidth > 0) {
      expect(appliedPadding).toBe(`${expectedScrollbarWidth}px`);
    } else {
      expect(appliedPadding).toBe('');
    }
  });

  it('handles multiple modal open/close cycles', async () => {
    // Open and close multiple times
    for (let i = 0; i < 3; i++) {
      modal.setAttribute('open', '');
      await new Promise(resolve => setTimeout(resolve, 50));
      expect(document.body.style.overflow).toBe('hidden');

      modal.removeAttribute('open');
      await new Promise(resolve => setTimeout(resolve, 50));
      expect(document.body.style.overflow).toBe('');
      expect(document.body.style.paddingRight).toBe('');
    }
  });
});

describe('Drawer - Scroll Lock without Layout Shift', () => {
  let drawer: HTMLElement;
  let tallContent: HTMLElement;

  beforeEach(() => {
    tallContent = document.createElement('div');
    tallContent.style.height = '2000px';
    document.body.appendChild(tallContent);

    drawer = document.createElement('dev-drawer');
    document.body.appendChild(drawer);
  });

  afterEach(() => {
    drawer.remove();
    tallContent.remove();
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
  });

  it('prevents layout shift when drawer opens', async () => {
    const initialWidth = document.body.offsetWidth;

    drawer.setAttribute('open', '');
    await new Promise(resolve => setTimeout(resolve, 100));

    const widthWithDrawer = document.body.offsetWidth;
    expect(widthWithDrawer).toBe(initialWidth);
  });

  it('locks body scroll when drawer opens', async () => {
    drawer.setAttribute('open', '');
    await new Promise(resolve => setTimeout(resolve, 100));

    expect(document.body.style.overflow).toBe('hidden');
  });

  it('restores scroll when drawer closes', async () => {
    drawer.setAttribute('open', '');
    await new Promise(resolve => setTimeout(resolve, 100));

    drawer.removeAttribute('open');
    await new Promise(resolve => setTimeout(resolve, 100));

    expect(document.body.style.overflow).toBe('');
    expect(document.body.style.paddingRight).toBe('');
  });

  it('works with different drawer sides', async () => {
    const sides = ['left', 'right', 'top', 'bottom'];

    for (const side of sides) {
      drawer.setAttribute('side', side);
      drawer.setAttribute('open', '');
      await new Promise(resolve => setTimeout(resolve, 50));

      expect(document.body.style.overflow).toBe('hidden');

      drawer.removeAttribute('open');
      await new Promise(resolve => setTimeout(resolve, 50));

      expect(document.body.style.overflow).toBe('');
    }
  });
});

describe('Sheet - Scroll Lock without Layout Shift', () => {
  let sheet: HTMLElement;
  let tallContent: HTMLElement;

  beforeEach(() => {
    tallContent = document.createElement('div');
    tallContent.style.height = '2000px';
    document.body.appendChild(tallContent);

    sheet = document.createElement('dev-sheet');
    document.body.appendChild(sheet);
  });

  afterEach(() => {
    sheet.remove();
    tallContent.remove();
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
  });

  it('prevents layout shift when sheet opens', async () => {
    const initialWidth = document.body.offsetWidth;

    sheet.setAttribute('open', '');
    await new Promise(resolve => setTimeout(resolve, 100));

    const widthWithSheet = document.body.offsetWidth;
    expect(widthWithSheet).toBe(initialWidth);
  });

  it('locks body scroll when sheet opens', async () => {
    sheet.setAttribute('open', '');
    await new Promise(resolve => setTimeout(resolve, 100));

    expect(document.body.style.overflow).toBe('hidden');
  });

  it('restores scroll when sheet closes', async () => {
    sheet.setAttribute('open', '');
    await new Promise(resolve => setTimeout(resolve, 100));

    sheet.removeAttribute('open');
    await new Promise(resolve => setTimeout(resolve, 100));

    expect(document.body.style.overflow).toBe('');
    expect(document.body.style.paddingRight).toBe('');
  });
});

describe('Cross-browser Scroll Lock Behavior', () => {
  let modal: HTMLElement;
  let tallContent: HTMLElement;

  beforeEach(() => {
    tallContent = document.createElement('div');
    tallContent.style.height = '2000px';
    document.body.appendChild(tallContent);

    modal = document.createElement('dev-modal');
    document.body.appendChild(modal);
  });

  afterEach(() => {
    modal.remove();
    tallContent.remove();
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
  });

  it('handles pages without scrollbar (scrollbarWidth = 0)', async () => {
    // Remove tall content to eliminate scrollbar
    tallContent.style.height = '100px';
    await new Promise(resolve => setTimeout(resolve, 50));

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    modal.setAttribute('open', '');
    await new Promise(resolve => setTimeout(resolve, 100));

    // Should still lock scroll
    expect(document.body.style.overflow).toBe('hidden');

    // Should not add padding if no scrollbar
    if (scrollbarWidth === 0) {
      expect(document.body.style.paddingRight).toBe('');
    }
  });

  it('maintains consistent behavior across viewport sizes', async () => {
    // Test at current size
    modal.setAttribute('open', '');
    await new Promise(resolve => setTimeout(resolve, 100));
    expect(document.body.style.overflow).toBe('hidden');

    modal.removeAttribute('open');
    await new Promise(resolve => setTimeout(resolve, 50));

    // Note: We can't actually resize the window in tests, but we verify
    // the calculation is based on current measurements
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    expect(typeof scrollbarWidth).toBe('number');
    expect(scrollbarWidth).toBeGreaterThanOrEqual(0);
  });
});
