import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  ElementRef,
  NgZone,
} from '@angular/core';
import { Constants } from '@constant/app.constants';
import { MyDatePickerModule } from 'mydatepicker';
import { GeophysicalDocumentModel } from '../geophysical-document-modal/geophysical-document-model';
import { GeophysicalLogModel } from '../geophysical-document-modal/geophysical-log-model';
import { UniqueIdTransferService } from '@app/Services/unique-id-transfer.service';
import { BoreholeInformationService } from '@components/BoreholeInformation/borehole-information.service';
import { ToastrService } from 'ngx-toastr';
import { Util } from '@util/app.util';
import { DatePipe } from '@angular/common';
import { GeophysicalDataModel } from '../geophysical-document-modal/geophysical-data-model';
import { GeoPhysicaldocument } from '@components/BoreholeAccession/GeoPhysical-document-modal/GeoPhysical-document-modal.model';
@Component({
    selector: 'app-geophysical-document-modal-popup',
    templateUrl: './geophysical-document-modal.component.html',
    styles: [],
    standalone: false
})
export class GeophysicalDocumentModalPopUpComponent implements OnInit {
  //#Region properties
  //@Input() public geoPhysicalData = '';
  @Input() public id: string;
  @Input() public logsDetailData: any;
  @Input() geophysicalLogIndexKey: any;
  @Input() public gplNumber: any;
  @Input() wellInfo;
  @ViewChild('closeModal', { static: false }) closeModal: ElementRef;
  @ViewChild('CancelReassignmentModal', { static: false }) cancelReassignmentModal: ElementRef;

  iGeoPhysicaldocument = {} as GeoPhysicaldocument;
  public page = Constants.initialPageNumber;
  public orderByItem = 'type';
  public orderBy = Constants.orderByAsc;
  public totalItems = '';
  public totalPages = '';

  public geoPhysicalDocumentData: GeophysicalDocumentModel;
  public geoPhysicalLogData: GeophysicalLogModel;
  public geoPhysicalGridDataList: any = [];
  public appConstant = new Constants();
  public DatePickerOptions: MyDatePickerModule = this.appConstant
    .GobalDatePickerConfig;

  public TypeName = '';
  public scanDateInvalidDateMsg = '';
  public DateInvalidDateMsg = '';
  public logIndex;
  public currData: any = [];

  public updateLogFlag = false;
  public formSubmitStatus = false;
  public dateInvalidDateFlag = false;
  public depthInvalidFlag = false;
  public sacnDateInvalidDateFlag = false;
  public LogsformSubmitStatus = false;
  geophysicalLogKey: number = 0;
  depthError = '';
  public drillCompanyCode;
  public drillCompanyCodeKey;
  public agencyName;
  today = new Date();
  public dateOptions = {
    disableSince: {
      year: this.today.getFullYear(),
      month: this.today.getMonth() + 1,
      day: this.today.getDate() + 1,
    },
  };

  reassignmentDesignation;
  reassignmentModalSubmit;

  reassignobj = {
    gplNumber: 0,
    userName: '',
    verifiedBhIndexKey: 0,
    verifiedBhQueueKey: 0,
  };
  wellDesignation: any = 'W';
  @ViewChild('CancelReassignmentModal', { static: false }) CancelReassignmentModal: ElementRef;

  //End Region
  constructor(
    public datePipe: DatePipe,
    public IDService: UniqueIdTransferService,
    public service: BoreholeInformationService,
    public toastrService: ToastrService,
    public zone: NgZone
  ) {}

  ngOnInit() {
    this.geoPhysicalDocumentData = new GeophysicalDocumentModel();
    if (this.IDService.getData()) {
      this.gplNumber = this.IDService.getData();
    }
    //this.geoPhysicalDocumentData.commentText = 'test123';
    //this.getGPLNumberDetail();
    //this.addFormRow();
  }

