import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { Constants } from '@constant/app.constants';
// import {
//   MyDatePickerModule,
//   IMyDateModel,
//   IMyInputFieldChanged,
// } from 'mydatepicker';
import { Util } from '@util/app.util';
import { TemporaryBoreholeInformationService } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information.service';
import { boreholeAccessonService } from '@components/BoreholeAccession/borehole-accession.service';
import moment from 'moment';
import { Location } from '@angular/common';
import { TemporaryBoreholeInformationModel } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information.model';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiFetchService } from '@app/Modules/api-fetch.service';
import { ToastrService } from 'ngx-toastr';
declare var $: any;


@Component({
    selector: 'app-temporary-borehole-document-deliveries-tab',
    templateUrl: './temporary-borehole-document-deliveries-tab.component.html',
    standalone: false
})
export class TemporaryBoreholeDocumentDeliveriesTabComponent implements OnInit {
  //#Region Properties
  //@Input() inventoryWellData: TemporaryBoreholeInformationModel;
  @Input() wellInfo: any;
  @Input() data: TemporaryBoreholeInformationModel;
  @Input() loadInViewOrEdit: any;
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
  public documentStorageLocationConfig;
  public tomorrow = moment();
  // public sampleReceivedDateOptions: MyDatePickerModule;
  // public processBeginDateOptions: MyDatePickerModule;
  // public processEndDateOptions: MyDatePickerModule;
  // public docVerifiedDateOptions: MyDatePickerModule;

  public WellUseConfig = this.appConstant.WellUseConfig;
  public isSave = false;
  public editMode = false;
  public backupRecord: any;
  public isNewWell;
  deletingRecord: any;

  public errorMessage;
  validateProcessFinishOn = true;
  bhProjectAssocKey: string;
  bhPublicationAssocKey: string;
  wellTypeKey: number;
  screenName: string;
  filteredValues1;
  dateError = '';

  public documentTypeList: any[];

  gplNumber;

  role = localStorage.getItem('role');
  canAdd =
    this.role &&
    ['Business Administrator', 'Data Entry', 'Business User'].indexOf(
      this.role
    ) < 0;

  //End Region

  public newRecord = {
    createTs: '',
    sampleReceivedDate: '',
    processEndDate: '',
    duplicateCheckInd: '',
    commentText: '',
    processBeginDate: null,
    processedBy: localStorage.getItem('userName'),
    docPhysicalLocationText: '',
    docTypeKey: 0,
    docTypeName: '',
    documentDiscardedInd: '',
    documentFormatName: '',
    multipleRecordInd: '',
    conditionCode: '',
    docVerifiedBy: '',
    docVerifiedDate: '',
  };

  public records = [];
  editingIndex: number = -1;   // ✅ ADD HERE
  geologistSuggestionList = ['foo', 'bar', 'bat', 'baaaaz'];
  filteredValues = [];
  autoSuggestCursorIndex = 0;
  MAX_AUTOSUGGEST_RESULTS = 6;
  lastMouseX = 0;
  lastMouseY = 0;

  constructor(
    public location: Location,
    public service: TemporaryBoreholeInformationService,
    public accessionService: boreholeAccessonService,
    public activatedRoute: ActivatedRoute,
    public router: Router,
    private apiService: ApiFetchService,
    public toastrService: ToastrService
  ) {}

