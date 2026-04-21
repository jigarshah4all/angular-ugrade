import { Component, OnInit } from '@angular/core';

@Component({
    selector: 'app-new-gpl-number-modal',
    templateUrl: './new-gpl-number-modal.component.html',
    styles: [],
    standalone: false
})
export class NewGplNumberModalComponent implements OnInit {
 //#Region properties
  public newGplNumber:any;

 //End Region
  constructor() { }

  ngOnInit() {
  }

}
