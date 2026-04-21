import {
  Component,
  OnInit,
  Input,
  ViewChild,
  EventEmitter,
  Output,
} from '@angular/core';
import { MyDatePickerModule } from 'mydatepicker';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Constants } from '@constant/app.constants';
import { BoreholeInformationService } from '@components/BoreholeInformation/borehole-information.service';
import { Location } from '@angular/common';
import { BoreholeInformationModel } from '@components/BoreholeInformation/Model/borehole-information-model';
//import { debug } from 'util';

@Component({
    selector: 'app-drilling-tab',
    templateUrl: './drilling-tab.component.html',
    styles: [],
    standalone: false
})
export class DrillingTabComponent implements OnInit {
  //# Region Properties
  @Input() inventoryWellData: any;
  @Input() wellInfo: any;
  @Output() messageEvent = new EventEmitter();
  @ViewChild('stickUpHeightInFeetNbr', { static: false }) stickUpHeightInFeetNbr: any;
  @ViewChild('staticWaterLevelFeetNbr', { static: false }) staticWaterLevelFeetNbr: any;
  @ViewChild('wellYieldCnt', { static: false }) wellYieldCnt: any;
  public appConstant = new Constants();
  public data: BoreholeInformationModel;
  public DatePickerOptions: MyDatePickerModule = this.appConstant
    .GobalDatePickerConfig;
  public page = Constants.initialPageNumber;
  public orderByItem = 'activityType';
  public orderBy = Constants.orderByAsc;
  public totalItems = '';
  public totalPages = '';
  public StickUpReferenceConfig = {
    ...this.appConstant.StickUpReferenceConfig,
  };
  public WalStickUpReferenceConfig = {
    ...this.appConstant.WalStickUpReferenceConfig,
  };
  public wellNumber = '';
  public showModal = false;
  public drillDetailKey = 0;
  public selectedDrillCompany = '';
  public selectedheadQuarter = '';
  public formSubmitStatus = false;

  public tempIndex;
  public DrillDetailData: any;
  public drillActivityDetailsList: any = [];
  public completedDateInvalidDateMsg = '';
  public completedDateInvalidDateFlag = false;

  public ddStaticWaterLeval: any = [];
  public StaticWaterLeval: any;

  public selectedStaticWaterLevelUnit: any;
  //End  Region

  public wellTypeKey: any;
  public screenName: any;

  public staticWaterLevelUnitsOptions: any = [
    { id: 0, displayName: 'Please Select', value: null },
    { id: 1, displayName: 'Below Land Surface', value: 'bls' },
    { id: 2, displayName: 'Above Land Surface', value: 'als' },
    { id: 3, displayName: 'Below Top of Casing', value: 'btoc' },
  ];

  constructor(
    public location: Location,
    public toastrService: ToastrService,
    public activatedRoute: ActivatedRoute,
    public service: BoreholeInformationService
  ) {}

