import {
  Component,
  OnInit,
  Input,
  ViewChild,
  ElementRef,
  OnChanges,
} from '@angular/core';
import { Router } from '@angular/router';
import { Constants } from '@constant/app.constants';
import { boreholeAccessonService } from '@components/BoreholeAccession/borehole-accession.service';
import { BoreholeInformationService } from '@components/BoreholeInformation/borehole-information.service';

import { CustomValidator } from '@components/Common/Validator/CustomValidator';

@Component({
    selector: 'app-verify-borehole-designation-modal',
    templateUrl: './verify-borehole-designation-modal.component.html',
    styles: [],
    standalone: false
})
export class VerifyBoreholeDesignationModalComponent
  implements OnInit, OnChanges {
  @Input() message =
    'Does the well have a Designation (i.e. W-16000 or wgi-144)?';
  @Input() txtBoxMessage =
    'Please Enter the Well Designation (i.e. W- 16000 or wgi- 144)';
  @Input() screenName: string = '';
  @Input() header = 'Well Designation?';
  @Input() Id;

  @ViewChild('btnClose', { static: false }) btnClose: ElementRef;

  public designationFlag;
  selectedWellDesignation;
  wellDoesntExist = false;
  totalItems = 0;
  wellNumber;
  wellDesignation: string;
  appConstant = new Constants();
  validationFun: any;
  wellNumberData: string;
  showGPLPopup: boolean = false;
  gpltextfilter: boolean = false;
  invalidateNo: boolean = false;
  value: string = 'no';
  txtWellNo: '';

  formSubmitStatus = false;

  public verifyOption: any;
  modalData: any;

  constructor(
    public router: Router,
    public service: boreholeAccessonService,
    public bhInfoService: BoreholeInformationService
  ) {}

  ngOnInit() {
    if (this.screenName.toLowerCase().includes('sampleprocessing')) {
      this.validationFun = CustomValidator.inventoryWellValidator;
    } else {
      this.validationFun = CustomValidator.wellValidator;
    }
  }
  ngOnChanges() {
    this.formSubmitStatus = false;
    this.invalidateNo = false;
    this.wellDoesntExist = false;
  }
  resetValue() {
    this.value = 'no';
  }
  changeValue(val) {
    this.value = val;
  }

  navigateToPage() {
    this.invalidateNo = false;
    this.wellDoesntExist = false;
    if (this.value == 'no') {
      if (
        this.Id.toLowerCase().includes('documentprocessing') ||
        this.Id.toLowerCase().includes('sampleprocessing')
      ) {
        this.router.navigate(['TemporaryBoreholeInforamation', this.Id, 0]);
      }
      if (this.Id == 'GPLIndexProcessing') {
        this.showGPLPopup = false;
      }
      this.resetValue();
      this.btnClose.nativeElement.click();
      return;
    }
    this.formSubmitStatus = true;
    this.wellDesignation = this.txtWellNo;
    if (this.Id.toLowerCase().includes('documentprocessing')) {
      if (
        this.wellDesignation &&
        this.wellDesignation.toUpperCase().includes('WGI-')
      ) {
        this.service
          .getBhDocumentProcessingSummaryByWellAndAddWell(
            this.wellDesignation,
            Constants.initialPageNumber
          )
          .then((response) => {
            if (response) {
              this.resetValue();
              this.btnClose.nativeElement.click();
              this.router.navigate([
                'BoreholeDocumentProcessingSummary',
                this.wellDesignation,
              ]);
            } else {
              this.wellDoesntExist = true;
              this.invalidateNo = false;
            }
          });
      } else if (
        this.wellDesignation &&
        this.wellDesignation.toUpperCase().includes('W-')
      ) {
        this.wellNumber = this.wellDesignation
          .toUpperCase()
          .replace(Constants.wellNumberPrefix, '');
        this.service
          .getVerifiedByWellName(this.wellDesignation)
          .then((response) => {
            if (response) {
              if (response.verifiedBhIndexKey) {
                this.resetValue();
                this.btnClose.nativeElement.click();
                this.wellNumber = this.wellDesignation
                  .toUpperCase()
                  .replace(Constants.wellNumberPrefix, '');
                this.router.navigate([
                  '/BoreholeSampleProcessingSummary',
                  'verifiedBh',
                  response.verifiedBhIndexKey,
                ]);
              } else {
                this.wellDoesntExist = true;
                this.invalidateNo = false;
              }
            } else {
              this.wellDoesntExist = true;
              this.invalidateNo = false;
            }
          });
      } else {
        this.invalidateNo = true;
      }
    } else if (this.Id == 'GPLIndexProcessing') {
      if (
        this.wellDesignation &&
        (this.wellDesignation
          .toUpperCase()
          .includes(Constants.wellNumberPrefix) ||
          this.wellDesignation
            .toUpperCase()
            .includes(Constants.additinalWellNumberPrefix))
      ) {
        this.service
          .getBhGeoPhysicalLogProcessingSummaryByWellAndAddWell(
            this.wellDesignation,
            Constants.initialPageNumber,
            this.appConstant.recordsPerPage
          )
          .then((response) => {
            if (response) {
              this.totalItems = response;
              if (this.totalItems != null) {
                this.showGPLPopup = true;
                const scope = this;
                // need to get the county code here
                this.service.verifiedBhIndexKey = response.verifiedBhIndexKey;
                this.service.wellName = response.wellName;
                this.service.commentText = response.comments;

                this.bhInfoService
                  .getInventoryWellDetail(
                    'InventoryWell',
                    response.verifiedBhIndexKey
                  )
                  .then((response2) => {
                    this.service.agency = response2['drillCompanyCode'];
                    this.service.county = response2['apiCountyCodeKey'];
                    this.modalData = { county: response2['apiCountyCodeKey'] };
                    setTimeout(() => {
                      const ele: HTMLElement = document.getElementById(
                        'btnaddGPL'
                      ) as HTMLElement;
                      ele.click();
                      scope.showGPLPopup = false;
                      scope.btnClose.nativeElement.click();
                    }, 100);
                  });

                this.wellNumberData = this.wellDesignation;
                // this.router.navigate(['GeoPhysicalProcessingLogSummary', this.wellDesignation]);
              } else if (this.totalItems == null) {
                this.wellDoesntExist = true;
                this.invalidateNo = false;
                this.showGPLPopup = false;
              }
            } else {
              this.wellDoesntExist = true;
              this.invalidateNo = false;
            }
          });
      } else {
        this.invalidateNo = true;
      }
    } else {
      if (
        this.wellDesignation &&
        this.wellDesignation.toUpperCase().includes('WGI-')
      ) {
        this.service
          .getBhDocumentProcessingSummaryByWellAndAddWell(
            this.wellDesignation,
            Constants.initialPageNumber
          )
          .then((response) => {
            if (response) {
              this.resetValue();
              this.btnClose.nativeElement.click();
              this.router.navigate([
                'BoreholeDocumentProcessingSummary',
                this.wellDesignation,
              ]);
            } else {
              this.wellDoesntExist = true;
              this.invalidateNo = false;
            }
          });
      } else if (
        this.wellDesignation &&
        this.wellDesignation.toUpperCase().includes('W-')
      ) {
        this.wellNumber = this.wellDesignation
          .toUpperCase()
          .replace(Constants.wellNumberPrefix, '');
        this.service
          .getVerifiedByWellName(this.wellDesignation)
          .then((response) => {
            if (response) {
              //this.totalItems = response.totalItems;
              if (response.verifiedBhIndexKey) {
                this.resetValue();
                this.btnClose.nativeElement.click();
                this.wellNumber = this.wellDesignation
                  .toUpperCase()
                  .replace(Constants.wellNumberPrefix, '');
                this.router.navigate([
                  '/BoreholeSampleProcessingSummary',
                  'verifiedBh',
                  response.verifiedBhIndexKey,
                ]);
              } else {
                this.wellDoesntExist = true;
                this.invalidateNo = false;
              }
            } else {
              this.wellDoesntExist = true;
              this.invalidateNo = false;
            }
          });
      } else {
        this.invalidateNo = true;
      }
    }
  }

  cancelModal() {
    this.txtWellNo = '';
    this.value = 'no';
    this.formSubmitStatus = false;
    this.invalidateNo = false;
    this.wellDoesntExist = false;
    this.btnClose.nativeElement.click();
  }
}