  ngOnChanges(newData) {
    // this.service.editLogDocObj = { foo: 'bar' };
    if (newData.logsDetailData) {
      if (newData.logsDetailData.currentValue) {
        if (newData.logsDetailData.currentValue.geophysicalDocumentKey !== 0) {
          // this.geoPhysicalDocumentData = new GeophysicalDocumentModel();
          // this.geoPhysicalDocumentData.commentText = 'test2';
          this.depthError = '';
          this.fetchgeoPhysicalDetail(
            newData.logsDetailData.currentValue.geophysicalDocumentKey
          );
          this.fetchGeoPhysicalLogsGrid(
            newData.logsDetailData.currentValue.geophysicalDocumentKey
          );
        } else {
          // this.getGPLNumberDetail();
        }
      }
    }
  }

  reassign() {
    this.reassignmentModalSubmit = true;
    if (
      this.reassignmentDesignation.toUpperCase().includes('W-') &&
      !this.reassignmentDesignation.toUpperCase().includes('WGI-')
    ) {
      let data = this.geoPhysicalDocumentData.getDataForSave(
        this.service.gplModalEdit.gplNbr,
        this.service.gplModalEdit,
        this.service.gplModalEdit.geoPhysicalLogs
      );
      this.service
        .getInventoryWellInformation(this.reassignmentDesignation)
        .then((res) => {
          if (res) {
            data.geophysicalLogIndexe['verifiedBhIndexe'] = {
              verifiedBhIndexKey: res.verifiedBhIndexKey,
            };
            this.service
              .reassignGeoPhysicalLogDocumentDetails({
                gplNumber: data.geophysicalLogIndexe.gplNbr,
                userName: data.geophysicalLogIndexe.modifyUserName,
                verifiedBhIndexKey: res.verifiedBhIndexKey,
                verifiedBhQueueKey: 0,
              })
              .then(
                (response) => {
                  if (response) {
                    this.toastrService.success(
                      this.appConstant.DataSaveSucessMsg
                    );
                    this.closeModal.nativeElement.click();
                    this.formSubmitStatus = false;
                    this.service.refreshLogDocument();
                    this.cancelReassignmentModal.nativeElement.click();
                  }
                },
                (error) => {
                  this.toastrService.error(this.appConstant.DataSaveFailureMsg);
                }
              );
          }
        });
    } else if (
      !this.reassignmentDesignation.toUpperCase().includes('W-') &&
      this.reassignmentDesignation.toUpperCase().includes('WGI-')
    ) {
      let data = this.geoPhysicalDocumentData.getDataForSave(
        this.service.gplModalEdit.gplNbr,
        this.service.gplModalEdit,
        this.service.gplModalEdit.geoPhysicalLogs
      );
      this.service
        .getAdditionalWellInformation(this.reassignmentDesignation)
        .then((res) => {
          if (res) {
            data.geophysicalLogIndexe['verifiedBhQueue'] = {
              verifiedBhQueueKey: res.verifiedBhQueueKey,
            };
            this.service
              .reassignGeoPhysicalLogDocumentDetails({
                gplNumber: data.geophysicalLogIndexe.gplNbr,
                userName: data.geophysicalLogIndexe.modifyUserName,
                verifiedBhQueueKey: res.verifiedBhQueueKey,
                verifiedBhIndexKey: 0,
              })
              .then(
                (response) => {
                  if (response) {
                    this.toastrService.success(
                      this.appConstant.DataSaveSucessMsg
                    );
                    this.closeModal.nativeElement.click();
                    this.formSubmitStatus = false;
                    this.service.refreshLogDocument();
                    //this.onCancel();
                    this.cancelReassignmentModal.nativeElement.click();
                  }
                },
                (error) => {
                  this.toastrService.error(this.appConstant.DataSaveFailureMsg);
                }
              );
          }
        });
    } else {
      return;
    }
  }

