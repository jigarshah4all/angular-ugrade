import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  ElementRef,
  ViewContainerRef,
} from '@angular/core';
import {Constants} from '@constant/app.constants';
import {
  UntypedFormGroup,
  UntypedFormBuilder,
  Validators,
  UntypedFormControl,
} from '@angular/forms';
import {IMyOptions, IMyDateModel, IMyInputFieldChanged} from 'mydatepicker';
import {
  bhSampleProcessingSummaryModal,
  bhSample,
  bhAccession,
  verifiedBhIndexKey,
  recoveryType,
  fgsRoomLoc,
} from '@components/BoreholeAccession/borehole-sample-processing-summary-modal/borehole-sample-processing-summary.modal';
import {CustomValidator} from '@components/Common/Validator/CustomValidator';
import {boreholeAccessonService} from '@components/BoreholeAccession/borehole-accession.service';
import {Util} from '@util/app.util';
import {ToastrService} from 'ngx-toastr';
import moment from 'moment';

@Component({
    selector: 'app-borehole-sample-processing-summary-modal',
    templateUrl: './borehole-sample-processing-summary-modal.component.html',
    standalone: false
})
export class boreHoleSampleProcessingSummaryModal implements OnInit {
  @Input() Id;
  @Input() bhAccessionKey;
  @ViewChild('closeModal', { static: false }) closeModal: ElementRef;
  appConstant = new Constants();
  bHSamSummMoalForm: UntypedFormGroup;
  public DatePickerOptions = new Constants().GobalDatePickerConfig;
  public today = moment();
  disableDeliveryDate: boolean = false;
  verifiedBhIndexKey: number;
  bhSampleProcessingDetailModal = {} as bhSampleProcessingSummaryModal;
  @Output() evntGetBoreholeSampleProcessingSummary = new EventEmitter<string>();
  bHSampleSummaryDetail: any;
  roomList: any;
  isSave: Boolean = false;
  validateProcessFinishOn = true;
  geologistSuggestionList = ['foo', 'bar', 'bat', 'baaaaz'];
  filteredValues;
  filteredValues1;
  autoSuggestCursorIndex = 0;
  MAX_AUTOSUGGEST_RESULTS = 6;
  lastMouseX = 0;
  lastMouseY = 0;
  enabledField: boolean = false;
  firstCall: boolean = true;

  public myDatePickerOptions: IMyOptions = {
    disableSince: {
      year: this.today.year(),
      month: this.today.month() + 1,
      day: this.today.date() + 1,
    },
    disableUntil: {
      year: 1799,
      month: 12,
      day: 31,
    },
  };
  public DatePickerOptionsStartedOn: IMyOptions = {
    disableSince: {
      year: this.today.year(),
      month: this.today.month() + 1,
      day: this.today.date() + 1,
    },
    disableUntil: {
      year: 1799,
      month: 12,
      day: 31,
    },
  };
  public DatePickerOptionsFinishedOn: IMyOptions = {
    disableSince: {
      year: this.today.year(),
      month: this.today.month() + 1,
      day: this.today.date() + 1,
    },
    disableUntil: {
      year: 1799,
      month: 12,
      day: 31,
    },
  };
  public DatePickerOptionsCheckedOn: IMyOptions = {
    disableSince: {
      year: this.today.year(),
      month: this.today.month() + 1,
      day: this.today.date() + 1,
    },
    disableUntil: {
      year: 1799,
      month: 12,
      day: 31,
    },
  };

  constructor(
    public formBuilder: UntypedFormBuilder,
    public service: boreholeAccessonService,
    public toastrService: ToastrService
  ) {
  }

