import {
  Component,
  OnInit,
  Input,
  Output,
  OnDestroy,
  EventEmitter,
} from '@angular/core';
import { BoreholeInformationService } from '@components/BoreholeInformation/borehole-information.service';
import { Constants } from '@constant/app.constants';
import { Location } from '@angular/common';
import { BoreholeInformationModel } from '../Model/borehole-information-model';
import { ToastrService } from 'ngx-toastr';

@Component({
    selector: 'app-logs-tab',
    templateUrl: './logs-tab.component.html',
    styles: [],
    standalone: false
})
export class LogsTabComponent implements OnInit {
  //#Region properties

  @Input() inventoryWellData: BoreholeInformationModel;
  @Input() wellInfo: any;
  @Input() loadInViewOrEdit: any;
  @Output() messageEvent = new EventEmitter();
  public gplInfo: any = {};
  public page = Constants.initialPageNumber;
  public orderByItem = 'gplNbr';
  public orderBy = Constants.orderByAsc;
  public totalItems = 0;
  public showModal = false;
  public tempIndex;
  public formSubmitStatus = false;
  public appConstant = new Constants();
  public geoPhysicalLogsList = [];
  public data: BoreholeInformationModel;
  public logsDetailData: any;
  public geophysicalLogIndexKey;
  updateKey;
  GpId;

  //End Region
  constructor(
    public location: Location,
    public toastrService: ToastrService,
    public service: BoreholeInformationService
  ) {}

  ngOnInit() {
    this.data = new BoreholeInformationModel();
    if (this.wellInfo.key != '' && this.wellInfo.key) {
      this.fetchLogsGridData();
    }
    this.service.listenDocumentSaveChange().subscribe(() => {
      this.fetchLogsGridData();
    });
  }
  ngOnChanges(change) {
    if (
      change &&
      change.inventoryWellData &&
      change.inventoryWellData.currentValue
    ) {
      this.gplInfo.altWelltext = this.inventoryWellData.generalTab.alternateDesignationText;
      this.gplInfo.wellNo = this.inventoryWellData.boreholeNbr;
      this.gplInfo.verifiedBhIndexKey =
        this.wellInfo.screenName == 'InventoryWell' ? this.wellInfo.key : 0;
      this.gplInfo.verifiedBhQueueKey =
        this.wellInfo.screenName == 'AdditionalWell' ? this.wellInfo.key : 0;
      this.gplInfo.stgBhQueueKey =
        this.wellInfo.screenName == 'documentProcessing'
          ? this.wellInfo.key
          : 0;
      this.service.screenName = this.wellInfo.screenName;
      this.service.wellNumber = this.wellInfo.key;
    }
    if (
      !change.inventoryWellData.previousValue &&
      change.inventoryWellData.currentValue
    ) {
      this.inventoryWellData = JSON.parse(
        JSON.stringify(this.inventoryWellData)
      );
    }
  }

  getDrillCompanyDetail(drillCompanyData) {
    // if (drillCompanyData.drillingTab.staticWaterLevelUnits == 'bls') {
    //   this.selectedStaticWaterLevelUnit = 1;
    // } else if (drillCompanyData.drillingTab.staticWaterLevelUnits == 'als') {
    //   this.selectedStaticWaterLevelUnit = 2;
    // } else if (drillCompanyData.drillingTab.staticWaterLevelUnits == 'btoc') {
    //   this.selectedStaticWaterLevelUnit = 3;
    // }
  }
  receiveMessage($event) {
    this.fetchLogsGridData();
  }
  fetchLogsGridData() {
    this.service.screenName = this.wellInfo.screenName;
    this.service
      .getGeophysicalLogsTabs(
        this.wellInfo.screenName,
        this.wellInfo.key,
        this.page,
        this.orderByItem,
        this.orderBy,
        this.appConstant.minRecordsPerPage
      )
      .then((response) => {
        this.geoPhysicalLogsList = response.contents;
        this.service.logTabDocumentList = response.contents;

        this.totalItems = response.totalItems;
      });
  }

  checkStatus(index?) {
    this.showModal = true;
    if (index >= 0) {
      this.GpId = this.geoPhysicalLogsList[index].gplNbr;
      this.geophysicalLogIndexKey = this.geoPhysicalLogsList[
        index
      ].geophysicalLogIndexKey;
      this.updateKey = this.geoPhysicalLogsList[index].geophysicalDocumentKey;
      this.logsDetailData = {
        geophysicalDocumentKey: this.geoPhysicalLogsList[index]
          .geophysicalDocumentKey,
        verifiedBhIndexKey:
          this.wellInfo.screenName == 'InventoryWell'
            ? this.wellInfo.key
            : null,
        verifiedBhQueueKey:
          this.wellInfo.screenName == 'AdditionalWell'
            ? this.wellInfo.key
            : null,
        stgBhQueueKey:
          this.wellInfo.screenName == 'documentProcessing'
            ? this.wellInfo.key
            : null,
      };
    } else {
      this.logsDetailData = {
        geophysicalDocumentKey: 0,
        verifiedBhIndexKey:
          this.wellInfo.screenName == 'InventoryWell' ? this.wellInfo.key : 0,
        verifiedBhQueueKey:
          this.wellInfo.screenName == 'AdditionalWell' ? this.wellInfo.key : 0,
        stgBhQueueKey:
          this.wellInfo.screenName == 'documentProcessing'
            ? this.wellInfo.key
            : 0,
      };
    }
    //this.openModal.click();
  }
  updateLogsTab() {
    this.formSubmitStatus = true;
    this.messageEvent.emit(this.inventoryWellData);
    // if (this.wellInfo.screenName == 'documentProcessing') {
    // } else {
    //   this.service
    //     .updateInventoryWellDetails(
    //       this.data.getDataForSave(
    //         this.inventoryWellData,
    //         this.wellInfo.screenName
    //       ),
    //       this.wellInfo.screenName
    //     )
    //     .then(
    //       (response) => {
    //         this.toastrService.success(
    //           response.Message,
    //           this.appConstant.DataSaveSucessMsg
    //         );
    //       },
    //       (error) => {
    //         this.toastrService.error(this.appConstant.DataSaveFailureMsg);
    //       }
    //     );
    // }
  }
  confirmDeleteModal(index) {
    this.tempIndex = index;
  }

  deleteLogsRecord() {
    let geophysicalDocumentKey = this.geoPhysicalLogsList[this.tempIndex]
      .geophysicalDocumentKey;
    this.service.deleteLogRecordDetail(geophysicalDocumentKey).then(
      (response) => {
        if (response) {
          this.toastrService.success(this.appConstant.DataDeletedSucessMsg);
          this.fetchLogsGridData();
        }
      },
      (error) => {
        this.toastrService.error(this.appConstant.DataDeleteFailureMsg);
      }
    );
  }
  //ngOnDestroy() {
  //  this.service.unSubscribeProperty();
  //}
}
