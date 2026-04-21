import {
  Component,
  OnInit,
  Input,
  OnChanges,
  ViewChild,
  Output,
  ElementRef,
  EventEmitter,
} from '@angular/core';
import { Util } from '@util/app.util';
import { Router, ActivatedRoute } from '@angular/router';
import { Constants } from '@constant/app.constants';
import { DatePipe } from '@angular/common';
import {
  UntypedFormGroup,
  UntypedFormControl,
  Validators,
  FormArray,
  UntypedFormBuilder,
} from '@angular/forms';
import { OtherMenuItemsService } from '@components/OtherMenuItems/othermenuitems.service';
import { IMyOptions, IMyDateModel } from 'mydatepicker';
import { PublicationDetailModel } from '@components/OtherMenuItems/publication-information/publication-detail-modal/publication-detail-modal-model';
import { ToastrService } from 'ngx-toastr';
//import { randomBytes } from 'crypto';
import moment from 'moment';

@Component({
    selector: 'app-publication-detail-modal',
    templateUrl: './publication-detail-modal.component.html',
    standalone: false
})
export class PublicationDetailModalComponent implements OnInit, OnChanges {
  //@Input() header = "Borehole Document Processing Form";
  @Input() internalPublicationKey;
  @Input() scrollTop;
  //@Input() docAccessionKey: any;
  @Output() valueChange = new EventEmitter();
  @ViewChild('btnSampleProcessingclose', { static: false }) btnSampleProcessing: ElementRef;
  @ViewChild('publicationDate', { static: false }) publicationDate: any;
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
  publicationKey;
  showUniqueError = false;
  editMode = false;
  showDateFormatError: boolean = false;
  //scrollTop = Math.random();
  objproductdetail = new PublicationDetailModel();
  public formSubmitStatus = false;
  public inclusionList = [
    { id: '1', name: 'inclusion1' },
    { id: '2', name: 'inclusion2' },
    { id: '3', name: 'inclusion3' },
    { id: '4', name: 'inclusion4' },
    { id: '5', name: 'inclusion5' },
    { id: '6', name: 'inclusion6' },
  ];
  loadInViewOrEdit: boolean;
  appConstant = new Constants();
  constructor(
    public datePipe: DatePipe,
    public toastrService: ToastrService,
    public service: OtherMenuItemsService,
    public route: ActivatedRoute,
    public router: Router,
    public fb: UntypedFormBuilder
  ) {}
  today = new Date();
  year = this.today.getFullYear();
  BoreholedocumentProcessingForm: UntypedFormGroup;
  public DatePickerOptionsStartedOn = {
    disableSince: {
      year: this.today.getFullYear(),
      month: this.today.getMonth() + 1,
      day: this.today.getDate() + 1,
    },
    indicateInvalidDate: true,
    disableUntil: {
      year: 1799,
      month: 12,
      day: 31,
    },
  };
  public myDatePickerOptions = {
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
  public DatePickerOptionsFinishedOn: IMyOptions = {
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
  ngOnInit() {
    this.loadInViewOrEdit =
      localStorage.getItem('loadInViewOrEditFGSP') == 'true';
    this.scrollTop = Math.random();
    if (this.internalPublicationKey == -1) {
      this.objproductdetail = new PublicationDetailModel();
    } else {
      this.BinddocumentProcessingDetailsforUpdate();
    }
  }

  ngOnChanges() {
    this.loadInViewOrEdit =
      localStorage.getItem('loadInViewOrEditFGSP') == 'true';
    this.scrollTop = Math.random();
    //window.scrollTo(0, 0)
    if (this.internalPublicationKey == -1) {
      this.objproductdetail = new PublicationDetailModel();
    } else {
      this.BinddocumentProcessingDetailsforUpdate();
    }
  }

  setPublicationId() {
    this.objproductdetail.publicationId =
      this.objproductdetail.intPubTypeKey +
      ' ' +
      (parseInt(this.objproductdetail.pubAssignNbr) < 10
        ? '0' + this.objproductdetail.pubAssignNbr
        : this.objproductdetail.pubAssignNbr);
    this.objproductdetail.pubAssignText = this.objproductdetail.publicationId;
  }
  onStartDateChanged(event: IMyDateModel) {
    this.DatePickerOptionsFinishedOn = {
      disableUntil: {
        year: event.date.year,
        month: event.date.month,
        day: event.date.day,
      },
    };
  }

  onFinishedDateChanged(event: IMyDateModel) {
    this.DatePickerOptionsStartedOn = {
      disableSince: {
        year: event.date.year,
        month: event.date.month,
        day: event.date.day,
      },
      indicateInvalidDate: true,
      disableUntil: {
        year: 1799,
        month: 12,
        day: 31,
      },
    };
  }
  public createForm() {
    this.BoreholedocumentProcessingForm = new UntypedFormGroup({
      deliveryDate: new UntypedFormControl('', Validators.required),
      docTypeKey: new UntypedFormControl('', Validators.required),
      docPhysicalLocationText: new UntypedFormControl('', Validators.required),
      duplicateCheckInd: new UntypedFormControl('', Validators.required),
      processedBy: new UntypedFormControl('', Validators.required),
      processBeginDate: new UntypedFormControl('', Validators.required),
      processEndDate: new UntypedFormControl('', Validators.required),
      commentText: new UntypedFormControl('', Validators.required),
    });
  }

  BinddocumentProcessingDetailsforUpdate() {
    this.editMode = true;
    const data = this.getfilerforData();
    this.service.getDataforPublicationUpdate(data).then((response) => {
      if (response) {
        this.objproductdetail = {
          internalPublicationKey:
            response.internalPublication.internalPublicationKey,
          publicationId: response.internalPublication.publicationId,
          publicationIsbnNbr: response.internalPublication.publicationIsbnNbr,
          intPubTypeKey: response.internalPublication.intPubTypeKey,
          pubAssignNbr: response.internalPublication.pubAssignNbr,
          publicationDate: response.internalPublication.publicationDate
            ? response.internalPublication.publicationDate
            : '',
          publicationYearNbr: response.internalPublication.publicationYearNbr,
          titleText: response.internalPublication.titleText,
          sizeScaleText: response.internalPublication.sizeScaleText,
          errataText: response.internalPublication.errataText,
          publicationNoteText: response.internalPublication.additionalNotes,
          publicationsrevisionYearNbr:
            response.internalPublication.publicationsrevisionYearNbr,
          publicationCostAmt: response.internalPublication.publicationCostAmt,
          pageCnt: response.internalPublication.pageCnt,
          plateCnt: response.internalPublication.plateCnt,
          figureCnt: response.internalPublication.figureCnt,
          tableCnt: response.internalPublication.tableCnt,
          mapCnt: response.internalPublication.mapCnt,
          downloadUrlText: response.internalPublication.downloadUrlText,
          alternateUrlText: response.internalPublication.alternateUrlText,
          viewerUrlText: response.internalPublication.viewerUrlText,
          fileStorePathKey: '',
          publishedInd:
            response.internalPublication.publishedInd == 'Y' ? true : false,
          outOfPrintInd:
            response.internalPublication.outOfPrintInd == 'Y' ? true : false,
          digitalPubInd:
            response.internalPublication.digitalPubInd == 'Y' ? true : false,
          createTs: response.internalPublication.createTs,
          createUserName: response.internalPublication.createUserName,
          inclusion1: '',
          inclusion2: '',
          inclusion3: '',
          inclusion4: '',
          inclusion5: '',
          inclusion6: '',
          authorName: '',
          publicationinclusion: response.publicationinclusion,
          publicationAuthor: response.publicationAuthor,
          publicationAuthorKey: '',
          pubDesignationAssignDate: {},
          digitalObjectIdentifier:
            response.internalPublication.digitalObjectIdentifier,
          pubAssignText: response.internalPublication.pubAssignText,
        };

        if (
          response.publicationinclusion &&
          response.publicationinclusion.length > 0
        ) {
          if (response.publicationinclusion[0]) {
            this.objproductdetail.inclusion1 =
              response.publicationinclusion[0].inclusionText;
          }
          if (response.publicationinclusion[1]) {
            this.objproductdetail.inclusion2 =
              response.publicationinclusion[1].inclusionText;
          }
          if (response.publicationinclusion[2]) {
            this.objproductdetail.inclusion3 =
              response.publicationinclusion[2].inclusionText;
          }
          if (response.publicationinclusion[3]) {
            this.objproductdetail.inclusion4 =
              response.publicationinclusion[3].inclusionText;
          }
          if (response.publicationinclusion[4]) {
            this.objproductdetail.inclusion5 =
              response.publicationinclusion[4].inclusionText;
          }
          if (response.publicationinclusion[5]) {
            this.objproductdetail.inclusion6 =
              response.publicationinclusion[5].inclusionText;
          }
        }

        var now = new Date();
        var datetime =
          now.getMonth() + 1 + '/' + now.getDate() + '/' + now.getFullYear();
        datetime +=
          ' ' +
          now.getHours() +
          ':' +
          now.getMinutes() +
          ':' +
          now.getSeconds();
        while (this.objproductdetail.publicationinclusion.length < 6) {
          this.objproductdetail.publicationinclusion.push({
            createTs: datetime,
            modifyTs: datetime,
            inclusionOrderNbr: '1',
            inclusionText: '',
            createUserName: localStorage.getItem('userID'),
            modifyUserName: localStorage.getItem('userID'),
          });
        }

        if (response.internalPublication.pubDesignationAssignDate) {
          const tmpDate = moment(
            response.internalPublication.pubDesignationAssignDate
          );
          const objDate = {
            date: {
              year: tmpDate.year(),
              month: tmpDate.month() + 1,
              day: tmpDate.date(),
            },
          };
          this.objproductdetail.pubDesignationAssignDate = objDate;
        }

        if (response.internalPublication.publicationDate) {
          const tmpDate = moment(response.internalPublication.publicationDate);
          const objDate = {
            date: {
              year: tmpDate.year(),
              month: tmpDate.month() + 1,
              day: tmpDate.date(),
            },
          };
          this.objproductdetail.publicationDate = objDate;
        }
      }
    });
  }

  getfilerforData() {
    const data = {
      internalPublicationKey: Util.getBlankIfIsNull(
        this.internalPublicationKey
      ),
    };
    return data;
  }
  clearYear(event) {
    if (!event) {
      this.objproductdetail.publicationYearNbr = null;
    }
  }
  savedetail() {
    this.formSubmitStatus = true;
    // validation
    if (
      this.publicationDate.inputBoxEl.nativeElement.classList.contains(
        'invaliddate'
      )
    ) {
      this.showDateFormatError = true;
    }
    if (
      !this.publicationDate.inputBoxEl.nativeElement.classList.contains(
        'invaliddate'
      ) &&
      Util.getBlankIfIsNull(this.objproductdetail.publicationId.trim()) != '' &&
      Util.getBlankIfIsNull(this.objproductdetail.pubDesignationAssignDate) !=
        '' &&
      Util.getBlankIfIsNull(this.objproductdetail.titleText.trim()) != '' &&
      Util.getBlankIfIsNull(
        this.objproductdetail.publicationAuthor.authorName.trim()
      ) != '' &&
      Util.getBlankIfIsNull(this.objproductdetail.intPubTypeKey.trim()) != '' &&
      Util.getBlankIfIsNull(this.objproductdetail.pubAssignNbr) != '' &&
      (Util.getBlankIfIsNull(this.objproductdetail.publicationYearNbr) != '' ||
        this.objproductdetail.publishedInd) &&
      Number(this.objproductdetail.publicationYearNbr) <= this.year
    ) {
      this.showDateFormatError = false;
      this.getsavedata();
    }
  }
  cancel() {
    //this.valueChange.emit(null);
    this.formSubmitStatus = false;
    this.objproductdetail = new PublicationDetailModel();
    this.showUniqueError = false;
    this.editMode = false;
    this.scrollTop = Math.random();
  }
  getsavedata() {
    const data = this.getfilterdataforsave();
    if (
      !data.internalPublication.publicationId.trim() ||
      !data.internalPublication.intPubTypeCode ||
      !data.internalPublication.intPubTypeCode.intPubTypeKey.trim() ||
      !data.internalPublication.pubDesignationAssignDate ||
      !data.internalPublication.titleText.trim() ||
      !data.publicationAuthor ||
      !data.publicationAuthor.authorName.trim() ||
      !data.internalPublication.pubAssignNbr ||
      (!data.internalPublication.publicationYearNbr &&
        data.internalPublication.publishedInd == 'N')
    ) {
      this.formSubmitStatus = true;
      // alert('fill all required fields');
      return;
    }

    if (!this.editMode) {
      this.service
        .checkPublicationExistence(data.internalPublication.publicationId)
        .then((response) => {
          if (response > 0) {
            this.toastrService.error(
              this.appConstant.DataSaveFailureMsg,
              'Publication with that ID already exists'
            );
            this.showUniqueError = true;
            return;
          }
          this.service.savepublicationDetails(data).then(
            (response) => {
              this.toastrService.success(
                this.appConstant.DataSaveSucessMsg,
                'Publication Detail Modal'
              );
              this.btnSampleProcessing.nativeElement.click();
              this.valueChanged();
              this.objproductdetail = new PublicationDetailModel();
              this.formSubmitStatus = false;
              this.showUniqueError = false;
            },
            (error) => {
              this.toastrService.error(
                this.appConstant.DataSaveFailureMsg,
                'Publication Detail Modal'
              );
            }
          );
        });
    } else {
      this.service.savepublicationDetails(data).then(
        (response) => {
          this.toastrService.success(
            this.appConstant.DataSaveSucessMsg,
            'Publication Detail Modal'
          );
          this.btnSampleProcessing.nativeElement.click();
          this.valueChanged();
          this.objproductdetail = new PublicationDetailModel();
          this.formSubmitStatus = false;
          this.showUniqueError = false;
          this.editMode = false;
        },
        (error) => {
          this.toastrService.error(
            this.appConstant.DataSaveFailureMsg,
            'Publication Detail Modal'
          );
        }
      );
    }
  }
  createPublicationInclusion(data) {
    const publicInclusionList = [];
    var now = new Date();
    var datetime =
      now.getMonth() + 1 + '/' + now.getDate() + '/' + now.getFullYear();
    datetime +=
      ' ' + now.getHours() + ':' + now.getMinutes() + ':' + now.getSeconds();
    this.inclusionList.forEach((inclusion) => {
      if (data[inclusion.name]) {
        publicInclusionList.push({
          createTs: this.objproductdetail.createTs
            ? this.objproductdetail.createTs
            : datetime,
          createUserName: this.objproductdetail.createUserName
            ? this.objproductdetail.createUserName
            : localStorage.getItem('userID'),
          inclusionOrderNbr: inclusion.id,
          inclusionText: data[inclusion.name],
          modifyTs: datetime,
          modifyUserName: localStorage.getItem('userID'),
        });
      }
    });
    return publicInclusionList;
  }
  getfilterdataforsave() {
    let data = {
      internalPublication: {
        internalPublicationKey: this.objproductdetail.internalPublicationKey,
        publicationId: Util.getBlankIfIsNull(
          this.objproductdetail.publicationId
        ),
        publicationIsbnNbr: Util.getBlankIfIsNull(
          this.objproductdetail.publicationIsbnNbr
        ),
        pubAssignNbr: Util.getBlankIfIsNull(this.objproductdetail.pubAssignNbr),
        pubDesignationAssignDate: '',
        publicationDate: '',
        publicationYearNbr: Util.getBlankIfIsNull(
          this.objproductdetail.publicationYearNbr
        ),
        titleText: Util.getBlankIfIsNull(this.objproductdetail.titleText),
        sizeScaleText: Util.getBlankIfIsNull(
          this.objproductdetail.sizeScaleText
        ),
        errataText: Util.getBlankIfIsNull(this.objproductdetail.errataText),
        publicationNoteText: Util.getBlankIfIsNull(
          this.objproductdetail.publicationNoteText
        ),
        publicationsrevisionYearNbr: Util.getBlankIfIsNull(
          this.objproductdetail.publicationsrevisionYearNbr
        ),
        publicationCostAmt: Util.getBlankIfIsNull(
          this.objproductdetail.publicationCostAmt
        ),
        pageCnt: Util.getBlankIfIsNull(this.objproductdetail.pageCnt),
        plateCnt: Util.getBlankIfIsNull(this.objproductdetail.plateCnt),
        figureCnt: Util.getBlankIfIsNull(this.objproductdetail.figureCnt),
        tableCnt: Util.getBlankIfIsNull(this.objproductdetail.tableCnt),
        mapCnt: Util.getBlankIfIsNull(this.objproductdetail.mapCnt),
        downloadUrlText: Util.getBlankIfIsNull(
          this.objproductdetail.downloadUrlText
        ),
        alternateUrlText: Util.getBlankIfIsNull(
          this.objproductdetail.alternateUrlText
        ),
        viewerUrlText: Util.getBlankIfIsNull(
          this.objproductdetail.viewerUrlText
        ),
        // fileStorePathCode: { fileStorePathKey: '1' },
        publishedInd: this.objproductdetail.publishedInd ? 'Y' : 'N',
        outOfPrintInd: this.objproductdetail.outOfPrintInd ? 'Y' : 'N',
        digitalPubInd: this.objproductdetail.digitalPubInd ? 'Y' : 'N',
        createTs: this.objproductdetail.createTs
          ? this.objproductdetail.createTs
          : '',
        createUserName: this.objproductdetail.createUserName
          ? this.objproductdetail.createUserName
          : localStorage.getItem('userID'),
        intPubTypeCode: {
          intPubTypeKey: this.objproductdetail.intPubTypeKey,
        },
        digitalObjectIdentifier: this.objproductdetail.digitalObjectIdentifier,
        pubAssignText: this.objproductdetail.pubAssignText,
      },
      publicationAuthor: this.objproductdetail.publicationAuthor,
      publicationinclusion: this.createPublicationInclusion(
        this.objproductdetail
      ),
    };

    if (!data.publicationAuthor.createUserName) {
      data.publicationAuthor.createUserName = localStorage.getItem('userID');
    }

    if (!data.publicationAuthor.createTs) {
      var now = new Date();
      var datetime =
        now.getMonth() + 1 + '/' + now.getDate() + '/' + now.getFullYear();
      datetime +=
        ' ' + now.getHours() + ':' + now.getMinutes() + ':' + now.getSeconds();
      data.publicationAuthor.createTs = datetime;
    }

    if (this.objproductdetail.publicationDate) {
      if (this.objproductdetail.publicationDate.formatted)
        data.internalPublication.publicationDate = this.objproductdetail.publicationDate.formatted;
      else {
        data.internalPublication.publicationDate =
          this.objproductdetail.publicationDate.date.month +
          '/' +
          this.objproductdetail.publicationDate.date.day +
          '/' +
          this.objproductdetail.publicationDate.date.year;
      }
    }

    if (this.objproductdetail.pubDesignationAssignDate) {
      if (this.objproductdetail.pubDesignationAssignDate.formatted) {
        data.internalPublication.pubDesignationAssignDate = this.objproductdetail.pubDesignationAssignDate.formatted;
      } else {
        data.internalPublication.pubDesignationAssignDate =
          this.objproductdetail.pubDesignationAssignDate.date.month +
          '/' +
          this.objproductdetail.pubDesignationAssignDate.date.day +
          '/' +
          this.objproductdetail.pubDesignationAssignDate.date.year;
      }
    }

    if (!data.publicationAuthor.modifyUserName)
      data.publicationAuthor.modifyUserName = 'ksls1';
    if (!data.publicationAuthor.modifyTs)
      data.publicationAuthor.modifyTs = '3/7/2019 17:4:25';
    if (!data.publicationAuthor.authorOrderNbr) {
      data.publicationAuthor.authorOrderNbr = 1;
    }

    // var now = new Date();
    // var datetime =
    //   now.getMonth() + 1 + '/' + now.getDate() + '/' + now.getFullYear();
    // datetime +=
    //   ' ' + now.getHours() + ':' + now.getMinutes() + ':' + now.getSeconds();
    // data.publicationinclusion[0].inclusionText = this.objproductdetail
    //   .inclusion1
    //   ? this.objproductdetail.inclusion1
    //   : '';
    // data.publicationinclusion[0].modifyUserName = localStorage.getItem(
    //   'userID'
    // );
    // data.publicationinclusion[0].modifyTs = datetime;

    // data.publicationinclusion[1].inclusionText = this.objproductdetail
    //   .inclusion2
    //   ? this.objproductdetail.inclusion2
    //   : '';
    // data.publicationinclusion[1].modifyUserName = localStorage.getItem(
    //   'userID'
    // );
    // data.publicationinclusion[1].modifyTs = datetime;

    // data.publicationinclusion[2].inclusionText = this.objproductdetail
    //   .inclusion3
    //   ? this.objproductdetail.inclusion3
    //   : '';
    // data.publicationinclusion[2].modifyUserName = localStorage.getItem(
    //   'userID'
    // );
    // data.publicationinclusion[2].modifyTs = datetime;

    // data.publicationinclusion[3].inclusionText = this.objproductdetail
    //   .inclusion4
    //   ? this.objproductdetail.inclusion4
    //   : '';
    // data.publicationinclusion[3].modifyUserName = localStorage.getItem(
    //   'userID'
    // );
    // data.publicationinclusion[3].modifyTs = datetime;

    // data.publicationinclusion[4].inclusionText = this.objproductdetail
    //   .inclusion5
    //   ? this.objproductdetail.inclusion5
    //   : '';
    // data.publicationinclusion[4].modifyUserName = localStorage.getItem(
    //   'userID'
    // );
    // data.publicationinclusion[4].modifyTs = datetime;

    // data.publicationinclusion[5].inclusionText = this.objproductdetail
    //   .inclusion6
    //   ? this.objproductdetail.inclusion6
    //   : '';
    // data.publicationinclusion[5].modifyUserName = localStorage.getItem(
    //   'userID'
    // );
    // data.publicationinclusion[5].modifyTs = datetime;

    this.internalPublicationKey = -1;
    return data;
  }

  dateChangeevent(dt): void {}

  valueChanged() {
    this.valueChange.emit(null);
  }

  closeModel() {
    this.scrollTop = Math.random();
  }
}
