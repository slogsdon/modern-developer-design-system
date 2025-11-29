/* eslint-disable @typescript-eslint/no-explicit-any */
export default async function globalSetup() {
  if (typeof globalThis.matchMedia !== 'function') {
    (globalThis as any).matchMedia = () => ({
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
}