  getDrillCompanyDetail(drillCompanyData) {
    if (drillCompanyData) {
      this.service.gplModalEdit.companyName = drillCompanyData.companyName;
      this.service.gplModalEdit.drillCompanyKey =
        drillCompanyData.drillCompanyKey;
    } else {
      this.service.gplModalEdit.companyName = '';
      this.service.gplModalEdit.drillCompanyKey = '';
    }

    // if (drillCompanyData.drillingTab.staticWaterLevelUnits == 'bls') {
    //   this.selectedStaticWaterLevelUnit = 1;
    // } else if (drillCompanyData.drillingTab.staticWaterLevelUnits == 'als') {
    //   this.selectedStaticWaterLevelUnit = 2;
    // } else if (drillCompanyData.drillingTab.staticWaterLevelUnits == 'btoc') {
    //   this.selectedStaticWaterLevelUnit = 3;
    // }
  }
  validateDepthTo(data) {
    this.service.editLogObj.depthTo = data;
    this.depthError = '';
    if (
      Util.isValid(this.service.editLogObj.depthFrom) &&
      Util.isValid(this.service.editLogObj.depthTo)
    ) {
      if (
        parseFloat(this.service.editLogObj.depthFrom) >=
        parseFloat(this.service.editLogObj.depthTo)
      ) {
        this.depthError =
          'Bottom Depth (ft) should be greater than Top Depth (ft)';
        this.depthInvalidFlag = false;
      } else {
        this.depthError = '';
        this.depthInvalidFlag = true;
      }
    }
  }
  validateDepthFrom(data) {
    this.service.editLogObj.depthFrom = data;
    this.depthError = '';
    if (
      Util.isValid(this.service.editLogObj.depthFrom) &&
      Util.isValid(this.service.editLogObj.depthTo)
    ) {
      if (
        parseFloat(this.service.editLogObj.depthFrom) >=
        parseFloat(this.service.editLogObj.depthTo)
      ) {
        this.depthError =
          'Bottom Depth (ft) should be greater than Top Depth (ft)';
        this.depthInvalidFlag = false;
      } else {
        this.depthError = '';
        this.depthInvalidFlag = true;
      }
    }
  }
  getGPLNumberDetail(): void {
    this.geoPhysicalDocumentData.commentText = 'test2';
    if (this.logsDetailData) {
      // need to add location information to this call
      // this.service.getGplNumber(this.logsDetailData).then((response) => {
      //   if (response) {
      //     this.service.gplNo = response.newGplNumber;
      //     this.geoPhysicalDocumentData.gplNumber = this.service.gplNo;
      //   }
      // });
    }
  }

  validateScanDate(date) {
    this.scanDateInvalidDateMsg = '';
    if (date.value != '' && !date.valid) {
      this.sacnDateInvalidDateFlag = true;
    } else this.sacnDateInvalidDateFlag = false;
  }

  fetchgeoPhysicalDetail(key) {
    this.service
      .getGeoPhysicalLogDocumentsRecordDetails(key)
      .then((response) => {
        this.geoPhysicalDocumentData.drillCompanyCode = response.companyName;
        this.service.gplModalEdit = new GeophysicalDataModel(response);
        // this.service.gplModalEdit. = response;
        // this.service.gplModalEdit.['gplNumber'] = response.gplNbr;
        // var tmpDate = new Date(
        //   this.service.gplModalEdit.['scanTs']
        // );
        // var formattedDate = {
        //   date: {
        //     day: tmpDate.getDate(),
        //     month: tmpDate.getMonth() + 1,
        //     year: tmpDate.getFullYear(),
        //   },
        // };
        // this.service.gplModalEdit.['scanTs'] = formattedDate;

        //this.geoPhysicalDocumentData = new GeophysicalDocumentModel(response);
        //this.geoPhysicalDocumentData.gplNumber = response.gplNbr;
      });
  }
  reassginWell() {}
  fetchGeoPhysicalLogsGrid(key) {
    this.service
      // .getGeoPhysicalLogsDataList(
      //   this.logsDetailData.geophysicalDocumentKey,
      //   this.page,
      //   this.orderBy,
      //   this.orderByItem,
      //   this.appConstant.minRecordsPerPage
      // )
      .getGeoPhysicalLogsDataList(
        key,
        this.page,
        this.orderBy,
        this.orderByItem,
        this.appConstant.minRecordsPerPage
      )
      .then((response) => {
        this.geoPhysicalGridDataList = response.contents;
        //this.geoPhysicalDocumentData.geoPhysicalLogs = this.geoPhysicalGridDataList;
        var tempGeoData: any[] = new Array();
        this.geoPhysicalGridDataList.forEach(function(value) {
          const object: any = {};
          object.type = value.type;
          object.depthFrom = value.topDepthNbr;
          object.depthTo = value.bottomDepthNbr;
          object.fc = value.bhtTemperatureUnitText;
          object.logRunDate = value.logRunDate;
          object.commentText = value.commentText;
          object.comments = value.commentText;
          object.bht = value.bottomHoleTemperatureNbr;
          object.date = value.logRunDate;
          object.geophysicalTypeKey = value.geophysicalTypeKey;
          object.geophysicalLogKey = value.geophysicalLogKey;
          tempGeoData.push(object);
        });
        this.geoPhysicalDocumentData.geoPhysicalLogs = tempGeoData;
        this.service.gplModalEdit.geoPhysicalLogs = tempGeoData;
        // this.service.gplModalEdit.[
        //   'geoPhysicalLogs'
        // ] = tempGeoData;
        // this.totalItems = response.totalItems;
        // this.totalPages = response.totalPages;
      });
  }

