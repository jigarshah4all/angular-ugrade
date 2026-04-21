import {
  Component,
  OnInit,
  Input,
  EventEmitter,
  ViewChild,
  Output,
  ElementRef,
} from '@angular/core';
import { Constants } from '@constant/app.constants';
import { SampleAnalysisModel } from './sample-analysis-detail-model';
import { ToastrService } from 'ngx-toastr';
import { BoreholeInformationService } from '@components/BoreholeInformation/borehole-information.service';
import { MyDatePickerModule } from 'mydatepicker';
import { Util } from '@util/app.util';
declare var $: any;

@Component({
    selector: 'app-sample-analysis-modal',
    templateUrl: './sample-analysis-modal.component.html',
    styles: [],
    standalone: false
})
export class SampleAnalysisModalComponent implements OnInit {
  @Input() sampleAnalysisKey = 0;
  @Input() wellNumber = 0;
  @Input() boreHoleNumber = 0;
  public appConstant = new Constants();
  public sampleAnalysisModel = new SampleAnalysisModel();
  btnSaveClick: boolean = false;
  analysistypeList: any[];
  analysisCategoryList: any[];
  public analysisDatePickerOptions: MyDatePickerModule = this.appConstant
    .GobalDatePickerConfig;
  @Output() refreshSignal = new EventEmitter();
  @ViewChild('btnClose', { static: false }) btnClose: ElementRef;

  public selectedAnalysisList: any;
  public dateFormatText: any;
  public DatePickerOptions = this.appConstant.globaldatePickerConfig;
  public backupAnalysisTypeCode: any;
  public backupAnalysisCategoryCode: any;

  constructor(
    public service: BoreholeInformationService,
    public toastrService: ToastrService
  ) {}

  ngOnInit() {
    this.btnSaveClick = false;

    this.getAnalysisCategory();
    this.sampleAnalysisModel.analysisCategoryCodeKey = '0';
    this.sampleAnalysisModel.analysisTypeCodeKey = '0';
    if (this.service.editSampleAnalysisObj.sampleTopInFeetNbr == '0')
      this.service.editSampleAnalysisObj.sampleTopInFeetNbr = null;
    if (this.service.editSampleAnalysisKey != -1) this.getAnalysisData();
  }
  resetDropValues() {
    this.sampleAnalysisModel.sampleTopInFeetNbr = '';
    this.sampleAnalysisModel.sampleBottomDepthNbr = '';
    this.sampleAnalysisModel.sampleTypeCodeKey = '';
    this.sampleAnalysisModel.sampleDate = '';
    this.sampleAnalysisModel.analysisDate = '';
    this.sampleAnalysisModel.analysisCategoryCodeKey = '0';
    this.sampleAnalysisModel.analysisTypeCodeKey = '';
    this.sampleAnalysisModel.commentText = '';
    // this.analysisCategoryList = [];
  }

  ngOnChanges(newData) {
    this.resetDropValues();
    if (newData.sampleAnalysisKey.currentValue) {
      if (this.sampleAnalysisKey !== 0) {
        this.getAnalysisData();
      }
    }
    if (this.sampleAnalysisKey === 0) {
      this.sampleAnalysisModel = new SampleAnalysisModel();

      this.btnSaveClick = false;
    }
  }

