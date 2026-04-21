import { NumbertendecimalzeroDirective } from './numbertendecimalzero.directive';
import { ElementRef } from '@angular/core';
describe('NumbertendecimalzeroDirective', () => {
  it('should create an instance', () => {
    const mockElementRef = new ElementRef(document.createElement('input'));
    const directive = new NumbertendecimalzeroDirective(mockElementRef);
    expect(directive).toBeTruthy();
  });
});
