import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Constants } from '@constant/app.constants';
import { Util } from '@util/app.util';
import { BoreholeInformationService } from '@components/BoreholeInformation/borehole-information.service';
import { ActivatedRoute } from '@angular/router';
//import { Utils } from 'ngx-bootstrap';
import { Location } from '@angular/common';
import { BoreholeInformationModel } from '@components/BoreholeInformation/Model/borehole-information-model';
import { ToastrService } from 'ngx-toastr';

@Component({
    selector: 'app-samples-tab',
    templateUrl: './samples-tab.component.html',
    styles: [],
    standalone: false
})
export class SamplesTabComponent implements OnInit {
  @Input() wellInfo: any;
  public srchText = '';
  @Output() messageEvent = new EventEmitter();
  public pageInitialSampleRecovery = Constants.initialPageNumber;
  public pageSecondarySampleAnalysis = Constants.initialPageNumber;

  public orderByItemInitialSampleRecovery = 'depth';
  public orderByItemSecondarySampleAnalysis = 'depth';
  public orderByInitialSampleRecovery = Constants.orderByAsc;
  public orderBySecondarySampleAnalysis = Constants.orderByAsc;
  public totalItemsInitialSampleRecovery = 0;
  public totalItemsSecondarySampleAnalysis = 0;
  public initialSampleRecoveryList = [];
  public initialSecondarySampleAnalysis = [];

  public appConstant = new Constants();
  public showSampleRecoveryModal = false;
  public showSampleAnalysisModal = false;
  public sampleRecoveryKey = 0;
  public sampleAnalysisKey = 0;
  public delteIndexForSampleRecovery = 0;
  public delteIndexForSampleAnalysis = 0;
  public data: BoreholeInformationModel;
  public toasterHeader = 'Borehole Samples Tab';

  lastEditIndex;

  @Input() boreHoleNumber = 0;
  @Input() wellNumber = 0;
  @Input() inventoryWellData: any;
  constructor(
    public location: Location,
    public route: ActivatedRoute,
    public toastrService: ToastrService,
    public service: BoreholeInformationService
  ) {
    this.route.params.subscribe((params) => {
      this.wellNumber = params.id;
      this.service.editSampleAnalysisObj.wellNumber = params.id;
    });
  }

  ngOnInit() {
    this.service.editSampleAnalysisObj.wellNumber = this.wellNumber;
    this.data = new BoreholeInformationModel();
    if (this.wellInfo.key != '' && this.wellInfo.key) {
      this.getItemInitialSampleRecovery();
      this.getSecondarySampleAnalysis();
    }
  }

  ngOnChanges(change) {
    if (
      !change.inventoryWellData.previousValue &&
      change.inventoryWellData.currentValue
    ) {
      this.inventoryWellData = JSON.parse(
        JSON.stringify(this.inventoryWellData)
      );
    }
  }

  getItemInitialSampleRecovery() {
    this.service
      .getItemInitialSampleRecovery(
        this.wellInfo.screenName,
        this.wellInfo.key,
        this.pageInitialSampleRecovery,
        this.orderByItemInitialSampleRecovery,
        this.orderByInitialSampleRecovery,
        this.appConstant.minRecordsPerPage
      )
      .then((response) => {
        this.initialSampleRecoveryList = response.contents;
        this.totalItemsInitialSampleRecovery = response.totalItems;
      });
  }

  getSecondarySampleAnalysis() {
    this.service
      .getItemSecondarySampleAnalysis(
        this.wellInfo.screenName,
        this.wellInfo.key,
        this.pageSecondarySampleAnalysis,
        this.orderByItemSecondarySampleAnalysis,
        this.orderBySecondarySampleAnalysis,
        this.appConstant.minRecordsPerPage
      )
      .then((response) => {
        this.initialSecondarySampleAnalysis = response.contents;
        this.totalItemsSecondarySampleAnalysis = response.totalItems;
      });
  }

  openSampleRecoveryModal(editIndex?) {
    if (editIndex == this.lastEditIndex) {
      editIndex = -1;
      if (this.sampleRecoveryKey == -1) this.sampleRecoveryKey = -2;
      else this.sampleRecoveryKey = -1;
      this.showSampleRecoveryModal = true;
      return;
    } else {
      this.lastEditIndex = editIndex;
      this.showSampleRecoveryModal = true;
      this.lastEditIndex = editIndex;
      this.sampleRecoveryKey = this.initialSampleRecoveryList[
        editIndex
      ].bhSampleKey;
    }
  }

