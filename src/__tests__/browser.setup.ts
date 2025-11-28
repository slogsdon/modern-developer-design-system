// Lightweight stubs for browser-only APIs that some components may expect.
class NoopObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

if (typeof (globalThis as any).ResizeObserver === 'undefined') {
  (globalThis as any).ResizeObserver = NoopObserver;
}

if (typeof (globalThis as any).IntersectionObserver === 'undefined') {
  (globalThis as any).IntersectionObserver = NoopObserver;
}

if (typeof (globalThis as any).crypto === 'undefined') {
  (globalThis as any).crypto = {
    getRandomValues: (arr: Uint8Array) => {
      for (let i = 0; i < arr.length; i += 1) arr[i] = Math.floor(Math.random() * 256);
      return arr;
    },
  };
}

if (typeof (HTMLElement.prototype as any).scrollIntoView === 'undefined') {
  (HTMLElement.prototype as any).scrollIntoView = () => {};
}
