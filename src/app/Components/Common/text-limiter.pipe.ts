import { Pipe, PipeTransform } from '@angular/core';
/*
 * Raise the value exponentially
 * Takes an exponent argument that defaults to 1.
 * Usage:
 *   value | exponentialStrength:exponent
 * Example:
 *   {{ 2 | exponentialStrength:10 }}
 *   formats to: 1024
 */
@Pipe({
    name: 'textLimiter',
    standalone: false
})
export class textLimiter implements PipeTransform {
  transform(value: any, end?: number): number {
    return value.substr(0, end);
  }
}
