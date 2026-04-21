import { Component, OnInit, Input } from '@angular/core';

@Component({
    selector: 'app-new-location-entered-confirmation',
    templateUrl: './new-location-entered-confirmation.component.html',
    styles: [],
    standalone: false
})
export class NewLocationEnteredConfirmationComponent implements OnInit {
  @Input() message = "Was the new location entered? " ;
  @Input() header = "New Location Entered Confirmation";
  
  constructor() { }

  ngOnInit() {
  }

}