  updateLog(index) {
    this.updateLogFlag = true;
    // this.service.getLogsRecordDetails(this.geoPhysicalGridDataList[index].geophysicalLogKey).then(response => {
    //
    //   this.service.editLogObj = new GeophysicalLogModel(response);
    // });
    this.logIndex = index;
    this.service['editLogObj'] = this.initEditRows(
      this.service.gplModalEdit.geoPhysicalLogs[index]
    );

    this.currData.push(
      this.initEditRows(this.service.gplModalEdit.geoPhysicalLogs[index])
    );
  }

  validateDate(date) {
    this.DateInvalidDateMsg = '';
    if (date.value != '' && !date.valid) {
      this.dateInvalidDateFlag = true;
    } else this.dateInvalidDateFlag = false;
  }
  validateDepth(data) {}
  onCancel() {
    this.depthError = '';
    this.updateLogFlag = false;
    this.service.editLogObj = this.initRows();
    this.resetDefaultValues();
  }

  getTypeName(name) {
    this.TypeName = name;
  }
  // AddUpdateLog(flag?) {
  //   this.LogsformSubmitStatus = true;
  //   if (this.dateInvalidDateFlag) {
  //     this.DateInvalidDateMsg = this.appConstant.invalidDateMessage;
  //   }
  //   if (!this.dateInvalidDateFlag) {
  //     if (!flag) {
  //       this.service.editLogObj.createUserName = localStorage.getItem('userID');
  //       this.geoPhysicalDocumentData.addLogDetails(this.service.editLogObj);
  //     }
  //     else if (flag) {
  //       this.service.editLogObj.geophysicalLogKey = this.service.editLogObj.geophysicalLogKey;
  //       this.service.editLogObj.modifyUserName = localStorage.getItem('userID');
  //       this.geoPhysicalDocumentData.editUpdateDetails(this.service.editLogObj, this.logIndex);
  //       this.logIndex = -1;
  //     }
  //   }
  // }

