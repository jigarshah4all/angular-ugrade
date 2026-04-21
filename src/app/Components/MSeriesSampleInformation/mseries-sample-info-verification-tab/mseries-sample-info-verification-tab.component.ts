import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Constants } from '../../../Constants/app.constants';
import { Location } from '@angular/common';
import { MseriesSampleInformationService } from '../mseries-sample-information.service';
import { MseriesSampleInfoVerificationModal } from '../mseries-sample-info-verification-modal/mseries-sample-info-verification-modal';
import { ToastrService } from 'ngx-toastr';

@Component({
    selector: 'app-mseries-sample-info-verification-tab',
    templateUrl: './mseries-sample-info-verification-tab.component.html',
    styles: [],
    standalone: false
})
export class MseriesSampleInfoVerificationTabComponent implements OnInit {
  @Input() wellInfo: any;
  @Input() loadInViewOrEdit: any;
  @Output() refreshData = new EventEmitter();
  @Output() messageEvent = new EventEmitter();
  public showModal = false;
  public page = Constants.initialPageNumber;
  public orderByItem = 'date';
  public orderBy = Constants.orderByDesc;
  public totalItems = '';
  public totalPages = '';
  public fetchVerificationData: boolean = false;
  public verificationTabDataList: any = [];
  public tempIndex: any;
  public InventoryQaData: any;
  public appConstant = new Constants();
  public verificationData: any;
  public msVerificationId: any;
  public isNewWell;
  role = localStorage.getItem('role');
  canAdd = this.role && ['DATA ENTRY'].indexOf(this.role.toUpperCase()) < 0;
  constructor(
    public location: Location,
    public service: MseriesSampleInformationService,
    public toastrService: ToastrService
  ) {}

  ngOnInit() {
    this.verificationData = new MseriesSampleInfoVerificationModal();
    if (this.wellInfo.key != '' && this.wellInfo.key) {
      this.fetchVerificationTabList();
    }
    if (window.location.href.includes('vhIndex')) {
      this.isNewWell = false;
    } else {
      if (window.location.href.indexOf('stgIndex') == -1) {
        this.isNewWell = true;
      } else {
        this.isNewWell = false;
      }
    }
  }

  parseInt(param) {
    return parseInt(param);
  }

  refreshMainData() {
    this.refreshData.emit();
  }
  updateVerificationTab() {
    this.service.tabIndex = 5;
    this.service.inventoryWellData.locationTab.validateLocation = false;
    this.messageEvent.emit();
  }
  fetchVerificationTabList() {
    this.service
      .getVerificationTabDetailsList(
        'InventoryWell',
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

  checkStatus(id?) {
    this.service.msVerificationId = id;
  }
  addNewVerify() {
    if (this.fetchVerificationData) this.fetchVerificationData = false;
    else this.fetchVerificationData = true;
  }
  deleteVerification(id: any) {
    this.msVerificationId = id;
  }

  displayVerificationList(count) {
    this.fetchVerificationTabList();
  }

  delelteVerification() {
    this.service
      .deleteVerificationDetails(this.msVerificationId)
      .then((response) => {
        this.toastrService.success(this.appConstant.DataDeletedSucessMsg);
        this.fetchVerificationTabList();
      });
  }
}
