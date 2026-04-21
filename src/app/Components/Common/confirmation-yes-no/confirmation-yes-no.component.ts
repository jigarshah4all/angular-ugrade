import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';


@Component({
    selector: 'app-confirmation-yes-no',
    templateUrl: './confirmation-yes-no.component.html',
    styleUrls: [],
    standalone: false
})
export class ConfirmationYesNoComponent implements OnInit {
  @Input() message = "";
  @Input() header = "Confirmation";
  @Input() ID: string;
  @Output() onYes = new EventEmitter();
  @Output() onNO = new EventEmitter();
  constructor() { }

  ngOnInit() {
  }
  onYesClick() {
    this.onYes.emit();
  }
  onNoClick() {
    this.onNO.emit();
  }
}