  AddUpdateLog(data, flag) {
    data.formSubmit = true;
    data.type = this.TypeName;
    this.LogsformSubmitStatus = true;
    this.depthError = '';
    if (
      this.service.editLogObj.geophysicalTypeKey &&
      Util.isValid(this.service.editLogObj.depthFrom) &&
      Util.isValid(this.service.editLogObj.depthTo) &&
      this.service.editLogObj.date
    ) {
      if (
        parseFloat(this.service.editLogObj.depthFrom) >=
        parseFloat(this.service.editLogObj.depthTo)
      ) {
        this.depthError =
          'Bottom Depth (ft) should be greater than Top Depth (ft)';
        return;
      }
      if (this.dateInvalidDateFlag) {
        this.DateInvalidDateMsg = this.appConstant.invalidDateMessage;
      }
      if (!this.dateInvalidDateFlag) {
        if (data.date && data.date.date)
          data.date = Util.DateFormatForDBWithSlash(data.date.date);
        data.logRunDate = data.date;

        if (!flag) {
          this.service.editLogObj.createUserName = localStorage.getItem(
            'userID'
          );
          data.commentText = data.comments;
          //this.geoPhysicalDocumentData.addLogDetails(data);

          this.service.gplModalEdit.geoPhysicalLogs.push(data);

          // if (this.geoPhysicalDocumentData.geophysicalDocumentKey == 0)
          // 	this.geoPhysicalGridDataList.push(data);
          // for (var g in this.geoPhysicalDocumentData.geoPhysicalLogs) {
          // 	let r = JSON.stringify(this.geoPhysicalDocumentData.geoPhysicalLogs[g])
          // 	this.geoPhysicalGridDataList.push(JSON.parse(r));
          // }
          //this.geoPhysicalGridDataList = Array.from(this.geoPhysicalDocumentData.geoPhysicalLogs);

          this.service.editLogObj = this.initRows();
          this.LogsformSubmitStatus = false;
        } else if (flag) {
          if (data.geophysicalLogKey && data.geophysicalLogKey != 0) {
            this.service.editLogObj.geophysicalLogKey = this.service.editLogObj.geophysicalLogKey;
            this.service.editLogObj.modifyUserName = localStorage.getItem(
              'userID'
            );
          }
          data.commentText = data.comments;

          this.service.gplModalEdit.geoPhysicalLogs[this.logIndex] = data;

          // this.geoPhysicalDocumentData.editUpdateDetails(data, this.logIndex);
          // this.geoPhysicalGridDataList = Array.from(
          //   this.geoPhysicalDocumentData.geoPhysicalLogs
          // );
          this.service.editLogObj = this.initRows();
          this.LogsformSubmitStatus = false;
          this.updateLogFlag = false;
          this.logIndex = -1;
        }
      }
      this.depthError = '';
    }
  }

  deleteLog() {
    this.geoPhysicalDocumentData.deleteLogDetails(this.logIndex);
    this.geoPhysicalGridDataList = Array.from(
      this.geoPhysicalDocumentData.geoPhysicalLogs
    );
    this.logIndex = -1;
  }

  confirmDeleteModal(index) {
    this.geophysicalLogKey = 0;
    this.logIndex = index;
  }

  initRows() {
    return new GeophysicalLogModel();
  }

  initEditRows(editRow) {
    return new GeophysicalLogModel(editRow);
  }

  addFormRow() {
    this.geoPhysicalGridDataList.splice(0, 0, this.initRows());
    // this.service.editLogObj = new GeophysicalLogModel();
    this.service.editLogObj = new GeophysicalLogModel();
  }

  resetDefaultValues() {
    this.formSubmitStatus = false;
    this.LogsformSubmitStatus = false;
    this.geoPhysicalGridDataList = [];
    this.addFormRow();
    this.geoPhysicalDocumentData = new GeophysicalDocumentModel();
  }

