/* eslint-disable @typescript-eslint/no-explicit-any */
import { h, Fragment } from '../catalog/jsx-factory';

// Provide a minimal React shim so JSX compiled with the classic runtime has a
// `React` global. We route createElement/Fragment to our custom factory.
const reactShim = {
  createElement: h,
  Fragment,
};

if (!(globalThis as any).React) {
  (globalThis as any).React = reactShim;
}

if (typeof window !== 'undefined' && !(window as any).React) {
  (window as any).React = reactShim;
}

if (typeof window !== 'undefined' && typeof window.matchMedia !== 'function') {
  (globalThis as any).matchMedia = (window as any).matchMedia = () => ({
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

if (typeof globalThis.ResizeObserver === 'undefined') {
  (globalThis as any).ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() { return []; }
  };
}

await import('../index');
