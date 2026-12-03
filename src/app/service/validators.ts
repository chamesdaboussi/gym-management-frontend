import { AbstractControl, ValidationErrors } from '@angular/forms';
export function nonBlank(c: AbstractControl): ValidationErrors | null { return String(c.value ?? '').trim() ? null : { required: true }; }
export function positive(c: AbstractControl): ValidationErrors | null { return Number(c.value) > 0 ? null : { positive: true }; }
export function integer(c: AbstractControl): ValidationErrors | null { return Number.isInteger(c.value) ? null : { integer: true }; }
export function future(c: AbstractControl): ValidationErrors | null { return !c.value || new Date(c.value).getTime() > Date.now() ? null : { future: true }; }