  ngOnInit() {
    this.bHSamSummMoalForm = this.formBuilder.group(
      {
        sampleReceivedDate: new UntypedFormControl('', [Validators.required]),
        recoveryTypeKey: new UntypedFormControl('', [Validators.required]),
        roomId: new UntypedFormControl('', [Validators.required]),
        processedBy: new UntypedFormControl('', [Validators.required]),
        sampleVerifiedBy: new UntypedFormControl({value: '', disabled: true}),
        processBeginDate: new UntypedFormControl('', [Validators.required]),
        processEndDate: new UntypedFormControl(''),
        sampleVerifiedDate: new UntypedFormControl(''),
        duplicateCheckInd: new UntypedFormControl(),
        completionReportReceiptInd: new UntypedFormControl(),
        packerSampleReceivedInd: new UntypedFormControl(),
        sampleDiscardedInd: new UntypedFormControl(),
        sampleTopInFeetNbr: new UntypedFormControl('', [Validators.required]),
        bottomFootageNbr: new UntypedFormControl('', [Validators.required]),
        sampleCnt: new UntypedFormControl(''),
        averageIntervalNbr: new UntypedFormControl(''),
        missingIntervalInd: new UntypedFormControl(),
        missingIntervalText: new UntypedFormControl(),
        sampleCommentText: new UntypedFormControl(),
        commentText: new UntypedFormControl(),
      },
      {validator: CustomValidator.validateValueGreaterThan.bind(this)}
    );

    this.bHSamSummMoalForm
      .get('processedBy')
      .setValue(localStorage.getItem('userName'));

    this.bHSamSummMoalForm.controls['processedBy'].valueChanges.subscribe(
      (newValue) => {
        this.filteredValues = this.filterValues(newValue, this.firstCall);
        this.firstCall = false;
      }
    );
    this.bHSamSummMoalForm.controls['sampleVerifiedBy'].valueChanges.subscribe(
      (newValue) => {
        this.filteredValues1 = this.filterValues(newValue, this.firstCall);
        this.firstCall = false;
      }
    );

    this.service.getBoreHolePreProcessingStorageLocation().then((response) => {
      if (response) {
        this.roomList = response;
      }
    });

    this.service.getGeologists().then((res: any) => {
      this.geologistSuggestionList = res.contents.map((item) => item.name);
    });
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
    this.bHSamSummMoalForm.get(el).setValue(item);
    this.filteredValues = [];
    this.filteredValues1 = [];
    this.autoSuggestCursorIndex = 0;
  }