  openSampleAnalysisModal(editIndex?, secondarySample?) {
    if (editIndex || editIndex == 0) {
      this.service.editSampleAnalysisKey = this.initialSecondarySampleAnalysis[
        editIndex
      ].bhAnalysisKey;

      this.service.editSampleAnalysisObj.wellNumber = this.wellNumber;

      this.service
        .getSampleAnalysis(this.service.editSampleAnalysisKey)
        .then((response) => {
          this.service.editSampleAnalysisObj.wellNumber = this.wellNumber;
          if (response != null) {
            this.service.editSampleAnalysisObj.bhAnalysisKey =
              response.bhAnalysisKey;
            this.service.editSampleAnalysisObj.sampleTopInFeetNbr =
              response.sampleTopInFeetNbr;
            this.service.editSampleAnalysisObj.sampleBottomDepthNbr =
              response.sampleBottomDepthNbr;
            this.service.editSampleAnalysisObj.sampleTypeCodeKey =
              response.sampleTypeCodeKey;
            this.service.editSampleAnalysisObj.sampleDate = response.sampleDate
              ? { date: Util.globalDateFormatString(response.sampleDate) }
              : null;
            this.service.editSampleAnalysisObj.analysisDate = response.analysisDate
              ? { date: Util.globalDateFormatString(response.analysisDate) }
              : null;
            this.service.editSampleAnalysisObj.analysisCategoryCodeKey =
              response.analysisCategoryKey;
            this.service.editSampleAnalysisObj.analysisTypeCodeKey =
              response.analysisTypeCode;
            this.service.editSampleAnalysisObj.fileStorePathCodeKey =
              response.fileStorePathCodeKey;
            this.service.editSampleAnalysisObj.subfolderPathText =
              response.subfolderPathText;
            this.service.editSampleAnalysisObj.analysisFileName =
              response.analysisFileName;
            this.service.editSampleAnalysisObj.commentText =
              response.commentText;
            this.service.editSampleAnalysisObj.createTs = response.createTs;
            this.service.editSampleAnalysisObj.createUserName =
              response.createUserName;
          }
          if (this.service.editSampleAnalysisObj.analysisCategoryCodeKey) {
            this.service
              .getAnalyasisType(
                this.service.editSampleAnalysisObj.analysisCategoryCodeKey
              )
              .then((response) => {
                this.service.analysistypeList = response;
              });
          } else {
            this.service.analysistypeList = [];
          }

          if (response.analysisCategoryKey) {
            //this.selectedAnalysisList = response.analysisCategoryName + "(" + response.analysisTypeNames + ")";
            this.service.editSampleAnalysisObj.selectedAnalysisList =
              response.analysisCategoryName +
              '(' +
              response.analysisTypeNames +
              ')';
          }
        });
    } else {
      this.service.editSampleAnalysisObj = {
        modifyUserName: '',
        createUserName: '',
        createTs: '',
        bhAnalysisKey: '',
        sampleTopInFeetNbr: '',
        sampleBottomDepthNbr: '',
        sampleTypeCodeKey: '',
        sampleDate: null,
        analysisDate: null,
        analysisCategoryCodeKey: '0',
        analysisTypeCodeKey: '',
        fileStorePathCodeKey: '',
        subfolderPathText: '',
        analysisFileName: '',
        commentText: '',
        wellNumber: this.service.editSampleAnalysisObj.wellNumber,
        selectedAnalysisList: '',
      };
      this.service.analysistypeList = [];
    }
    this.showSampleAnalysisModal = true;
    // if (editIndex >= 0) {
    //   this.sampleAnalysisKey = this.initialSecondarySampleAnalysis[
    //     editIndex
    //   ].bhAnalysisKey;
    // } else {
    //   this.sampleAnalysisKey = 0;
    // }
  }

  confirmDeleteSampleRecoveryModal(index) {
    this.delteIndexForSampleRecovery = index;
  }

  confirmDeleteSampleAnalysisModal(index) {
    this.delteIndexForSampleAnalysis = index;
  }

  deleteSampleRecovery() {
    const bhSampleRecoveryKey = this.initialSampleRecoveryList[
      this.delteIndexForSampleRecovery
    ].bhSampleKey;
    this.service.deleteSampleRecovery(bhSampleRecoveryKey).then(
      (response) => {
        this.toastrService.success(this.appConstant.DataDeletedSucessMsg);
        this.getItemInitialSampleRecovery();
      },
      (error) => {
        this.toastrService.error(this.appConstant.DataDeleteFailureMsg);
      }
    );
  }

  deleteSampleAnalysis() {
    const sampleAnalysisKey = this.initialSecondarySampleAnalysis[
      this.delteIndexForSampleAnalysis
    ].bhAnalysisKey;
    this.service.deleteSampleAnalysis(sampleAnalysisKey).then(
      (response) => {
        if (response && response.Status === 'Success') {
          this.toastrService.success(this.appConstant.DataDeletedSucessMsg);
          this.getSecondarySampleAnalysis();
        }
      },
      (error) => {
        this.toastrService.error(this.appConstant.DataDeleteFailureMsg);
      }
    );
  }

  update() {
    this.messageEvent.emit(this.inventoryWellData);
    // this.service
    //   .updateInventoryWellDetails(
    //     this.data.getDataForSave(
    //       this.inventoryWellData,
    //       this.wellInfo.screenName
    //     ),
    //     this.wellInfo.screenName
    //   )
    //   .then((response) => {
    //     if (response.error) {
    //       this.toastrService.error(response.error.message, this.toasterHeader);
    //     } else if (response.Status === 'Error') {
    //       this.toastrService.error(response.Message, this.toasterHeader);
    //     } else if (response.Status === 'Success') {
    //       this.toastrService.success(response.Message, this.toasterHeader);
    //     }
    //   });
  }
}
