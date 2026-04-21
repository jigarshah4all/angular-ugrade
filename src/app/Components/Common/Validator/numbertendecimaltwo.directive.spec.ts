import { NumbertendecimaltwoDirective } from './numbertendecimaltwo.directive';
import { ElementRef } from '@angular/core';
describe('NumbertendecimaltwoDirective', () => {
  it('should create an instance', () => {
    const mockElementRef = new ElementRef(document.createElement('input'));
    const directive = new NumbertendecimaltwoDirective(mockElementRef);
    expect(directive).toBeTruthy();
  });
});
