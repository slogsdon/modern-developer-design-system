/* eslint-disable @typescript-eslint/no-explicit-any */
import { h, Fragment } from '../catalog/jsx-factory';
import { applyDesignSystemMocks } from '../utils/dom-mocks';

// Provide a minimal React shim so JSX compiled with the classic runtime has a
// `React` global. We route createElement/Fragment to our custom factory.
if (typeof window !== 'undefined') {
  applyDesignSystemMocks(window as any, {
    reactShim: {
      createElement: h,
      Fragment,
    },
  });
}

await import('../index');