  handleAutosuggestKeypress(e, el) {
    if (e.keyCode == 40) {
      if (this.autoSuggestCursorIndex < this.MAX_AUTOSUGGEST_RESULTS - 1) {
        this.autoSuggestCursorIndex++;
      }
    } else if (e.keyCode == 38) {
      if (this.autoSuggestCursorIndex > 0) {
        this.autoSuggestCursorIndex--;
      }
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

  filterValues(search, firstCall) {
    if (!search || firstCall) {
      return [];
    }
    return this.geologistSuggestionList.filter(
      (value) => value.indexOf(search.toUpperCase()) != -1
    );
  }

  beginEditDeliveredDate(date) {
    this.disableDeliveryDate = false;
    if (date) {
      let deleiverDate = moment(date, 'MM/DD/YYYY');
      let deleiverDateInMilSec = deleiverDate.date(deleiverDate.date() - 1);
      this.DatePickerOptionsStartedOn = {
        dateFormat: 'mm/dd/yyyy',
        height: '30px',
        disableUntil: {
          year: moment(deleiverDateInMilSec).year(),
          month: moment(deleiverDateInMilSec).month() + 1,
          day: moment(deleiverDateInMilSec).date(),
        },
      };
      this.disableDeliveryDate = true;
    }
  }

  beginEditProcessStart(date) {
    if (date) {
      let deliverDate = moment(date, 'MM/DD/YYYY');
      let predeliveryDate = deliverDate.date(deliverDate.date() - 1);
      this.DatePickerOptionsFinishedOn = {
        dateFormat: 'mm/dd/yyyy',
        height: '30px',
        disableUntil: {
          year: moment(predeliveryDate).year(),
          month: moment(predeliveryDate).month() + 1,
          day: moment(predeliveryDate).date(),
        },
      };
      this.myDatePickerOptions = {
        dateFormat: 'mm/dd/yyyy',
        height: '30px',
        disableSince: {
          year: moment(predeliveryDate).year(),
          month: moment(predeliveryDate).month() + 1,
          day: moment(predeliveryDate).date() + 2,
        },
      };
    }
  }

  onDeliveredDateChanged(event: IMyDateModel) {
    if (event.jsdate) {
      let deleiverDate = moment(
        event.date.month + '/' + event.date.day + '/' + event.date.year,
        'MM/DD/YYYY'
      );
      let deleiverDateInMilSec = deleiverDate.date(deleiverDate.date() - 1);
      this.DatePickerOptionsStartedOn = {
        dateFormat: 'mm/dd/yyyy',
        height: '30px',
        disableUntil: {
          year: moment(deleiverDateInMilSec).year(),
          month: moment(deleiverDateInMilSec).month() + 1,
          day: moment(deleiverDateInMilSec).date(),
        },
      };
      this.bHSamSummMoalForm.patchValue({
        processEndDate: '',
      });
    } else {
      this.resetDeliveredOnDate();
      this.resetProcessingStartedOnDate();
      this.resetProcessingFinishedOnDate();
      this.bHSamSummMoalForm.patchValue({
        processBeginDate: '',
        processEndDate: '',
        sampleVerifiedDate: '',
      });
    }
  }

  onStartDateChanged(event: IMyDateModel) {
    // this.DatePickerOptionsFinishedOn = {
    //   disableUntil: {
    //     year: event.date.year,
    //     month: event.date.month,
    //     day: event.date.day,
    //   },
    // };
    if (event.jsdate) {
      let deliverDate = moment(
        event.date.month + '/' + event.date.day + '/' + event.date.year,
        'MM/DD/YYYY'
      );
      let predeliveryDate = deliverDate.date(deliverDate.date() - 1);
      this.DatePickerOptionsFinishedOn = {
        dateFormat: 'mm/dd/yyyy',
        height: '30px',
        disableUntil: {
          year: moment(predeliveryDate).year(),
          month: moment(predeliveryDate).month() + 1,
          day: moment(predeliveryDate).date(),
        },
      };
      this.myDatePickerOptions = {
        dateFormat: 'mm/dd/yyyy',
        height: '30px',
        disableSince: {
          year: moment(predeliveryDate).year(),
          month: moment(predeliveryDate).month() + 1,
          day: moment(predeliveryDate).date() + 2,
        },
      };
    } else {
      this.bHSamSummMoalForm.patchValue({
        processEndDate: '',
      });
      // this.resetDeliveredOnDate();
      this.resetProcessingFinishedOnDate();
    }
  }

  onFinishedDateChanged(event: IMyDateModel) {
    if (event.jsdate) {
      this.DatePickerOptionsStartedOn = {
        disableSince: {
          year: event.date.year,
          month: event.date.month,
          day: event.date.day,
        },
      };
    }
  }

  onInputFieldChanged(event: IMyInputFieldChanged) {
    if (event.value) {
      if (event.valid) {
        this.validateProcessFinishOn = true;
      } else {
        this.validateProcessFinishOn = false;
      }
    } else {
      this.validateProcessFinishOn = true;
    }
  }

  onCheckedDateChanged(event: IMyDateModel) {
  }

  resetCalendar() {
    this.resetDeliveredOnDate();
    this.resetProcessingStartedOnDate();
    this.resetProcessingFinishedOnDate();
    this.DatePickerOptionsCheckedOn = {
      dateFormat: 'mm/dd/yyyy',
      height: '30px',
      disableSince: {
        year: this.today.year(),
        month: this.today.month() + 1,
        day: this.today.date() + 1,
      },
      disableUntil: {year: 0, month: 0, day: 0},
    };
  }

  saveBoreHoleProcessing() {
    this.isSave = true;
    if (
      (this.bHSamSummMoalForm.get('sampleCnt').value == '' ||
        this.bHSamSummMoalForm.get('sampleCnt').value == undefined) &&
      (this.bHSamSummMoalForm.get('recoveryTypeKey').value == 'CUT' ||
        this.bHSamSummMoalForm.get('recoveryTypeKey').value == 'CHP')
    ) {
      return;
    }
    if (
      this.bHSamSummMoalForm.get('processedBy').value == null ||
      this.bHSamSummMoalForm.get('processedBy').value == '' ||
      this.bHSamSummMoalForm.get('processedBy').value == undefined
    ) {
      return;
    }
    if (
      this.bHSamSummMoalForm.get('duplicateCheckInd').value &&
      (this.bHSamSummMoalForm.get('sampleVerifiedDate').value == null ||
        this.bHSamSummMoalForm.get('sampleVerifiedDate').value == '' ||
        this.bHSamSummMoalForm.get('sampleVerifiedDate').value == undefined)
    ) {
      return;
    }
    if (
      this.bHSamSummMoalForm.get('duplicateCheckInd').value &&
      (this.bHSamSummMoalForm.get('sampleVerifiedBy').value == null ||
        this.bHSamSummMoalForm.get('sampleVerifiedBy').value == '' ||
        this.bHSamSummMoalForm.get('sampleVerifiedBy').value == undefined)
    ) {
      return;
    }
    if (
      parseInt(this.bHSamSummMoalForm.get('bottomFootageNbr').value) <=
      parseInt(this.bHSamSummMoalForm.get('sampleTopInFeetNbr').value)
    ) {
      return;
    }
    if (!this.validateProcessFinishOn) {
      return;
    }
    if (this.bHSamSummMoalForm.valid) {
      this.bhSampleProcessingDetailModal.bhSample = {} as bhSample;
      this.bhSampleProcessingDetailModal.bhAccession = {} as bhAccession;
      this.bhSampleProcessingDetailModal.bhSample.verifiedBhIndexe = {} as verifiedBhIndexKey;
      this.bhSampleProcessingDetailModal.bhAccession.verifiedBhIndexe = {} as verifiedBhIndexKey;
      this.bhSampleProcessingDetailModal.bhSample.recoveryTypeCode = {} as recoveryType;
      this.bhSampleProcessingDetailModal.bhAccession.recoveryTypeCode = {} as recoveryType;
      this.bhSampleProcessingDetailModal.bhAccession.fgsRoomLocCode = {} as fgsRoomLoc;

      let roomText = this.roomList.filter(
        (x) => x.id == this.bHSamSummMoalForm.get('roomId').value
      )[0].displayName;

      if (this.service.bhAccessionKey > 0) {
        this.bhSampleProcessingDetailModal.bhAccession.bhAccessionKey = this.service.bhAccessionKey;
        // this.bhSampleProcessingDetailModal.bhAccession.createTs=this.bHSampleSummaryDetail.bhAccession.createTs;
        // this.bhSampleProcessingDetailModal.bhSample.createTs=this.bHSampleSummaryDetail.bhSample.createTs;
        this.bhSampleProcessingDetailModal.bhAccession.createTs = Util.getSysCreateTs();
        this.bhSampleProcessingDetailModal.bhSample.createTs = Util.getSysCreateTs();
        this.bhSampleProcessingDetailModal.bhSample.createUserName = this.bHSampleSummaryDetail.bhSample.createUserName;
        this.bhSampleProcessingDetailModal.bhAccession.createUserName = this.bHSampleSummaryDetail.bhAccession.createUserName;
        this.bhSampleProcessingDetailModal.bhAccession.modifyTs = Util.getSysCreateTs();
        this.bhSampleProcessingDetailModal.bhSample.modifyTs = Util.getSysCreateTs();
        this.bhSampleProcessingDetailModal.bhAccession.modifyUserName = localStorage.getItem(
          'userID'
        );
        this.bhSampleProcessingDetailModal.bhSample.modifyUserName = localStorage.getItem(
          'userID'
        );
        // this.bhSampleProcessingDetailModal.bhSample.createUserName=
      } else {
        this.bhSampleProcessingDetailModal.bhSample.createUserName = localStorage.getItem(
          'userID'
        );
        this.bhSampleProcessingDetailModal.bhAccession.createUserName = localStorage.getItem(
          'userID'
        );
        this.bhSampleProcessingDetailModal.bhAccession.createTs = Util.getSysCreateTs();
        this.bhSampleProcessingDetailModal.bhSample.createTs = Util.getSysCreateTs();
      }

      this.bhSampleProcessingDetailModal.bhSample.verifiedBhIndexe.verifiedBhIndexKey = this.service.verifiedBhIndexKey;
      let sampleReceivedDate = '';
      if (this.bHSamSummMoalForm.get('sampleReceivedDate')) {
        sampleReceivedDate =
          this.bHSamSummMoalForm.get('sampleReceivedDate').value.date.month +
          '/' +
          this.bHSamSummMoalForm.get('sampleReceivedDate').value.date.day +
          '/' +
          this.bHSamSummMoalForm.get('sampleReceivedDate').value.date.year;
      }

      this.bhSampleProcessingDetailModal.bhSample.sampleVerifiedBy = this.bHSamSummMoalForm.get(
        'sampleVerifiedBy'
      ).value;
      this.bhSampleProcessingDetailModal.bhSample.sampleReceivedDate = Util.globalDateFormatString(
        sampleReceivedDate
      );
      this.bhSampleProcessingDetailModal.bhSample.recoveryTypeCode.recoveryTypeKey = this.bHSamSummMoalForm.get(
        'recoveryTypeKey'
      ).value;
      this.bhSampleProcessingDetailModal.bhSample.sampleTopInFeetNbr = this.bHSamSummMoalForm.get(
        'sampleTopInFeetNbr'
      ).value;
      this.bhSampleProcessingDetailModal.bhSample.bottomFootageNbr = this.bHSamSummMoalForm.get(
        'bottomFootageNbr'
      ).value;
      this.bhSampleProcessingDetailModal.bhSample.sampleCnt = this.bHSamSummMoalForm.get(
        'sampleCnt'
      ).value;
      this.bhSampleProcessingDetailModal.bhSample.missingIntervalInd = Util.booleanToYesOrNo(
        this.bHSamSummMoalForm.get('missingIntervalInd').value
      );
      this.bhSampleProcessingDetailModal.bhSample.missingIntervalText = this.bHSamSummMoalForm.get(
        'missingIntervalText'
      ).value;
      this.bhSampleProcessingDetailModal.bhSample.averageIntervalNbr = this.bHSamSummMoalForm.get(
        'averageIntervalNbr'
      ).value;

      this.bhSampleProcessingDetailModal.bhAccession.verifiedBhIndexe.verifiedBhIndexKey = this.service.verifiedBhIndexKey;
      this.bhSampleProcessingDetailModal.bhAccession.fgsRoomLocCode.roomId = roomText;
      this.bhSampleProcessingDetailModal.bhAccession.fgsRoomLocCode.fgsRoomLocKey = this.bHSamSummMoalForm.get(
        'roomId'
      ).value;
      this.bhSampleProcessingDetailModal.bhAccession.processedBy = this.bHSamSummMoalForm.get(
        'processedBy'
      ).value;
      let processEndDate = '';
      if (
        this.bHSamSummMoalForm.get('processEndDate').value &&
        this.bHSamSummMoalForm.get('processEndDate').value.date &&
        this.bHSamSummMoalForm.get('processEndDate').value.date.year
      ) {
        processEndDate =
          this.bHSamSummMoalForm.get('processEndDate').value.date.month +
          '/' +
          this.bHSamSummMoalForm.get('processEndDate').value.date.day +
          '/' +
          this.bHSamSummMoalForm.get('processEndDate').value.date.year;
      }

      let sampleVerifiedDate = '';
      if (
        this.bHSamSummMoalForm.get('sampleVerifiedDate').value &&
        this.bHSamSummMoalForm.get('sampleVerifiedDate').value.date &&
        this.bHSamSummMoalForm.get('sampleVerifiedDate').value.date.year
      ) {
        sampleVerifiedDate =
          this.bHSamSummMoalForm.get('sampleVerifiedDate').value.date.month +
          '/' +
          this.bHSamSummMoalForm.get('sampleVerifiedDate').value.date.day +
          '/' +
          this.bHSamSummMoalForm.get('sampleVerifiedDate').value.date.year;
      }

      let processBeginDate =
        this.bHSamSummMoalForm.get('processBeginDate').value.date.month +
        '/' +
        this.bHSamSummMoalForm.get('processBeginDate').value.date.day +
        '/' +
        this.bHSamSummMoalForm.get('processBeginDate').value.date.year;

      this.bhSampleProcessingDetailModal.bhAccession.processEndDate = Util.globalDateFormatString(
        processEndDate
      );
      this.bhSampleProcessingDetailModal.bhSample.sampleVerifiedDate = Util.globalDateFormatString(
        sampleVerifiedDate
      );
      this.bhSampleProcessingDetailModal.bhAccession.processBeginDate = Util.globalDateFormatString(
        processBeginDate
      );
      this.bhSampleProcessingDetailModal.bhAccession.duplicateCheckInd = Util.booleanToYesOrNo(
        this.bHSamSummMoalForm.get('duplicateCheckInd').value
      );
      this.bhSampleProcessingDetailModal.bhAccession.completionReportReceiptInd = Util.booleanToYesOrNo(
        this.bHSamSummMoalForm.get('completionReportReceiptInd').value
      );
      this.bhSampleProcessingDetailModal.bhAccession.packerSampleReceivedInd = Util.booleanToYesOrNo(
        this.bHSamSummMoalForm.get('packerSampleReceivedInd').value
      );
      this.bhSampleProcessingDetailModal.bhAccession.sampleDiscardedInd = Util.booleanToYesOrNo(
        this.bHSamSummMoalForm.get('sampleDiscardedInd').value
      );
      this.bhSampleProcessingDetailModal.bhAccession.sampleCommentText = this.bHSamSummMoalForm.get(
        'sampleCommentText'
      ).value;
      this.bhSampleProcessingDetailModal.bhAccession.commentText = this.bHSamSummMoalForm.get(
        'commentText'
      ).value;
      this.bhSampleProcessingDetailModal.bhAccession.recoveryTypeCode.recoveryTypeKey = this.bHSamSummMoalForm.get(
        'recoveryTypeKey'
      ).value;
      this.bhSampleProcessingDetailModal.bhAccession.deliveryDate = Util.globalDateFormatString(
        sampleReceivedDate
      );

      if (
        this.bHSampleSummaryDetail &&
        this.bHSampleSummaryDetail.bhSample &&
        this.bHSampleSummaryDetail.bhSample.bhSampleKey
      ) {
        this.bhSampleProcessingDetailModal.bhSample[
          'bhSampleKey'
          ] = this.bHSampleSummaryDetail.bhSample.bhSampleKey;
      }

      this.service
        .saveupdateSampleProcessingSummary(this.bhSampleProcessingDetailModal)
        .then(
          (response) => {
            if (response) {
              this.evntGetBoreholeSampleProcessingSummary.emit();
              this.bHSamSummMoalForm.reset();
              this.bHSamSummMoalForm
                .get('processedBy')
                .setValue(localStorage.getItem('userName'));
              //this.formReset();
              this.resetCalendar();
              this.closeModal.nativeElement.click();
              this.toastrService.success(this.appConstant.DataSaveSucessMsg);
              this.isSave = false;
            }
          },
          (error) => {
            this.toastrService.error(this.appConstant.DataSaveFailureMsg);
            this.isSave = false;
          }
        );
    } else {
      return;
    }
  }

  ngOnChanges() {
    this.firstCall = true;
    if (typeof this.service.bhAccessionKey != 'undefined') {
      if (this.service.bhAccessionKey > 0) {
        const data = {
          bhAccessionKey: this.service.bhAccessionKey,
        };
        this.service
          .getBhSampleProcessingInformationByBhAccessionKey(data)
          .then((response) => {
            if (response) {
              this.bHSampleSummaryDetail = response;
              this.beginEditDeliveredDate(
                this.bHSampleSummaryDetail.bhAccession.deliveryDate
              );
              this.beginEditProcessStart(
                this.bHSampleSummaryDetail.bhAccession.processBeginDate
              );
              let sampleDiscardedIndBool =
                this.bHSampleSummaryDetail.bhAccession.sampleDiscardedInd == 'N'
                  ? false
                  : true;
              let duplicateCheckIndBool =
                this.bHSampleSummaryDetail.bhAccession.duplicateCheckInd == 'N'
                  ? false
                  : true;
              let completionReportReceiptIndBool =
                this.bHSampleSummaryDetail.bhAccession
                  .completionReportReceiptInd == 'N'
                  ? false
                  : true;
              let packerSampleReceivedIndBool =
                this.bHSampleSummaryDetail.bhAccession
                  .packerSampleReceivedInd == 'N'
                  ? false
                  : true;
              let missingIntervalIndBool =
                this.bHSampleSummaryDetail.bhSample.missingIntervalInd == 'N'
                  ? false
                  : true;
              this.bHSamSummMoalForm.patchValue({
                sampleReceivedDate: {
                  date: Util.StringToDatePickerMoment(
                    this.bHSampleSummaryDetail.bhAccession.deliveryDate
                  ),
                },
                recoveryTypeKey: this.bHSampleSummaryDetail.bhAccession
                  .recoveryTypeCodeKey,
                roomId: this.bHSampleSummaryDetail.bhAccession
                  .fgsRoomLocCodeKey,
                processedBy: this.bHSampleSummaryDetail.bhAccession.processedBy,
                processBeginDate: {
                  date: Util.StringToDatePickerMoment(
                    this.bHSampleSummaryDetail.bhAccession.processBeginDate
                  ),
                },
                processEndDate: {
                  date: Util.StringToDatePickerMoment(
                    this.bHSampleSummaryDetail.bhAccession.processEndDate
                  ),
                },
                sampleVerifiedDate: {
                  date: Util.StringToDatePickerMoment(
                    this.bHSampleSummaryDetail.bhSample.sampleVerifiedDate
                  ),
                },
                sampleVerifiedBy: this.bHSampleSummaryDetail.bhSample
                  .sampleVerifiedBy,
                duplicateCheckInd: duplicateCheckIndBool,
                completionReportReceiptInd: completionReportReceiptIndBool,
                packerSampleReceivedInd: packerSampleReceivedIndBool,
                sampleDiscardedInd: sampleDiscardedIndBool,
                sampleTopInFeetNbr: this.bHSampleSummaryDetail.bhSample
                  .sampleTopInFeetNbr,
                bottomFootageNbr: this.bHSampleSummaryDetail.bhSample
                  .bottomFootageNbr,
                sampleCnt: this.bHSampleSummaryDetail.bhSample.sampleCnt,
                averageIntervalNbr: this.bHSampleSummaryDetail.bhSample
                  .averageIntervalNbr,
                missingIntervalInd: missingIntervalIndBool,
                missingIntervalText: this.bHSampleSummaryDetail.bhSample
                  .missingIntervalText,
                sampleCommentText: this.bHSampleSummaryDetail.bhAccession
                  .sampleCommentText,
                commentText: this.bHSampleSummaryDetail.bhAccession.commentText,
              });
              // if (this.bHSampleSummaryDetail.bhAccession.processBeginDate) {
              //   this.DatePickerOptionsFinishedOn = {
              //     disableUntil: Util.StringToDatePickerMoment(
              //       this.bHSampleSummaryDetail.bhAccession.processBeginDate
              //     ),
              //   };
              // }
              // if (this.bHSampleSummaryDetail.bhAccession.processEndDate) {
              //   this.DatePickerOptionsStartedOn = {
              //     disableSince: Util.StringToDatePickerMoment(
              //       this.bHSampleSummaryDetail.bhAccession.processEndDate
              //     ),
              //   };
              // }
              this.activateField(false);
            }
          });
      } else {
        this.formReset();
      }
    }
  }

  formReset() {
    this.bHSamSummMoalForm.reset();
    this.bHSamSummMoalForm.patchValue({
      roomId: '',
      recoveryTypeKey: '',
    });
    this.disableDeliveryDate = false;
    this.resetCalendar();
    this.service.bhAccessionKey = 0;
    this.isSave = false;
    this.bHSamSummMoalForm
      .get('processedBy')
      .setValue(localStorage.getItem('userName'));
    this.bHSamSummMoalForm.get('sampleVerifiedBy').enable();
  }

  resetDeliveredOnDate() {
    this.myDatePickerOptions = {
      dateFormat: 'mm/dd/yyyy',
      height: '30px',
      disableSince: {
        year: this.today.year(),
        month: this.today.month() + 1,
        day: this.today.date() + 1,
      },
      disableUntil: {year: 0, month: 0, day: 0},
    };
  }

  resetProcessingStartedOnDate() {
    this.DatePickerOptionsStartedOn = {
      dateFormat: 'mm/dd/yyyy',
      height: '30px',
      disableSince: {
        year: this.today.year(),
        month: this.today.month() + 1,
        day: this.today.date() + 1,
      },
      disableUntil: {year: 0, month: 0, day: 0},
    };
  }

  resetProcessingFinishedOnDate() {
    this.DatePickerOptionsFinishedOn = {
      dateFormat: 'mm/dd/yyyy',
      height: '30px',
      disableSince: {
        year: this.today.year(),
        month: this.today.month() + 1,
        day: this.today.date() + 1,
      },
      disableUntil: {year: 0, month: 0, day: 0},
    };
  }

  activateField(replace) {
    this.enabledField = this.bHSamSummMoalForm.get('duplicateCheckInd').value;
    if (this.enabledField) {
      this.bHSamSummMoalForm.get('sampleVerifiedBy').enable();
      if (replace) {
        this.bHSamSummMoalForm
          .get('sampleVerifiedBy')
          .setValue(localStorage.getItem('userName'));
      }
    } else {
      this.bHSamSummMoalForm.get('sampleVerifiedBy').disable();
      this.bHSamSummMoalForm
        .get('sampleVerifiedBy')
        .setValue('');
    }

    if (this.enabledField) {
      this.bHSamSummMoalForm.get('sampleVerifiedDate').enable();
    } else {
      this.bHSamSummMoalForm.get('sampleVerifiedDate').disable();
    }
  }
}
