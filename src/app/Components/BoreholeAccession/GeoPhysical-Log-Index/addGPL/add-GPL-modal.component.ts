import {
  Component,
  OnInit,
  Input,
  EventEmitter,
  ViewChild,
  Output,
  ElementRef,
  OnChanges,
} from '@angular/core';
import { Constants } from '@constant/app.constants';
import { boreholeAccessonService } from '@components/BoreholeAccession/borehole-accession.service';
import { Router } from '@angular/router';
//import { debug } from 'util';

@Component({
    selector: 'app-gpls-modal',
    templateUrl: './add-GPL-modal.component.html',
    styles: [],
    standalone: false
})
export class AppGPLmodalComponent implements OnInit, OnChanges {
  appConstant = new Constants();
  @Input() header = '';
  @Input() ID: string;
  @Input() wellNumber: string;
  @Input() modalData: any;
  additionalWellNumber: string;
  objGPL: any = {};
  gplList: any[];
  wellNumberData: string;
  addwellNumberData: string;
  btnAddGPLClick: boolean = false;
  verifiedBhQueueKeyValue: string;
  verifiedBhIndexKeyValue: string;
  @ViewChild('btnGPLCloseModal', { static: false }) btnGPLCloseModal: ElementRef;

  public orderByItem: any;
  public orderBy: any;
  public countyList;

  constructor(public service: boreholeAccessonService, public router: Router) {}
  ngOnInit() {
    this.objGPL = {};
    this.objGPL.selectCounty = '';
    this.gplList = [];
    this.service.getCounty().then((response) => {
      this.countyList = response;
    });
  }

  parseInt(param) {
    return parseInt(param);
  }

  ngOnChanges() {
    this.objGPL.selectCounty = this.service.county;
    this.gplList = [];
    if (this.wellNumber) {
      if (
        this.wellNumber
          .toUpperCase()
          .includes(Constants.additinalWellNumberPrefix)
      ) {
        this.addwellNumberData = this.wellNumber
          .toUpperCase()
          .replace(Constants.additinalWellNumberPrefix, '');
        if (this.addwellNumberData) {
          this.getGPLDataListByAdditionalWellNumber();
        }
      } else if (
        this.wellNumber.toUpperCase().includes(Constants.wellNumberPrefix)
      ) {
        this.wellNumberData = this.wellNumber
          .toUpperCase()
          .replace(Constants.wellNumberPrefix, '');
        if (this.wellNumberData) {
          this.getGPLDataListByWellNumber();
        }
      }
    } else {
      this.btnGPLCloseModal.nativeElement.click();
    }
  }
  getGPLDataListByWellNumber(): void {
    this.service
      .getGPLDataListByWellNumber(this.wellNumberData)
      .then((response) => {
        if (response) {
          this.gplList = response;
        }
      });
  }
  getGPLDataListByAdditionalWellNumber(): void {
    this.service
      .getGPLDataListByAdditionalWellNumber(this.addwellNumberData)
      .then((response) => {
        if (response) {
          this.gplList = response;
        }
      });
  }
  editGPLData(key, gplNumber): void {
    this.btnGPLCloseModal.nativeElement.click();
    this.router.navigate([
      'GeoPhysicalProcessingLogSummary',
      this.wellNumber,
      key,
      gplNumber,
    ]);
  }
  addGPLNumber(): void {
    if (this.addwellNumberData) {
      this.service.getAddtionalKey(this.addwellNumberData).then((response) => {
        if (response) {
          this.verifiedBhQueueKeyValue = response.verifiedBhQueueKey;
          this.addGPLNumberData();
        }
      });
    } else {
      this.service.getInventoryKey(this.wellNumberData).then((response) => {
        if (response) {
          this.verifiedBhIndexKeyValue = response.verifiedBhIndexKey;
          this.addGPLNumberData();
        }
      });
    }
  }
  addGPLNumberData(): void {
    this.btnAddGPLClick = true;
    if (!this.objGPL.selectCounty) {
      return;
    }
    let verifiedBhIndexKey = '0';
    let verifiedBhQueueKey = '0';

    if (this.wellNumberData) {
      verifiedBhIndexKey = this.verifiedBhIndexKeyValue;
    } else if (this.addwellNumberData) {
      verifiedBhQueueKey = this.verifiedBhQueueKeyValue;
    }
    this.service
      .addGPLNumber2(
        this.objGPL.selectCounty,
        localStorage.getItem('userID'),
        verifiedBhIndexKey,
        verifiedBhQueueKey,
        this.service.wellName,
        this.service.agency,
        this.service.commentText
      )
      .then((response) => {
        if (response) {
          this.btnAddGPLClick = false;
          this.btnGPLCloseModal.nativeElement.click();
          this.router.navigate([
            'GeoPhysicalProcessingLogSummary',
            this.wellNumber,
            response.geophysicalLogIndexKey,
            response.newGplNumber,
          ]);
        }
      });
  }
}
