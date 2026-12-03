import { Pipe, PipeTransform } from '@angular/core';
@Pipe({ name: 'duration', standalone: true })
export class DurationPipe implements PipeTransform {
  transform(days: number): string { return days + (days === 1 ? ' jour' : ' jours'); }
}