  ngOnInit() {
    this.activatedRoute.params.subscribe((param) => {
      this.wellTypeKey = param.id;
      this.screenName = param.name;
    });
    this.data = new BoreholeInformationModel();
    this.selectedStaticWaterLevelUnit = 0;
    if (this.wellInfo.key != '' && this.wellInfo.key) {
      this.fetchDrillActivityDetailsList();
    }

    this.service
      .getInventoryWellDetail(this.screenName, this.wellTypeKey)
      .then((response) => {
        if (response) {
          if (response['staticWaterLevelUnits'] == 'bls') {
            this.selectedStaticWaterLevelUnit = 1;
          } else if (response['staticWaterLevelUnits'] == 'als') {
            this.selectedStaticWaterLevelUnit = 2;
          } else if (response['staticWaterLevelUnits'] == 'btoc') {
            this.selectedStaticWaterLevelUnit = 3;
          }
        }
      });

    this.bindStaticWaterLevel();
    this.StaticWaterLeval = '';
  }
  getDrillCompanyDetail(drillCompanyData) {
    if (drillCompanyData) {
      this.inventoryWellData.drillingTab.drillCompanyCode =
        drillCompanyData.companyName;
      this.inventoryWellData.drillingTab.headQuarters =
        drillCompanyData.headQuarterCityName;
      this.inventoryWellData.drillingTab.drillCompanyCodeKey =
        drillCompanyData.drillCompanyKey;

      if (
        this.inventoryWellData.drillingTab.staticWaterLevelUnits &&
        this.inventoryWellData.drillingTab.staticWaterLevelUnits == 'bls'
      ) {
        this.selectedStaticWaterLevelUnit = 1;
      } else if (
        this.inventoryWellData.drillingTab.staticWaterLevelUnits &&
        this.inventoryWellData.drillingTab.staticWaterLevelUnits == 'als'
      ) {
        this.selectedStaticWaterLevelUnit = 2;
      } else if (
        this.inventoryWellData.drillingTab.staticWaterLevelUnits &&
        this.inventoryWellData.drillingTab.staticWaterLevelUnits == 'btoc'
      ) {
        this.selectedStaticWaterLevelUnit = 3;
      }
    } else {
      this.inventoryWellData.drillingTab.drillCompanyCode = '';
      this.inventoryWellData.drillingTab.headQuarters = '';
      this.inventoryWellData.drillingTab.drillCompanyCodeKey = '';
    }
  }
  ngOnChanges(change) {
    if (
      !change.inventoryWellData.previousValue &&
      change.inventoryWellData.currentValue
    ) {
      this.inventoryWellData = JSON.parse(
        JSON.stringify(this.inventoryWellData)
      );
    }
    // if (!change.inventoryWellData.previousValue && change.inventoryWellData.currentValue) {
    // 	this.inventoryWellData = JSON.parse(JSON.stringify(this.inventoryWellData));
    // }
  }

  handleSelectStaticWaterLevelUnits() {
    this.inventoryWellData.drillingTab.staticWaterLevelUnits = this.staticWaterLevelUnitsOptions[
      this.selectedStaticWaterLevelUnit
    ].value;
  }

  getDefaultDrillingInformation(fgsDrillOpsInd) {
    if (fgsDrillOpsInd == true) {
      //API CALL
      // this.service
      //   .getDefalutDrillCompanyInfoByDrillCompanyKey('398')
      //   .then((response) => {
      //     this.inventoryWellData.drillingTab.drillCompanyCode =
      //       response.companyName;
      //     this.inventoryWellData.drillingTab.headQuarters =
      //       response.headQuarters;
      //     this.inventoryWellData.drillingTab.drillCompanyCodeKey =
      //       response.drillCompanyKey;
      //   });

      this.inventoryWellData.drillingTab.drillCompanyCodeKey = '398';
      this.inventoryWellData.drillingTab.drillCompanyCode =
        'FLORIDA GEOLOGICAL SURVEY';
      this.inventoryWellData.drillingTab.headQuarters = 'Tallahassee';
    } else {
      this.inventoryWellData.drillingTab.drillCompanyCode = '';
      this.inventoryWellData.drillingTab.headQuarters = '';
      this.inventoryWellData.drillingTab.drillCompanyCodeKey = '';
    }
  }
  fetchDrillActivityDetailsList() {
    this.service
      .getDrillActivityDetailsList(
        this.wellInfo.screenName,
        this.wellInfo.key,
        this.page,
        this.orderBy,
        this.orderByItem,
        this.appConstant.minRecordsPerPage
      )
      .then((response) => {
        this.drillActivityDetailsList = response.contents;
        this.totalItems = response.totalItems;
        this.totalPages = response.totalPages;
      });
  }
  getCompletionYear(completionDate) {
    this.inventoryWellData.drillingTab.drillYearNbr =
      completionDate.date.year > 0 ? completionDate.date.year : '';
  }
  validateOnCompletedDate(date) {
    this.completedDateInvalidDateMsg = '';
    if (date.value != '' && !date.valid) {
      this.completedDateInvalidDateFlag = true;
    } else this.completedDateInvalidDateFlag = false;
  }
  checkStatus(index?) {
    this.showModal = true;

    if (index >= 0) {
      this.DrillDetailData = {
        drillDetailKey: this.drillActivityDetailsList[index].drillDetailKey,
        verifiedBhIndexKey:
          this.wellInfo.screenName == 'InventoryWell'
            ? this.wellInfo.key
            : null,
        verifiedBhQueueKey:
          this.wellInfo.screenName == 'AdditionalWell'
            ? this.wellInfo.key
            : null,
        fgsDrillOpsInd: this.inventoryWellData
          ? this.inventoryWellData.drillingTab.fgsDrillOpsInd
            ? true
            : false
          : false,
        isDrilledFgsSelected: this.inventoryWellData.drillingTab.fgsDrillOpsInd,
      };
    } else {
      this.DrillDetailData = {
        drillDetailKey: 0,
        verifiedBhIndexKey:
          this.wellInfo.screenName == 'InventoryWell'
            ? this.wellInfo.key
            : null,
        verifiedBhQueueKey:
          this.wellInfo.screenName == 'AdditionalWell'
            ? this.wellInfo.key
            : null,
        fgsDrillOpsInd: this.inventoryWellData
          ? this.inventoryWellData.drillingTab.fgsDrillOpsInd
            ? true
            : false
          : false,
        isDrilledFgsSelected: this.inventoryWellData.drillingTab.fgsDrillOpsInd,
      };
    }
  }
  confirmDeleteModal(index) {
    this.tempIndex = index;
  }

