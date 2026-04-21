import {
  Component,
  OnInit,
  Input,
  Output,
  ElementRef,
  ViewChild,
  EventEmitter,
} from '@angular/core';
import { Constants } from '@constant/app.constants';
import { TemporaryBoreholeInformationService } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information.service';
import { Util } from '@util/app.util';
import { TemporaryBoreholeInformationDrillingActivityModel } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information-drilling-activity-modal/temporary-borehole-information-drilling-activity-modal.model';
import { BoreholeInformationDrillingActivityModel } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information-drilling-activity-modal/temporary-borehole-information-drilling-activity.model';
@Component({
    selector: 'app-temporary-borehole-information-drilling-activity-modal',
    templateUrl: './temporary-borehole-information-drilling-activity-modal.component.html',
    standalone: false
})
export class TemporaryBoreholeInformationDrillingActivityModalComponent
  implements OnInit {
  @Input() DrillDetailData: any;
  @Output() refreshSignal = new EventEmitter();
  @Input() wellInfo: any;
  @Input() drillData: any;
  public appConstant = new Constants();
  public drillActivityDetails: BoreholeInformationDrillingActivityModel;
  public MaterialConfig = this.appConstant.MaterialConfig;
  public MethodConfig = this.appConstant.MethodConfig;
  public formSubmitStatus = false;
  public isDrilledFgsSelected: boolean = false;
  public selectedDiameter: any;
  public DrillMaterialConfig;
  public drillEditData: any;
  public openHole: boolean = false;
  public datePickerConfig;
  public tomorrow = new Date();
  public depthError = '';
  @ViewChild('closeAddExpenseModal', { static: false }) closeModal: ElementRef;
  constructor(public service: TemporaryBoreholeInformationService) {}

  ngOnInit() {
    this.MaterialConfig.isRequired = true;
    this.MethodConfig.isRequired = true;
    this.drillActivityDetails = new BoreholeInformationDrillingActivityModel();
    this.tomorrow.setDate(this.tomorrow.getDate() + 1);
    this.datePickerConfig = {
      dateFormat: 'mm/dd/yyyy',
      height: '30px',
      disableSince: {
        year: this.tomorrow.getFullYear(),
        month: this.tomorrow.getMonth() + 1,
        day: this.tomorrow.getDate(),
      },
      disableUntil: {
        year: 1799,
        month: 12,
        day: 31,
      },
    };
    this.DrillMaterialConfig = { ...this.appConstant.DrillMaterialConfig };
    this.DrillMaterialConfig.optionalParameterFlag = false;
    this.DrillMaterialConfig = Object.assign({}, this.DrillMaterialConfig, {
      optionalParameter: {
        activityKey: 0,
      },
    });
  }

  parseInt(param) {
    return parseInt(param);
  }

  ngOnChanges(newData) {
    if (newData.DrillDetailData && newData.DrillDetailData.currentValue) {
      this.drillActivityDetails.verifiedBhIndexKey = this.DrillDetailData.verifiedBhIndexKey;
      // this.drillActivityDetails.verifiedBhQueueKey = this.DrillDetailData.verifiedBhQueueKey;// This is actual Implementation
      this.drillActivityDetails.verifiedBhQueueKey = this.DrillDetailData.verifiedBhIndexKey;
      //if (newData.DrillDetailData.currentValue.drillDetailKey !== 0) {
      this.isDrilledFgsSelected = this.DrillDetailData.isDrilledFgsSelected;
      this.fetchDrillActivityDetail();
      //}
    }
  }
  drillActivityChange(data) {
    if (Util.getStatusOfUndefined(data)) {
      if (data != '' && data != '0') {
        this.DrillMaterialConfig.optionalParameterFlag = false;
        this.DrillMaterialConfig = Object.assign({}, this.DrillMaterialConfig, {
          optionalParameter: {
            activityKey: data,
          },
        });
      }
    }
  }
  handleChangeOpenHole(event) {
    if (this.openHole) {
      this.drillActivityDetails.openHole = 'Y';
    } else {
      this.drillActivityDetails.openHole = 'N';
    }
  }

  fetchDrillActivityDetail() {
    this.drillActivityDetails = new BoreholeInformationDrillingActivityModel(
      this.service.drillEditData
    );
    if (this.drillActivityDetails.drillActivityKey)
      this.drillActivityChange(this.drillActivityDetails.drillActivityKey);
    // let objEditDrill = this.service.drillEditData;
    // if (objEditDrill) {
    //   const drillobj = {
    //     drillingActivityName: objEditDrill.drillActivityKey,
    //     depthFrom: objEditDrill.depthFrom,
    //     depthTo: objEditDrill.depthTo,
    //     drillDiameterNbr: objEditDrill.diameter,
    //     drillMaterialName: objEditDrill.drillMaterialName,
    //     drillMaterialKey: objEditDrill.material,
    //     commentText: objEditDrill.comments,
    //     completionDate: objEditDrill.completionDate,
    //     drillMethodKey: objEditDrill.drillMethodKey,
    //     drillEquipmentKey: objEditDrill.drillEquipmentKey,
    //     editIndex: objEditDrill.editIndex,
    //     openHole: objEditDrill.openHole,
    //     drillDetailKey: objEditDrill.drillDetailKey,
    //     createTs: objEditDrill.createTs,
    //   };
    //   this.drillActivityDetails = new TemporaryBoreholeInformationDrillingActivityModel(
    //     drillobj
    //   );
    // }
  }
  async getdrillActivityKey(key) {
    await this.service
      .getdrillActivityKeyCode()
      .then((res) => {
        res.forEach((element) => {
          if (element.id == key) {
            this.drillActivityDetails.drillActivityName = element.displayName;
          }
        });
      })
      .catch((e) => console.log(e));
  }
  async getMaterialName(key, data) {
    await this.service
      .getMaterialTypeCode(data)
      .then((res) => {
        res.forEach((element) => {
          if (element.id == key) {
            this.drillActivityDetails.drillMaterialName = element.displayName;
          }
        });
      })
      .catch((e) => console.log(e));
  }
  depthChange() {
    this.depthError = '';
    if (
      this.drillActivityDetails.depthTo &&
      this.drillActivityDetails.depthFrom &&
      parseFloat(this.drillActivityDetails.depthTo) <=
        parseFloat(this.drillActivityDetails.depthFrom)
    ) {
      this.depthError = 'Depth To should be greater than Depth From';
    }
  }
  async saveActivitypeDepth() {
    this.formSubmitStatus = true;

    if (
      this.drillActivityDetails.drillActivityKey !== null &&
      this.drillActivityDetails.drillActivityKey !== '' &&
      Util.isValid(this.drillActivityDetails.depthFrom) &&
      Util.isValid(this.drillActivityDetails.depthTo)
    ) {
      if (
        parseFloat(this.drillActivityDetails.depthTo) <=
        parseFloat(this.drillActivityDetails.depthFrom)
      ) {
        return;
      }
      if (this.drillActivityDetails) {
        if (this.service.drillEditData) {
          this.drillActivityDetails.editIndex = this.service.drillEditData.editIndex;
        } else {
          this.drillActivityDetails.editIndex = -1;
        }
        await this.getdrillActivityKey(
          this.drillActivityDetails.drillActivityKey
        );
        if (this.drillActivityDetails.drillMaterialKey != null)
          await this.getMaterialName(
            this.drillActivityDetails.drillMaterialKey,
            this.drillActivityDetails.drillActivityKey
          );
        console.log(this.drillActivityDetails);
        // localStorage.setItem(
        //   'saveActivity',
        //   JSON.stringify(this.drillActivityDetails)
        // );
        localStorage.setItem('saveDrilModelFlag', 'Save');
        this.saveData(this.drillActivityDetails);
        this.refreshSignal.emit();
        this.closeModal.nativeElement.click();
      }
    }
  }
  saveData(obj) {
    if (obj.completionDate) {
      obj.completionDate.jsdate = new Date();
      obj.completionDate.jsdate.setFullYear(obj.completionDate.date.year);
      obj.completionDate.jsdate.setMonth(obj.completionDate.date.month - 1);
      obj.completionDate.jsdate.setDate(obj.completionDate.date.day);
    }
    if (obj) {
      const drillobj = new BoreholeInformationDrillingActivityModel(obj);
      // const drillobj = {
      //   drillActivityKey: obj.drillActivityKey,
      //   drillActivityName: obj.drillActivityName,
      //   depthFrom: obj.depthFrom,
      //   depthTo: obj.depthTo,
      //   diameter: obj.diameter,
      //   drillMaterialKey: obj.drillMaterialKey,
      //   drillMaterialName: obj.drillMaterialName,
      //   comments: obj.comments,
      //   completionDate: obj.completionDate
      //     ? obj.completionDate.jsdate
      //       ? Util.globalDateFormatString(obj.completionDate.jsdate)
      //       : ''
      //     : '',
      //   drillMethodKey: obj.drillMethodKey,
      //   drillEquipmentKey: obj.drillEquipmentKey,
      //   openHole: obj.openHole,
      //   drillDetailKey: obj.drillDetailKey,
      //   createTs: obj.createTs,
      // };
      if (
        this.service.drillActivityDetailsList &&
        this.service.drillActivityDetailsList.length > 0 &&
        obj.editIndex > -1
      ) {
        this.service.drillActivityDetailsList.splice(
          parseInt(obj.editIndex, 0),
          1
        );
      }
      this.service.drillActivityDetailsList.splice(
        parseInt(obj.editIndex, 0),
        0,
        drillobj
      );
      console.log('drill', this.service.drillActivityDetailsList);
      //this.service.drillActivityDetailsList.push(drillobj);
    }
  }
  resetData() {
    this.formSubmitStatus = false;
    this.drillActivityDetails = new BoreholeInformationDrillingActivityModel();
  }
}
