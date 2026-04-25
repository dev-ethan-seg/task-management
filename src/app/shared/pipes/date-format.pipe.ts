import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'dateFormat', standalone: true })
export class DateFormatPipe implements PipeTransform {
  transform(value: string | null | undefined, format: 'short' | 'long' = 'short'): string {
    if (!value) return '—';
    const date = new Date(value);
    if (isNaN(date.getTime())) return '—';

    return format === 'long'
      ? date.toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' })
      : date.toLocaleDateString('en-PH', { month: 'short', day: 'numeric' });
  }
}
