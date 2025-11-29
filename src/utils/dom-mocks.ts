/* eslint-disable @typescript-eslint/no-explicit-any */
import { ensureElementInternalsPolyfill } from './element-internals-polyfill';

export interface DesignSystemMockOptions {
  reactShim?: {
    createElement: (...args: any[]) => any;
    Fragment: any;
  };
}

/**
 * Apply shared DOM mocks/polyfills needed by tests, scripts, and playground.
 * Safe to call multiple times; only fills missing globals.
 */
export function applyDesignSystemMocks(
  target: typeof globalThis = globalThis,
  options: DesignSystemMockOptions = {}
): void {
  const host = target as any;
  const globalHost = globalThis as any;

  if (options.reactShim && !host.React) {
    host.React = options.reactShim;
  }

  if (typeof host.matchMedia !== 'function') {
    host.matchMedia = () => ({
      matches: false,
      media: '',
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    });
  }

  const applyRaf = (obj: any) => {
    if (typeof obj.requestAnimationFrame === 'function') return;
    const raf = (cb: FrameRequestCallback) =>
      setTimeout(() => cb(Date.now()), 16) as unknown as number;
    const caf = (id: number) => clearTimeout(id);
    obj.requestAnimationFrame = raf;
    obj.cancelAnimationFrame = caf;
  };
  applyRaf(host);
  if (host !== globalHost) {
    applyRaf(globalHost);
  }

  const applyResizeObserver = (obj: any) => {
    if (typeof obj.ResizeObserver !== 'undefined') return;
    obj.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() { return []; }
    };
  };
  applyResizeObserver(host);
  if (host !== globalHost) {
    applyResizeObserver(globalHost);
  }

  const applyMutationObserver = (obj: any) => {
    if (typeof obj.MutationObserver !== 'undefined') return;
    obj.MutationObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() { return []; }
    };
  };
  applyMutationObserver(host);
  if (host !== globalHost) {
    applyMutationObserver(globalHost);
  }

  ensureElementInternalsPolyfill(host);
}
