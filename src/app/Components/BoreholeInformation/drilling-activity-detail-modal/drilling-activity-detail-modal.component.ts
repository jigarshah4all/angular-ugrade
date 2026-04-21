import {
  Component,
  OnInit,
  Input,
  ViewChild,
  ElementRef,
  Output,
  EventEmitter,
} from '@angular/core';
import { MyDatePickerModule } from 'mydatepicker';
import { Constants } from '@constant/app.constants';
import { ToastrService } from 'ngx-toastr';
import { BoreholeInformationService } from '@components/BoreholeInformation/borehole-information.service';
import { DrillingActivityDetailModel } from '@components/BoreholeInformation/drilling-activity-detail-modal/drilling-activity-detail-model';
import { Util } from '@util/app.util';
@Component({
    selector: 'app-drilling-activity-detail-modal',
    templateUrl: './drilling-activity-detail-modal.component.html',
    styles: [],
    standalone: false
})
export class DrillingActivityDetailModalComponent implements OnInit {
  //#Region Properties
  @Input() DrillDetailData: any;
  isDrilledFgsSelected: boolean = false;
  @Output() refreshSignal = new EventEmitter();
  @ViewChild('closeAddExpenseModal', { static: false }) closeModal: ElementRef;

  public appConstant = new Constants();
  public drillActivityDetails: DrillingActivityDetailModel;
  public DatePickerOptions: MyDatePickerModule = this.appConstant
    .GobalDatePickerConfig;
  public MaterialConfig = this.appConstant.MaterialConfig;
  public MethodConfig = this.appConstant.MethodConfig;
  public RigConfig = this.appConstant.RigConfig;
  public DrillMaterialConfig;
  public formSubmitStatus = false;
  public completedDateInvalidDateMsg = '';
  public completedDateInvalidDateFlag = false;
  public depthError = '';
  //End Region
  constructor(
    public toastrService: ToastrService,
    public service: BoreholeInformationService
  ) {}

  ngOnInit() {
    this.MaterialConfig.isRequired = true;
    this.MethodConfig.isRequired = true;
    this.drillActivityDetails = new DrillingActivityDetailModel();

    this.DrillMaterialConfig = { ...this.appConstant.DrillMaterialConfig };
    this.DrillMaterialConfig.optionalParameterFlag = false;
    this.DrillMaterialConfig = Object.assign({}, this.DrillMaterialConfig, {
      optionalParameter: {
        activityKey: 0,
      },
    });
  }
  ngOnChanges(newData) {
    if (newData.DrillDetailData.currentValue) {
      this.drillActivityDetails.verifiedBhIndexKey = this.DrillDetailData.verifiedBhIndexKey;
      this.drillActivityDetails.verifiedBhQueueKey = this.DrillDetailData.verifiedBhQueueKey;
      this.drillActivityDetails.fgsDrillOpsInd = this.DrillDetailData.fgsDrillOpsInd;
      this.isDrilledFgsSelected = this.DrillDetailData.isDrilledFgsSelected;
      if (newData.DrillDetailData.currentValue.drillDetailKey !== 0) {
        this.fetchDrillActivityDetail();
      }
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
  fetchDrillActivityDetail() {
    this.service
      .getDrillActivityDetail(this.DrillDetailData.drillDetailKey)
      .then((response) => {
        this.drillActivityDetails = new DrillingActivityDetailModel(response);
        if (this.drillActivityDetails.drillActivityKey)
          this.drillActivityChange(this.drillActivityDetails.drillActivityKey);
        this.drillActivityDetails.fgsDrillOpsInd = this.DrillDetailData.fgsDrillOpsInd;
        if (!this.drillActivityDetails.fgsDrillOpsInd) {
          this.RigConfig = Object.assign({}, this.RigConfig, {
            disabled: true,
          });
          this.drillActivityDetails.drillEquipmentKey = '';
        } else {
          this.RigConfig = Object.assign({}, this.RigConfig, {
            disabled: null,
          });
        }
      });
  }
  validateOnCompletedDate(date) {
    this.completedDateInvalidDateMsg = '';
    if (date.value != '' && !date.valid) {
      this.completedDateInvalidDateFlag = true;
    } else this.completedDateInvalidDateFlag = false;
  }
  depthChange() {
    this.depthError = '';
    if (
      Util.isValid(this.drillActivityDetails.endDepthNbr) &&
      Util.isValid(this.drillActivityDetails.startDepthNbr) &&
      parseFloat(this.drillActivityDetails.endDepthNbr) <=
        parseFloat(this.drillActivityDetails.startDepthNbr)
    ) {
      this.depthError = 'Depth To should be greater than Depth From';
    }
  }
  saveActivitypeDepth() {
    this.formSubmitStatus = true;

    if (this.completedDateInvalidDateFlag) {
      this.completedDateInvalidDateMsg = this.appConstant.invalidDateMessage;
    }
    if (!this.completedDateInvalidDateFlag) {
      if (
        this.drillActivityDetails.drillActivityKey != '' &&
        Util.isValid(this.drillActivityDetails.startDepthNbr) &&
        Util.isValid(this.drillActivityDetails.endDepthNbr)
      ) {
        if (
          parseFloat(this.drillActivityDetails.endDepthNbr) <=
          parseFloat(this.drillActivityDetails.startDepthNbr)
        ) {
          return;
        }
        // if (this.drillActivityDetails.completionDate) {
        //   this.drillActivityDetails.completionDate = Util.DateFormatForDBWithSlash(this.drillActivityDetails.completionDate.date);
        // }
        let data = this.drillActivityDetails.getDataForSave();
        if (this.drillActivityDetails.drillDetailKey != 0) {
          data.drillDetailKey = this.drillActivityDetails.drillDetailKey;
          data.modifyUserName = localStorage.getItem('userID');
        } else {
          data.createUserName = localStorage.getItem('userID');
        }
        this.service.saveActivitypeDepth(data).then((response) => {
          if (response.error) {
            this.toastrService.error(
              response.error.message,
              'Borehole Drilling Activity Detail'
            );
          } else if (response.Status == 'Error') {
            this.toastrService.error(
              response.Message,
              'Borehole Drilling Activity Detail'
            );
          } else if (response.Status == 'Success') {
            this.toastrService.success(
              response.Message,
              'Borehole Drilling Activity Detail'
            );
            this.refreshSignal.emit();
            this.formSubmitStatus = false;
            this.closeModal.nativeElement.click();
          }
        });
      }
    }
  }
  resetData() {
    this.formSubmitStatus = false;
    this.drillActivityDetails = new DrillingActivityDetailModel();
  }
}
