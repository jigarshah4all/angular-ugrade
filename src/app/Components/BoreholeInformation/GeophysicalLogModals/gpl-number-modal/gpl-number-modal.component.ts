import {
  Component,
  OnInit,
  ViewChild,
  ElementRef,
  Input,
  Output,
  EventEmitter,
} from '@angular/core';
import { BoreholeInformationService } from '@components/BoreholeInformation/borehole-information.service';
import { GeophysicalDocumentModel } from '../geophysical-document-modal/geophysical-document-model';
import { UniqueIdTransferService } from '@app/Services/unique-id-transfer.service';
import { Util } from '@util/app.util';
@Component({
    selector: 'app-gpl-number-modal',
    templateUrl: './gpl-number-modal.component.html',
    styles: [],
    standalone: false
})
export class GplNumberModalComponent implements OnInit {
  //#  Region properties

  @ViewChild('closeModal', { static: false }) closeModal: ElementRef;
  @ViewChild('openModal', { static: false }) openModal: ElementRef;
  @ViewChild('openDocModal', { static: false }) openDocModal: ElementRef;
  @Input() public gplInfo: any;
  @Input() public logsDetailData: any;
  @Input() wellInfo;
  @Input() wellInfo2;
  @Input() wellLog;
  @Output() messageEvent = new EventEmitter();
  @Output() valueChange = new EventEmitter();
  public geoPhysicalData = '';
  @Output() refreshSignal = new EventEmitter();
  public modalTarget: any; // reassignmentModal || geophysicalDocumentModal||newGplNumberModal;
  public gplNumber = '';
  docAccessionKeyData = -1;
  public designation = '';
  public flag = false;
  public designaion: string;
  public isShowHideYesOrNo: boolean = true;
  public message: string;
  public agencyName = '';
  showgplmsg: boolean = false;
  showgplmsgerror: boolean = false;
  gplNo: string = '';
  addoperation;
  GpId;
  //End Region
  constructor(
    public service: BoreholeInformationService,
    public IDService: UniqueIdTransferService
  ) {}

  ngOnInit() {
    this.service.listenDocumentSaveChange().subscribe(() => {
      this.closeModal.nativeElement.click();
    });
  }

  ngDoCheck() {
    if (this.modalTarget && this.flag) {
      //this.openModal.nativeElement.click();
      this.flag = false;
      // this.modalTarget = undefined;
    }
  }

  chkGplNumber() {
    this.showgplmsgerror = false;
    this.message = '';
    if (!this.gplNumber) {
      this.showgplmsgerror = true;
      this.message = 'Enter GPL Number';
      return;
    }
    if (this.gplInfo) {
      let wellNo;
      let alternateWellNo;

      if (this.gplInfo.verifiedBhIndexKey !== 0) {
        wellNo = this.gplInfo.verifiedBhIndexKey;
        alternateWellNo = '';
      } else {
        wellNo = '';
        alternateWellNo = this.gplInfo.verifiedBhQueueKey;
      }
      this.service
        .getRecordExistForGplNumberWellNumberAdditionalDesignation(
          this.gplNumber,
          wellNo,
          alternateWellNo
        )
        .then((response) => {
          if (!response['result']) {
            this.showgplmsgerror = true;
            this.message = 'Not a valid GPL Number';
            return;
          }
          this.flag = true;
          let key;
          this.service.gplNo = this.gplNumber;
          this.service.editLogDocObj[
            'details'
          ] = new GeophysicalDocumentModel();
          this.service.editLogDocObj['details'].gplNumber = this.gplNumber;
          this.service.editLogDocObj['details'].geophysicalLogIndexeKey =
            response['result'].geophysicalLogIndexKey;
          this.addoperation = response['result'].geophysicalLogIndexKey;
          this.agencyName = response['result'].agencyName;
          this.GpId = this.gplNumber;
          this.closeGPLModal();
          this.openDocModal.nativeElement.click();
        });
    }
  }
  receiveMessage($event) {
    this.messageEvent.emit();
  }
  displayCounter($event) {
    this.valueChange.emit();
  }

  closeGPLModal() {
    this.showgplmsgerror = false;
    this.closeModal.nativeElement.click();
    this.gplNumber = '';
  }

  getGPLNumberDetail(): void {
    if (this.logsDetailData && this.wellInfo) {
      if (this.wellInfo.locationTab.countryCodeKey == 'USA') {
        if (
          !this.wellInfo.locationTab.apiStateCodeKey ||
          this.wellInfo.locationTab.apiStateCodeKey == '' ||
          !this.wellInfo.locationTab.apiCountyCodeKey ||
          this.wellInfo.locationTab.apiCountyCodeKey == ''
        ) {
          alert(
            'Please select a state and county in the location tab before adding the new gpl number'
          );
          return;
        }
      }
      if (!Util.getFalseIfNot(this.wellInfo.locationTab.countryCodeKey)) {
        alert(
          'Please select a state and county in the location tab before adding the new gpl number'
        );
        return;
      }
      this.service
        .getGplNumber(
          this.logsDetailData,
          this.wellInfo.locationTab.countryCodeKey,
          this.wellInfo.locationTab.apiStateCodeKey,
          this.wellInfo.locationTab.apiCountyCodeKey
        )
        .then((response) => {
          if (response) {
            this.service.gplNo = response.newGplNumber;
            this.service.editLogDocObj[
              'details'
            ] = new GeophysicalDocumentModel();
            this.service.editLogDocObj['details'].gplNumber =
              response.newGplNumber;
            this.agencyName = '';
            this.GpId = response.newGplNumber;
            this.closeGPLModal();
            this.openDocModal.nativeElement.click();
          }
        });
    } else {
      if (this.wellLog.countryKey == 'USA') {
        if (
          !this.wellLog.apiStateKey ||
          this.wellLog.apiStateKey == '' ||
          !this.wellLog.apiCountyKey ||
          this.wellLog.apiCountyKey == ''
        ) {
          alert(
            'Please select a state and county in the location tab before adding the new gpl number'
          );
          return;
        }
      }
      if (!Util.getFalseIfNot(this.wellLog.countryKey)) {
        alert(
          'Please select a state and county in the location tab before adding the new gpl number'
        );
        return;
      }
      this.service
        .getGplNumber(
          this.logsDetailData,
          this.wellLog.countryKey,
          this.wellLog.apiStateKey,
          this.wellLog.apiCountyKey
        )
        .then((response) => {
          if (response) {
            this.service.gplNo = response.newGplNumber;
            this.service.editLogDocObj[
              'details'
            ] = new GeophysicalDocumentModel();
            this.service.editLogDocObj['details'].gplNumber =
              response.newGplNumber;
            this.agencyName = '';
            this.GpId = response.newGplNumber;
            this.closeGPLModal();
            this.openDocModal.nativeElement.click();
          }
        });
    }
  }
}
