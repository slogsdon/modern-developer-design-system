/**
 * Motion and animation utilities with accessibility support
 *
 * Provides utilities for handling animations with respect to user preferences,
 * particularly `prefers-reduced-motion` for users with vestibular disorders.
 *
 * @module utils/motion
 */

/**
 * Media query matcher for reduced motion preference
 * Cached to avoid repeated matchMedia calls
 */
const reducedMotionQuery =
  typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;

/**
 * Check if user prefers reduced motion
 *
 * @returns {boolean} True if user has reduced motion preference enabled
 *
 * @example
 * ```typescript
 * if (prefersReducedMotion()) {
 *   // Skip animations
 *   element.style.transition = 'none';
 * }
 * ```
 */
export function prefersReducedMotion(): boolean {
  return reducedMotionQuery?.matches ?? false;
}

/**
 * Get animation duration respecting reduced motion preference
 *
 * Returns 0 if reduced motion is preferred, otherwise returns the default duration.
 * Use this for JavaScript-controlled animations.
 *
 * @param {number} defaultMs - Default duration in milliseconds
 * @returns {number} Duration in milliseconds (0 if reduced motion preferred)
 *
 * @example
 * ```typescript
 * const duration = getAnimationDuration(300);
 * element.animate([...], { duration });
 * ```
 */
export function getAnimationDuration(defaultMs: number): number {
  return prefersReducedMotion() ? 0 : defaultMs;
}

/**
 * Get CSS transition duration string respecting reduced motion
 *
 * Returns "0ms" if reduced motion is preferred, otherwise returns formatted duration.
 * Use this for inline styles or CSS-in-JS.
 *
 * @param {number} defaultMs - Default duration in milliseconds
 * @returns {string} CSS duration value (e.g., "300ms" or "0ms")
 *
 * @example
 * ```typescript
 * const duration = getTransitionDuration(300);
 * element.style.transition = `opacity ${duration} ease`;
 * ```
 */
export function getTransitionDuration(defaultMs: number): string {
  return `${getAnimationDuration(defaultMs)}ms`;
}

/**
 * Get CSS animation delay respecting reduced motion
 *
 * Returns "0ms" if reduced motion is preferred, otherwise returns formatted delay.
 * Useful for staggered animations.
 *
 * @param {number} defaultMs - Default delay in milliseconds
 * @returns {string} CSS delay value (e.g., "150ms" or "0ms")
 *
 * @example
 * ```typescript
 * items.forEach((item, index) => {
 *   item.style.animationDelay = getAnimationDelay(index * 100);
 * });
 * ```
 */
export function getAnimationDelay(defaultMs: number): string {
  return getTransitionDuration(defaultMs);
}

/**
 * Watch for changes to reduced motion preference
 *
 * Registers a callback that fires when the user toggles reduced motion in OS settings.
 * Returns a cleanup function to remove the listener.
 *
 * @param {function} callback - Function to call when preference changes
 * @returns {function} Cleanup function to remove listener
 *
 * @example
 * ```typescript
 * const cleanup = watchReducedMotion((prefersReduced) => {
 *   console.log('Reduced motion:', prefersReduced);
 *   updateAnimations();
 * });
 *
 * // Later, cleanup
 * cleanup();
 * ```
 */
export function watchReducedMotion(
  callback: (prefersReduced: boolean) => void
): () => void {
  if (!reducedMotionQuery) {
    return () => {};
  }

  const handler = (event: MediaQueryListEvent) => {
    callback(event.matches);
  };

  reducedMotionQuery.addEventListener('change', handler);

  return () => {
    reducedMotionQuery.removeEventListener('change', handler);
  };
}

/**
 * Generate CSS media query styles for reduced motion
 *
 * Returns a CSS string that disables or minimizes animations when reduced motion is preferred.
 * Inject this into component styles.
 *
 * @returns {string} CSS media query block
 *
 * @example
 * ```typescript
 * protected render(): void {
 *   this._shadowRoot.innerHTML = `
 *     <style>
 *       .spinner { animation: spin 1s linear infinite; }
 *       ${reducedMotionStyles()}
 *     </style>
 *   `;
 * }
 * ```
 */
export function reducedMotionStyles(): string {
  return `
    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
      }
    }
  `;
}

/**
 * Conditionally apply animation based on reduced motion preference
 *
 * Animates an element only if reduced motion is not preferred.
 * Otherwise, applies final state immediately.
 *
 * @param {HTMLElement} element - Element to animate
 * @param {Keyframe[] | PropertyIndexedKeyframes} keyframes - Animation keyframes
 * @param {KeyframeAnimationOptions} options - Animation options
 * @returns {Animation | null} Animation object or null if skipped
 *
 * @example
 * ```typescript
 * animateIfAllowed(element, [
 *   { opacity: 0, transform: 'translateY(20px)' },
 *   { opacity: 1, transform: 'translateY(0)' }
 * ], {
 *   duration: 300,
 *   easing: 'ease-out'
 * });
 * ```
 */
export function animateIfAllowed(
  element: HTMLElement,
  keyframes: Keyframe[] | PropertyIndexedKeyframes,
  options?: KeyframeAnimationOptions
): Animation | null {
  if (prefersReducedMotion()) {
    // Apply final state immediately
    if (Array.isArray(keyframes) && keyframes.length > 0) {
      const finalFrame = keyframes[keyframes.length - 1];
      Object.assign(element.style, finalFrame);
    }
    return null;
  }

  return element.animate(keyframes, options);
}

/**
 * Get appropriate easing function respecting reduced motion
 *
 * Returns 'linear' if reduced motion is preferred (instant transitions),
 * otherwise returns the specified easing.
 *
 * @param {string} defaultEasing - Default CSS easing function
 * @returns {string} CSS easing value
 *
 * @example
 * ```typescript
 * element.style.transition = `all 300ms ${getEasing('ease-in-out')}`;
 * ```
 */
export function getEasing(defaultEasing: string = 'ease'): string {
  return prefersReducedMotion() ? 'linear' : defaultEasing;
}
