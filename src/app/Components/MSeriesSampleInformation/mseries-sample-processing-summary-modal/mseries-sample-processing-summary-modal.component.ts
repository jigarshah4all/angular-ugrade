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
import { Constants } from '@constant/app.constants';
import {
  FormGroup,
  UntypedFormBuilder,
  Validators,
  FormControl,
} from '@angular/forms';
import { IMyOptions, IMyDateModel, IMyInputFieldChanged } from 'mydatepicker';
import { MseriesSampleInformationService } from '@components/MSeriesSampleInformation/mseries-sample-information.service';
import { Util } from '@util/app.util';
import { DatePipe } from '@angular/common';
import { MseriesSampleSummaryModel } from '@components/MSeriesSampleInformation/mseries-sample-processing-summary-modal/mseries-sample-processing-summary-modal.model';
import { Router, ActivatedRoute } from '@angular/router';
//import { debug } from 'util';
import { ToastrService } from 'ngx-toastr';

@Component({
    selector: 'app-mseries-sample-processing-summary-modal',
    templateUrl: './mseries-sample-processing-summary-modal.component.html',
    standalone: false
})
export class MseriesSampleProcessingSummaryModal implements OnInit {
  @Input() Id;
  @Input() MSAccessionKey;
  @Input() refetch;
  @Input() PickKey: any;
  public appConstant = new Constants();
  public DatePickerOptions = new Constants().GobalDatePickerConfig;
  public today = new Date();
  //iMseriesSampleProcessingSummaryModel: MseriesSampleSummaryModel;
  @Output() valueChangeDescription = new EventEmitter();
  @ViewChild('closeAddExpenseModal', { static: false }) closeModal: ElementRef;
  public formSubmitStatus = false;
  docdata: any;
  validateProcessFinishOn = true;
  iMseriesSampleProcessingSummaryModel = {} as MseriesSampleSummaryModel;
  public DatePickerOptionsFinishedOn: IMyOptions = {
    disableSince: {
      year: this.today.getFullYear(),
      month: this.today.getMonth() + 1,
      day: this.today.getDate() + 1,
    },
    disableUntil: { year: 0, month: 0, day: 0 },
  };

  geologistSuggestionList = ['foo', 'bar', 'bat', 'baaaaz'];
  filteredValues = [];
  autoSuggestCursorIndex = 0;
  MAX_AUTOSUGGEST_RESULTS = 6;
  lastMouseX = 0;
  lastMouseY = 0;

  constructor(
    public datePipe: DatePipe,
    public formBuilder: UntypedFormBuilder,
    public service: MseriesSampleInformationService,
    public route: ActivatedRoute,
    public router: Router,
    public toastrService: ToastrService
  ) {}

  ngOnInit() {
    this.iMseriesSampleProcessingSummaryModel.PreProcessingStorageLocationText =
      '0';

    this.iMseriesSampleProcessingSummaryModel.ProcessedBy = localStorage.getItem(
      'userName'
    );
    if (this.service.msAccessionKey != -1) {
      this.bindMseriesDeliveryforUpdate(this.service.msAccessionKey);
    } else {
      this.resetData();
    }

    this.service.getGeologists().then((res: any) => {
      this.geologistSuggestionList = res.contents.map((item) => item.name);
    });
  }

  ngOnChanges(change) {
    this.iMseriesSampleProcessingSummaryModel.ProcessedBy = localStorage.getItem(
      'userName'
    );
    if (change.refetch.currentValue != change.refetch.previousValue) {
      this.fetchModalData();
    }
  }
  fetchModalData() {
    if (this.service.msAccessionKey != -1) {
      this.bindMseriesDeliveryforUpdate(this.service.msAccessionKey);
    } else {
      this.resetData();
    }
  }
  handleClick(e) {
    if (e.target && e.target.name && e.target.name == 'processedBy') {
      return;
    } else {
      this.filteredValues = [];
    }
  }

