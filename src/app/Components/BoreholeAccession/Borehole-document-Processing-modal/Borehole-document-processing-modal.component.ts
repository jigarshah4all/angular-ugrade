import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  OnChanges,
  ElementRef,
  ViewChild,
} from '@angular/core';
import { Util } from '@util/app.util';
import { Router, ActivatedRoute } from '@angular/router';
import { Constants } from '@constant/app.constants';
import { DatePipe } from '@angular/common';
import {
  UntypedFormGroup,
  UntypedFormControl,
  Validators,
  //FormArray,
  UntypedFormBuilder,
} from '@angular/forms';
import { boreholeAccessonService } from '@components/BoreholeAccession/borehole-accession.service';
// import { IMyOptions, IMyDateModel, IMyInputFieldChanged } from 'mydatepicker';
import { ToastrService } from 'ngx-toastr';
//import { error } from 'util';
//import { MatAutocomplete } from '@angular/material/autocomplete';
// import { MyDatePickerModule } from 'mydatepicker';
import moment from 'moment';
@Component({
    selector: 'app-Borehole-document-Processing-modal',
    templateUrl: './Borehole-document-processing-modal.component.html',
    styles: [],
    standalone: false
})
export class BoreholeDocumentProcessingModalComponent
  implements OnInit, OnChanges {
  @Input() header = 'Borehole Document - Delivery Details';
  @Input() ID;
  @Input() docAccessionKey: any;
  @Input() wellorAdditional: any;
  @Input() documentRefresh;
  @Input() wellNum: any;
  @Input() addtionalWellNumber: any;
  @Input() wellName: any;
  @Output() valueChange = new EventEmitter();
  validateProcessFinishOn = true;
  // docVerifiedDateOptions: MyDatePickerModule;
  // docVerifiedDateOptions: any;
  documentTypeList: any[];
  docdata: any;
  deliveryDate;
  docTypeKey;
  docPhysicalLocationText;
  duplicateCheckInd;
  processedBy;
  processBeginDate;
  processEndDate;
  commentText;
  sub;
  form;
  duplicateCheckIndval: string;
  verifiedBhQueueKeyValue: string;

  documentFormatName;
  documentDiscardedInd;
  multipleRecordInd;
  conditionCode;
  docVerifiedBy;
  docVerifiedDate;
  public documentStorageLocationConfig;
  processStartDate;
  deliveredDate;
  dateError = '';
  dateErrorMessage =
    'Processing Started On must be less than or equal Delivered On date';
  formSubmitStatus = false;

  geologistSuggestionList = ['foo', 'bar', 'bat', 'baaaaz'];
  filteredValues;
  filteredValues1;
  firstCall: boolean = true;
  autoSuggestCursorIndex = 0;
  MAX_AUTOSUGGEST_RESULTS = 6;
  lastMouseX = 0;
  lastMouseY = 0;
  enabledField: boolean;

  @ViewChild('closeModal', { static: false }) closeModal: ElementRef;
  appConstant = new Constants();
  constructor(
    public datePipe: DatePipe,
    public toastrService: ToastrService,
    public service: boreholeAccessonService,
    public route: ActivatedRoute,
    public router: Router,
    public fb: UntypedFormBuilder
  ) {}
  today = moment();
  BoreholedocumentProcessingForm: UntypedFormGroup;
  //public DatePickerOptionsStartedOn;
  //public myDatePickerOptions;
  //public DatePickerOptionsFinishedOn;
  ngOnInit() {
    // this.DatePickerOptionsStartedOn = {
    //   disableSince: {
    //     year: this.today.year(),
    //     month: this.today.month() + 1,
    //     day: this.today.date() + 1,
    //   },
    //   disableUntil: {
    //     year: 1799,
    //     month: 12,
    //     day: 31,
    //   },
    // };
    // this.myDatePickerOptions = {
    //   disableSince: {
    //     year: this.today.year(),
    //     month: this.today.month() + 1,
    //     day: this.today.date() + 1,
    //   },
    //   disableUntil: {
    //     year: 1799,
    //     month: 12,
    //     day: 31,
    //   },
    // };
    // this.DatePickerOptionsFinishedOn = {
    //   disableSince: {
    //     year: this.today.year(),
    //     month: this.today.month() + 1,
    //     day: this.today.date() + 1,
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
    //     year: this.today.year(),
    //     month: this.today.month() + 1,
    //     day: this.today.date() + 1,
    //   },
    //   disableUntil: {
    //     year: 1799,
    //     month: 12,
    //     day: 31,
    //   },
    // };
    // this.docAccessionKey=localStorage.getItem('Attachments')
    this.createForm();

    if (this.docAccessionKey && this.docAccessionKey != -1) {
      this.BinddocumentProcessingDetailsforUpdate(this.docAccessionKey);
    } else {
      this.createForm();
    }
    this.service.getGeologists().then((res: any) => {
      this.geologistSuggestionList = res.contents.map((item) => item.name);
    });
    this.getDocumentTypeDropdown();
  }
  ngOnChanges(change) {
    this.firstCall = true;
    // if (this.docAccessionKey && this.docAccessionKey != -1) {
    //   this.BinddocumentProcessingDetailsforUpdate(this.docAccessionKey);
    // } else {
    //   this.createForm();
    // }
    if (
      change.documentRefresh.currentValue !==
      change.documentRefresh.previousValue
    ) {
      if (this.docAccessionKey && this.docAccessionKey != -1) {
        this.BinddocumentProcessingDetailsforUpdate(this.docAccessionKey);
      } else {
        this.createForm();
      }
    }
  }

  handleClick(e) {
    if (e.target && e.target.name && e.target.name == 'processedBy') {
      return;
    } else {
      this.filteredValues = [];
    }
  }
  documentFormatChange() {
    if (
      this.BoreholedocumentProcessingForm.get('documentFormatName').value ==
      'Digital'
    ) {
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
  // onStartDateChanged(event: IMyDateModel) {
  //   let date = moment(
  //     event.date.month + '/' + event.date.day + '/' + event.date.year,
  //     'MM/DD/YYYY'
  //   );
  //   let deliverDate = moment(
  //     event.date.month + '/' + event.date.day + '/' + event.date.year,
  //     'MM/DD/YYYY'
  //   );
  //   let predeliveryDate = deliverDate.date(deliverDate.date() - 1);
  //   date.date(date.date() - 1);
  //   this.processStartDate = event.epoc;
  //   this.DatePickerOptionsFinishedOn = {
  //     dateFormat: 'mm/dd/yyyy',
  //     height: '30px',
  //     disableUntil: {
  //       year: date.year(),
  //       month: date.month() + 1,
  //       day: date.date(),
  //     },
  //     disableSince: {
  //       year: this.today.year(),
  //       month: this.today.month() + 1,
  //       day: this.today.date() + 1,
  //     },
  //   };
  //   this.myDatePickerOptions = {
  //     dateFormat: 'mm/dd/yyyy',
  //     height: '30px',
  //     disableSince: {
  //       year: moment(predeliveryDate).year(),
  //       month: moment(predeliveryDate).month() + 1,
  //       day: moment(predeliveryDate).date() + 2,
  //     },
  //     disableUntil: {
  //       year: 1799,
  //       month: 12,
  //       day: 31,
  //     },
  //   };
  //   // if (this.deliveredDate) {
  //   //   if (this.processStartDate > this.deliveredDate) {
  //   //     this.dateError = this.dateErrorMessage;
  //   //   } else {
  //   //     this.dateError = '';
  //   //   }
  //   // } else {
  //   //   if (
  //   //     this.processStartDate >
  //   //     moment(this.deliveryDate).valueOf() / 1000
  //   //   ) {
  //   //     this.dateError = this.dateErrorMessage;
  //   //   } else {
  //   //     this.dateError = '';
  //   //   }
  //   // }
  // }
  maxEndDate: string;
  onStartDateChanged(value: any) {
  const date = new Date(value);
  if (isNaN(date.getTime())) return;

  this.processStartDate = date.getTime();
  const prevDate = new Date(date);
  prevDate.setDate(prevDate.getDate() - 1);

  this.maxEndDate = this.formatDateLocal(prevDate);
  this.BoreholedocumentProcessingForm
    .get('processBeginDate')
    ?.setValue(this.formatDateLocal(date));
}


  // onDeliveryDate(event: IMyDateModel) {
  //   let date = moment(
  //     event.date.month + '/' + event.date.day + '/' + event.date.year,
  //     'MM/DD/YYYY'
  //   );
  //   date.date(date.date() - 1);
  //   this.DatePickerOptionsStartedOn = {
  //     dateFormat: 'mm/dd/yyyy',
  //     height: '30px',
  //     disableUntil: {
  //       year: date.year(),
  //       month: date.month() + 1,
  //       day: date.date(),
  //     },
  //     disableSince: {
  //       year: this.today.year(),
  //       month: this.today.month() + 1,
  //       day: this.today.date() + 1,
  //     },
  //   };
  //   if (!this.BoreholedocumentProcessingForm.get('processBeginDate').value) {
  //     this.DatePickerOptionsFinishedOn = {
  //       dateFormat: 'mm/dd/yyyy',
  //       height: '30px',
  //       disableUntil: {
  //         year: date.year(),
  //         month: date.month() + 1,
  //         day: date.date(),
  //       },
  //       disableSince: {
  //         year: this.today.year(),
  //         month: this.today.month() + 1,
  //         day: this.today.date() + 1,
  //       },
  //     };
  //   }

  //   // this.deliveredDate = event.epoc;
  //   // if (this.processStartDate) {
  //   //   if (this.processStartDate > this.deliveredDate) {
  //   //     this.dateError = this.dateErrorMessage;
  //   //   } else {
  //   //     this.dateError = '';
  //   //   }
  //   // } else {
  //   //   if (
  //   //     this.deliveredDate <
  //   //     moment(this.processBeginDate).valueOf() / 1000
  //   //   ) {
  //   //     this.dateError = this.dateErrorMessage;
  //   //   } else {
  //   //     this.dateError = '';
  //   //   }
  //   // }
  // }
  deliveryMaxDate: string;
  onDeliveryDate(value: any) {
    const date = new Date(value);
    if (isNaN(date.getTime())) return;

    const prevDate = new Date(date);
    prevDate.setDate(prevDate.getDate() - 1);

    this.deliveryMaxDate = this.formatDateLocal(prevDate);
    this.BoreholedocumentProcessingForm
      .get('deliveryDate')
      ?.setValue(this.formatDateLocal(date));
  }

  clearform() {
    this.dateError = '';
  }

  // onFinishedDateChanged(event: IMyDateModel) {}
  onFinishedDateChanged(event: any) {
    if (event) {
      this.validateProcessFinishOn = true;
    }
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

    
  public createForm() {
    this.BoreholedocumentProcessingForm = new UntypedFormGroup({
      deliveryDate: new UntypedFormControl('', Validators.required),
      docTypeKey: new UntypedFormControl('', Validators.required),
      docPhysicalLocationText: new UntypedFormControl('', Validators.required),
      duplicateCheckInd: new UntypedFormControl(false, Validators.required),
      processedBy: new UntypedFormControl('', Validators.required),
      processBeginDate: new UntypedFormControl('', Validators.required),
      processEndDate: new UntypedFormControl(''),
      commentText: new UntypedFormControl(''),
      documentFormatName: new UntypedFormControl('', Validators.required),
      documentDiscardedInd: new UntypedFormControl(''),
      multipleRecordInd: new UntypedFormControl(''),
      conditionCode: new UntypedFormControl(''),
      docVerifiedBy: new UntypedFormControl(''),
      docVerifiedDate: new UntypedFormControl(''),
    });

    this.documentFormatChange();
    this.BoreholedocumentProcessingForm.get('processedBy').setValue(
      localStorage.getItem('userName')
    );

    this.BoreholedocumentProcessingForm.controls[
      'processedBy'
    ].valueChanges.subscribe((newValue) => {
      this.filteredValues = this.filterValues(newValue, this.firstCall);
      this.firstCall = false;
    });
    this.BoreholedocumentProcessingForm.controls[
      'docVerifiedBy'
    ].valueChanges.subscribe((newValue) => {
      this.filteredValues1 = this.filterValues(newValue, this.firstCall);
      this.firstCall = false;
    });
  }

  setProcessedBy(item, el) {
    this.BoreholedocumentProcessingForm.get(el).setValue(item);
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
      //let item = this.filteredValues1[this.autoSuggestCursorIndex];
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

  filterValues(search, firstCall) {
    if (!search || firstCall) return [];
    return this.geologistSuggestionList.filter(
      (value) => value.indexOf(search.toUpperCase()) != -1
    );
  }

  BinddocumentProcessingDetailsforUpdate(docAccessionKey) {
    const data = this.getfilerforData();
    this.service.getDatafordocProcessingUpdate(data).then((response) => {
      if (response) {
        this.docdata = response;
        this.documentFormatName = this.docdata.documentFormatName;
        this.documentDiscardedInd =
          this.docdata.documentDiscardedInd == 'Y' ? true : false;
        this.multipleRecordInd =
          this.docdata.multipleRecordInd == 'Y' ? true : false;
        this.conditionCode = this.docdata.conditionCodeKey;
        this.docVerifiedBy = this.docdata.docVerifiedBy;
        this.docVerifiedDate = this.docdata.docVerifiedDate
          ? Util.globalDateFormatString(this.docdata.docVerifiedDate)
          : '';
        this.deliveryDate = this.docdata.delivery;
        this.deliveryDate = this.datePipe.transform(
          this.deliveryDate,
          this.appConstant.globalDateFormatText
        );
        this.BoreholedocumentProcessingForm.patchValue({
          // deliveryDate: {
          //   date: this.deliveryDate,
          // },
          deliveryDate: this.docdata.delivery
              ? this.formatDateLocal(new Date(this.docdata.delivery))
              : ''
        });
        this.docTypeKey = this.docdata.docTypeCodeKey;
        this.docPhysicalLocationText = this.docdata.docPhysicalLocationText;
        this.processBeginDate = this.docdata.startDate;
        this.processBeginDate = this.datePipe.transform(
          this.processBeginDate,
          this.appConstant.globalDateFormatText
        );
        this.BoreholedocumentProcessingForm.patchValue({
          // processBeginDate: {
          //   date: this.processBeginDate,
          // },
          processBeginDate: this.docdata.startDate
              ? this.formatDateLocal(new Date(this.docdata.startDate))
              : ''
        });
        this.docVerifiedDate = this.docdata.docVerifiedDate;
        this.docVerifiedDate = this.datePipe.transform(
          this.docVerifiedDate,
          this.appConstant.globalDateFormatText
        );
        this.BoreholedocumentProcessingForm.patchValue({
          // docVerifiedDate: {
          //   date: this.docVerifiedDate,
          // },
          docVerifiedDate: this.docdata.docVerifiedDate
            ? this.formatDateLocal(new Date(this.docdata.docVerifiedDate))
            : ''
        });
        if (this.docdata.duplicateCheckInd == 'N') {
          this.duplicateCheckInd = false;
        } else {
          this.duplicateCheckInd = true;
        }
        this.processedBy = this.docdata.processedBy;
        this.processEndDate = this.docdata.finishDate;
        this.processEndDate = this.datePipe.transform(
          this.processEndDate,
          this.appConstant.globalDateFormatText
        );
        this.BoreholedocumentProcessingForm.patchValue({
          // processEndDate: {
          //   date: this.processEndDate,
          // },
          processEndDate: this.docdata.finishDate
            ? this.formatDateLocal(new Date(this.docdata.finishDate))
            : ''
        });
        this.commentText = this.docdata.comments;
        this.BoreholedocumentProcessingForm.setValue({
          //deliveryDate: this.deliveryDate,
          deliveryDate: this.docdata.delivery
              ? this.formatDateLocal(new Date(this.docdata.delivery))
              : '',
          docTypeKey: this.docTypeKey,
          docPhysicalLocationText: this.docPhysicalLocationText,
          //processBeginDate: this.processBeginDate,
          processBeginDate: this.docdata.startDate
              ? this.formatDateLocal(new Date(this.docdata.startDate))
              : '',
          //processEndDate: this.processEndDate,
           processEndDate: this.docdata.finishDate
            ? this.formatDateLocal(new Date(this.docdata.finishDate))
            : '',
          processedBy: this.processedBy,
          commentText: this.commentText,
          duplicateCheckInd: this.duplicateCheckInd,
          documentFormatName: this.documentFormatName,
          documentDiscardedInd: this.documentDiscardedInd,
          multipleRecordInd: this.multipleRecordInd,
          conditionCode: this.conditionCode,
          docVerifiedBy: this.docVerifiedBy,
          //docVerifiedDate: this.docVerifiedDate,
          docVerifiedDate: this.docdata.docVerifiedDate
            ? this.formatDateLocal(new Date(this.docdata.docVerifiedDate))
            : '',
        });
        this.activateField();
        this.documentFormatChange();
      }
    });
  }

  getfilerforData() {
    const data = {
      docAccessionKey: Util.getBlankIfIsNull(this.docAccessionKey),
    };
    return data;
  }

  getDocumentTypeDropdown() {
    this.service
      .getDocumentProcessingDocumentTypeDropdown()
      .then((response) => {
        if (response) {
          this.documentTypeList = response;
        }
      });
  }

  validateAllFormFields(formGroup: UntypedFormGroup) {
    Object.keys(formGroup.controls).forEach((field) => {
      const control = formGroup.get(field);
      if (control instanceof UntypedFormControl) {
        control.markAsTouched({ onlySelf: true });
      } else if (control instanceof UntypedFormGroup) {
        this.validateAllFormFields(control);
      }
    });
  }

  savedocProcessing(): void {
    if (
      this.BoreholedocumentProcessingForm.valid &&
      this.dateError.length == 0
    ) {
      const data = this.getfilerData();
      if (this.docAccessionKey != -1) {
        this.service.updatedocumentProcessingDetail(data).then(
          (response) => {
            if (response.Status == 'Success') {
              this.closeModal.nativeElement.click();
              this.toastrService.success(
                response.Message,
                'Borehole Document Processing'
              );
              this.createForm();
              this.valueChanged();
              this.closeModal.nativeElement.click();
            } else if (response.Status == 'Error') {
              this.toastrService.error(
                response.Message,
                'Borehole Document Processing'
              );
            }
            this.formSubmitStatus = false;
          },
          (error) => {
            this.toastrService.error('Error in API Project Detail Modal');
            this.formSubmitStatus = false;
          }
        );
      } else {
        this.service.savedocumentProcessingDetail(data).then(
          (response) => {
            if (response.Status == 'Success') {
              this.closeModal.nativeElement.click();
              this.toastrService.success(
                response.Message,
                'Borehole Document Processing'
              );
              this.createForm();
              this.valueChanged();
              this.closeModal.nativeElement.click();
            } else if (response.Status == 'Error') {
              this.toastrService.error(
                response.Message,
                'Borehole Document Processing'
              );
            }
            this.formSubmitStatus = false;
          },
          (error) => {
            this.toastrService.error('Error in API Project Detail Modal');
            this.formSubmitStatus = false;
          }
        );
      }
    }
  }

  dateChangeevent(dt): void {}

  getfilerData() {
    this.deliveryDate = this.BoreholedocumentProcessingForm.get(
      'deliveryDate'
    ).value;
    this.processedBy = this.BoreholedocumentProcessingForm.get(
      'processedBy'
    ).value;
    this.processBeginDate = this.BoreholedocumentProcessingForm.get(
      'processBeginDate'
    ).value;
    this.processEndDate = this.BoreholedocumentProcessingForm.get(
      'processEndDate'
    ).value;
    this.duplicateCheckInd = this.BoreholedocumentProcessingForm.get(
      'duplicateCheckInd'
    ).value;

    this.documentFormatName = this.BoreholedocumentProcessingForm.get(
      'documentFormatName'
    );
    this.documentDiscardedInd = this.BoreholedocumentProcessingForm.get(
      'documentDiscardedInd'
    );
    this.multipleRecordInd = this.BoreholedocumentProcessingForm.get(
      'multipleRecordInd'
    );
    this.conditionCode = this.BoreholedocumentProcessingForm.get(
      'conditionCode'
    );
    var condition = {
      conditionKey: this.conditionCode.value,
    };
    this.docVerifiedBy = this.BoreholedocumentProcessingForm.get(
      'docVerifiedBy'
    );
    this.docVerifiedDate = this.BoreholedocumentProcessingForm.get(
      'docVerifiedDate'
    ).value;
    if (this.documentDiscardedInd == false) {
      this.documentDiscardedInd = 'N';
    } else {
      this.documentDiscardedInd = 'Y';
    }

    if (this.multipleRecordInd == false) {
      this.multipleRecordInd = 'N';
    } else {
      this.multipleRecordInd = 'Y';
    }

    if (this.duplicateCheckInd == false) {
      this.duplicateCheckIndval = 'N';
    } else {
      this.duplicateCheckIndval = 'Y';
    }
    // if (this.deliveryDate.formatted) {
    //   this.deliveryDate = this.datePipe.transform(
    //     this.deliveryDate.formatted,
    //     this.appConstant.globalDateFormatText
    //   );      
    // } else {
    //   this.deliveryDate = this.datePipe.transform(
    //     this.deliveryDate,
    //     this.appConstant.globalDateFormatText
    //   );
    // }
    // if (this.processBeginDate.formatted) {
    //   this.processBeginDate = this.datePipe.transform(
    //     this.processBeginDate.formatted,
    //     this.appConstant.globalDateFormatText
    //   );      
    // } else {
    //   this.processBeginDate = this.datePipe.transform(
    //     this.processBeginDate,
    //     this.appConstant.globalDateFormatText
    //   );
    // }
    // if (this.processEndDate) {
    //   if (this.processEndDate.formatted) {
    //       this.processEndDate = this.datePipe.transform(
    //       this.processEndDate.formatted,
    //       this.appConstant.globalDateFormatText
    //     );        
    //   } else {
    //     this.processEndDate = this.datePipe.transform(
    //       this.processEndDate,
    //       this.appConstant.globalDateFormatText
    //     );
    //   }
    // }
    // if (this.docVerifiedDate) {
    //   if (this.docVerifiedDate.formatted) {
    //     this.docVerifiedDate = this.datePipe.transform(
    //       this.docVerifiedDate.formatted,
    //       this.appConstant.globalDateFormatText
    //     );        
    //   } else {
    //     this.docVerifiedDate = this.datePipe.transform(
    //       this.docVerifiedDate,
    //       this.appConstant.globalDateFormatText
    //     );
    //   }
    // }
    this.deliveryDate = this.datePipe.transform(
      this.deliveryDate,
      this.appConstant.globalDateFormatText
    );
    this.processBeginDate = this.datePipe.transform(
      this.processBeginDate,
      this.appConstant.globalDateFormatText
    );
    this.processEndDate = this.datePipe.transform(
      this.processEndDate,
      this.appConstant.globalDateFormatText
    );
    this.docVerifiedDate = this.datePipe.transform(
      this.docVerifiedDate,
      this.appConstant.globalDateFormatText
    );
    this.docTypeKey = this.BoreholedocumentProcessingForm.get(
      'docTypeKey'
    ).value;
    this.docPhysicalLocationText = this.BoreholedocumentProcessingForm.get(
      'docPhysicalLocationText'
    ).value;
    this.commentText = this.BoreholedocumentProcessingForm.get(
      'commentText'
    ).value;
    var now = moment();
    var datetime = now.month() + 1 + '/' + now.date() + '/' + now.year();
    datetime += ' ' + now.hours() + ':' + now.minutes() + ':' + now.seconds();
    if (this.docAccessionKey == -1) {
      //this.docAccessionKey = 0;
      if (this.wellorAdditional == 'well') {
        const data = {
          //docAccessionKey: Util.getBlankIfIsNull(this.docAccessionKey),
          modifyUserName: localStorage.getItem('userID'),
          deliveryDate: Util.getBlankIfIsNull(this.deliveryDate),
          docPhysicalLocationText: Util.getBlankIfIsNull(
            this.docPhysicalLocationText
          ),
          //documentDiscardedInd: "N",
          //multipleRecordInd: "Y",
          processedBy: Util.getBlankIfIsNull(this.processedBy),
          processBeginDate: Util.getBlankIfIsNull(this.processBeginDate),
          processEndDate: Util.getBlankIfIsNull(this.processEndDate),
          commentText: Util.getBlankIfIsNull(this.commentText),
          conditionCode: condition,
          docVerifiedBy: this.docVerifiedBy.value,
          docVerifiedDate: this.docVerifiedDate,
          fileStorePathCode: { fileStorePathKey: 'FGS-P1' },
          verifiedBhIndexe: { verifiedBhIndexKey: this.wellNum },
          docTypeCode: { docTypeKey: Util.getBlankIfIsZero(this.docTypeKey) },
          duplicateCheckInd: this.duplicateCheckIndval,
          createTs: datetime,
          createUserName: localStorage.getItem('userID'),
          documentFormatName: this.documentFormatName.value,
          documentDiscardedInd: this.documentDiscardedInd,
          multipleRecordInd: this.multipleRecordInd,
        };
        if (
          this.conditionCode.value == '' ||
          this.conditionCode.value == null
        ) {
          delete data.conditionCode;
        }
        return data;
      } else if (this.wellorAdditional == 'additionalwell') {
        const data = {
          //docAccessionKey: Util.getBlankIfIsNull(this.docAccessionKey),
          modifyUserName: localStorage.getItem('userID'),
          deliveryDate: Util.getBlankIfIsNull(this.deliveryDate),
          docPhysicalLocationText: Util.getBlankIfIsNull(
            this.docPhysicalLocationText
          ),
          //documentDiscardedInd: "N",
          //multipleRecordInd: "Y",
          processedBy: Util.getBlankIfIsNull(this.processedBy),
          processBeginDate: Util.getBlankIfIsNull(this.processBeginDate),
          processEndDate: Util.getBlankIfIsNull(this.processEndDate),
          commentText: Util.getBlankIfIsNull(this.commentText),
          conditionCode: condition,
          docVerifiedBy: this.docVerifiedBy.value,
          docVerifiedDate: this.docVerifiedDate,
          fileStorePathCode: { fileStorePathKey: 'FGS-P1' },
          verifiedBhQueue: { verifiedBhQueueKey: this.verifiedBhQueueKeyValue },
          docTypeCode: { docTypeKey: Util.getBlankIfIsZero(this.docTypeKey) },
          duplicateCheckInd: this.duplicateCheckIndval,
          createTs: datetime,
          createUserName: localStorage.getItem('userID'),
          documentFormatName: this.documentFormatName.value,
          documentDiscardedInd: this.documentDiscardedInd,
          multipleRecordInd: this.multipleRecordInd,
        };
        if (
          this.conditionCode.value == '' ||
          this.conditionCode.value == null
        ) {
          delete data.conditionCode;
        }
        return data;
      }
    } else {
      if (this.wellorAdditional == 'well') {
        const data = {
          docAccessionKey: Util.getBlankIfIsNull(this.docAccessionKey),
          modifyUserName: localStorage.getItem('userID'),
          deliveryDate: Util.getBlankIfIsNull(this.deliveryDate),
          docPhysicalLocationText: Util.getBlankIfIsNull(
            this.docPhysicalLocationText
          ),
          //documentDiscardedInd: "N",
          //multipleRecordInd: "Y",
          processedBy: Util.getBlankIfIsNull(this.processedBy),
          processBeginDate: Util.getBlankIfIsNull(this.processBeginDate),
          processEndDate: Util.getBlankIfIsNull(this.processEndDate),
          commentText: Util.getBlankIfIsNull(this.commentText),
          conditionCode: condition,
          docVerifiedBy: this.docVerifiedBy.value,
          docVerifiedDate: this.docVerifiedDate,
          fileStorePathCode: { fileStorePathKey: 'FGS-P1' },
          verifiedBhIndexe: { verifiedBhIndexKey: this.wellNum },
          docTypeCode: { docTypeKey: Util.getBlankIfIsZero(this.docTypeKey) },
          duplicateCheckInd: this.duplicateCheckIndval,
          createTs: datetime,
          createUserName: localStorage.getItem('userID'),
          documentFormatName: this.documentFormatName.value,
          documentDiscardedInd: this.documentDiscardedInd,
          multipleRecordInd: this.multipleRecordInd,
        };
        if (
          this.conditionCode.value == '' ||
          this.conditionCode.value == null
        ) {
          delete data.conditionCode;
        }
        return data;
      } else if (this.wellorAdditional == 'additionalwell') {
        const data = {
          docAccessionKey: Util.getBlankIfIsNull(this.docAccessionKey),
          modifyUserName: localStorage.getItem('userID'),
          deliveryDate: Util.getBlankIfIsNull(this.deliveryDate),
          docPhysicalLocationText: Util.getBlankIfIsNull(
            this.docPhysicalLocationText
          ),
          //documentDiscardedInd: "N",
          //multipleRecordInd: "Y",
          processedBy: Util.getBlankIfIsNull(this.processedBy),
          processBeginDate: Util.getBlankIfIsNull(this.processBeginDate),
          processEndDate: Util.getBlankIfIsNull(this.processEndDate),
          commentText: Util.getBlankIfIsNull(this.commentText),
          conditionCode: condition,
          docVerifiedBy: this.docVerifiedBy.value,
          docVerifiedDate: this.docVerifiedDate,
          fileStorePathCode: { fileStorePathKey: 'FGS-P1' },
          verifiedBhQueue: { verifiedBhQueueKey: this.verifiedBhQueueKeyValue },
          docTypeCode: { docTypeKey: Util.getBlankIfIsZero(this.docTypeKey) },
          duplicateCheckInd: this.duplicateCheckIndval,
          createTs: datetime,
          createUserName: localStorage.getItem('userID'),
          documentFormatName: this.documentFormatName.value,
          documentDiscardedInd: this.documentDiscardedInd,
          multipleRecordInd: this.multipleRecordInd,
        };
        if (
          this.conditionCode.value == '' ||
          this.conditionCode.value == null
        ) {
          delete data.conditionCode;
        }
        return data;
      } else {
        const data = {
          docAccessionKey: Util.getBlankIfIsNull(this.docAccessionKey),
          modifyUserName: localStorage.getItem('userID'),
          deliveryDate: Util.getBlankIfIsNull(this.deliveryDate),
          docPhysicalLocationText: Util.getBlankIfIsNull(
            this.docPhysicalLocationText
          ),
          //documentDiscardedInd: "N",
          //multipleRecordInd: "Y",
          processedBy: Util.getBlankIfIsNull(this.processedBy),
          processBeginDate: Util.getBlankIfIsNull(this.processBeginDate),
          processEndDate: Util.getBlankIfIsNull(this.processEndDate),
          commentText: Util.getBlankIfIsNull(this.commentText),
          conditionCode: condition,
          docVerifiedBy: this.docVerifiedBy.value,
          docVerifiedDate: this.docVerifiedDate,
          fileStorePathCode: { fileStorePathKey: 'FGS-P1' },
          verifiedBhIndexe: { verifiedBhIndexKey: this.wellNum },
          docTypeCode: { docTypeKey: Util.getBlankIfIsZero(this.docTypeKey) },
          duplicateCheckInd: this.duplicateCheckIndval,
          createTs: datetime,
          createUserName: localStorage.getItem('userID'),
          documentFormatName: this.documentFormatName.value,
          documentDiscardedInd: this.documentDiscardedInd,
          multipleRecordInd: this.multipleRecordInd,
        };
        if (
          this.conditionCode.value == '' ||
          this.conditionCode.value == null
        ) {
          delete data.conditionCode;
        }
        return data;
      }
    }
  }

  valueChanged() {
    this.valueChange.emit(null);
  }

  validateDates() {
    this.dateError = '';
    let valid = true;

    if (
      this.BoreholedocumentProcessingForm.get('processedBy').value == null ||
      this.BoreholedocumentProcessingForm.get('processedBy').value == '' ||
      this.BoreholedocumentProcessingForm.get('processedBy').value == undefined
    ) {
      valid = false;
    }
    if (
      this.BoreholedocumentProcessingForm.get('duplicateCheckInd').value &&
      (this.BoreholedocumentProcessingForm.get('docVerifiedDate').value ==
        null ||
        this.BoreholedocumentProcessingForm.get('docVerifiedDate').value ==
          '' ||
        this.BoreholedocumentProcessingForm.get('docVerifiedDate').value ==
          undefined)
    ) {
      valid = false;
    }
    if (
      this.BoreholedocumentProcessingForm.get('duplicateCheckInd').value &&
      (this.BoreholedocumentProcessingForm.get('docVerifiedBy').value == null ||
        this.BoreholedocumentProcessingForm.get('docVerifiedBy').value == '' ||
        this.BoreholedocumentProcessingForm.get('docVerifiedBy').value ==
          undefined)
    ) {
      valid = false;
    }
    if (
      this.BoreholedocumentProcessingForm.get('deliveryDate').value &&
      this.BoreholedocumentProcessingForm.get('processBeginDate').value
    ) {
      if (
        //this.BoreholedocumentProcessingForm.get('deliveryDate').value.epoc >
        //this.BoreholedocumentProcessingForm.get('processBeginDate').value.epoc
        new Date(this.BoreholedocumentProcessingForm.get('deliveryDate').value).getTime() >        
        new Date(this.BoreholedocumentProcessingForm.get('processBeginDate').value).getTime()
      ) {
        this.dateError +=
          'Processing Started On should be after or equal to Delivered On Date \n';
        valid = false;
      }
    }
    if (
      this.BoreholedocumentProcessingForm.get('processBeginDate').value &&
      this.BoreholedocumentProcessingForm.get('processEndDate').value
    ) {
      if (
        // this.BoreholedocumentProcessingForm.get('processBeginDate').value.epoc >
        // this.BoreholedocumentProcessingForm.get('processEndDate').value.epoc
        new Date(this.BoreholedocumentProcessingForm.get('processBeginDate').value).getTime() >
        new Date(this.BoreholedocumentProcessingForm.get('processEndDate').value).getTime() 
      ) {
        this.dateError +=
          'Processing Finished On should be after or equal to Processing Started On \n';
        valid = false;
      }
    }
    return valid;
  }

  savedocProcessingDetail(): void {
    this.formSubmitStatus = true;
    if (!this.validateDates()) return;
    if (!this.validateProcessFinishOn) return;
    if (!this.BoreholedocumentProcessingForm.valid) return;
    if (
      this.wellorAdditional === 'additionalwell' &&
      this.addtionalWellNumber
    ) {
      this.service
        .getAddtionalKey(this.addtionalWellNumber)
        .then((response) => {
          if (response) {
            this.verifiedBhQueueKeyValue = response.verifiedBhQueueKey;
            this.savedocProcessing();
          }
        });
    } else {
      this.savedocProcessing();
    }
  }
  activateField() {
    this.enabledField = this.BoreholedocumentProcessingForm.get(
      'duplicateCheckInd'
    ).value;
    if (this.enabledField) {
      this.BoreholedocumentProcessingForm.get('docVerifiedBy').enable();
      this.BoreholedocumentProcessingForm
        .get('docVerifiedBy')
        .setValue(localStorage.getItem('userName'));
    } else {
      this.BoreholedocumentProcessingForm.get('docVerifiedBy').disable();
      this.BoreholedocumentProcessingForm
        .get('docVerifiedBy')
        .setValue('');
    }

    if (this.enabledField) {
      this.BoreholedocumentProcessingForm.get('docVerifiedDate').enable();
    } else {
      this.BoreholedocumentProcessingForm.get('docVerifiedDate').disable();
    }
  }

  onVerifiedDateChange(value: any) {
    const date = new Date(value);
    if (isNaN(date.getTime())) return;

    this.BoreholedocumentProcessingForm
      .get('docVerifiedDate')
      ?.setValue(this.formatDateLocal(date));
  }

  onProcessEndDateChange(value: any) {
    const date = new Date(value);
    if (isNaN(date.getTime())) return;
    this.BoreholedocumentProcessingForm.get('processEndDate')?.setValue(this.formatDateLocal(date));
  }

  formatDateLocal(date: Date): string {
    const year = date.getFullYear();
    const month = ('0' + (date.getMonth() + 1)).slice(-2);
    const day = ('0' + date.getDate()).slice(-2);
    return `${year}-${month}-${day}`;
  }
}
