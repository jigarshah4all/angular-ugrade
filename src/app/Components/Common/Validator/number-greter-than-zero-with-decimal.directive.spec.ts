import { NumberGreterThanZeroWithDecimalDirective } from './number-greter-than-zero-with-decimal.directive';
import { ElementRef } from '@angular/core';
describe('NumberGreterThanZeroWithDecimalDirective', () => {
  it('should create an instance', () => {
    const mockElementRef = new ElementRef(document.createElement('input'));
    const directive = new NumberGreterThanZeroWithDecimalDirective(mockElementRef);
    expect(directive).toBeTruthy();
  });
});
