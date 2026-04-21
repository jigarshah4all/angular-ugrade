import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { DropdownOptionConfig } from '@components/Common/dropdown/dropdown';
import { MyDatePickerModule } from 'mydatepicker';
import { Constants } from '../../../Constants/app.constants';
import { BoreholeInformationService } from '../borehole-information.service';
import { Util } from '@util/app.util';
import { Router, ActivatedRoute, ActivationStart } from '@angular/router';
import { ArchiveDetailModel } from '../archive-detail-modal/archive-detail-model';
import { ToastrService } from 'ngx-toastr';
//import { ModalDirective } from 'ngx-bootstrap';

@Component({
    selector: 'app-archive-detail-modal',
    templateUrl: './archive-detail-modal.component.html',
    styles: [],
    standalone: false
})
export class ArchiveDetailModalComponent implements OnInit {
  //#region Properties
  @Input() bhAltLocationData: any;
  @Output() refreshSignal = new EventEmitter();
  @ViewChild('abcd', { static: false }) closeModal: ElementRef;
  @ViewChild('AddANewArchiveDataSourceModal', { static: false })
  //public noticeModal: ModalDirective;
  public archiveDetails: ArchiveDetailModel;
  public appConstant = new Constants();
  public documentData: any = {};
  public wellNumber: any;
  public formSubmitStatus = false;
  public dateInvalidDateFlag = false;
  public archiveValidationMsg = '';
  public DateInvalidDateMsg = '';
  @Input() public done = false;

  public quadConfig1 = JSON.parse(JSON.stringify(this.appConstant.QuadConfig));
  public quadConfig2 = JSON.parse(JSON.stringify(this.appConstant.QuadConfig));
  public quadConfig3 = JSON.parse(JSON.stringify(this.appConstant.QuadConfig));
  public quadConfig4 = JSON.parse(JSON.stringify(this.appConstant.QuadConfig));

  trsSelected;
  geographicSelected;
  alternateSelected;