  saveGeoPhysicalLogDocumentDetails() {
    this.formSubmitStatus = true;
    if (
      !this.service.gplModalEdit.shortDsc ||
      !this.service.gplModalEdit.geophysicalLogMediaCodeKey ||
      !this.service.gplModalEdit.conditionCodeKey ||
      !this.service.gplModalEdit.imageQualityCodeKey ||
      (this.service.gplModalEdit.scanFileName && this.service.gplModalEdit.fileStorePathCodeKey == '')
    ) {
      return;
    }
    const data = this.getfilerData();
    if (
      data['geophysicalDocuments'][0]['geophysicalDocument'][
        'geophysicalLogMediaCode'
      ] &&
      data['geophysicalDocuments'][0]['geophysicalDocument']['conditionCode'] !=
        0
    ) {
      this.service.saveGPLDocumentModelDetail(data).then((response) => {
        if (response) {
          if (response.Status == 'Success') {
            this.toastrService.success(this.appConstant.DataSaveSucessMsg);
            this.closeModal.nativeElement.click();
            this.formSubmitStatus = false;
            this.service.refreshLogDocument();
          } else {
            this.toastrService.error(this.appConstant.DataSaveFailureMsg);
          }
        }
      });
    }
  }
  getfilerData() {
    let date = new Date();
    var now = new Date();
    var datetime =
      now.getMonth() + 1 + '/' + now.getDate() + '/' + now.getFullYear();
    datetime +=
      ' ' + now.getHours() + ':' + now.getMinutes() + ':' + now.getSeconds();
    if (
      this.service.gplModalEdit.geoPhysicalLogs &&
      this.service.gplModalEdit.geoPhysicalLogs.length > 0
    ) {
      this.iGeoPhysicaldocument.geophysicalLogsList = [];
      for (
        let i = 0;
        i < this.service.gplModalEdit.geoPhysicalLogs.length;
        i++
      ) {
        if (this.service.gplModalEdit.geoPhysicalLogs[i].logRunDate) {
          // this.service.gplModalEdit.geoPhysicalLogs[i].logRunDate = Util.DateFormatFromUI(this.service.gplModalEdit.geoPhysicalLogs[i].logRunDate);
          this.service.gplModalEdit.geoPhysicalLogs[
            i
          ].LogRDate = this.service.gplModalEdit.geoPhysicalLogs[i].logRunDate;
        }

        this.iGeoPhysicaldocument.geophysicalLogsList.push({
          geophysicalLogKey: Util.getBlankIfIsNull(
            this.service.gplModalEdit.geoPhysicalLogs[i].geophysicalLogKey
          ),
          topDepthNbr: Util.getBlankIfIsNull(
            this.service.gplModalEdit.geoPhysicalLogs[i].depthFrom
          ),
          bottomDepthNbr: Util.getBlankIfIsNull(
            this.service.gplModalEdit.geoPhysicalLogs[i].depthTo
          ),

          bottomHoleTemperatureNbr: Util.getBlankIfIsNull(
            this.service.gplModalEdit.geoPhysicalLogs[i].bht
          ),
          bhtTemperatureUnitText: Util.getBlankIfIsNull(
            this.service.gplModalEdit.geoPhysicalLogs[i].fc
          ),
          logRunDate: Util.getBlankIfIsNull(
            this.service.gplModalEdit.geoPhysicalLogs[i].LogRDate
          ),
          commentText: Util.getBlankIfIsNull(
            this.service.gplModalEdit.geoPhysicalLogs[i].commentText
          ),
          bhtInd: 'N',
          createTs: datetime,
          createUserName: localStorage.getItem('userID'),
          modifyUserName: localStorage.getItem('userID'),
          missingDataInd: 'Y',
          geophysicalTypeCode: {
            geophysicalTypeKey: this.service.gplModalEdit.geoPhysicalLogs[i]
              .geophysicalTypeKey,
          },
        });
      }
    }
    this.iGeoPhysicaldocument.documentSourceText = this.service.gplModalEdit.documentSourceText;
    this.iGeoPhysicaldocument.geophysicalLogMediaKey = this.service.gplModalEdit.geophysicalLogMediaCodeKey;
    this.iGeoPhysicaldocument.fileStorePathKey = this.service.gplModalEdit.fileStorePathCodeKey;
    this.iGeoPhysicaldocument.subfolderPathText = this.service.gplModalEdit.subfolderPathText;
    this.iGeoPhysicaldocument.scanFileName = this.service.gplModalEdit.scanFileName;
    this.iGeoPhysicaldocument.scanTs = this.service.gplModalEdit.scanTs;
    if (this.iGeoPhysicaldocument.scanTs) {
         const scannedDate = this.iGeoPhysicaldocument.scanTs.date;
         const month = String(scannedDate.month).padStart(2, '0');
         const day   = String(scannedDate.day).padStart(2, '0');
         const year  = scannedDate.year;
         this.iGeoPhysicaldocument.scanTs = `${month}/${day}/${year}`;
     }

    this.iGeoPhysicaldocument.conditionKey = this.service.gplModalEdit.conditionCodeKey;
    this.iGeoPhysicaldocument.scanResolutionNbr = this.service.gplModalEdit.scanResolutionNbr;
    this.iGeoPhysicaldocument.imageQualityKey = this.service.gplModalEdit.imageQualityCodeKey;

    this.iGeoPhysicaldocument.scannedBy = this.service.gplModalEdit.scannedBy;
    this.iGeoPhysicaldocument.documentScanInReverseInd = this.service.gplModalEdit.documentScanInReverseInd;

    if (this.iGeoPhysicaldocument.documentScanInReverseInd == false) {
      this.iGeoPhysicaldocument.documentScanInReverseIndstr = 'N';
    } else {
      this.iGeoPhysicaldocument.documentScanInReverseIndstr = 'Y';
    }
    this.iGeoPhysicaldocument.commentText = this.service.gplModalEdit.commentText;

    let createTs = this.datePipe.transform(date, 'MM/dd/yyyy hh:mm:ss');

    if (this.iGeoPhysicaldocument.imageQualityKey != 0) {
      const imagequalitykey = {
        imageQualityKey: Util.getBlankIfIsZero(
          this.iGeoPhysicaldocument.imageQualityKey
        ),
      };
    }

    let data = {};
    data['geophysicalLogIndexe'] = {
      gplNbr: this.service.gplModalEdit.gplNbr,
      createUserName: localStorage.getItem('userID'),
      createTs: Util.getSysCreateTs(),
    };

    if (this.service.gplModalEdit.geophysicalLogIndexeKey) {
      data[
        'geophysicalLogIndexe'
      ].geophysicalLogIndexKey = this.service.gplModalEdit.geophysicalLogIndexeKey;
    }
    if (this.service.gplModalEdit.companyName) {
      data[
        'geophysicalLogIndexe'
      ].agencyName = this.service.gplModalEdit.companyName;
    }
    if (
      this.wellInfo.verifiedBhIndexKey &&
      this.wellInfo.verifiedBhIndexKey != 0
    ) {
      data['geophysicalLogIndexe'].verifiedBhIndexe = {
        verifiedBhIndexKey: this.wellInfo.verifiedBhIndexKey,
      };
    } else if (
      this.wellInfo.verifiedBhQueueKey &&
      this.wellInfo.verifiedBhQueueKey != 0
    ) {
      data['geophysicalLogIndexe'].verifiedBhQueue = {
        verifiedBhQueueKey: this.wellInfo.verifiedBhQueueKey,
      };
    } else {
      data['geophysicalLogIndexe'].stgBhQueue = {
        stgBhQueueKey: this.wellInfo.stgBhQueueKey,
      };
    }

    let geophysicalDocuments = {
      geophysicalDocument: {
        abbreviatedDsc: Util.getBlankIfIsNull(
          this.iGeoPhysicaldocument.documentSourceText
        ),
        subfolderPathText: Util.getBlankIfIsNull(
          this.iGeoPhysicaldocument.subfolderPathText
        ),
        scanFileName: Util.getBlankIfIsNull(
          this.iGeoPhysicaldocument.scanFileName
        ),
        scanResolutionNbr: Util.getBlankIfIsNull(
          this.iGeoPhysicaldocument.scanResolutionNbr
        ),
        scanTs: Util.getBlankIfIsNull(this.iGeoPhysicaldocument.scanTs),
        scannedBy: Util.getBlankIfIsNull(this.iGeoPhysicaldocument.scannedBy),
        commentText: Util.getBlankIfIsNull(
          this.iGeoPhysicaldocument.commentText
        ),
        createTs: datetime,
        createUserName: localStorage.getItem('userID'),
        modifyUserName: localStorage.getItem('userID'),

        documentScanInReverseInd: Util.getBlankIfIsNull(
          this.iGeoPhysicaldocument.documentScanInReverseIndstr
        ),
      },
      geophysicalLogs: this.iGeoPhysicaldocument.geophysicalLogsList,
    };
    if (this.iGeoPhysicaldocument.geophysicalLogMediaKey) {
      geophysicalDocuments.geophysicalDocument['geophysicalLogMediaCode'] = {
        geophysicalLogMediaKey: this.iGeoPhysicaldocument
          .geophysicalLogMediaKey,
      };
    }
    if (this.iGeoPhysicaldocument.fileStorePathKey) {
      geophysicalDocuments.geophysicalDocument['fileStorePathCode'] = {
        fileStorePathKey: this.iGeoPhysicaldocument.fileStorePathKey,
      };
    }

    if (this.iGeoPhysicaldocument.imageQualityKey) {
      geophysicalDocuments.geophysicalDocument['imageQualityCode'] = {
        imageQualityKey: this.iGeoPhysicaldocument.imageQualityKey,
      };
    }
    geophysicalDocuments.geophysicalDocument[
      'shortDsc'
    ] = this.service.gplModalEdit.shortDsc;
    if (this.service.gplModalEdit.geophysicalDocumentKey) {
      geophysicalDocuments.geophysicalDocument[
        'geophysicalDocumentKey'
      ] = this.service.gplModalEdit.geophysicalDocumentKey;
    }
    if (this.service.gplModalEdit.geophysicalLogIndexeKey) {
      geophysicalDocuments.geophysicalDocument['geophysicalLogIndexe'] = {
        geophysicalLogIndexKey: this.service.gplModalEdit
          .geophysicalLogIndexeKey,
      };
    }

    if (this.iGeoPhysicaldocument.conditionKey) {
      geophysicalDocuments.geophysicalDocument['conditionCode'] = {
        conditionKey: this.iGeoPhysicaldocument.conditionKey,
      };
    }

    if (this.service.gplModalEdit.drillCompanyKey) {
      geophysicalDocuments.geophysicalDocument['drillCompanyCode'] = {
        drillCompanyKey: this.service.gplModalEdit.drillCompanyKey,
      };
    }
    data['geophysicalDocuments'] = [geophysicalDocuments];

    return data;
  }

