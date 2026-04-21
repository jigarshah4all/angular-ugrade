import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { DropdownOptionConfig } from '@components/Common/dropdown/dropdown';
import { MyDatePickerModule } from 'mydatepicker';
import { Router, ActivatedRoute, ActivationStart } from '@angular/router';
import { Constants } from '../../../Constants/app.constants';
import { BoreholeInformationService } from '../borehole-information.service';
import { ToastrService } from 'ngx-toastr';
import { Location } from '@angular/common';
import { BoreholeInformationModel } from '@components/BoreholeInformation/Model/borehole-information-model';
@Component({
    selector: 'app-archive-tab',
    templateUrl: './archive-tab.component.html',
    styles: [],
    standalone: false
})
export class ArchiveTabComponent implements OnInit {
  //#region Properties
  // public dateFormat = Constants.globalDateFormatText;
  @Input() wellInfo: any;
  @Input() inventoryWellData: any;
  @Output() messageEvent = new EventEmitter();
  public data: BoreholeInformationModel;
  public deleteConfirmMessage = Constants.deleteConfirmMessage;
  public page = Constants.initialPageNumber;
  public archiveBoreholeDetailsList: any = [];
  public appConstant = new Constants();

  public showModal = false;
  public wellNumber = '';
  public orderByItem = 'source';
  public orderBy = 'asc';
  public totalItems = '';
  public totalPages = '';
  public bhAltLocationData: any;
  public bhAltLocationKey: any;
  public tempIndex;

  //EndRegion
  constructor(
    public location: Location,
    public toastrService: ToastrService,
    public activatedRoute: ActivatedRoute,
    public service: BoreholeInformationService
  ) {}

  ngOnInit() {
    this.data = new BoreholeInformationModel();

    // this.activatedRoute.params.subscribe(param => this.wellNumber = param.id);
    if (this.wellInfo.key != '' && this.wellInfo.key) {
      //  if (this.wellNumber != "") {
      this.fetchArchiveDetailsList();
    }
  }

  parseInt(param) {
    return parseInt(param);
  }

  ngOnChanges(change) {
    if (
      change.inventoryWellData.currentValue &&
      change.inventoryWellData.currentValue.generalTab.bhTypeCodeKey
    ) {
      this.fetchArchiveDetailsList();
    }
  }

  checkStatus(index?) {
    this.showModal = true;

    if (index >= 0) {
      this.bhAltLocationData = {
        bhAltLocationKey: this.archiveBoreholeDetailsList[index]
          .bhAltLocationKey,
      };
    } else {
      this.bhAltLocationData = {
        bhAltLocationKey: 0,
        verifiedBhIndexKey:
          this.wellInfo.screenName == 'InventoryWell'
            ? this.wellInfo.key
            : null,
        verifiedBhQueueKey:
          this.wellInfo.screenName == 'AdditionalWell'
            ? this.wellInfo.key
            : null,
      };
    }
  }

  fetchArchiveDetailsList() {
    this.service
      .getArchiveDetailsList(
        this.wellInfo.screenName,
        this.wellInfo.key,
        this.page,
        this.orderBy,
        this.orderByItem,
        this.appConstant.minRecordsPerPage
      )
      .then((response) => {
        this.archiveBoreholeDetailsList = response.contents;
        this.totalItems = response.totalItems;
        this.totalPages = response.totalPages;
      });
  }
  confirmDeleteModal(index) {
    this.tempIndex = index;
  }
  deleteArchiveDetail() {
    let bhAltLocationKey = this.archiveBoreholeDetailsList[this.tempIndex]
      .bhAltLocationKey;
    this.service.deleteArchiveDetails(bhAltLocationKey).then((response) => {
      if (response.error) {
        this.toastrService.error(
          response.error.message,
          'Borehole Archive Tab'
        );
      } else if (response.Status == 'Error') {
        this.toastrService.error(response.Value, 'Borehole Archive Tab');
      } else if (response.Status == 'Success') {
        this.toastrService.success(response.Value, 'Borehole Archive Tab');
        this.fetchArchiveDetailsList();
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
    //   .then(response => {
    //     if (response.error) {
    //       this.toastrService.error(
    //         response.error.message,
    //         "Borehole Archive Tab"
    //       );
    //     } else if (response.Status == "Error") {
    //       this.toastrService.error(response.Value, "Borehole Archive Tab");
    //     } else if (response.Status == "Success") {
    //       this.toastrService.success(response.Value, "Borehole Archive Tab");
    //     }
    //   });
  }
}
