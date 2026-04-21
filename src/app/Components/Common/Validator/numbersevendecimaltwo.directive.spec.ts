import { NumbersevendecimaltwoDirective } from './numbersevendecimaltwo.directive';
import { ElementRef } from '@angular/core';
describe('NumbersevendecimaltwoDirective', () => {
  it('should create an instance', () => {
    const mockElementRef = new ElementRef(document.createElement('input'));
    const directive = new NumbersevendecimaltwoDirective(mockElementRef);
    expect(directive).toBeTruthy();
  });
});
