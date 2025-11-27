export function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Run focus after the next frame so elements exist post-render.
export function restoreFocus(
  resolver: () => HTMLElement | null,
  options: FocusOptions = {}
): void {
  requestAnimationFrame(() => {
    const target = resolver();
    if (target) {
      target.focus(options);
    }
  });
}

export function getFormInternals(
  host: HTMLElement & { attachInternals?: () => ElementInternals }
): ElementInternals | null {
  const ctor = host.constructor as typeof HTMLElement & {
    formAssociated?: boolean;
  };
  if (!ctor.formAssociated || typeof host.attachInternals !== 'function') {
    return null;
  }

  try {
    return host.attachInternals();
  } catch {
    return null;
  }
}

export function setFormValue(
  internals: ElementInternals | null,
  value: FormDataEntryValue | null
): void {
  if (!internals) return;
  internals.setFormValue(value);
}

export function setFormValidity(
  internals: ElementInternals | null,
  flags: ValidityStateFlags = {},
  message: string = ''
): void {
  if (!internals) return;
  internals.setValidity(flags, message);
}
