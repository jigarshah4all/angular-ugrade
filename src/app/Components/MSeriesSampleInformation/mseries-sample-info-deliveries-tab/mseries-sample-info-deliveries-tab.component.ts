import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { Constants } from '@constant/app.constants';
import { MyDatePickerModule, IMyInputFieldChanged } from 'mydatepicker';
import { Util } from '@util/app.util';
import { MseriesSampleInformationService } from '@components/MSeriesSampleInformation/mseries-sample-information.service';
import { Location } from '@angular/common';
import { TemporaryBoreholeInformationModel } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information.model';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import moment from 'moment';
declare var $: any;

@Component({
    selector: 'mseries-sample-information-deliveries-tab',
    templateUrl: './mseries-sample-info-deliveries-tab.component.html',
    standalone: false
})
export class MSeriesSampleInformationDeliveriesTabComponent implements OnInit {
  //#Region Properties
  //@Input() inventoryWellData: TemporaryBoreholeInformationModel;
  @Input() wellInfo: any;
  @Input() loadInViewOrEdit: any;
  @Input() data: MseriesSampleInformationService;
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
  public sampleReceivedDateOptions: MyDatePickerModule;
  public processBeginDateOptions: MyDatePickerModule;
  public processEndDateOptions: MyDatePickerModule;

  public WellUseConfig = this.appConstant.WellUseConfig;
  public isSave = false;
  public editMode = false;
  public backupRecord: any;

  public errorMessage;

  bhProjectAssocKey: string;
  bhPublicationAssocKey: string;
  wellTypeKey: number;
  screenName: string;
  validateProcessFinishOn = true;
  public roomOptions: any[];

  public isNewWell;

  //End Region

  public newRecord = {
    createTs: '',
    createUserName: '',
    sampleReceivedDate: '',
    roomId: '',
    processEndDate: '',
    sampleDiscardedInd: '',
    sampleCommentText: '',
    commentText: '',
    processBeginDate: null,
    processedBy: localStorage.getItem('userName'),
    sampleIdFrom: null,
    sampleIdTo: null,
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
    public service: MseriesSampleInformationService,
    public activatedRoute: ActivatedRoute,
    public router: Router
  ) {}

  ngOnInit() {
    localStorage.setItem(
      'activetab',
      'Non-Designated-Mseries-Sample-Processing-tab'
    );
    localStorage.setItem('activemenu', 'Mseries');
    localStorage.setItem('activepage', '1');
    this.tomorrow.date(this.tomorrow.date() + 1);
    this.sampleReceivedDateOptions = {
      dateFormat: 'mm/dd/yyyy',
      height: '30px',
      disableSince: {
        year: this.tomorrow.year(),
        month: this.tomorrow.month() + 1,
        day: this.tomorrow.date(),
      },
      disableUntil: {
        year: 1799,
        month: 12,
        day: 31,
      },
    };
    this.processBeginDateOptions = {
      dateFormat: 'mm/dd/yyyy',
      height: '30px',
      disableSince: {
        year: this.tomorrow.year(),
        month: this.tomorrow.month() + 1,
        day: this.tomorrow.date(),
      },
      disableUntil: {
        year: 1799,
        month: 12,
        day: 31,
      },
    };
    this.processEndDateOptions = {
      dateFormat: 'mm/dd/yyyy',
      height: '30px',
      disableSince: {
        year: this.tomorrow.year(),
        month: this.tomorrow.month() + 1,
        day: this.tomorrow.date(),
      },
      disableUntil: {
        year: 1799,
        month: 12,
        day: 31,
      },
    };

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

    let id = this.service.stgMsIndexKeyReal;
    if (id) {
      this.service.getDeliveries(id).then((data) => {
        for (var i = 0; i < data.contents.length; i++) {
          let fetched = data.contents[i];
          this.records.push({
            createTs: fetched.createTs,
            createUserName: fetched.createUserName,
            sampleReceivedDate: fetched.delivery,
            roomId: fetched.preProcessingLocationText,
            processEndDate: fetched.processEndDate,
            sampleDiscardedInd:
              fetched.sampleDiscardedInd == 'Y' ? true : false,
            sampleCommentText: fetched.sampleCommentText,
            commentText: fetched.comments,
            processBeginDate: fetched.processBeginDate,
            processedBy: fetched.processedBy,
            sampleIdFrom: fetched.stagingIdStartNbr,
            sampleIdTo: fetched.stagingIdEndNbr,
          });
        }
        this.service.deliveries = this.records;
      });
    }
    if (window.location.href.indexOf('stgIndex') == -1) {
      this.isNewWell = true;
      $('#createModal').modal({ backdrop: 'static', keyboard: false });
      $('#createModal').modal('show');
    } else {
      this.isNewWell = false;
    }

    this.service.getGeologists().then((res: any) => {
      this.geologistSuggestionList = res.contents.map((item) => item.name);
    });
  }

