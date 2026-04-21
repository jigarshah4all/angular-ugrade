import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Constants } from '../../../Constants/app.constants';
import { BoreholeInformationService } from '../borehole-information.service';
import { Location } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { BoreholeInformationModel } from '@components/BoreholeInformation/Model/borehole-information-model';
@Component({
    selector: 'app-verification-tab',
    templateUrl: './verification-tab.component.html',
    styles: [],
    standalone: false
})
export class VerificationTabComponent implements OnInit {
  //#region Properties
  @Input() wellInfo: any;
  @Input() inventoryWellData: any;
  @Output() refreshSignal = new EventEmitter();
  @Output() messageEvent = new EventEmitter();
  // public wellNumber = "";
  public page = Constants.initialPageNumber;
  public orderByItem = 'date';
  public orderBy = Constants.orderByDesc;
  public totalItems = '';
  public showModal = false;
  public totalPages = '';
  public deleteConfirmMessage = Constants.deleteConfirmMessage;

  public verificationTabDataList: any = [];
  public tempIndex: any;
  public verificationData: any;

  public appConstant = new Constants();
  public data: BoreholeInformationModel;
  role = localStorage.getItem('role');
  canAdd = this.role && ['DATA ENTRY'].indexOf(this.role.toUpperCase()) < 0;

  //End Region
  constructor(
    public location: Location,
    public toastrService: ToastrService,
    public service: BoreholeInformationService
  ) {}

  ngOnInit() {
    this.data = new BoreholeInformationModel();
    if (this.wellInfo.key != '' && this.wellInfo.key) {
      this.fetchVerificationTabList();
    }
  }

  parseInt(param) {
    parseInt(param);
  }

  refreshFullData() {
    this.refreshSignal.emit(null);
  }

  fetchVerificationTabList() {
    this.service
      .getVerificationTabDetailsList(
        this.wellInfo.screenName,
        this.wellInfo.key,
        this.page,
        this.orderBy,
        this.orderByItem,
        this.appConstant.minRecordsPerPage
      )
      .then((response) => {
        this.verificationTabDataList = response.contents;
        this.totalItems = response.totalItems;
        this.totalPages = response.totalPages;
      });
  }
  checkStatus(index?) {
    //this.showModal = true;
    if (index >= 0) {
      this.verificationData = {
        verificationId: this.verificationTabDataList[index].verificationId,
        boreholeNbr: this.wellInfo.boreholeNbr,
      };
    } else {
      this.verificationData = {
        verificationId: 0,
        verifiedBhIndexKey:
          this.wellInfo.screenName == 'InventoryWell'
            ? this.wellInfo.key
            : null,
        verifiedBhQueueKey:
          this.wellInfo.screenName == 'AdditionalWell'
            ? this.wellInfo.key
            : null,
        boreholeNbr: this.wellInfo.boreholeNbr,
        locationTabData: this.inventoryWellData.locationTab,
      };
    }
  }
  confirmDeleteModal(index) {
    this.tempIndex = index;
  }

  deleteVerificationHistoryRecord() {
    let verificationId = this.verificationTabDataList[this.tempIndex]
      .verificationId;
    this.service.deleteVerificationDetails(verificationId).then((response) => {
      if (response.error) {
        this.toastrService.error(
          response.error.message,
          'Borehole Verification Tab'
        );
      } else if (response.Status == 'Error') {
        this.toastrService.error(response.Value, 'Borehole Verification Tab');
      } else if (response.Status == 'Success') {
        this.toastrService.success(response.Value, 'Borehole Verification Tab');
        this.fetchVerificationTabList();
      }
    });
  }
  update() {
    this.messageEvent.emit(this.inventoryWellData);
    // this.service
    //   .updateInventoryWellDetails(
    //     this.data.getDataForSave(
    //       this.inventoryWellData,
    //       this.wellInfo.screenName
    //     ),
    //     this.wellInfo.screenName
    //   )
    //   .then((response) => {
    //     if (response.error) {
    //       this.toastrService.error(
    //         response.error.message,
    //         'Borehole Verification Tab'
    //       );
    //     } else if (response.Status == 'Error') {
    //       this.toastrService.error(response.Value, 'Borehole Verification Tab');
    //     } else if (response.Status == 'Success') {
    //       this.toastrService.success(
    //         response.Value,
    //         'Borehole Verification Tab'
    //       );
    //     }
    //   });
  }
}
