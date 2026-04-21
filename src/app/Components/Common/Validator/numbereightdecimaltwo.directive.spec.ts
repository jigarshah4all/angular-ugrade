import { NumbereightdecimaltwoDirective } from './numbereightdecimaltwo.directive';
import { ElementRef } from '@angular/core';
describe('NumbereightdecimaltwoDirective', () => {
  it('should create an instance', () => {
    const mockElementRef = new ElementRef(document.createElement('input'));
    const directive = new NumbereightdecimaltwoDirective(mockElementRef);
    expect(directive).toBeTruthy();
  });
});