  deleteActivityTypeDepth() {
    let drillDetailKey = this.drillActivityDetailsList[this.tempIndex]
      .drillDetailKey;
    this.service.deleteDrillActivityDepth(drillDetailKey).then((response) => {
      if (response.error) {
        this.toastrService.error(
          response.error.message,
          'Borehole Drilling Tab'
        );
      } else if (response.Status == 'Error') {
        this.toastrService.error(response.Value, 'Borehole Drilling Tab');
      } else if (response.Status == 'Success') {
        this.toastrService.success(response.Value, 'Borehole Drilling Tab');
        this.fetchDrillActivityDetailsList();
      }
    });
  }
  updateDrillingTab() {
    this.formSubmitStatus = true;

    this.service.tabIndex = 4;
    this.messageEvent.emit(this.inventoryWellData);

    // if (this.completedDateInvalidDateFlag) {
    //   this.completedDateInvalidDateMsg = this.appConstant.invalidDateMessage;
    // }
    // if (
    //   this.stickUpHeightInFeetNbr.errors == null &&
    //   this.staticWaterLevelFeetNbr.errors == null &&
    //   this.wellYieldCnt.errors == null &&
    //   !this.completedDateInvalidDateFlag &&
    //   this.inventoryWellData.drillingTab.drillYearNbr != ''
    // ) {
    //   this.service
    //     .updateInventoryWellDetails(
    //       this.data.getDataForSave(
    //         this.inventoryWellData,
    //         this.wellInfo.screenName
    //       ),
    //       this.wellInfo.screenName
    //     )
    //     .then((response) => {
    //       if (response.error) {
    //         this.toastrService.error(
    //           response.error.message,
    //           'Borehole Drilling Tab'
    //         );
    //       } else if (response.Status == 'Error') {
    //         this.toastrService.error(response.Message, 'Borehole Drilling Tab');
    //       } else if (response.Status == 'Success') {
    //         this.toastrService.success(
    //           response.Message,
    //           'Borehole Drilling Tab'
    //         );
    //       }
    //     });
    // }
  }

  bindStaticWaterLevel(): void {
    this.service.getStaticWaterLevel().then((response) => {
      this.ddStaticWaterLeval = response;
    });
  }
}