  handleClick(e) {
    if (e.target && e.target.name && e.target.name == 'processedBy') {
      return;
    } else {
      this.filteredValues = [];
    }
  }

  setProcessedBy(item) {
    this.newRecord.processedBy = item;
    //this.bHSamSummMoalForm.get('processedBy').setValue(item);
    this.filteredValues = [];
    this.autoSuggestCursorIndex = 0;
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

  handleStorageLocChange(event) {}

  updateDeliveriesTab() {
    this.formSubmitStatus = true;
    this.service.tabIndex = 4;
    this.service.inventoryWellData.locationTab.validateLocation = false;

    this.messageEvent.emit();
  }

  onDeliveredDateChanged(event) {
    if (event.jsdate) {
      let deliverDate = moment(
        event.date.month + '/' + event.date.day + '/' + event.date.year,
        'MM/DD/YYYY'
      );
      let predeliveryDate = deliverDate.date(deliverDate.date() - 1);
      this.processBeginDateOptions = {
        dateFormat: 'mm/dd/yyyy',
        height: '30px',
        disableUntil: {
          year: moment(predeliveryDate).year(),
          month: moment(predeliveryDate).month() + 1,
          day: moment(predeliveryDate).date(),
        },
        // disableUntil: {
        //   year: this.tomorrow.year(),
        //   month: this.tomorrow.month() + 1,
        //   day: this.tomorrow.date(),
        // },
      };
      this.newRecord.processEndDate = '';
      this.newRecord.processBeginDate = '';
    } else {
      this.newRecord.processEndDate = '';
      this.newRecord.processBeginDate = '';
    }
  }

  onStartDateChanged(event) {
    this.processEndDateOptions = {
      dateFormat: 'mm/dd/yyyy',
      height: '30px',
      disableUntil: {
        year: event.date.year,
        month: event.date.month,
        day: event.date.day,
      },
      disableSince: {
        year: this.tomorrow.year(),
        month: this.tomorrow.month() + 1,
        day: this.tomorrow.date(),
      },
    };
    this.newRecord.processEndDate = '';
  }

  onFinishedDateChanged() {}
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
  createRecord() {
    this.isSave = true;
    // do validation
    if (!this.validateProcessFinishOn) return;
    if (!this.newRecord.sampleReceivedDate) return;
    if (!this.newRecord.processBeginDate) return;
    if (!this.newRecord.processedBy) return;
    if (!this.newRecord.roomId) return;
    var sampleReceivedDate = moment();
    sampleReceivedDate.year(this.newRecord.sampleReceivedDate['date'].year);
    sampleReceivedDate.month(
      this.newRecord.sampleReceivedDate['date'].month - 1
    );
    sampleReceivedDate.date(this.newRecord.sampleReceivedDate['date'].day);
    if (this.newRecord.processEndDate) {
      var processEndDate = moment();
      processEndDate.year(this.newRecord.processEndDate['date'].year);
      processEndDate.month(this.newRecord.processEndDate['date'].month - 1);
      processEndDate.date(this.newRecord.processEndDate['date'].day);
    }
    var processBeginDate = moment();
    processBeginDate.year(this.newRecord.processBeginDate['date'].year);
    processBeginDate.month(this.newRecord.processBeginDate['date'].month - 1);
    processBeginDate.date(this.newRecord.processBeginDate['date'].day);
    if (!this.editMode) {
      this.records.push({
        createTs: this.newRecord.createTs,
        createUserName: this.newRecord.createUserName,
        sampleReceivedDate: Util.globalDateFormatString(sampleReceivedDate),
        roomId: this.newRecord.roomId,
        processEndDate: processEndDate
          ? Util.globalDateFormatString(processEndDate)
          : '',
        sampleDiscardedInd: this.newRecord.sampleDiscardedInd,
        sampleCommentText: this.newRecord.sampleCommentText,
        commentText: this.newRecord.commentText,
        processBeginDate: Util.globalDateFormatString(processBeginDate),
        processedBy: this.newRecord.processedBy,
        sampleIdFrom: this.newRecord.sampleIdFrom,
        sampleIdTo: this.newRecord.sampleIdTo,
      });
    } else {
      this.records[this.records.indexOf(this.newRecord)] = {
        createTs: this.newRecord.createTs,
        createUserName: this.newRecord.createUserName,
        sampleReceivedDate: Util.globalDateFormatString(sampleReceivedDate),
        roomId: this.newRecord.roomId,
        processEndDate: processEndDate
          ? Util.globalDateFormatString(processEndDate)
          : '',
        sampleDiscardedInd: this.newRecord.sampleDiscardedInd,
        sampleCommentText: this.newRecord.sampleCommentText,
        commentText: this.newRecord.commentText,
        processBeginDate: Util.globalDateFormatString(processBeginDate),
        processedBy: this.newRecord.processedBy,
        sampleIdFrom: this.newRecord.sampleIdFrom,
        sampleIdTo: this.newRecord.sampleIdTo,
      };
    }

    this.newRecord = {
      createTs: '',
      createUserName: '',
      sampleReceivedDate: '',
      roomId: '',
      processEndDate: '',
      sampleDiscardedInd: '',
      sampleCommentText: '',
      commentText: '',
      processBeginDate: null,
      processedBy: localStorage.getItem('userName'),
      sampleIdFrom: '',
      sampleIdTo: '',
    };
    this.isSave = false;
    this.service.deliveries = this.records;
    $('#createModal').modal('hide');
  }

  stopNewRecord() {
    $('#createModal').modal('hide');
    if (this.editMode) {
      this.records[this.records.indexOf(this.newRecord)] = JSON.parse(
        this.backupRecord
      );
    }
    this.isSave = false;
    this.newRecord = {
      createTs: '',
      createUserName: '',
      sampleReceivedDate: '',
      roomId: '',
      processEndDate: '',
      sampleDiscardedInd: '',
      sampleCommentText: '',
      commentText: '',
      processBeginDate: null,
      processedBy: localStorage.getItem('userName'),
      sampleIdFrom: '',
      sampleIdTo: '',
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
    // need to convert dates to objects for editing
    var tmpDate = moment(record.sampleReceivedDate);
    record.sampleReceivedDate = {
      date: {
        year: tmpDate.year(),
        month: tmpDate.month() + 1,
        day: tmpDate.date(),
      },
    };
    if (record.processEndDate) {
      tmpDate = moment(record.processEndDate);
      record.processEndDate = {
        date: {
          year: tmpDate.year(),
          month: tmpDate.month() + 1,
          day: tmpDate.date(),
        },
      };
    }
    tmpDate = moment(record.processBeginDate);
    record.processBeginDate = {
      date: {
        year: tmpDate.year(),
        month: tmpDate.month() + 1,
        day: tmpDate.date(),
      },
    };
  }

  deleteRecord(record) {
    var index = this.records.indexOf(record);
    this.records.splice(index, 1);
    this.service.deliveries = this.records;
  }
  goBack() {
    if (this.isNewWell) {
      localStorage.setItem(
        'activetab',
        'Designated-Mseries-Sample-Processing-tab'
      );
    }
  }
}
