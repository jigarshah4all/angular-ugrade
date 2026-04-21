import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { Constants } from '@constant/app.constants';
import { ToastrService } from "ngx-toastr";
// import {
//   MyDatePickerModule,
//   IMyInputFieldChanged,
//   IMyDateModel,
// } from 'mydatepicker';
import { Util } from '@util/app.util';
import { TemporaryBoreholeInformationService } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information.service';
import { Location } from '@angular/common';
import { TemporaryBoreholeInformationModel } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information.model';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
// import { isEmpty } from 'rxjs/operators';
// import { utils } from 'protractor';
import moment from 'moment';
declare var $: any;

@Component({
    selector: 'app-temporary-borehole-information-deliveries-tab',
    templateUrl: './temporary-borehole-information-deliveries-tab.component.html',
    standalone: false
})
export class TemporaryBoreholeInformationDeliveriesTabComponent
  implements OnInit {
  //#Region Properties
  //@Input() inventoryWellData: TemporaryBoreholeInformationModel;
  @Input() wellInfo: any;
  @Input() loadInViewOrEdit: any;
  @Input() data: TemporaryBoreholeInformationModel;
  submitted: boolean = false;
  @Output() messageEvent = new EventEmitter();
  public bhTypeKey = '';
  public NecronymValidationMsg = '';
  public siteUrlvalidationMsg = '';
  public selectedProject = '';
  public selectedPublication = '';
  public formSubmitStatus = false;
  public asOfInvalidDateMsg = '';
  public asOfInvalidDateFlag = false;
  isFromSampOrDocPage = false;
  // isFromSampOrDocPage=false;
  public todayDate = moment();
  public appConstant = new Constants();

  public tomorrow = moment();
  // public sampleReceivedDateOptions: MyDatePickerModule;
  // public processBeginDateOptions: MyDatePickerModule;
  // public processEndDateOptions: MyDatePickerModule;
  // public checkedOnDateOptions: MyDatePickerModule;

  public WellUseConfig = this.appConstant.WellUseConfig;
  public isSave = false;
  public editMode = false;
  public backupRecord: any;
  public errorMessage;

  public roomOptions: any[];
  disableDeliveryDate: boolean = false;
  public isNewWell;
  public cancelDeleteRow: any;
  validateProcessFinishOn = true;
  bhProjectAssocKey: string;
  bhPublicationAssocKey: string;
  wellTypeKey: number;
  screenName: string;
  ReceivedInConfig = this.appConstant.ReceivedInConfig;
  filteredValues1;

  //End Region

  public newRecord = {
    createUserName: '',
    createTs: '',
    bhAccessionKey: '',
    bhSampleKey: '',
    stgBhIndexKey: '',
    sampleReceivedDate: '',
    recoveryTypeKey: '',
    recoveryTypeKeyId: '',
    sampleUnitName: '',
    roomId: '',
    roomText: '',
    processEndDate: '',
    sampleVerifiedDate: null,
    duplicateCheckInd: '',
    completionReportReceiptInd: '',
    packerSampleReceivedInd: '',
    sampleDiscardedInd: '',
    sampleTopInFeetNbr: null,
    bottomFootageNbr: null,
    sampleCnt: null,
    averageIntervalNbr: null,
    missingIntervalInd: '',
    missingIntervalText: '',
    sampleVerifiedBy: '',
    sampleCommentText: '',
    commentText: '',
    processBeginDate: null,
    processedBy: localStorage.getItem('userName'),
  };

  public records = [];

  geologistSuggestionList = ['foo', 'bar', 'bat', 'baaaaz'];
  filteredValues = [];
  autoSuggestCursorIndex = 0;
  MAX_AUTOSUGGEST_RESULTS = 6;
  lastMouseX = 0;
  lastMouseY = 0;

  constructor(
    public location: Location,
    public service: TemporaryBoreholeInformationService,
    public activatedRoute: ActivatedRoute,
    public router: Router,
    public toastrService: ToastrService
  ) {}

  ngOnInit() {
    this.ReceivedInConfig.isRequired = false;
    this.ReceivedInConfig.controlLabel = '';
    localStorage.setItem('activetab', 'Non-Designated-Inventory-Well-tab');
    localStorage.setItem('activemenu', 'boreholes');
    //localStorage.setItem('activepage','1');
    this.tomorrow.date(this.tomorrow.date() + 1);
    // this.sampleReceivedDateOptions = {
    //   dateFormat: 'mm/dd/yyyy',
    //   height: '30px',
    //   disableSince: {
    //     year: this.tomorrow.year(),
    //     month: this.tomorrow.month() + 1,
    //     day: this.tomorrow.date(),
    //   },
    //   disableUntil: {
    //     year: 1799,
    //     month: 12,
    //     day: 31,
    //   },
    // };
    // this.processBeginDateOptions = {
    //   dateFormat: 'mm/dd/yyyy',
    //   height: '30px',
    //   disableSince: {
    //     year: this.tomorrow.year(),
    //     month: this.tomorrow.month() + 1,
    //     day: this.tomorrow.date(),
    //   },
    //   disableUntil: {
    //     year: 1799,
    //     month: 12,
    //     day: 31,
    //   },
    // };
    // this.processEndDateOptions = {
    //   dateFormat: 'mm/dd/yyyy',
    //   height: '30px',
    //   disableSince: {
    //     year: this.tomorrow.year(),
    //     month: this.tomorrow.month() + 1,
    //     day: this.tomorrow.date(),
    //   },
    //   disableUntil: {
    //     year: 1799,
    //     month: 12,
    //     day: 31,
    //   },
    // };
    // this.checkedOnDateOptions = {
    //   dateFormat: 'mm/dd/yyyy',
    //   height: '30px',
    //   disableSince: {
    //     year: this.tomorrow.year(),
    //     month: this.tomorrow.month() + 1,
    //     day: this.tomorrow.date(),
    //   },
    //   disableUntil: {
    //     year: 1799,
    //     month: 12,
    //     day: 31,
    //   },
    // };

    this.activatedRoute.params.subscribe((param) => {
      this.wellTypeKey = param.id;
      this.screenName = param.name;
    });

    if (
      this.wellInfo.screenName == 'sampleProcessing' ||
      this.wellInfo.screenName == 'documentProcessing'
    ) {
      this.isFromSampOrDocPage = true;
    }
    //this.WellUseConfig = this.appConstant.WellUseConfig;
    this.WellUseConfig.optionalParameterFlag = false;
    this.WellUseConfig = Object.assign({}, this.WellUseConfig, {
      optionalParameter: {
        bhTypeKey: 0,
      },
    });
    this.service.getBoreHolePreProcessingStorageLocation().then((data) => {
      this.roomOptions = data;
    });
    this.fetchDeliveries();
    this.service.getGeologists().then((res: any) => {
      this.geologistSuggestionList = res.contents.map((item) => item.name);
    });
  }
  fetchDeliveries() {
    if (this.service.wellTypeKey && this.service.wellTypeKey != 0) {
      this.isNewWell = false;
      if (this.wellInfo.screenName == 'sampleProcessing') {
        this.service
          .getDeliveries(
            'bhAccession/getBhSampleProcessingSummaryByStgBhIndexKey?stgBhIndexKey=',
            this.service.wellTypeKey
          )
          .then((data) => {
            this.records = [];
            for (var i = 0; i < data.contents.length; i++) {
              let fetched = data.contents[i];
              this.records.push({
                createUserName: fetched.createUserName,
                createTs: fetched.createTs,
                bhAccessionKey: fetched.bhAccessionKey,
                bhSampleKey: fetched.bhSampleKey,
                stgBhIndexKey: fetched.stgBhIndexKey,
                sampleReceivedDate: fetched.delivery,
                recoveryTypeKey: fetched.type,
                recoveryTypeKeyId: fetched.typeId,
                receivedInKeyId: fetched.receivedInId,
                roomId: fetched.roomId,
                roomText: '',
                processEndDate: fetched.finishDate,
                checkedOnDate: fetched.checkedOnDate,
                duplicateCheckInd: fetched.dupCheck == 'Y' ? true : false,
                completionReportReceiptInd:
                  fetched.completionReportReceiptInd == 'Y' ? true : false,
                packerSampleReceivedInd:
                  fetched.packerSampleReceivedInd == 'Y' ? true : false,
                sampleDiscardedInd:
                  fetched.sampleDiscardedInd == 'Y' ? true : false,
                sampleTopInFeetNbr: fetched.sampleTopInFeetNbr,
                bottomFootageNbr: fetched.bottomFootageNbr,
                sampleCnt: fetched.sampleCnt,
                averageIntervalNbr: fetched.averageIntervalNbr,
                missingIntervalInd:
                  fetched.missingIntervalInd == 'Y' ? true : false,
                missingIntervalText: fetched.missingIntervalText,
                checkedByText: fetched.checkedByText,
                sampleCommentText: fetched.sampleCommentText,
                commentText: fetched.comment,
                processBeginDate: fetched.startDate,
                processedBy: fetched.processedBy,
                sampleVerifiedBy: fetched.sampleVerifiedBy,
                sampleVerifiedDate: fetched.sampleVerifiedDate,
                sampleUnitName: fetched.sampleUnitName,
              });
            }
            this.service.inventoryWellData.deliveries = this.records;
          });
      }
    } else {
      this.isNewWell = true;
      $('#createModal').modal({ backdrop: 'static', keyboard: false });
      $('#createModal').modal('show');
    }
  }
  handleClick(e) {
    if (e.target && e.target.name && e.target.name == 'processedBy') {
      return;
    } else {
      this.filteredValues = [];
      this.filteredValues1 = [];
    }
  }

  setProcessedBy(item, el) {
    if (el == 'sampleVerifiedBy') {
      this.newRecord.sampleVerifiedBy = item;
    } else {
      this.newRecord.processedBy = item;
    }
    this.filteredValues = [];
    this.filteredValues1 = [];
    this.autoSuggestCursorIndex = 0;
  }

  handleAutosuggestKeypress(e, el) {
    if (e.keyCode == 40) {
      if (this.autoSuggestCursorIndex < this.MAX_AUTOSUGGEST_RESULTS - 1)
        this.autoSuggestCursorIndex++;
    } else if (e.keyCode == 38) {
      if (this.autoSuggestCursorIndex > 0) this.autoSuggestCursorIndex--;
    } else if (e.keyCode == 13) {
      let item = this.filteredValues[this.autoSuggestCursorIndex];
      if (item) {
        this.setProcessedBy(item, el);
      }
    }
  }

  handleMouseMove(e) {
    this.lastMouseX = e.clientX;
    this.lastMouseY = e.clientY;
  }

  handleAutosuggestMouseover(e, index) {
    if (e.clientX == this.lastMouseX && e.clientY == this.lastMouseY) {
      return;
    } else {
      this.autoSuggestCursorIndex = index;
    }
  }

  filterValues(search, el) {
    if (!search) {
      this.filteredValues = [];
      this.filteredValues1 = [];
      return [];
    }
    if (el == 'sampleVerifiedBy') {
      this.filteredValues1 = this.geologistSuggestionList.filter(
        (value) => value.indexOf(search.toUpperCase()) != -1
      );
    } else {
      this.filteredValues = this.geologistSuggestionList.filter(
        (value) => value.indexOf(search.toUpperCase()) != -1
      );
    }
    return this.geologistSuggestionList.filter(
      (value) => value.indexOf(search.toUpperCase()) != -1
    );
  }

  updateDeliveriesTab() {
    /*console.log("updateDeliveriesTab");*/
    this.formSubmitStatus = true;
    this.service.tabIndex = 4;

    this.messageEvent.emit();
  }

  // onDeleiveredDateChanged(event) {
  //   if (event.jsdate) {
  //     let deliverDate = moment(
  //       event.date.month + '/' + event.date.day + '/' + event.date.year,
  //       'MM/DD/YYYY'
  //     );
  //     let predeliveryDate = deliverDate.date(deliverDate.date() - 1);
  //     this.processBeginDateOptions = {
  //       dateFormat: 'mm/dd/yyyy',
  //       height: '30px',
  //       disableUntil: {
  //         year: moment(predeliveryDate).year(),
  //         month: moment(predeliveryDate).month() + 1,
  //         day: moment(predeliveryDate).date(),
  //       },
  //       // disableUntil: {
  //       //   year: this.tomorrow.year(),
  //       //   month: this.tomorrow.month() + 1,
  //       //   day: this.tomorrow.date(),
  //       // },
  //     };
  //     this.newRecord.processEndDate = '';
  //   } else {
  //     this.newRecord.sampleVerifiedDate = '';
  //     this.newRecord.processEndDate = '';
  //     this.newRecord.processBeginDate = '';
  //     this.resetDeliveredOnDate();
  //     this.resetProcessingStartedOnDate();
  //     this.resetProcessingFinishedOnDate();
  //   }
  // }
onDateChange(value: string, field: string) {
  if (!value) {
    this.newRecord[field] = null;
    return;
  }

  const isValid = moment(value, 'YYYY-MM-DD', true).isValid();

  this.newRecord[field] = isValid ? value : null;
}

  // onInputFieldChanged(event: IMyInputFieldChanged) {
  //   if (event.value) {
  //     if (event.valid) {
  //       this.validateProcessFinishOn = true;
  //     } else {
  //       this.validateProcessFinishOn = false;
  //     }
  //   } else {
  //     this.validateProcessFinishOn = true;
  //   }
  // }

  onProcessEndDateChange(value: string) {
  if (!value) {
    this.newRecord.processEndDate = null;
    this.validateProcessFinishOn = true;
    return;
  }

  const isValid = moment(value, 'YYYY-MM-DD', true).isValid();

  if (!isValid) {
    this.newRecord.processEndDate = null;
    this.validateProcessFinishOn = false;
    return;
  }

  // Check: End Date >= Start Date
  if (
    this.newRecord.processBeginDate &&
    moment(value).isBefore(this.newRecord.processBeginDate)
  ) {
    this.validateProcessFinishOn = false;
  } else {
    this.validateProcessFinishOn = true;
  }

  this.newRecord.processEndDate = value;
}
  // onStartDateChanged(event) {
  //   if (event.jsdate) {
  //     let deliverDate = moment(
  //       event.date.month + '/' + event.date.day + '/' + event.date.year,
  //       'MM/DD/YYYY'
  //     );
  //     let predeliveryDate = deliverDate.date(deliverDate.date() - 1);

  //     this.processEndDateOptions = {
  //       dateFormat: 'mm/dd/yyyy',
  //       height: '30px',
  //       disableUntil: {
  //         year: moment(predeliveryDate).year(),
  //         month: moment(predeliveryDate).month() + 1,
  //         day: moment(predeliveryDate).date(),
  //       },
  //     };
  //     this.sampleReceivedDateOptions = {
  //       dateFormat: 'mm/dd/yyyy',
  //       height: '30px',
  //       disableSince: {
  //         year: moment(predeliveryDate).year(),
  //         month: moment(predeliveryDate).month() + 1,
  //         day: moment(predeliveryDate).date() + 2,
  //       },
  //     };
  //     this.newRecord.processEndDate = '';
  //   } else {
  //     this.newRecord.processEndDate = '';
  //     // this.newRecord.sampleReceivedDate = '';
  //     // this.resetDeliveredOnDate();
  //     this.resetProcessingFinishedOnDate();
  //     // this.resetProcessingStartedOnDate();
  //   }
  // }

  handleStorageLocChange(event) {
    for (var i = 0; i < this.roomOptions.length; i++) {
      if (this.newRecord.roomId == this.roomOptions[i].id) {
        this.newRecord.roomText = this.roomOptions[i].displayName;
      }
    }
  }

  // onFinishedDateChanged() {}
  async onRecoveryChange(recoveryKeyId) {
    await this.service
      .getrecoveryTypeCode()
      .then((res) => {
        res.forEach((element) => {
          if (element.id == recoveryKeyId) {
            this.newRecord.recoveryTypeKey = element.displayName;
          }
        });
      })
      .catch((e) => console.log(e));
  }
  async createRecord() {
    this.isSave = true;
    // do validation

    if (!this.newRecord.sampleReceivedDate) return;
    if (!this.validateProcessFinishOn) return;
    if (!this.newRecord.processBeginDate) return;
    if (
      this.newRecord.bottomFootageNbr === '' ||
      this.newRecord.bottomFootageNbr === null ||
      this.newRecord.bottomFootageNbr === undefined
    )
      return;

    if (
      this.newRecord.sampleTopInFeetNbr === '' ||
      this.newRecord.sampleTopInFeetNbr === null ||
      this.newRecord.sampleTopInFeetNbr === undefined
    )
      return;

    if (!this.newRecord.processedBy) return;
    if (!this.newRecord.sampleVerifiedDate && this.newRecord.duplicateCheckInd)
      return;
    if (!this.newRecord.sampleVerifiedBy && this.newRecord.duplicateCheckInd)
      return;

    if (
      (this.newRecord.recoveryTypeKeyId == 'CUT' ||
        this.newRecord.recoveryTypeKeyId == 'CHP') &&
      !this.newRecord.sampleUnitName
    )
      return;
    if (
      (this.newRecord.recoveryTypeKeyId == 'CUT' ||
        this.newRecord.recoveryTypeKeyId == 'CHP') &&
      !this.newRecord.sampleCnt
    )
      return;

    if (!this.newRecord.recoveryTypeKeyId) return;
    if (!this.newRecord.roomId) return;
    if (this.newRecord.bottomFootageNbr <= this.newRecord.sampleTopInFeetNbr) {
      return;
    }
    await this.onRecoveryChange(this.newRecord.recoveryTypeKeyId);
    // var sampleReceivedDate = moment();
    // sampleReceivedDate.year(this.newRecord.sampleReceivedDate['date'].year);
    // sampleReceivedDate.month(
    //   this.newRecord.sampleReceivedDate['date'].month - 1
    // );
    // sampleReceivedDate.date(this.newRecord.sampleReceivedDate['date'].day);

    // if (Util.isEmpty(this.newRecord.processEndDate)) {
    //   var processEndDate = moment();
    //   processEndDate.year(this.newRecord.processEndDate['date'].year);
    //   processEndDate.month(this.newRecord.processEndDate['date'].month - 1);
    //   processEndDate.date(this.newRecord.processEndDate['date'].day);
    // }

    // if (Util.isEmpty(this.newRecord.sampleVerifiedDate)) {
    //   var sampleVerifiedDate = moment();
    //   sampleVerifiedDate.year(this.newRecord.sampleVerifiedDate['date'].year);
    //   sampleVerifiedDate.month(
    //     this.newRecord.sampleVerifiedDate['date'].month - 1
    //   );
    //   sampleVerifiedDate.date(this.newRecord.sampleVerifiedDate['date'].day);
    // }

    // var processBeginDate = moment();
    // processBeginDate.year(this.newRecord.processBeginDate['date'].year);
    // processBeginDate.month(this.newRecord.processBeginDate['date'].month - 1);
    // processBeginDate.date(this.newRecord.processBeginDate['date'].day);
    const sampleReceivedDate = this.newRecord.sampleReceivedDate
      ? moment(this.newRecord.sampleReceivedDate, 'YYYY-MM-DD', true)
      : null;

    const processBeginDate = this.newRecord.processBeginDate
      ? moment(this.newRecord.processBeginDate, 'YYYY-MM-DD', true)
      : null;

    const processEndDate = this.newRecord.processEndDate
      ? moment(this.newRecord.processEndDate, 'YYYY-MM-DD', true)
      : null;

    const sampleVerifiedDate = this.newRecord.sampleVerifiedDate
      ? moment(this.newRecord.sampleVerifiedDate, 'YYYY-MM-DD', true)
      : null;

    if (!this.editMode) {
      this.records.push({
        createUserName: this.newRecord.createUserName,
        createTs: this.newRecord.createTs,
        bhAccessionKey: this.newRecord.bhAccessionKey,
        bhSampleKey: this.newRecord.bhSampleKey,
        stgBhIndexKey: this.newRecord.stgBhIndexKey,
        // sampleReceivedDate: Util.globalDateFormatString(sampleReceivedDate),
        recoveryTypeKey: this.newRecord.recoveryTypeKey,
        recoveryTypeKeyId: this.newRecord.recoveryTypeKeyId,
        sampleUnitName: this.newRecord.sampleUnitName,
        roomId: this.newRecord.roomId,
        roomText: this.newRecord.roomText,
        sampleReceivedDate:
          sampleReceivedDate && sampleReceivedDate.isValid()
            ? Util.globalDateFormatString(sampleReceivedDate)
            : null,

        processBeginDate:
          processBeginDate && processBeginDate.isValid()
            ? Util.globalDateFormatString(processBeginDate)
            : null,

        processEndDate:
          processEndDate && processEndDate.isValid()
            ? Util.globalDateFormatString(processEndDate)
            : null,

        sampleVerifiedDate:
          sampleVerifiedDate && sampleVerifiedDate.isValid()
            ? Util.globalDateFormatString(sampleVerifiedDate)
            : null,
        // processEndDate: Util.globalDateFormatString(processEndDate),
        // sampleVerifiedDate: Util.globalDateFormatString(sampleVerifiedDate),
        duplicateCheckInd: this.newRecord.duplicateCheckInd,
        completionReportReceiptInd: this.newRecord.completionReportReceiptInd,
        packerSampleReceivedInd: this.newRecord.packerSampleReceivedInd,
        sampleDiscardedInd: this.newRecord.sampleDiscardedInd,
        sampleTopInFeetNbr: this.newRecord.sampleTopInFeetNbr,
        bottomFootageNbr: this.newRecord.bottomFootageNbr,
        sampleCnt: this.newRecord.sampleCnt,
        averageIntervalNbr: this.newRecord.averageIntervalNbr,
        missingIntervalInd: this.newRecord.missingIntervalInd,
        missingIntervalText: this.newRecord.missingIntervalText,
        sampleVerifiedBy: this.newRecord.sampleVerifiedBy,
        sampleCommentText: this.newRecord.sampleCommentText,
        commentText: this.newRecord.commentText,
        // processBeginDate: Util.globalDateFormatString(processBeginDate),
        processedBy: this.newRecord.processedBy,
      });
    } else {
      this.records[this.records.indexOf(this.newRecord)] = {
        createUserName: this.newRecord.createUserName,
        createTs: this.newRecord.createTs,
        bhAccessionKey: this.newRecord.bhAccessionKey,
        bhSampleKey: this.newRecord.bhSampleKey,
        stgBhIndexKey: this.newRecord.stgBhIndexKey,
        //sampleReceivedDate: Util.globalDateFormatString(sampleReceivedDate),
        sampleReceivedDate:
          sampleReceivedDate && sampleReceivedDate.isValid()
            ? Util.globalDateFormatString(sampleReceivedDate)
            : null,

        processBeginDate:
          processBeginDate && processBeginDate.isValid()
            ? Util.globalDateFormatString(processBeginDate)
            : null,

        processEndDate:
          processEndDate && processEndDate.isValid()
            ? Util.globalDateFormatString(processEndDate)
            : null,

        sampleVerifiedDate:
          sampleVerifiedDate && sampleVerifiedDate.isValid()
            ? Util.globalDateFormatString(sampleVerifiedDate)
            : null,
        recoveryTypeKey: this.newRecord.recoveryTypeKey,
        recoveryTypeKeyId: this.newRecord.recoveryTypeKeyId,
        sampleUnitName: this.newRecord.sampleUnitName,
        roomId: this.newRecord.roomId,
        roomText: this.newRecord.roomText,
       // processEndDate: Util.globalDateFormatString(processEndDate),
       // sampleVerifiedDate: Util.globalDateFormatString(sampleVerifiedDate),
        duplicateCheckInd: this.newRecord.duplicateCheckInd,
        completionReportReceiptInd: this.newRecord.completionReportReceiptInd,
        packerSampleReceivedInd: this.newRecord.packerSampleReceivedInd,
        sampleDiscardedInd: this.newRecord.sampleDiscardedInd,
        sampleTopInFeetNbr: this.newRecord.sampleTopInFeetNbr,
        bottomFootageNbr: this.newRecord.bottomFootageNbr,
        sampleCnt: this.newRecord.sampleCnt,
        averageIntervalNbr: this.newRecord.averageIntervalNbr,
        missingIntervalInd: this.newRecord.missingIntervalInd,
        missingIntervalText: this.newRecord.missingIntervalText,
        sampleVerifiedBy: this.newRecord.sampleVerifiedBy,
        sampleCommentText: this.newRecord.sampleCommentText,
        commentText: this.newRecord.commentText,
        // processBeginDate: Util.globalDateFormatString(processBeginDate),
        processedBy: this.newRecord.processedBy,
      };
    }
    this.newRecord = {
      createUserName: '',
      createTs: '',
      bhAccessionKey: '',
      bhSampleKey: '',
      stgBhIndexKey: '',
      sampleReceivedDate: '',
      recoveryTypeKey: '',
      recoveryTypeKeyId: '',
      sampleUnitName: '',
      roomId: '',
      roomText: '',
      processEndDate: '',
      sampleVerifiedDate: '',
      duplicateCheckInd: '',
      completionReportReceiptInd: '',
      packerSampleReceivedInd: '',
      sampleDiscardedInd: '',
      sampleTopInFeetNbr: null,
      bottomFootageNbr: null,
      sampleCnt: null,
      averageIntervalNbr: null,
      missingIntervalInd: '',
      missingIntervalText: '',
      sampleVerifiedBy: '',
      sampleCommentText: '',
      commentText: '',
      processBeginDate: null,
      processedBy: localStorage.getItem('userName'),
    };
    this.isSave = false;
    this.service.inventoryWellData.deliveries = this.records;
    //this.resetCalendar();
    $('#createModal').modal('hide');
  }

  // resetCalendar() {
  //   this.resetDeliveredOnDate();
  //   this.resetProcessingStartedOnDate();
  //   this.resetProcessingFinishedOnDate();
  //   this.checkedOnDateOptions = {
  //     dateFormat: 'mm/dd/yyyy',
  //     height: '30px',
  //     disableSince: {
  //       year: this.tomorrow.year(),
  //       month: this.tomorrow.month() + 1,
  //       day: this.tomorrow.date(),
  //     },
  //     disableUntil: {
  //       year: 1799,
  //       month: 12,
  //       day: 31,
  //     },
  //   };
  // }

  stopNewRecord() {
    $('#createModal').modal('hide');
    if (this.editMode) {
      this.records[this.records.indexOf(this.newRecord)] = JSON.parse(
        this.backupRecord
      );
      this.editMode = false;
    }
    this.disableDeliveryDate = false;
    this.isSave = false;
    //this.resetCalendar();
    this.newRecord = {
      createUserName: '',
      createTs: '',
      bhAccessionKey: '',
      bhSampleKey: '',
      stgBhIndexKey: '',
      sampleReceivedDate: '',
      recoveryTypeKey: '',
      recoveryTypeKeyId: '',
      sampleUnitName: '',
      roomId: '',
      roomText: '',
      processEndDate: '',
      sampleVerifiedDate: '',
      duplicateCheckInd: '',
      completionReportReceiptInd: '',
      packerSampleReceivedInd: '',
      sampleDiscardedInd: '',
      sampleTopInFeetNbr: null,
      bottomFootageNbr: null,
      sampleCnt: null,
      averageIntervalNbr: null,
      missingIntervalInd: '',
      missingIntervalText: '',
      sampleVerifiedBy: '',
      sampleCommentText: '',
      commentText: '',
      processBeginDate: null,
      processedBy: localStorage.getItem('userName'),
    };
    if (this.records.length <= 0) {
      window.history.go(-1);
    }
  }

  beginEdit(record) {
    $('#createModal').modal('show');
    this.newRecord = record;
    this.backupRecord = JSON.stringify(record);
    this.editMode = true;
    this.isSave = false;
    //this.beginEditDeliveryDate(record.sampleReceivedDate);
    //this.beginEditProcessStart(record.processBeginDate);
    // need to convert dates to objects for editing
    var tmpDate = moment(record.sampleReceivedDate, 'MM/DD/YYYY');
  //   record.sampleReceivedDate = {
  //     date: {
  //       year: tmpDate.year(),
  //       month: tmpDate.month() + 1,
  //       day: tmpDate.date(),
  //     },
  //   };

  //   if (record.processEndDate) {
  //     tmpDate = moment(record.processEndDate, 'MM/DD/YYYY');
  //     record.processEndDate = {
  //       date: {
  //         year: tmpDate.year(),
  //         month: tmpDate.month() + 1,
  //         day: tmpDate.date(),
  //       },
  //     };
  //   }
  //   if (record.sampleVerifiedDate) {
  //     tmpDate = moment(record.sampleVerifiedDate, 'MM/DD/YYYY');
  //     record.sampleVerifiedDate = {
  //       date: {
  //         year: tmpDate.year(),
  //         month: tmpDate.month() + 1,
  //         day: tmpDate.date(),
  //       },
  //     };
  //   }

  //   if(record.processBeginDate){
  //   tmpDate = moment(record.processBeginDate, 'MM/DD/YYYY');
  //   record.processBeginDate = {
  //     date: {
  //       year: tmpDate.year(),
  //       month: tmpDate.month() + 1,
  //       day: tmpDate.date(),
  //     },
  //   };
  //  }
    record.sampleReceivedDate = moment(record.sampleReceivedDate, 'MM/DD/YYYY').format('YYYY-MM-DD');
    record.processBeginDate = moment(record.processBeginDate, 'MM/DD/YYYY').format('YYYY-MM-DD');

    if (record.processEndDate) {
      record.processEndDate = moment(record.processEndDate, 'MM/DD/YYYY').format('YYYY-MM-DD');
    }

    if (record.sampleVerifiedDate) {
      record.sampleVerifiedDate = moment(record.sampleVerifiedDate, 'MM/DD/YYYY').format('YYYY-MM-DD');
    }
  }
  // beginEditDeliveryDate(date) {
  //   this.disableDeliveryDate = false;
  //   if (date) {
  //     let deliverDate = moment(date, 'MM/DD/YYYY');
  //     let predeliveryDate = deliverDate.date(deliverDate.date() - 1);
  //     this.processBeginDateOptions = {
  //       dateFormat: 'mm/dd/yyyy',
  //       height: '30px',
  //       disableUntil: {
  //         year: moment(predeliveryDate).year(),
  //         month: moment(predeliveryDate).month() + 1,
  //         day: moment(predeliveryDate).date(),
  //       },
  //     };
  //     this.disableDeliveryDate = true;
  //   } else {
  //     this.newRecord.sampleVerifiedDate = '';
  //     this.newRecord.processEndDate = '';
  //     this.newRecord.processBeginDate = '';
  //     // this.resetDeliveredOnDate();
  //     // this.resetProcessingStartedOnDate();
  //     // this.resetProcessingFinishedOnDate();
  //   }
  // }
  // beginEditProcessStart(date) {
  //   if (date) {
  //     let deliverDate = moment(date, 'MM/DD/YYYY');
  //     let predeliveryDate = deliverDate.date(deliverDate.date() - 1);

  //     this.processEndDateOptions = {
  //       dateFormat: 'mm/dd/yyyy',
  //       height: '30px',
  //       disableUntil: {
  //         year: moment(predeliveryDate).year(),
  //         month: moment(predeliveryDate).month() + 1,
  //         day: moment(predeliveryDate).date(),
  //       },
  //     };
  //     this.sampleReceivedDateOptions = {
  //       dateFormat: 'mm/dd/yyyy',
  //       height: '30px',
  //       disableSince: {
  //         year: moment(predeliveryDate).year(),
  //         month: moment(predeliveryDate).month() + 1,
  //         day: moment(predeliveryDate).date() + 2,
  //       },
  //     };
  //   } else {
  //     this.newRecord.processEndDate = '';
  //     this.newRecord.sampleReceivedDate = '';
  //     // this.resetDeliveredOnDate();
  //     // this.resetProcessingFinishedOnDate();
  //     // this.resetProcessingStartedOnDate();
  //   }
  // }

  deleteRecord() {
    var index = this.records.indexOf(this.service.deleteRecord);
    this.records.splice(index, 1);
    this.service.inventoryWellData.deliveries = this.records;
  }
  
  deletebhAccessionKey(record) {
    this.service.deleteRecord = record;
  }

  goBack() {
    localStorage.setItem('activetab', 'Designated-Inventory-Well-tab');
  }

  // resetDeliveredOnDate() {
  //   this.sampleReceivedDateOptions = {
  //     dateFormat: 'mm/dd/yyyy',
  //     height: '30px',
  //     disableSince: {
  //       year: this.tomorrow.year(),
  //       month: this.tomorrow.month() + 1,
  //       day: this.tomorrow.date(),
  //     },
  //     disableUntil: {
  //       year: 1799,
  //       month: 12,
  //       day: 31,
  //     },
  //   };
  // }
  // resetProcessingStartedOnDate() {
  //   this.processBeginDateOptions = {
  //     dateFormat: 'mm/dd/yyyy',
  //     height: '30px',
  //     disableSince: {
  //       year: this.tomorrow.year(),
  //       month: this.tomorrow.month() + 1,
  //       day: this.tomorrow.date(),
  //     },
  //     disableUntil: {
  //       year: 1799,
  //       month: 12,
  //       day: 31,
  //     },
  //   };
  // }
  // resetProcessingFinishedOnDate() {
  //   this.processEndDateOptions = {
  //     dateFormat: 'mm/dd/yyyy',
  //     height: '30px',
  //     disableSince: {
  //       year: this.tomorrow.year(),
  //       month: this.tomorrow.month() + 1,
  //       day: this.tomorrow.date(),
  //     },
  //     disableUntil: {
  //       year: 1799,
  //       month: 12,
  //       day: 31,
  //     },
  //   };
  // }

  activateField() {
    if (this.newRecord.duplicateCheckInd) {
      this.newRecord.sampleVerifiedBy = localStorage.getItem('userName');
    } else {
      this.newRecord.sampleVerifiedBy = '';
    }
  }
}