  ngOnInit() {
    localStorage.setItem('activetab', 'Non-Designated-Additional-Well-tab');
    localStorage.setItem('activemenu', 'boreholed');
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
    // this.docVerifiedDateOptions = {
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
    this.getDocumentTypeDropdown();

    if (this.service.wellTypeKey && this.service.wellTypeKey != 0) {
      this.isNewWell = false;
      if (this.wellInfo.screenName == 'documentProcessing') {
        this.service
          .getDeliveries(
            'DocAccession/getDocAccessionByStgBhQueueKey?stgBhQueueKey=',
            this.service.wellTypeKey
          )
          .then((data) => {
            //this.records = data.contents;
            this.records = [];
            for (var i = 0; i < data.contents.length; i++) {
              let fetched = data.contents[i];
              this.records.push({
                createTs: fetched.createTs,
                sampleReceivedDate: fetched.delivery,
                processEndDate: fetched.finishDate,
                duplicateCheckInd: fetched.dupCheck == 'Y' ? true : false,
                commentText: fetched.comments,
                processBeginDate: fetched.startDate,
                processedBy: fetched.processedBy,
                docPhysicalLocationText: fetched.docPhysicalLocationText,
                docTypeKey: fetched.docTypeKey,
                docTypeName: fetched.docTypeName,
                documentDiscardedInd:
                  fetched.documentDiscardedInd == 'Y' ? true : false,
                documentFormatName: fetched.documentFormatName,
                multipleRecordInd:
                  fetched.multipleRecordInd == 'Y' ? true : false,
                conditionCode: fetched.conditionKey,
                docVerifiedBy: fetched.docVerifiedBy,
                docVerifiedDate: fetched.docVerifiedDate,
                docAccessionKey: fetched.docAccessionKey
              });
            }
            this.service.inventoryWellData.deliveries = this.records;
            this.documentFormatChange();
            this.checkGPL(true);
          });
      }
    } else {
      this.documentFormatChange();
      this.isNewWell = true;
      $('#createModal').modal({ backdrop: 'static', keyboard: false });
      $('#createModal').modal('show');
    }
    this.service.getGeologists().then((res: any) => {
      this.geologistSuggestionList = res.contents.map((item) => item.name);
    });
  }
  ngOnChanges(change) {}
  handleClick(e) {
    if (e.target && e.target.name && e.target.name == 'processedBy') {
      return;
    } else {
      this.filteredValues = [];
      this.filteredValues1 = [];
    }
  }

  setProcessedBy(item, el) {
    if (el == 'docVerifiedBy') {
      this.newRecord.docVerifiedBy = item;
    } else {
      this.newRecord.processedBy = item;
    }
    this.filteredValues = [];
    this.filteredValues1 = [];
    this.autoSuggestCursorIndex = 0;
  }

