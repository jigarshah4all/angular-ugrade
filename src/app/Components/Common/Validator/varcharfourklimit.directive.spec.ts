import { VarcharfourklimitDirective } from './varcharfourklimit.directive';
import { ElementRef } from '@angular/core';
describe('VarcharfourklimitDirective', () => {
  it('should create an instance', () => {
    const mockElementRef = new ElementRef(document.createElement('input'));
    const directive = new VarcharfourklimitDirective(mockElementRef);
    expect(directive).toBeTruthy();
  });
});
