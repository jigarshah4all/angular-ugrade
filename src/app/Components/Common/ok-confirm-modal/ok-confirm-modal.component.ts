import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';

@Component({
    selector: 'app-ok-confirm-modal',
    templateUrl: './ok-confirm-modal.component.html',
    styles: [],
    standalone: false
})
export class OkConfirmModalComponent implements OnInit {
  @Input() message = '';
  @Input() header = 'Confirmation';
  @Input() ID;
  @Input() hasdownload = false;
  @Input() hasURL = '';
  @Input() filName = '';
  @Input() closeName = 'CANCEL';
  @Input() okName = 'OK';
  date: Date;
  @Output() onOkEvent = new EventEmitter();

  public cancelDeleteRow: any;

  constructor() {}

  ngOnInit() {}

  OkClick(): void {
    this.onOkEvent.emit();
  }
}