  reassignNumber() {
    this.reassignmentModalSubmit = true;
    this.reassignobj.userName = localStorage.getItem('userID');
    if (
      this.reassignmentDesignation == null ||
      this.reassignmentDesignation == ''
    ) {
      return;
    }
    let data = this.geoPhysicalDocumentData.getDataForSave(
      this.service.gplModalEdit.gplNbr,
      this.service.gplModalEdit,
      this.service.gplModalEdit.geoPhysicalLogs
    );
    this.reassignobj.gplNumber = data.geophysicalLogIndexe.gplNbr;
    this.reassignobj.userName = data.geophysicalLogIndexe.modifyUserName;
    if (this.wellDesignation === 'W') {
      this.service
        .getInventoryWellInformation(
          this.wellDesignation + '-' + this.reassignmentDesignation
        )
        .then((res) => {
          if (res) {
            this.reassignobj.verifiedBhIndexKey = res.verifiedBhIndexKey;
            this.reassignobj.verifiedBhQueueKey = 0;
            this.service
              .reassignGeoPhysicalLogDocumentDetails(this.reassignobj)
              .then(
                (response) => {
                  if (response) {
                    this.toastrService.success(
                      this.appConstant.DataSaveSucessMsg
                    );
                    this.reassignmentModalSubmit = false;
                    this.CancelReassignmentModal.nativeElement.click();
                    this.reassignmentDesignation = '';
                    this.wellDesignation = 'W';
                    this.formSubmitStatus = false;
                    this.closeModal.nativeElement.click();
                    this.service.refreshLogDocument();
                  }
                },
                (error) => {
                  this.toastrService.error(this.appConstant.DataSaveFailureMsg);
                }
              );
          } else {
            this.toastrService.error('Well No Invalid');
          }
        });
    } else if (this.wellDesignation === 'wgi') {
      this.service
        .getAdditionalWellInformation(
          this.wellDesignation + '-' + this.reassignmentDesignation
        )
        .then((res) => {
          if (res) {
            this.reassignobj.verifiedBhIndexKey = 0;
            this.reassignobj.verifiedBhQueueKey = res.verifiedBhQueueKey;
            this.service
              .reassignGeoPhysicalLogDocumentDetails(this.reassignobj)
              .then(
                (response) => {
                  if (response) {
                    this.toastrService.success(
                      this.appConstant.DataSaveSucessMsg
                    );
                    this.reassignmentModalSubmit = false;
                    this.CancelReassignmentModal.nativeElement.click();
                    this.reassignmentDesignation = '';
                    this.wellDesignation = 'W';
                    this.formSubmitStatus = false;
                    this.closeModal.nativeElement.click();
                    this.service.refreshLogDocument();
                  }
                },
                (error) => {
                  this.toastrService.error(this.appConstant.DataSaveFailureMsg);
                }
              );
          } else {
            this.toastrService.error('Well No Invalid');
          }
        });
    } else {
      return;
    }
  }
}