  //EndRegion
  constructor(
    public service: BoreholeInformationService,
    public toastrService: ToastrService,
    public activatedRoute: ActivatedRoute
  ) {}
  ngOnInit() {
    // this.activatedRoute.params.subscribe(param => this.wellNumber = param.id);
    this.quadConfig1.controlLabel = 'Quarter 1';
    this.quadConfig2.controlLabel = 'Quarter 2';
    this.quadConfig3.controlLabel = 'Quarter 3';
    this.quadConfig4.controlLabel = 'Quarter 4';
    this.archiveDetails = new ArchiveDetailModel();
  }
  ngOnChanges(newData) {
    if (newData.bhAltLocationData.currentValue) {
      this.archiveDetails.verifiedBhIndexeKey = this.bhAltLocationData.verifiedBhIndexKey;
      this.archiveDetails.verifiedBhQueueKey = this.bhAltLocationData.verifiedBhQueueKey;
      if (newData.bhAltLocationData.currentValue.bhAltLocationKey != 0) {
        this.fetchArchiveDetail();
      }
    }
  }
  fetchArchiveDetail() {
    this.service
      .getArchiveDetailByBhAltLocationKey(
        this.bhAltLocationData.bhAltLocationKey
      )
      .then((response) => {
        this.archiveDetails = new ArchiveDetailModel(response);
        if (response.quarterCode.length > 0) {
          let quarts = [];
          quarts = response.quarterCode.split(',');
          this.archiveDetails.quart1 = quarts[0];
          this.archiveDetails.quart2 = quarts[1];
          this.archiveDetails.quart3 = quarts[2];
          this.archiveDetails.quart4 = quarts[3];
        }

        this.documentData.fileStorePathCodeKey = this.archiveDetails.fileStorePathCodeKey;
        this.documentData.subfolderPathText = this.archiveDetails.subfolderPathText;
        this.documentData.sourceFileName = this.archiveDetails.sourceFileName;
        this.documentData.sourceDocumentHyperlinkText = this.archiveDetails.sourceDocumentHyperlinkText;
      });
  }
  validateDate(date) {
    this.DateInvalidDateMsg = '';
    if (date.value != '' && !date.valid) {
      this.dateInvalidDateFlag = true;
    } else this.dateInvalidDateFlag = false;
  }
  setHyperLinkPath(response) {
    //pending need to ask
    this.archiveDetails.sourceDocumentHyperlinkText = response;
  }
  saveArchiveDetail() {
    this.archiveValidationMsg = '';
    this.formSubmitStatus = true;

    if (this.dateInvalidDateFlag) {
      this.DateInvalidDateMsg = this.appConstant.invalidDateMessage;
    }

    var trsLocationExists =
      this.archiveDetails.sourceLocationText != '' &&
      this.archiveDetails.townshipNbr != '' &&
      this.archiveDetails.townshipNorthSouthInd != '' &&
      this.archiveDetails.rangeNbr != '' &&
      this.archiveDetails.rangeEastWestInd != '' &&
      this.archiveDetails.sectionNbr != '';

    var geographicLocationExists =
      this.archiveDetails.latitudeDegreesNbr != '' &&
      this.archiveDetails.latitudeMinutesNbr != '' &&
      this.archiveDetails.latitudeSecondsNbr != '' &&
      this.archiveDetails.latitudeDirectionText != '' &&
      this.archiveDetails.longitudeDegreesNbr != '' &&
      this.archiveDetails.longitudeMinutesNbr != '' &&
      this.archiveDetails.longitudeSecondsNbr != '' &&
      this.archiveDetails.longitudeDirectionText != '' &&
      this.archiveDetails.fgsDatumCodeHorizKey != '' &&
      this.archiveDetails.documentedElevationNbr != '' &&
      this.archiveDetails.fgsDatumCodeVertKey != '';

    var alternateLocationExists =
      this.archiveDetails.altCoordSysCodeKey != '' &&
      this.archiveDetails.xCoordinateNbr != '' &&
      this.archiveDetails.yCoordinateNbr != '' &&
      this.archiveDetails.fgsDatumCodeKey != '';

    if (
      (!trsLocationExists && this.trsSelected) ||
      (!geographicLocationExists && this.geographicSelected) ||
      (!alternateLocationExists && this.alternateSelected) ||
      (!this.trsSelected && !this.geographicSelected && !this.alternateSelected)
    ) {
      this.archiveValidationMsg =
        'At least one location format is required: TRS Location, Geographic Coordinate, or Alternate Coordinate System.';
      return;
    }

    let data = this.archiveDetails.getDataForSave();

    if (this.archiveDetails.bhAltLocationKey) {
      data.bhAltLocationKey = this.archiveDetails.bhAltLocationKey;
      data.modifyUserName = localStorage.getItem('userID');
    } else {
      data.createUserName = localStorage.getItem('userID');
    }
    this.service.saveArchiveDetail(data).then((response) => {
      if (response.error) {
        this.toastrService.error(
          response.error.message,
          'Borehole Archive Well Information'
        );
      } else if (response.Status == 'Error') {
        this.toastrService.error(
          response.Value,
          'Borehole Archive Well Information'
        );
      } else if (response.Status == 'Success') {
        this.toastrService.success(
          response.Value,
          'Borehole Archive Well Information'
        );
        this.refreshSignal.emit();
        this.closeModal.nativeElement.click();
      }
      this.archiveDetails = new ArchiveDetailModel(null);
      this.trsSelected = false;
      this.geographicSelected = false;
      this.alternateSelected = false;
    });
  }
  getFileDocData(data) {
    this.archiveDetails.fileStorePathCodeKey = data.fileStorePathCodeKey;
    this.archiveDetails.subfolderPathText = data.subfolderPathText;
    this.archiveDetails.sourceFileName = data.sourceFileName;
  }
  resetDefaultValues(event) {
    this.formSubmitStatus = false;
    this.done = false;
    //	this.noticeModal.hide();
    this.closeModal.nativeElement.click();
    this.archiveValidationMsg = '';
    this.archiveDetails = new ArchiveDetailModel();
    this.trsSelected = false;
    this.geographicSelected = false;
    this.alternateSelected = false;
  }
  closee() {}
}
