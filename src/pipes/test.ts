import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'reverse',
  pure: true,
})
export class ReverseStringPipe implements PipeTransform {
  transform(value: string, ...args: any[]) {
    return value.split('').reverse().join('');
  }
}
