/**
 * Slider Performance - Surgical DOM Updates
 *
 * Tests that the Slider component uses surgical DOM updates instead of
 * full re-renders during drag operations, achieving 60fps performance.
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import '../components/forms/Slider';

describe('Slider Performance - Surgical DOM Updates', () => {
  let slider: HTMLElement;

  beforeEach(() => {
    slider = document.createElement('dev-slider');
    document.body.appendChild(slider);
  });

  afterEach(() => {
    slider.remove();
  });

  it('updates value without full re-render during drag', async () => {
    slider.setAttribute('min', '0');
    slider.setAttribute('max', '100');
    slider.setAttribute('value', '50');

    // Wait for initial render
    await new Promise(resolve => setTimeout(resolve, 50));

    const shadowRoot = slider.shadowRoot;
    expect(shadowRoot).not.toBeNull();

    const input = shadowRoot!.querySelector('input') as HTMLInputElement;
    const fill = shadowRoot!.querySelector('.fill') as HTMLElement;
    const valueDisplay = shadowRoot!.querySelector('.value') as HTMLElement;

    expect(input).not.toBeNull();
    expect(fill).not.toBeNull();
    expect(valueDisplay).not.toBeNull();

    // Store reference to elements to ensure they're not recreated
    const fillElement = fill;
    const valueElement = valueDisplay;
    const inputElement = input;

    // Simulate drag by updating value
    slider.setAttribute('value', '75');
    await new Promise(resolve => setTimeout(resolve, 50));

    // Verify elements are the same instances (not re-rendered)
    const newFill = shadowRoot!.querySelector('.fill') as HTMLElement;
    const newValue = shadowRoot!.querySelector('.value');
    const newInput = shadowRoot!.querySelector('input');

    expect(newFill).toBe(fillElement);
    expect(newValue).toBe(valueElement);
    expect(newInput).toBe(inputElement);

    // Verify values updated correctly
    expect(newInput?.value).toBe('75');
    expect(newValue?.textContent).toBe('75');
    expect(newFill?.style.width).toBe('75%');
    expect(newInput?.getAttribute('aria-valuenow')).toBe('75');
  });

  it('maintains focus during value updates', async () => {
    slider.setAttribute('min', '0');
    slider.setAttribute('max', '100');
    slider.setAttribute('value', '50');

    await new Promise(resolve => setTimeout(resolve, 50));

    const input = slider.shadowRoot!.querySelector('input') as HTMLInputElement;
    input.focus();

    expect(document.activeElement).toBe(slider);

    // Update value while focused
    slider.setAttribute('value', '60');
    await new Promise(resolve => setTimeout(resolve, 50));

    // Focus should be maintained
    expect(document.activeElement).toBe(slider);
  });

  it('updates fill width correctly across range', async () => {
    slider.setAttribute('min', '0');
    slider.setAttribute('max', '100');

    await new Promise(resolve => setTimeout(resolve, 50));

    const fill = slider.shadowRoot!.querySelector('.fill') as HTMLElement;

    // Test various values
    const testCases = [
      { value: 0, expected: '0%' },
      { value: 25, expected: '25%' },
      { value: 50, expected: '50%' },
      { value: 75, expected: '75%' },
      { value: 100, expected: '100%' },
    ];

    for (const { value, expected } of testCases) {
      slider.setAttribute('value', String(value));
      await new Promise(resolve => setTimeout(resolve, 20));
      expect(fill.style.width).toBe(expected);
    }
  });

  it('updates ARIA attributes synchronously', async () => {
    slider.setAttribute('min', '0');
    slider.setAttribute('max', '100');
    slider.setAttribute('value', '25');

    await new Promise(resolve => setTimeout(resolve, 50));

    const input = slider.shadowRoot!.querySelector('input') as HTMLInputElement;

    slider.setAttribute('value', '80');
    await new Promise(resolve => setTimeout(resolve, 50));

    expect(input.getAttribute('aria-valuenow')).toBe('80');
    expect(input.value).toBe('80');
  });

  it('handles rapid value changes efficiently', async () => {
    slider.setAttribute('min', '0');
    slider.setAttribute('max', '100');
    slider.setAttribute('value', '0');

    await new Promise(resolve => setTimeout(resolve, 50));

    const shadowRoot = slider.shadowRoot!;
    const initialFill = shadowRoot.querySelector('.fill');

    // Simulate rapid drag (60 updates to simulate 1 second at 60fps)
    const startTime = performance.now();

    for (let i = 0; i <= 60; i++) {
      slider.setAttribute('value', String(i));
    }

    await new Promise(resolve => setTimeout(resolve, 100));
    const endTime = performance.now();

    // Verify element wasn't recreated
    const finalFill = shadowRoot.querySelector('.fill');
    expect(finalFill).toBe(initialFill);

    // Verify final value is correct
    const input = shadowRoot.querySelector('input') as HTMLInputElement;
    expect(input.value).toBe('60');

    // Performance check - should complete quickly without re-renders
    const duration = endTime - startTime;
    expect(duration).toBeLessThan(500); // Should complete in under 500ms
  });

  it('handles step attribute updates without re-render', async () => {
    slider.setAttribute('min', '0');
    slider.setAttribute('max', '100');
    slider.setAttribute('step', '1');
    slider.setAttribute('value', '50');

    await new Promise(resolve => setTimeout(resolve, 50));

    const input = slider.shadowRoot!.querySelector('input') as HTMLInputElement;
    const initialInput = input;

    // Update step
    slider.setAttribute('step', '5');
    await new Promise(resolve => setTimeout(resolve, 50));

    // Verify input wasn't recreated
    const newInput = slider.shadowRoot!.querySelector('input');
    expect(newInput).toBe(initialInput);
    expect(newInput?.getAttribute('step')).toBe('5');
  });

  it('calculates fill percentage correctly with custom range', async () => {
    slider.setAttribute('min', '10');
    slider.setAttribute('max', '50');
    slider.setAttribute('value', '30');

    await new Promise(resolve => setTimeout(resolve, 50));

    const fill = slider.shadowRoot!.querySelector('.fill') as HTMLElement;

    // (30 - 10) / (50 - 10) = 20 / 40 = 0.5 = 50%
    expect(fill.style.width).toBe('50%');
  });

  it('displays correct value in value display element', async () => {
    slider.setAttribute('min', '0');
    slider.setAttribute('max', '200');
    slider.setAttribute('value', '123');

    await new Promise(resolve => setTimeout(resolve, 50));

    const valueDisplay = slider.shadowRoot!.querySelector('.value') as HTMLElement;
    expect(valueDisplay.textContent).toBe('123');

    // Update and verify
    slider.setAttribute('value', '156');
    await new Promise(resolve => setTimeout(resolve, 50));
    expect(valueDisplay.textContent).toBe('156');
  });
});
