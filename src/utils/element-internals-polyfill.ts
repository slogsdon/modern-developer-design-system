/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * Ensure ElementInternals API is available in environments that don't support it (JSDOM, scripts, legacy browsers).
 * Idempotent: exits early if a native or already-patched implementation with setFormValue exists.
 */
export function ensureElementInternalsPolyfill(target: typeof globalThis = globalThis): void {
  const host = target as any;
  const hasNative =
    typeof host.ElementInternals !== 'undefined' &&
    typeof host.ElementInternals.prototype?.setFormValue === 'function' &&
    typeof host.HTMLElement?.prototype?.attachInternals === 'function';

  if (hasNative) return;

  class ElementInternalsPolyfill {
    form: HTMLFormElement | null = null;
    validity: ValidityState = {} as ValidityState;
    validationMessage = '';
    willValidate = false;
    private _value: FormDataEntryValue | null = null;

    setFormValue(value: FormDataEntryValue | null) {
      this._value = value;
    }
    checkValidity() { return true; }
    reportValidity() { return true; }
    setValidity(_flags: ValidityStateFlags = {}, _message: string = '') {}
  }

  host.ElementInternals = ElementInternalsPolyfill;
  if (host.HTMLElement?.prototype) {
    host.HTMLElement.prototype.attachInternals = function attachInternalsPolyfill() {
      return new ElementInternalsPolyfill();
    };
  }
}
