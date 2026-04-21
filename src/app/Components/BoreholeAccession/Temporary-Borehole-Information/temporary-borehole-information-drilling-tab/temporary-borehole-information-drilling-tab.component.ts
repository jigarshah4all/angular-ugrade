import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  ViewChild,
} from '@angular/core';
import { Constants } from '@constant/app.constants';
import { IMyOptions, IMyDateModel } from 'mydatepicker';
import { DropdownOptionConfig } from '@components/Common/dropdown/dropdown';
import { ActivatedRoute } from '@angular/router';
import { TemporaryBoreholeInformationService } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information.service';
import { TemporaryBoreholeInformationModel } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information.model';
import { TemproryBoreholeInformationDrillingTabModel } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information-drilling-tab/temporary-borehole-information-drilling-tab.model';
import { Location } from '@angular/common';
import { Util } from '@util/app.util';
import { BoreholeInformationDrillingActivityModel } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information-drilling-activity-modal/temporary-borehole-information-drilling-activity.model';
@Component({
    selector: 'app-temporary-borehole-information-drilling-tab',
    templateUrl: './temporary-borehole-information-drilling-tab.component.html',
    standalone: false
})
export class TemporaryBoreholeInformationDrillingTabComponent
  implements OnInit {
  //@Input() inventoryWellData: TemporaryBoreholeInformationModel;
  @Input() wellInfo: any;
  @Input() loadInViewOrEdit: any;
  @Output() messageEvent = new EventEmitter();
  @ViewChild('stickUpHeightInFeetNbr', { static: false }) stickUpHeightInFeetNbr: any;
  @ViewChild('staticWaterLevelFeetNbr', { static: false }) staticWaterLevelFeetNbr: any;
  @ViewChild('wellYieldCnt', { static: false }) wellYieldCnt: any;
  public wellNumber = '';
  public showModal = false;
  public DrillDetailData: any;
  public drillDetailKey = 0;
  public page = Constants.initialPageNumber;
  public orderByItem = 'activityType';
  public orderBy = 'asc';
  public totalItems = '';
  public totalPages = '';
  public selectedDrillCompany = '';
  public selectedheadQuarter = '';
  public formSubmitStatus = false;

  public isNewWell;

  public tempIndex;
  today = new Date();
  public DatePickerOptionsStartedOn = {
    disableSince: {
      year: this.today.getFullYear(),
      month: this.today.getMonth() + 1,
      day: this.today.getDate() + 1,
    },
    disableUntil: {
      year: 1799,
      month: 12,
      day: 31,
    },
  };
  //public drillActivityDetailsList: any = [];
  public appConstant = new Constants();
  public drillDatePickerOptions: IMyOptions = {
    disableUntil: { year: 0, month: 0, day: 0 },
  };
  public driledByFgsChk: boolean = false;
  public StickUpReferenceConfig: DropdownOptionConfig = {
    controller: 'VerticalRefCode',
    method: 'getIdName',
    controlLabel: 'Reference',
  };
  public WalStickUpReferenceConfig: DropdownOptionConfig = {
    controller: 'VerticalRefCode',
    method: 'getIdName',
    controlLabel: 'Reference',
  };

  public drillEditData: any;

  constructor(
    public activatedRoute: ActivatedRoute,
    public service: TemporaryBoreholeInformationService,
    public location: Location
  ) {}

  ngOnInit() {
    this.service.inventoryWellData.drillingTab = new TemproryBoreholeInformationDrillingTabModel();

    if (this.wellInfo.key != '' && this.wellInfo.key) {
      this.isNewWell = false;
      this.fetchDrillActivityDetailsList();
    } else {
      this.isNewWell = true;
    }

    this.service.drillActivityDetailsList = [];
  }

  getDrillCompanyDetail(drillCompanyData) {
    if (drillCompanyData) {
      this.service.inventoryWellData.drillingTab.drillCompanyCode =
        drillCompanyData.drillCompanyKey;
      this.service.inventoryWellData.drillingTab.companyName =
        drillCompanyData.companyName;
      this.service.inventoryWellData.drillingTab.headQuarters =
        drillCompanyData.headQuarters;
    } else {
      this.service.inventoryWellData.drillingTab.drillCompanyCode = '';
      this.service.inventoryWellData.drillingTab.headQuarters = '';
      this.service.inventoryWellData.drillingTab.companyName = '';
    }
  }

  fetchDrillActivityDetailsList() {
    if (
      (this.wellInfo.screenName === 'documentProcessing' ||
        this.wellInfo.screenName === 'sampleProcessing') &&
      localStorage.getItem('saveDrilModelFlag') == 'Save'
    ) {
      localStorage.removeItem('saveDrilModelFlag');
    } else {
      if (this.wellInfo.key > 0) {
        this.isNewWell = false;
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
            this.service.drillActivityDetailsList = response.contents.map(
              (item) => {
                item['drillActivityKey'] = item.activityType;
                return item;
              }
            );
            this.totalItems = response.totalItems;
            this.totalPages = response.totalPages;
          });
      } else {
        this.isNewWell = true;
      }
    }
  }

  checkStatus(index?) {
    this.service.drillEditData = this.service.drillActivityDetailsList[index];
    if (this.service.drillEditData) {
      this.service.drillEditData.editIndex = index;
    }
    if (index >= 0) {
      if (this.wellInfo.screenName === 'documentProcessing') {
        this.DrillDetailData = {
          drillDetailKey: this.service.drillActivityDetailsList[index]
            .drillDetailKey,
          isDrilledFgsSelected: this.service.inventoryWellData.drillingTab
            .fgsDrillOpsInd,
        };
      } else {
        this.DrillDetailData = {
          drillDetailKey: this.service.drillActivityDetailsList[index]
            .drillDetailKey,
          isDrilledFgsSelected: this.service.inventoryWellData.drillingTab
            .fgsDrillOpsInd,
        };
      }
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
        isDrilledFgsSelected: this.service.inventoryWellData.drillingTab
          .fgsDrillOpsInd,
      };
    }
    this.showModal = true;
  }

  confirmDeleteModal(index) {
    this.tempIndex = index;
    localStorage.setItem('saveDrilModelFlag', 'Save');
  }

  deleteActivityTypeDepth() {
    let drillDetailKey = this.service.drillActivityDetailsList[this.tempIndex]
      .drillDetailKey;
    this.service.drillActivityDetailsList.splice(this.tempIndex, 1);
    this.fetchDrillActivityDetailsList();
  }

  ondrillDateChanged(event: IMyDateModel) {
    this.service.inventoryWellData.drillingTab.drillYearNbr = event.date.year.toString();
  }

  disableDrillCoAndHq(fgsDrillOpsInd) {
    if (fgsDrillOpsInd == true) {
      this.driledByFgsChk = !this.driledByFgsChk;
      this.service.inventoryWellData.drillingTab.companyName =
        'FLORIDA GEOLOGICAL SURVEY';
      this.service.inventoryWellData.drillingTab.drillCompanyCode = '398';
    } else {
      this.driledByFgsChk = !this.driledByFgsChk;
      this.service.inventoryWellData.drillingTab.companyName = '';
      this.service.inventoryWellData.drillingTab.drillCompanyCode = '';
    }
  }

  updateDrillingTab() {
    this.formSubmitStatus = true;
    this.service.tabIndex = 3;

    let tempDrillArray: any = [];
    let objTemp: any = [];

    if (
      this.stickUpHeightInFeetNbr.errors == null &&
      this.staticWaterLevelFeetNbr.errors == null &&
      this.wellYieldCnt.errors == null
    ) {
      this.service.drillActivityDetailsList.forEach(
        function(obj, index) {
          const drillobj = {
            startDepthNbr: obj.depthFrom,
            unitName: obj.unit,
            openHole: obj.openHole,
            endDepthNbr: obj.depthTo,
            drillDiameterNbr: obj.diameter,
            drillMaterialKey: obj.drillMaterialKey,
            drillActivityName: obj.drillActivityName,
            drillActivityKey: obj.drillActivityKey,
            commentText: obj.comments,
            completionDate: obj.completionDate,
            drillMethodCode: { drillMethodKey: obj.drillMethodKey },
            drillEquipmentCode: { drillEquipmentKey: obj.drillEquipmentKey },
            createUserName: localStorage.getItem('userID'),
            constructionOpenHoleInd: obj.openHole,
            drillDetailKey: obj.drillDetailKey,
            createTs: obj.createTs,
          };
          if (!Util.getFalseIfNot(obj.drillMethodKey))
            delete drillobj.drillMethodCode;
          if (!Util.getFalseIfNot(obj.drillEquipmentKey))
            delete drillobj.drillEquipmentCode;
          tempDrillArray.push(drillobj);
        }.bind(this)
      );
      this.service.drillDetail = tempDrillArray;
      this.messageEvent.emit();
    }
  }

  goBack() {
    if (this.wellInfo.screenName == 'documentProcessing') {
      localStorage.setItem('activetab', 'Designated-Additional-Well-tab');
    } else {
      localStorage.setItem('activetab', 'Designated-Inventory-Well-tab');
    }
  }
}
