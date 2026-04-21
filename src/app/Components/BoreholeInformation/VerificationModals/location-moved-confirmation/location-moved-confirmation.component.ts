import { Component, OnInit, Input } from '@angular/core';

@Component({
    selector: 'app-location-moved-confirmation',
    templateUrl: './location-moved-confirmation.component.html',
    styles: [],
    standalone: false
})
export class LocationMovedConfirmationComponent implements OnInit {
  @Input() message = "Was the location moved?";
  @Input() header = "Location Moved Confirmation";
  constructor() { }

  ngOnInit() {
  }

}
