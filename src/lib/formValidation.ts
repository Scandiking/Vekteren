/**
 * Small helpers shared by the calculators. The forms use `novalidate` so the
 * error box can be styled consistently, which means min/max must be checked here.
 */

export interface NumberField {
  id: string;
  label: string;
  min: number;
  max: number;
  unit?: string;
}

/** Reads a number input and returns the value, or an error message in Norwegian. */
export function readNumber(field: NumberField): { value: number } | { error: string } {
  const input = document.getElementById(field.id) as HTMLInputElement | null;
  const raw = (input?.value ?? '').trim().replace(',', '.');
  const value = parseFloat(raw);
  const unit = field.unit ? ` ${field.unit}` : '';

  if (raw === '' || Number.isNaN(value)) {
    return { error: `Fyll inn ${field.label.toLowerCase()}.` };
  }
  if (value < field.min || value > field.max) {
    return { error: `${field.label} må være mellom ${field.min} og ${field.max}${unit}.` };
  }
  return { value };
}

/** Height in metres (e.g. 1.75) is a common mistake in a cm field. */
export function heightLooksLikeMetres(id: string): boolean {
  const input = document.getElementById(id) as HTMLInputElement | null;
  const value = parseFloat((input?.value ?? '').replace(',', '.'));
  return value > 0 && value < 3;
}

/** Hide a stale result as soon as any field in the form changes. */
export function hideResultOnChange(form: HTMLFormElement, result: HTMLElement) {
  const hide = () => result.classList.add('hidden');
  form.addEventListener('input', hide);
  form.addEventListener('change', hide);
}

export function showError(box: HTMLElement, result: HTMLElement, message: string) {
  box.textContent = message;
  box.classList.remove('hidden');
  result.classList.add('hidden');
}
