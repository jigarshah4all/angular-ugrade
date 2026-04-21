import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Router, ActivatedRoute, ActivationStart } from '@angular/router';
import { Constants } from '../../../Constants/app.constants';
import { BoreholeInformationService } from '../borehole-information.service';
import { ToastrService } from 'ngx-toastr';
import { Location } from '@angular/common';
import { BoreholeInformationModel } from '@components/BoreholeInformation/Model/borehole-information-model';

@Component({
    selector: 'app-conflicts-tab',
    templateUrl: './conflicts-tab.component.html',
    styles: [],
    standalone: false
})
export class ConflictsTabComponent implements OnInit {
  //#Region Properties
  @Input() wellInfo: any;
  @Input() inventoryWellData: any;
  public showModal = false;
  @Output() messageEvent = new EventEmitter();
  public totalItems = '';
  public totalPages = '';
  public orderByItem = 'type';
  public page = Constants.initialPageNumber;
  public orderBy = Constants.orderByAsc;
  public data: BoreholeInformationModel;
  public deleteMessage = Constants.deleteConfirmMessage;

  public conflictTabDataList: any = [];
  public tempIndex: any;
  public InventoryQaData: any;
  public appConstant = new Constants();
  //End Region
  constructor(
    public location: Location,
    public toastrService: ToastrService,
    public activatedRoute: ActivatedRoute,
    public service: BoreholeInformationService
  ) {}

  ngOnInit() {
    this.data = new BoreholeInformationModel();
    if (this.wellInfo.key != '' && this.wellInfo.key) {
      this.fetchConflictTabList();
    }
  }

  parseInt(param) {
    return parseInt(param);
  }
  fetchConflictTabList() {
    this.service
      .getConflictTabDetailsList(
        this.wellInfo.screenName,
        this.wellInfo.key,
        this.page,
        this.orderBy,
        this.orderByItem,
        this.appConstant.minRecordsPerPage
      )
      .then((response) => {
        this.conflictTabDataList = response.contents;
        this.totalItems = response.totalItems;
        this.totalPages = response.totalPages;
      });
  }
  checkStatus(index?) {
    //this.showModal = true;
    if (index >= 0) {
      this.InventoryQaData = {
        inventoryQaKey: this.conflictTabDataList[index].inventoryQaKey,
        boreholeNbr: this.wellInfo.boreholeNbr,
      };
    } else {
      this.InventoryQaData = {
        inventoryQaKey: 0,
        verifiedBhIndexKey:
          this.wellInfo.screenName == 'InventoryWell'
            ? this.wellInfo.key
            : null,
        verifiedBhQueueKey:
          this.wellInfo.screenName == 'AdditionalWell'
            ? this.wellInfo.key
            : null,
        boreholeNbr: this.wellInfo.boreholeNbr,
      };
    }
  }
  confirmDeleteModal(index) {
    this.tempIndex = index;
  }
  deleteConflictDetails() {
    let inventoryQaKey = this.conflictTabDataList[this.tempIndex]
      .inventoryQaKey;
    this.service.deleteConflictDetails(inventoryQaKey).then((response) => {
      if (response.error) {
        this.toastrService.error(
          response.error.message,
          'Borehole Conflict Tab'
        );
      } else if (response.Status == 'Error') {
        this.toastrService.error(response.Value, 'Borehole Conflict Tab');
      } else if (response.Status == 'Success') {
        this.toastrService.success(response.Value, 'Borehole Conflict Tab');
        this.fetchConflictTabList();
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