  setProcessedBy(item) {
    this.iMseriesSampleProcessingSummaryModel.ProcessedBy = item;
    this.filteredValues = [];
    this.autoSuggestCursorIndex = 0;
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
  handleAutosuggestKeypress(e) {
    if (e.keyCode == 40) {
      if (this.autoSuggestCursorIndex < this.MAX_AUTOSUGGEST_RESULTS - 1)
        this.autoSuggestCursorIndex++;
    } else if (e.keyCode == 38) {
      if (this.autoSuggestCursorIndex > 0) this.autoSuggestCursorIndex--;
    } else if (e.keyCode == 13) {
      let item = this.filteredValues[this.autoSuggestCursorIndex];
      if (item) {
        this.setProcessedBy(item);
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

  filterValues(search) {
    if (!search) {
      this.filteredValues = [];
      return [];
    }
    this.filteredValues = this.geologistSuggestionList.filter(
      (value) => value.indexOf(search.toUpperCase()) != -1
    );
    return this.geologistSuggestionList.filter(
      (value) => value.indexOf(search.toUpperCase()) != -1
    );
  }

  bindMseriesDeliveryforUpdate(docAccessionKey) {
    const data = this.getfilerforData();
    this.service
      .getDataforMseriesDeliverySampleUpdate(data)
      .then((response) => {
        if (response) {
          this.docdata = response;
          this.iMseriesSampleProcessingSummaryModel.SampleIdFromText = this.docdata.verifiedSetEndNbr;
          this.iMseriesSampleProcessingSummaryModel.SampleIdToText = this.docdata.verifiedSetStartNbr;
          this.iMseriesSampleProcessingSummaryModel.DeliveredOnText = this
            .docdata
            ? this.docdata.sampleSetReceiptDate
              ? {
                  date: Util.StringToDatePickerMoment(
                    this.docdata.sampleSetReceiptDate
                  ),
                }
              : null
            : null;
          this.iMseriesSampleProcessingSummaryModel.PreProcessingStorageLocationText = this.docdata.preProcessingLocationText;
          this.iMseriesSampleProcessingSummaryModel.SampleDiscardedCheck = this.docdata.sampleDiscardedInd;
          this.iMseriesSampleProcessingSummaryModel.ProcessedBy = this.docdata.processedBy;
          this.iMseriesSampleProcessingSummaryModel.ProcessingStartedOn = this
            .docdata
            ? this.docdata.processBeginDate
              ? {
                  date: Util.StringToDatePickerMoment(
                    this.docdata.processBeginDate
                  ),
                }
              : null
            : null;
          this.iMseriesSampleProcessingSummaryModel.ProcessingFinishedOn = this
            .docdata
            ? this.docdata.processEndDate
              ? {
                  date: Util.StringToDatePickerMoment(
                    this.docdata.processEndDate
                  ),
                }
              : null
            : null;
          this.iMseriesSampleProcessingSummaryModel.SampleComments = this.docdata.sampleCommentText;
          this.iMseriesSampleProcessingSummaryModel.Comments = this.docdata.commentText;
        }
      });
  }

  getfilerforData() {
    const data = {
      msAccessionKey: Util.getBlankIfIsNull(this.service.msAccessionKey),
    };
    return data;
  }

  saveMSeriesSampleDeliveryDetail() {
    this.formSubmitStatus = true;
    if (!this.validateProcessFinishOn) return;
    if (
      this.iMseriesSampleProcessingSummaryModel.DeliveredOnText != null &&
      // this.iMseriesSampleProcessingSummaryModel.ProcessingFinishedOn != null &&
      this.iMseriesSampleProcessingSummaryModel.ProcessingStartedOn != null &&
      this.iMseriesSampleProcessingSummaryModel.ProcessedBy != null &&
      this.iMseriesSampleProcessingSummaryModel
        .PreProcessingStorageLocationText != null
    ) {
      const data = this.getSaveFormData();
      const myObjStr = JSON.stringify(data);
      this.service.saveMSeriesProcessingDetails(data).then((response) => {
        if (response.Status == 'Success') {
          this.toastrService.success(
            response.Message,
            'MseriesSampleProcessingSummary'
          );
          this.resetData();
          this.valueChangedDesc();
          this.closeModal.nativeElement.click();
        } else {
          this.resetData();
          this.toastrService.error(
            this.appConstant.DataSaveFailureMsg,
            'MseriesSampleProcessingSummary'
          );
        }
      });
    }
  }

  getSaveFormData() {
    if (this.service.msAccessionKey == -1) {
      const data = {
        verifiedSetEndNbr: this.iMseriesSampleProcessingSummaryModel
          .SampleIdFromText,
        verifiedSetStartNbr: this.iMseriesSampleProcessingSummaryModel
          .SampleIdToText,
        sampleSetReceiptDate: Util.DateFormatFromUI(
          this.iMseriesSampleProcessingSummaryModel.DeliveredOnText
        ),
        preProcessingLocationText: this.iMseriesSampleProcessingSummaryModel
          .PreProcessingStorageLocationText,
        processedBy: this.iMseriesSampleProcessingSummaryModel.ProcessedBy,
        processBeginDate: Util.DateFormatFromUI(
          this.iMseriesSampleProcessingSummaryModel.ProcessingStartedOn
        ),
        processEndDate: Util.DateFormatFromUI(
          this.iMseriesSampleProcessingSummaryModel.ProcessingFinishedOn
        ),
        sampleDiscardedInd: this.iMseriesSampleProcessingSummaryModel
          .SampleDiscardedCheckstr,
        sampleCommentText: this.iMseriesSampleProcessingSummaryModel
          .SampleComments,
        commentText: this.iMseriesSampleProcessingSummaryModel.Comments,
        specimenTypeCode: { specimenTypeKey: 'MIN' }, // remove this
        verifiedMsIndexe: {
          verifiedMsIndexKey: this.service.verifiedMsIndexKey,
        },
        createUserName: localStorage.getItem('userName'),
      };

      return data;
    } else {
      const data = {
        msAccessionKey: this.service.msAccessionKey,
        modifyUserName: localStorage.getItem('userName'),
        verifiedSetEndNbr: this.iMseriesSampleProcessingSummaryModel
          .SampleIdFromText,
        verifiedSetStartNbr: this.iMseriesSampleProcessingSummaryModel
          .SampleIdToText,
        sampleSetReceiptDate: Util.DateFormatFromUI(
          this.iMseriesSampleProcessingSummaryModel.DeliveredOnText
        ),
        preProcessingLocationText: this.iMseriesSampleProcessingSummaryModel
          .PreProcessingStorageLocationText,
        processedBy: this.iMseriesSampleProcessingSummaryModel.ProcessedBy,
        processBeginDate: Util.DateFormatFromUI(
          this.iMseriesSampleProcessingSummaryModel.ProcessingStartedOn
        ),
        processEndDate: Util.DateFormatFromUI(
          this.iMseriesSampleProcessingSummaryModel.ProcessingFinishedOn
        ),
        sampleDiscardedInd: this.iMseriesSampleProcessingSummaryModel
          .SampleDiscardedCheckstr,
        sampleCommentText: this.iMseriesSampleProcessingSummaryModel
          .SampleComments,
        commentText: this.iMseriesSampleProcessingSummaryModel.Comments,
        specimenTypeCode: { specimenTypeKey: 'MIN' }, // remove this
        verifiedMsIndexe: {
          verifiedMsIndexKey: this.service.verifiedMsIndexKey,
        },
        createTs: Util.getSysCreateTs(),
        createUserName: localStorage.getItem('userName'),
      };

      return data;
    }
  }

  resetData() {
    this.formSubmitStatus = false;
    //this.service.msAccessionKey = -1;
    this.iMseriesSampleProcessingSummaryModel = {} as MseriesSampleSummaryModel;
    this.iMseriesSampleProcessingSummaryModel.ProcessingFinishedOn = '';
    this.iMseriesSampleProcessingSummaryModel.ProcessingStartedOn = null;
    this.iMseriesSampleProcessingSummaryModel.DeliveredOnText = null;
    this.iMseriesSampleProcessingSummaryModel.ProcessedBy = localStorage.getItem(
      'userName'
    );
  }

  onChangeGetValue() {
    if (this.iMseriesSampleProcessingSummaryModel.SampleDiscardedCheck) {
      this.iMseriesSampleProcessingSummaryModel.SampleDiscardedCheckstr = 'Y';
    } else {
      this.iMseriesSampleProcessingSummaryModel.SampleDiscardedCheckstr = 'N';
    }
  }

  valueChangedDesc() {
    this.valueChangeDescription.emit(null);
  }
}
