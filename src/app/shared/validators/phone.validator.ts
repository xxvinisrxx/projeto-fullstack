import { AbstractControl, ValidationErrors } from '@angular/forms';

/** Accepts Brazilian phone numbers with DDD (10 or 11 digits), ignoring formatting. */
export function phoneValidator(control: AbstractControl<string>): ValidationErrors | null {
  if (!control.value) return null;
  const digits = control.value.replace(/\D/g, '');
  return digits.length === 10 || digits.length === 11 ? null : { phone: true };
}
