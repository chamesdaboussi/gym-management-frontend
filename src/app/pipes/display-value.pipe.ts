import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'displayValue', standalone: true })
export class DisplayValuePipe implements PipeTransform {
  transform(value: unknown): string {
    if (value === null || value === undefined || value === '') {
      return '—';
    }

    return String(value);
  }
}