  getAnalysisData() {
    if (
      !this.service.editSampleAnalysisKey ||
      this.service.editSampleAnalysisKey == -1
    )
      return;
    this.service
      .getSampleAnalysis(this.service.editSampleAnalysisKey)
      .then((response) => {
        if (response != null) {
          this.sampleAnalysisModel.bhAnalysisKey = response.bhAnalysisKey;
          this.sampleAnalysisModel.sampleTopInFeetNbr =
            response.sampleTopInFeetNbr;
          this.sampleAnalysisModel.sampleBottomDepthNbr =
            response.sampleBottomDepthNbr;
          this.sampleAnalysisModel.sampleTypeCodeKey =
            response.sampleTypeCodeKey;
          this.sampleAnalysisModel.sampleDate = response.sampleDate
            ? { date: Util.globalDateFormatString(response.sampleDate) }
            : null;
          this.sampleAnalysisModel.analysisDate = response.analysisDate
            ? { date: Util.globalDateFormatString(response.analysisDate) }
            : null;
          this.sampleAnalysisModel.analysisCategoryCodeKey =
            response.analysisCategoryKey;
          this.sampleAnalysisModel.analysisTypeCodeKey =
            response.analysisTypeCodeKey;
          this.sampleAnalysisModel.fileStorePathCodeKey =
            response.fileStorePathCodeKey;
          this.sampleAnalysisModel.subfolderPathText =
            response.subfolderPathText;
          this.sampleAnalysisModel.analysisFileName = response.analysisFileName;
          this.sampleAnalysisModel.commentText = response.commentText;
        }
        this.getAnalysisType(this.sampleAnalysisModel.analysisCategoryCodeKey);
        this.service.backupAnalysisCategoryCode = this.service.editSampleAnalysisObj.analysisCategoryCodeKey;
        this.service.backupAnalysisTypeCode = this.service.editSampleAnalysisObj.analysisTypeCodeKey;

        if (response.analysisCategoryKey) {
          this.selectedAnalysisList =
            response.analysisCategoryName +
            '(' +
            response.analysisTypeNames +
            ')';
        }
      });
  }
  validateData() {
    this.btnSaveClick = true;
    if (
      !this.service.editSampleAnalysisObj.sampleDate ||
      !this.service.editSampleAnalysisObj.sampleTypeCodeKey
    ) {
      return false;
    }
    if (
      this.service.editSampleAnalysisObj.sampleTopInFeetNbr === null ||
      this.service.editSampleAnalysisObj.sampleTopInFeetNbr === '' ||
      this.service.editSampleAnalysisObj.sampleBottomDepthNbr === null ||
      this.service.editSampleAnalysisObj.sampleBottomDepthNbr === ''
    ) {
      return false;
    }
    if (
      this.service.editSampleAnalysisObj.sampleTopInFeetNbr >=
      this.service.editSampleAnalysisObj.sampleBottomDepthNbr
    ) {
      return false;
    }
    return true;
  }
  analysisCategorychange(analysisCategoryKey) {
    this.service.editSampleAnalysisObj.analysisTypeCodeKey = null;
    if (analysisCategoryKey == this.service.backupAnalysisCategoryCode) {
      this.service.editSampleAnalysisObj.analysisTypeCodeKey = this.service.backupAnalysisTypeCode;
    }
    this.getAnalysisType(analysisCategoryKey);
  }
  clearModal() {
    $('#sampleAnalysisModal').modal('hide');
  }
  getAnalysisCategory(): void {
    this.service
      .bindDropdown('analysisCategoryCode', 'getIdName')
      .then((response) => {
        this.analysisCategoryList = response;
      });
  }
  getAnalysisType(analysisCategoryKey): void {
    if (analysisCategoryKey) {
      this.service.getAnalyasisType(analysisCategoryKey).then((response) => {
        this.service.analysistypeList = response;
      });
    } else {
      this.service.analysistypeList = [];
    }
  }
  saveAnalysisData() {
    if (!this.validateData()) {
      return;
    }
    const objSave = {
      commentText: this.service.editSampleAnalysisObj.commentText,
    };

    if (this.service.editSampleAnalysisObj.createUserName) {
      objSave[
        'createUserName'
      ] = this.service.editSampleAnalysisObj.createUserName;
    } else {
      objSave['createUserName'] = localStorage.getItem('userID');
    }

    if (this.service.editSampleAnalysisObj.modifyUserName) {
      objSave[
        'modifyUserName'
      ] = this.service.editSampleAnalysisObj.modifyUserName;
    } else {
      objSave['modifyUserName'] = localStorage.getItem('userID');
    }

    if (this.service.editSampleAnalysisObj.analysisCategoryCodeKey) {
      objSave[
        'analysisCategoryCodeKey'
      ] = this.service.editSampleAnalysisObj.analysisCategoryCodeKey;
    }

    if (this.service.editSampleAnalysisObj.analysisFileName) {
      objSave[
        'analysisFileName'
      ] = this.service.editSampleAnalysisObj.analysisFileName;
    }

    if (this.service.editSampleAnalysisObj.subfolderPathText) {
      objSave[
        'subfolderPathText'
      ] = this.service.editSampleAnalysisObj.subfolderPathText;
    }

    if (this.service.editSampleAnalysisObj.bhAnalysisKey) {
      objSave[
        'bhAnalysisKey'
      ] = this.service.editSampleAnalysisObj.bhAnalysisKey;
    }

    if (
      this.service.editSampleAnalysisObj.sampleBottomDepthNbr !== '' ||
      this.service.editSampleAnalysisObj.sampleBottomDepthNbr !== null
    ) {
      objSave[
        'sampleBottomDepthNbr'
      ] = this.service.editSampleAnalysisObj.sampleBottomDepthNbr;
    }

    if (
      this.service.editSampleAnalysisObj.sampleTopInFeetNbr !== '' ||
      this.service.editSampleAnalysisObj.sampleTopInFeetNbr !== null
    ) {
      objSave[
        'sampleTopInFeetNbr'
      ] = this.service.editSampleAnalysisObj.sampleTopInFeetNbr;
    }

    if (this.service.editSampleAnalysisObj.fileStorePathCodeKey) {
      objSave['fileStorePathCode'] = {
        fileStorePathKey: this.service.editSampleAnalysisObj
          .fileStorePathCodeKey,
      };
    }
    if (this.service.editSampleAnalysisObj.sampleTypeCodeKey) {
      objSave['sampleTypeCode'] = {
        sampleTypeKey: this.service.editSampleAnalysisObj.sampleTypeCodeKey,
      };
    }
    if (this.service.editSampleAnalysisObj.analysisDate) {
      objSave['analysisDate'] = this.service.editSampleAnalysisObj.analysisDate
        .formatted
        ? Util.DateFormatForDBWithSlash(
            this.service.editSampleAnalysisObj.analysisDate.date
          )
        : this.service.editSampleAnalysisObj.analysisDate.date;
    }
    if (this.service.editSampleAnalysisObj.sampleDate) {
      objSave['sampleDate'] = this.service.editSampleAnalysisObj.sampleDate
        .formatted
        ? Util.DateFormatForDBWithSlash(
            this.service.editSampleAnalysisObj.sampleDate.date
          )
        : this.service.editSampleAnalysisObj.sampleDate.date;
    }
    if (this.service.editSampleAnalysisObj.createTs) {
      objSave['createTs'] = this.service.editSampleAnalysisObj.createTs
        ? this.service.editSampleAnalysisObj.createTs
        : Util.getSysCreateTs();
    }
    if (this.service.editSampleAnalysisObj.analysisTypeCodeKey) {
      objSave[
        'analysisTypeCode'
      ] = this.service.editSampleAnalysisObj.analysisTypeCodeKey;
    }

    if (this.service.editSampleAnalysisObj.wellNumber) {
      objSave['verifiedBhIndexe'] = {
        verifiedBhIndexKey: this.service.editSampleAnalysisObj.wellNumber,
      };
    }

    if (!(parseInt(this.service.editSampleAnalysisObj.bhAnalysisKey) > 0)) {
      delete objSave['bhAnalysisKey'];
      delete objSave['modifyUserName'];
    }
    this.service.saveSampleAnalysis(objSave).then(
      (response) => {
        if (response.error) {
          this.toastrService.error(
            response.error.message,
            'Borehole Sample Analysis'
          );
        } else if (response.Status === 'Error') {
          this.toastrService.error(
            response.Message,
            'Borehole Sample Analysis'
          );
        } else if (response.Status === 'Success') {
          this.clearData();
          this.toastrService.success(
            response.Message,
            'Borehole Sample Analysis'
          );
          this.refreshSignal.emit();
          this.btnClose.nativeElement.click();
        }
        this.resetDropValues();
        this.btnSaveClick = false;
        this.service.editSampleAnalysisKey = -1;
      },
      (error) => {
        this.toastrService.error(this.appConstant.DataSaveFailureMsg);
      }
    );
  }
  clearData(): void {
    this.sampleAnalysisModel.sampleTopInFeetNbr = '';
    this.sampleAnalysisModel.sampleBottomDepthNbr = '';
    this.sampleAnalysisModel.sampleTypeCodeKey = '';
    this.sampleAnalysisModel.sampleDate = '';
    this.sampleAnalysisModel.analysisDate = '';
    this.sampleAnalysisModel.analysisCategoryCodeKey = '';
    this.sampleAnalysisModel.analysisTypeCodeKey = '';
    this.sampleAnalysisModel.subfolderPathText = '';
    this.sampleAnalysisModel.analysisFileName = '';
    this.sampleAnalysisModel.commentText = '';
  }
}
