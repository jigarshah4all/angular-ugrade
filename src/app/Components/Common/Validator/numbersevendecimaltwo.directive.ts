import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
    selector: '[appNumbersevendecimaltwo]',
    standalone: false
})
export class NumbersevendecimaltwoDirective {

  private regex: RegExp = new RegExp(/^[0-9]{0,5}(\.[0-9]{0,2})?$/);
  private specialKeys: Array<string> = ['Backspace', 'Tab', 'End', 'Home', 'Delete', 'ArrowLeft', 'ArrowRight'];

  constructor(private el: ElementRef) {
  }
  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    if (this.specialKeys.indexOf(event.key) !== -1) {
      return;
    }
    let current: string = this.el.nativeElement.value;
    let next: string = current.concat(event.key);
    if (next && !String(next).match(this.regex)) {
      event.preventDefault();  
    }
  };

}
