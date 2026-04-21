import { Component, OnInit, Input, ViewChild, ElementRef } from '@angular/core';
import { BoreholeInformationService } from '@components/BoreholeInformation/borehole-information.service';

@Component({
    selector: 'app-add-county-modal',
    templateUrl: './add-county-modal.component.html',
    styleUrls: [],
    standalone: false
})
export class AddCountyModalComponent implements OnInit {
  //# Region Properties
  @Input() gplInfo: any;
  public county = '';
  public shownewGPLModal = false;
  public newGplNumber = '';
  @ViewChild('closeModal', { static: false }) closeModal: ElementRef;
  //End Region
  constructor(public service: BoreholeInformationService) {}

  ngOnInit() {}
  genertateGPLN() {
    this.service
      .getNewGplNumberForCounty(
        this.county,
        localStorage.getItem('userID'),
        this.gplInfo.verifiedBhIndexKey,
        this.gplInfo.verifiedBhQueueKey
      )
      .then((response) => {
        if (response.newGplNumber) {
          this.newGplNumber = response.newGplNumber;
        }
        this.shownewGPLModal = true;
        this.closeModal.nativeElement.click();
      });
  }
}