  documentFormatChange() {
    if (this.newRecord.documentFormatName == 'Digital') {
      this.documentStorageLocationConfig = {
        ...this.appConstant.FileLocationConfig,
        isRequired: true,
      };
    } else {
      this.documentStorageLocationConfig = {
        ...this.appConstant.DocumentStorageLocationConfig,
      };
    }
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
    if (el == 'docVerifiedBy') {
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

  getDocumentTypeDropdown() {
    this.accessionService
      .getDocumentProcessingDocumentTypeDropdown()
      .then((response) => {
        if (response) {
          this.documentTypeList = response;
        }
      });
  }

  updateDeliveriesTab() {
    this.formSubmitStatus = true;
    this.service.tabIndex = 4;

    this.messageEvent.emit();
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
  // onDeliveredDateChange(event) {
  //   if (event.jsdate) {
  //     var date = moment(
  //       event.date.month + '/' + event.date.day + '/' + event.date.year,
  //       'MM/DD/YYYY'
  //     );
  //     date.date(date.date() - 1);
  //     this.processBeginDateOptions = {
  //       dateFormat: 'mm/dd/yyyy',
  //       height: '30px',
  //       disableUntil: {
  //         year: date.year(),
  //         month: date.month() + 1,
  //         day: date.date(),
  //       },
  //       disableSince: {
  //         year: this.tomorrow.year(),
  //         month: this.tomorrow.month() + 1,
  //         day: this.tomorrow.date(),
  //       },
  //     };

  //     if (!this.newRecord.processBeginDate) {
  //       this.processEndDateOptions = {
  //         dateFormat: 'mm/dd/yyyy',
  //         height: '30px',
  //         disableUntil: {
  //           year: date.year(),
  //           month: date.month() + 1,
  //           day: date.date(),
  //         },
  //         disableSince: {
  //           year: this.tomorrow.year(),
  //           month: this.tomorrow.month() + 1,
  //           day: this.tomorrow.date(),
  //         },
  //       };
  //     }

  //     this.docVerifiedDateOptions = {
  //       dateFormat: 'mm/dd/yyyy',
  //       height: '30px',
  //       disableUntil: {
  //         year: date.year(),
  //         month: date.month() + 1,
  //         day: date.date(),
  //       },
  //       disableSince: {
  //         year: this.tomorrow.year(),
  //         month: this.tomorrow.month() + 1,
  //         day: this.tomorrow.date(),
  //       },
  //     };
  //   } else {
  //     this.newRecord.processEndDate = '';
  //     this.newRecord.sampleReceivedDate = '';
  //     this.newRecord.processBeginDate = '';
  //     this.resetDeliveredOnDate();
  //     this.resetProcessingStartedOnDate();
  //     this.resetProcessingFinishedOnDate();
  //   }
  //   this.newRecord.processEndDate = '';
  //   this.newRecord.processBeginDate = '';
  // }

  // onStartDateChanged(event) {
  //   if (event.jsdate) {
  //     var date = moment(
  //       event.date.month + '/' + event.date.day + '/' + event.date.year,
  //       'MM/DD/YYYY'
  //     );
  //     date.date(date.date() - 1);
  //     let deliverDate = moment(event.jsdate, 'MM/DD/YYYY');
  //     let predeliveryDate = deliverDate.date(deliverDate.date() - 1);
  //     this.processEndDateOptions = {
  //       dateFormat: 'mm/dd/yyyy',
  //       height: '30px',
  //       disableUntil: {
  //         year: date.year(),
  //         month: date.month() + 1,
  //         day: date.date(),
  //       },
  //       disableSince: {
  //         year: this.tomorrow.year(),
  //         month: this.tomorrow.month() + 1,
  //         day: this.tomorrow.date(),
  //       },
  //     };
  //     this.sampleReceivedDateOptions = {
  //       dateFormat: 'mm/dd/yyyy',
  //       height: '30px',
  //       disableSince: {
  //         year: moment(predeliveryDate, 'MM/DD/YYYY').year(),
  //         month: moment(predeliveryDate, 'MM/DD/YYYY').month() + 1,
  //         day: moment(predeliveryDate, 'MM/DD/YYYY').date() + 2,
  //       },
  //     };
  //   } else {
  //     this.newRecord.processEndDate = '';
  //     this.newRecord.sampleReceivedDate = '';
  //     this.resetDeliveredOnDate();
  //     this.resetProcessingFinishedOnDate();
  //   }
  //   this.newRecord.processEndDate = '';
  // }

  // onFinishedDateChanged() {}

  // validateDates() {
  //   this.dateError = '';
  //   let valid = true;
  //   if (this.newRecord.sampleReceivedDate && this.newRecord.processBeginDate) {
  //     if (
  //       this.newRecord.sampleReceivedDate['epoc'] >
  //       this.newRecord.processBeginDate['epoc']
  //     ) {
  //       this.dateError +=
  //         'Processing Started On should be after or equal to Delivered On Date \n';
  //       valid = false;
  //     }
  //   }

  //   if (this.newRecord.processBeginDate && this.newRecord.processEndDate) {
  //     if (
  //       this.newRecord.processBeginDate['epoc'] >
  //       this.newRecord.processEndDate['epoc']
  //     ) {
  //       this.dateError +=
  //         'Processing Finished On should be after or equal to Processing Started On \n';
  //       valid = false;
  //     }
  //   }

  //   if (this.newRecord.sampleReceivedDate && this.newRecord.docVerifiedDate) {
  //     if (
  //       this.newRecord.sampleReceivedDate['epoc'] >
  //       this.newRecord.docVerifiedDate['epoc']
  //     ) {
  //       this.dateError +=
  //         'Checked On date should be after or equal to Delivered On Date \n';
  //       valid = false;
  //     }
  //   }

  //   return valid;
  // }

  validateDates() {
  this.dateError = '';
  let valid = true;

  const delivered = this.newRecord.sampleReceivedDate
  ? moment(this.newRecord.sampleReceivedDate, moment.ISO_8601, true)
  : null;

  const start = this.newRecord.processBeginDate
    ? moment(this.newRecord.processBeginDate, moment.ISO_8601, true)
    : null;

  const end = this.newRecord.processEndDate
    ? moment(this.newRecord.processEndDate, moment.ISO_8601, true)
    : null;

  const verified = this.newRecord.docVerifiedDate
    ? moment(this.newRecord.docVerifiedDate, moment.ISO_8601, true)
    : null;

 if (delivered && delivered.isValid() && start && start.isValid()) {
  if (start.isBefore(delivered)) {
    this.dateError += 'Processing Started On should be after or equal to Delivered On Date \n';
    valid = false;
  }
}

if (start && start.isValid() && end && end.isValid()) {
  if (end.isBefore(start)) {
    this.dateError += 'Processing Finished On should be after or equal to Processing Started On \n';
    valid = false;
  }
}

if (delivered && delivered.isValid() && verified && verified.isValid()) {
  if (verified.isBefore(delivered)) {
    this.dateError += 'Checked On date should be after or equal to Delivered On Date \n';
    valid = false;
  }
}

  return valid;
}
  async getDocumentTypeName(docTypeKey) {
    await this.service
      .getDocumentTypeName()
      .then((response) => {
        response.forEach((element) => {
          if (element.id == docTypeKey) {
            this.newRecord.docTypeName = element.displayName;
          }
        });
      })
      .catch((error) => console.log(error));
  }
  async createRecord() {
    this.isSave = true;
    // do validation
    if (!this.validateDates()) return;
    if (!this.newRecord.processedBy) return;
    if (!this.newRecord.docVerifiedDate && this.newRecord.duplicateCheckInd)
      return;
    if (!this.newRecord.docVerifiedBy && this.newRecord.duplicateCheckInd)
      return;
    if (!this.validateProcessFinishOn) return;
    if (!this.newRecord.sampleReceivedDate) return;
    if (!this.newRecord.processBeginDate) return;
    // if (!this.newRecord.processEndDate) return;
    if (!this.newRecord.docTypeKey) return;
    if (this.newRecord.docTypeKey && this.newRecord.docTypeKey == 0) return;
    if (!this.newRecord.docPhysicalLocationText) return;
    if (!this.newRecord.documentFormatName) return;
    await this.getDocumentTypeName(this.newRecord.docTypeKey);
    if (!this.newRecord.docTypeName) return;
    // if(this.newRecord.documentFormatName && this.newRecord.documentFormatName=='Please Select') return;
    // var sampleReceivedDate = moment();
    // sampleReceivedDate.year(this.newRecord.sampleReceivedDate['date'].year);
    // sampleReceivedDate.month(
    //   this.newRecord.sampleReceivedDate['date'].month - 1
    // );
    // sampleReceivedDate.date(this.newRecord.sampleReceivedDate['date'].day);

    // if (this.newRecord.processEndDate) {
    //   var processEndDate = moment();
    //   processEndDate.year(this.newRecord.processEndDate['date'].year);
    //   processEndDate.month(this.newRecord.processEndDate['date'].month - 1);
    //   processEndDate.date(this.newRecord.processEndDate['date'].day);
    // }

    // var processBeginDate = moment();
    // processBeginDate.year(this.newRecord.processBeginDate['date'].year);
    // processBeginDate.month(this.newRecord.processBeginDate['date'].month - 1);
    // processBeginDate.date(this.newRecord.processBeginDate['date'].day);

    // if (this.newRecord.docVerifiedDate) {
    //   var docVerifiedDate = moment();
    //   docVerifiedDate.year(this.newRecord.docVerifiedDate['date'].year);
    //   docVerifiedDate.month(this.newRecord.docVerifiedDate['date'].month - 1);
    //   docVerifiedDate.date(this.newRecord.docVerifiedDate['date'].day);
    // }
    const sampleReceivedDate = moment(this.newRecord.sampleReceivedDate, moment.ISO_8601, true);
    const processBeginDate = moment(this.newRecord.processBeginDate, moment.ISO_8601, true);
    const processEndDate = this.newRecord.processEndDate
      ? moment(this.newRecord.processEndDate, moment.ISO_8601, true)
      : null;
    const docVerifiedDate = this.newRecord.docVerifiedDate
      ? moment(this.newRecord.docVerifiedDate, moment.ISO_8601, true)
      : null;

    if (!this.editMode) {
      this.records.push({
        createTs: this.newRecord.createTs,
        sampleReceivedDate: Util.globalDateFormatString(sampleReceivedDate),
        processEndDate: processEndDate
          ? Util.globalDateFormatString(processEndDate)
          : '',
        duplicateCheckInd: this.newRecord.duplicateCheckInd,
        commentText: this.newRecord.commentText,
        processBeginDate: Util.globalDateFormatString(processBeginDate),
        processedBy: this.newRecord.processedBy,
        docTypeKey: this.newRecord.docTypeKey,
        docTypeName: this.newRecord.docTypeName,
        docPhysicalLocationText: this.newRecord.docPhysicalLocationText,
        documentDiscardedInd: this.newRecord.documentDiscardedInd,
        documentFormatName: this.newRecord.documentFormatName,
        multipleRecordInd: this.newRecord.multipleRecordInd,
        conditionCode: this.newRecord.conditionCode,
        docVerifiedBy: this.newRecord.docVerifiedBy,
        docVerifiedDate: docVerifiedDate
          ? Util.globalDateFormatString(docVerifiedDate)
          : '',
      });
    } else {
      this.records[this.editingIndex] = {
        createTs: this.newRecord.createTs,
        sampleReceivedDate: Util.globalDateFormatString(sampleReceivedDate),
        processEndDate: processEndDate
          ? Util.globalDateFormatString(processEndDate)
          : '',
        duplicateCheckInd: this.newRecord.duplicateCheckInd,
        commentText: this.newRecord.commentText,
        processBeginDate: Util.globalDateFormatString(processBeginDate),
        processedBy: this.newRecord.processedBy,
        docTypeKey: this.newRecord.docTypeKey,
        docTypeName: this.newRecord.docTypeName,
        docPhysicalLocationText: this.newRecord.docPhysicalLocationText,
        documentDiscardedInd: this.newRecord.documentDiscardedInd,
        documentFormatName: this.newRecord.documentFormatName,
        multipleRecordInd: this.newRecord.multipleRecordInd,
        conditionCode: this.newRecord.conditionCode,
        docVerifiedBy: this.newRecord.docVerifiedBy,
        docVerifiedDate: docVerifiedDate
          ? Util.globalDateFormatString(docVerifiedDate)
          : '',
      };
      this.editMode = false;
      this.editingIndex = -1;
    }
    this.newRecord = {
      createTs: '',
      // sampleReceivedDate: '',
      // processEndDate: '',
      duplicateCheckInd: '',
      commentText: '',
      //processBeginDate: null,
      sampleReceivedDate: '',
      processBeginDate: '',
      processEndDate: '',
      docVerifiedDate: '',
      processedBy: localStorage.getItem('userName'),
      docPhysicalLocationText: '',
      docTypeKey: 0,
      docTypeName: '',
      documentDiscardedInd: null,
      documentFormatName: '',
      multipleRecordInd: null,
      conditionCode: '',
      docVerifiedBy: '',
      //docVerifiedDate: '',
    };
    this.isSave = false;
    this.service.inventoryWellData.deliveries = this.records;
    this.checkGPL(false);
    // this.resetDeliveredOnDate();
    // this.resetProcessingStartedOnDate();
    // this.resetProcessingFinishedOnDate();
    $('#createModal').modal('hide');
  }
  checkGPL(firstFetch) {
    this.service.inventoryWellData.hasGPL = false;
    if (
      this.service.inventoryWellData.deliveries &&
      this.service.inventoryWellData.deliveries.length > 0
    ) {
      for (
        var i = 0;
        i < this.service.inventoryWellData.deliveries.length;
        i++
      ) {
        if (this.service.inventoryWellData.deliveries[i].docTypeKey == 'GPL') {
          this.service.inventoryWellData.hasGPL = true;
        }
      }
    }
    if (firstFetch) {
      if (
        this.service.inventoryWellData.locationTab.apiCountyCodeKey != '' &&
        this.service.inventoryWellData.hasGPL
      ) {
        this.service.inventoryWellData.saveGPL = true;
      }
    }
  }
  stopNewRecord() {
    $('#createModal').modal('hide');
    if (this.editMode) {
      this.records[this.records.indexOf(this.newRecord)] = JSON.parse(
        this.backupRecord
      );
    }
    this.isSave = false;
    this.editMode = false;
    this.newRecord = {
      createTs: '',
      sampleReceivedDate: '',
      processEndDate: '',
      duplicateCheckInd: '',
      commentText: '',
      processBeginDate: null,
      processedBy: localStorage.getItem('userName'),
      docPhysicalLocationText: '',
      docTypeKey: 0,
      docTypeName: '',
      documentDiscardedInd: null,
      documentFormatName: '',
      multipleRecordInd: null,
      conditionCode: '',
      docVerifiedBy: '',
      docVerifiedDate: '',
    };
    if (this.records.length <= 0) {
      window.history.go(-1);
    }
  }

  beginEdit(record) {
    $('#createModal').modal('show');
    this.newRecord = { ...record };
    this.documentFormatChange();
    this.backupRecord = JSON.stringify(record);
    this.editMode = true;
    this.isSave = false;
    // need to convert dates to objects for editing
    this.editingIndex = this.records.indexOf(record);
    if (this.newRecord.conditionCode === null)
      this.newRecord.conditionCode = '';
    // var tmpDate = moment(record.sampleReceivedDate, 'MM/DD/YYYY');
    // record.sampleReceivedDate = {
    //   date: {
    //     year: tmpDate.year(),
    //     month: tmpDate.month() + 1,
    //     day: tmpDate.date(),
    //   },
    // };
    // tmpDate = moment(record.processEndDate, 'MM/DD/YYYY');
    // if (record.processEndDate) {
    //   record.processEndDate = {
    //     date: {
    //       year: tmpDate.year(),
    //       month: tmpDate.month() + 1,
    //       day: tmpDate.date(),
    //     },
    //   };
    // }
    // tmpDate = moment(record.processBeginDate, 'MM/DD/YYYY');
    // record.processBeginDate = {
    //   date: {
    //     year: tmpDate.year(),
    //     month: tmpDate.month() + 1,
    //     day: tmpDate.date(),
    //   },
    // };
    // tmpDate = moment(record.docVerifiedDate, 'MM/DD/YYYY');
    // if (record.docVerifiedDate) {
    //   record.docVerifiedDate = {
    //     date: {
    //       year: tmpDate.year(),
    //       month: tmpDate.month() + 1,
    //       day: tmpDate.date(),
    //     },
    //   };
    // }

    // Convert string → ISO string (or Date)
 this.newRecord.sampleReceivedDate = record.sampleReceivedDate
  ? moment(record.sampleReceivedDate, 'MM/DD/YYYY').format('YYYY-MM-DD')
  : '';

this.newRecord.processBeginDate = record.processBeginDate
  ? moment(record.processBeginDate, 'MM/DD/YYYY').format('YYYY-MM-DD')
  : '';

this.newRecord.processEndDate = record.processEndDate
  ? moment(record.processEndDate, 'MM/DD/YYYY').format('YYYY-MM-DD')
  : '';

this.newRecord.docVerifiedDate = record.docVerifiedDate
  ? moment(record.docVerifiedDate, 'MM/DD/YYYY').format('YYYY-MM-DD')
  : '';
  }

  deleteRecord() {
    var index = this.records.indexOf(this.deletingRecord);
    this.records.splice(index, 1);
    this.service.deleteDeliveryDetail(this.deletingRecord.docAccessionKey).then(response => {
      if (response.status.Status == 'Delete') {
        this.toastrService.success(response.status.Value);
      }else{
        this.toastrService.error(response.status.Value);
      }
  });
}
  
  cancelDeleteRow() {
    this.deletingRecord = {};
  }

  setDeletingRecord(record) {
    this.deletingRecord = record;
  }

  goBack() {
    localStorage.setItem('activetab', 'Designated-Additional-Well-tab');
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
      this.newRecord.docVerifiedBy = localStorage.getItem('userName');
    } else {
      this.newRecord.docVerifiedBy = '';
    }
  }

  deleteGeoPhysicalLog(data: any) {
    return this.apiService
      .fetchData('GeophysicalLogIndexe/customDelete', 'POST', data)
      .then((response: any) => response);
  }
}
