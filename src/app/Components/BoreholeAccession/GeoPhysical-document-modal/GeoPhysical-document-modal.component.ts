import {
  Component,
  OnInit,
  Input,
  Output,
  ViewChild,
  ElementRef,
  OnChanges,
  EventEmitter,
} from '@angular/core';
import { Util } from '@util/app.util';
import { Router, ActivatedRoute } from '@angular/router';
import { Constants } from '@constant/app.constants';
import { DatePipe } from '@angular/common';
import { Location } from '@angular/common';
import { GeoPhysicaldocument } from '@components/BoreholeAccession/GeoPhysical-document-modal/GeoPhysical-document-modal.model';
import {
  UntypedFormGroup,
  UntypedFormControl,
  Validators,
  FormArray,
  UntypedFormBuilder,
} from '@angular/forms';
import { boreholeAccessonService } from '@components/BoreholeAccession/borehole-accession.service';
import { IMyOptions, IMyDateModel } from 'mydatepicker';
import { retry } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import moment from 'moment';

@Component({
    selector: 'app-GeoPhysical-document-modal',
    templateUrl: './GeoPhysical-document-modal.component.html',
    standalone: false
})
export class GeoPhysicaldocumentModalComponent implements OnInit, OnChanges {
  @Input() header = 'Geophysical Log Document Details';
  @Input() ID;
  @Input() geophysicalLogIndexKey: any;
  @Input() documentkey: any;
  @Input() GpId: any;
  @Input() wellInfo;
  @Input() agencyName;
  @Input() refreshData;
  @Output() messageEvent = new EventEmitter();
  @Output() cancel = new EventEmitter();
  @Output() valueChange = new EventEmitter();
  geophysicalDocumentKey;
  mediaTypeList: any[];
  FCList: any[];
  TypeList: any[];
  fileLocationList: any[];
  documentConditionList: any[];
  ImageQualityList: any[];
  documentModeldata: any;
  GPLLIst: any;
  iGeoPhysicaldocument = {} as GeoPhysicaldocument;
  pageNumber = Constants.initialPageNumber;
  currentPage: any;
  orderByItem = '';
  depthError = '';
  orderBy = Constants.orderByAsc;
  modifyUserName;
  geophysicallog;
  Index;
  geophysicalogkey;
  type: number;
  fc: number;
  depthFrom: string;
  depthTo: string;
  bht: string;
  date: string;
  comments: string;
  public isEditable = false;
  public DateInvalidDateMsg = '';
  public dateInvalidDateFlag = false;
  formSubmitStatus = false;
  formSubmitStatus2 = false;

  gplDetailsEditMode = false;
  editIndex = -1;

  appConstant = new Constants();

  public selectedStaticWaterLevelUnit: any;

  public County250Config = this.appConstant.County250Config;

  public cancelDeleteRow: any;
  public myDatePickerOptions: any;

  @ViewChild('closeAddExpenseModal', { static: false }) closeModal: ElementRef;
  constructor(
    public datePipe: DatePipe,
    public toastrService: ToastrService,
    public service: boreholeAccessonService,
    public route: ActivatedRoute,
    public router: Router,
    public fb: UntypedFormBuilder,
    public location: Location
  ) {}
  BoreholedocumentProcessingForm: UntypedFormGroup;
  NewdocumentProcessingForm: UntypedFormGroup;
  GeoPhysicalLogForm: UntypedFormGroup;
  public DatePickerOptions = new Constants().GobalDatePickerConfig;
  today = new Date();

  public DatePickerOptionsStartedOn: IMyOptions = {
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
  //public myDatePickerOptions = {

  //  disableSince: { year: this.today.getFullYear(), month: this.today.getMonth() + 1, day: this.today.getDate() + 1 },
  //  disableUntil: { year: 0, month: 0, day: 0 },

  //  dateFormat: 'mm/dd/yyyy'
  //};

  ngOnInit() {
    this.iGeoPhysicaldocument.geophysicalLogMediaKey = 0;
    this.iGeoPhysicaldocument.fileStorePathKey = 0;
    this.iGeoPhysicaldocument.imageQualityKey = 0;
    this.iGeoPhysicaldocument.conditionKey = 0;
    this.createForm();
    this.createFormfornewlog();
    this.GPLLIst = {};
    this.GPLLIst.contents = [];
    this.GPLLIst.length = 1;
    if (this.documentkey > -1) {
      this.BinddocumentProcessingDetailsforUpdate(this.documentkey);
      this.bindGoPhysicalLogforUpdate(this.geophysicalLogIndexKey);
    }

    this.getMediaTypeDropdown();
    this.getFileLocationDropdown();
    this.getDocumetConditionDropdown();
    this.getImageQualityDropdown();
    this.getTypeUIDropdown();
    this.getFCDropdown();
  }

  fetchCounty(data) {
    if (data != '' && data != '0') {
      this.County250Config = Object.assign({}, this.County250Config, {
        optionalParameter: {
          apiStateKey: 'FL',
        },
      });
    }
  }
  fetchDrillCompany() {
    this.BoreholedocumentProcessingForm.patchValue({
      drillCompanyCode: this.agencyName,
    });
  }

  getDrillCompanyDetail(drillCompanyData) {
    if (drillCompanyData) {
      this.BoreholedocumentProcessingForm.patchValue({
        drillCompanyCode: drillCompanyData.companyName,
        headQuarters: drillCompanyData.headQuarters,
        drillCompanyCodeKey: drillCompanyData.drillCompanyKey,
      });
    } else {
      this.BoreholedocumentProcessingForm.patchValue({
        drillCompanyCode: '',
        headQuarters: '',
        drillCompanyCodeKey: '',
      });
    }

    // if (drillCompanyData.drillingTab.staticWaterLevelUnits == 'bls') {
    //   this.selectedStaticWaterLevelUnit = 1;
    // } else if (drillCompanyData.drillingTab.staticWaterLevelUnits == 'als') {
    //   this.selectedStaticWaterLevelUnit = 2;
    // } else if (drillCompanyData.drillingTab.staticWaterLevelUnits == 'btoc') {
    //   this.selectedStaticWaterLevelUnit = 3;
    // }
  }

  public createForm() {
    if (this.agencyName && this.agencyName.length > 0) {
      this.formSubmitStatus = false;
      this.BoreholedocumentProcessingForm = new UntypedFormGroup({
        fileStorePathKey: new UntypedFormControl('0'),
        geophysicalLogMediaKey: new UntypedFormControl('0', Validators.required),
        scanFileName: new UntypedFormControl(''),
        subfolderPathText: new UntypedFormControl(''),
        conditionKey: new UntypedFormControl('0', Validators.required),
        scanResolutionNbr: new UntypedFormControl(''),
        imageQualityKey: new UntypedFormControl(0),
        scanTs: new UntypedFormControl(''),
        commentText: new UntypedFormControl(''),
        documentScanInReverseInd: new UntypedFormControl(false),
        documentSourceText: new UntypedFormControl('', Validators.required),
        scannedBy: new UntypedFormControl(''),
        GpId: new UntypedFormControl(''),
        drillCompanyCode: new UntypedFormControl(this.agencyName),
        headQuarters: new UntypedFormControl(''),
        drillCompanyCodeKey: new UntypedFormControl(''),
      });
    } else {
      this.formSubmitStatus = false;
      this.BoreholedocumentProcessingForm = new UntypedFormGroup({
        fileStorePathKey: new UntypedFormControl('0'),
        geophysicalLogMediaKey: new UntypedFormControl('0', Validators.required),
        scanFileName: new UntypedFormControl(''),
        subfolderPathText: new UntypedFormControl(''),
        conditionKey: new UntypedFormControl('0', Validators.required),
        scanResolutionNbr: new UntypedFormControl(''),
        imageQualityKey: new UntypedFormControl(0),
        scanTs: new UntypedFormControl(''),
        commentText: new UntypedFormControl(''),
        documentScanInReverseInd: new UntypedFormControl(false),
        documentSourceText: new UntypedFormControl('', Validators.required),
        scannedBy: new UntypedFormControl(''),
        GpId: new UntypedFormControl(''),
        drillCompanyCode: new UntypedFormControl('', Validators.required),
        headQuarters: new UntypedFormControl(''),
        drillCompanyCodeKey: new UntypedFormControl(''),
      });
    }
  }

  createItemArray(): UntypedFormGroup {
    return this.fb.group({
      type: '',
      depthFrom: '',
      depthTo: '',
      bht: '',
      date: '',
      comments: '',
    });
  }

  public createFormfornewlog() {
    this.NewdocumentProcessingForm = new UntypedFormGroup({
      typeentry: new UntypedFormControl('0', Validators.required),
      depthFromentry: new UntypedFormControl('', Validators.required),
      depthToentry: new UntypedFormControl('', Validators.required),
      bhtentry: new UntypedFormControl(''),
      fc: new UntypedFormControl(0),
      dateentry: new UntypedFormControl('', Validators.required),
      commentsentry: new UntypedFormControl(''),
    });
  }

  AddnewLog() {
    this.formSubmitStatus2 = true;
    this.type = this.NewdocumentProcessingForm.get('typeentry').value;
    this.fc = this.NewdocumentProcessingForm.get('fc').value;
    this.depthFrom = this.NewdocumentProcessingForm.get('depthFromentry').value;
    this.depthTo = this.NewdocumentProcessingForm.get('depthToentry').value;
    const date = this.NewdocumentProcessingForm.get('dateentry').value;
    this.bht = this.NewdocumentProcessingForm.get('bhtentry').value;
    this.comments = this.NewdocumentProcessingForm.get('commentsentry').value;
    this.date = this.datePipe.transform(date.formatted, 'MM/dd/yyyy');

    if (
      Util.getBlankIfIsZero(this.type) != 0 &&
      Util.isValid(this.depthFrom) &&
      Util.isValid(this.depthTo) &&
      Util.getBlankIfIsNull(this.date) != ''
    ) {
      if (this.dateInvalidDateFlag) {
        if (this.GPLLIst) {
          this.GPLLIst.contents.push({
            geophysicalTypeKey: this.type,
            topDepthNbr: this.depthFrom,
            bottomDepthNbr: this.depthTo,
            logRunDate: this.date
              ? this.date
                ? { date: Util.StringToDatePickerMoment(this.date) }
                : null
              : null,
            bottomHoleTemperatureNbr: this.bht,
            bhtTemperatureUnitText: this.fc,
            commentText: this.comments,
          });
          //for (let i = 0; i < this.GPLLIst.contents.length; i++) {
          //  this.GPLLIst.contents[i].logRunDate = this.GPLLIst.contents[i].logRunDate ? this.GPLLIst.contents[i].logRunDate ? { date: Util.StringToDatePickerMoment(this.GPLLIst.contents[i].logRunDate) } : null : null;
          //}
          this.resetformforlistpage();
        }
      }
    }
  }

  public resetformforlistpage() {
    this.gplDetailsEditMode = false;
    this.editIndex = -1;
    this.formSubmitStatus2 = false;
    this.NewdocumentProcessingForm.reset({
      typeentry: 0,
      depthFromentry: '',
      depthToentry: '',
      bhtentry: '',
      dateentry: '',
      fc: 0,
      commentsentry: '',
    });
  }

  BinddocumentProcessingDetailsforUpdate(geophysicalLogIndexKey) {
    const data = this.getfilerforData();
    this.service.getDataforGPLDocumentModelUpdate(data).then((response) => {
      if (response) {
        this.documentModeldata = response;
        this.iGeoPhysicaldocument.documentSourceText = this.documentModeldata.shortDsc;
        this.iGeoPhysicaldocument.GpId = this.documentModeldata.gplNbr;
        this.iGeoPhysicaldocument.geophysicalLogMediaKey = this.documentModeldata.mediaType;
        this.iGeoPhysicaldocument.fileStorePathKey = this.documentModeldata.fileLocation;
        this.iGeoPhysicaldocument.subfolderPathText = this.documentModeldata.subFolder;
        this.iGeoPhysicaldocument.scanFileName = this.documentModeldata.FinalFileName;
        this.iGeoPhysicaldocument.conditionKey = this.documentModeldata.documentCondition;
        this.iGeoPhysicaldocument.scanResolutionNbr = this.documentModeldata.Resolution;
        this.iGeoPhysicaldocument.imageQualityKey = this.documentModeldata
          .imageQuality
          ? this.documentModeldata.imageQuality
          : 0;
        this.iGeoPhysicaldocument.scanTs = this.documentModeldata.scanDate;
        this.iGeoPhysicaldocument.scannedBy = this.documentModeldata.scanBy;
        this.iGeoPhysicaldocument.commentText = this.documentModeldata.comment;
        this.geophysicalDocumentKey = this.documentModeldata.geophysicalDocumentKey;
        this.geophysicalLogIndexKey = this.documentModeldata.geophysicalLogIndexKey;
        this.iGeoPhysicaldocument.scanTs = this.datePipe.transform(
          this.iGeoPhysicaldocument.scanTs,
          this.appConstant.globalDateFormatText
        );
        const scanningDate = new Date(this.iGeoPhysicaldocument.scanTs);

        this.iGeoPhysicaldocument.scanTs = {
          date: {
            year: scanningDate.getFullYear(),
            month: scanningDate.getMonth() + 1,
            day: scanningDate.getDate()
          }
        };


        if (this.documentModeldata.documentScanInReverseInd == 'N') {
          this.iGeoPhysicaldocument.documentScanInReverseInd = false;
        } else {
          this.iGeoPhysicaldocument.documentScanInReverseInd = true;
        }
        this.agencyName = this.documentModeldata.agencyName;
        this.BoreholedocumentProcessingForm = new UntypedFormGroup({
          fileStorePathKey: new UntypedFormControl('0'),
          geophysicalLogMediaKey: new UntypedFormControl('0', Validators.required),
          scanFileName: new UntypedFormControl(''),
          subfolderPathText: new UntypedFormControl(''),
          conditionKey: new UntypedFormControl('0', Validators.required),
          scanResolutionNbr: new UntypedFormControl(''),
          imageQualityKey: new UntypedFormControl(0),
          scanTs: new UntypedFormControl(''),
          commentText: new UntypedFormControl(''),
          documentScanInReverseInd: new UntypedFormControl(false),
          documentSourceText: new UntypedFormControl('', Validators.required),
          scannedBy: new UntypedFormControl(''),
          GpId: new UntypedFormControl(''),
          drillCompanyCode: new UntypedFormControl(''),
          headQuarters: new UntypedFormControl(''),
          drillCompanyCodeKey: new UntypedFormControl(''),
        });
        this.BoreholedocumentProcessingForm.patchValue({
          scanTs: {
            date: this.iGeoPhysicaldocument.scanTs,
          },
        });
        this.BoreholedocumentProcessingForm.patchValue({
          documentSourceText: this.iGeoPhysicaldocument.documentSourceText,
          geophysicalLogMediaKey: this.iGeoPhysicaldocument
            .geophysicalLogMediaKey,
          fileStorePathKey: this.iGeoPhysicaldocument.fileStorePathKey,
          subfolderPathText: this.iGeoPhysicaldocument.subfolderPathText,
          scanFileName: this.iGeoPhysicaldocument.scanFileName,
          conditionKey: this.iGeoPhysicaldocument.conditionKey,
          scanResolutionNbr: this.iGeoPhysicaldocument.scanResolutionNbr,
          imageQualityKey: this.iGeoPhysicaldocument.imageQualityKey,
          scanTs: this.iGeoPhysicaldocument.scanTs,
          scannedBy: this.iGeoPhysicaldocument.scannedBy,
          commentText: this.iGeoPhysicaldocument.commentText,
          documentScanInReverseInd: this.iGeoPhysicaldocument
            .documentScanInReverseInd,
          GpId: this.iGeoPhysicaldocument.GpId,
          drillCompanyCode: response.agencyName,
          // headQuarters: this.iGeoPhysicaldocument.headQuarters,
          headQuarters: this.iGeoPhysicaldocument.headQuarters
            ? this.iGeoPhysicaldocument.headQuarters
            : '',
          drillCompanyCodeKey: response['drillCompanyKey']
            ? response['drillCompanyKey']
            : '',
        });
      }
    });
  }

  bindGoPhysicalLogforUpdate(docAccessionKey) {
    const data = this.getfilerforListData();
    this.service
      .getDataforDocumentModelGeoPhysicalLogUpdate(data)
      .then((response) => {
        if (response) {
          this.GPLLIst = response;
          if (this.GPLLIst) {
            for (let i = 0; i < this.GPLLIst.contents.length; i++) {
              this.GPLLIst.contents[i].logRunDate = data
                ? this.GPLLIst.contents[i].logRunDate
                  ? {
                      date: Util.StringToDatePickerMoment(
                        this.GPLLIst.contents[i].logRunDate
                      ),
                    }
                  : null
                : null;
            }
          }
        }
      });
  }

  getfilerforData() {
    const data = {
      geophysicalDocumentKey: Util.getBlankIfIsNull(this.documentkey),
    };
    return data;
  }

  getfilerforListData() {
    const data = {
      //geophysicalLogIndexKey: Util.getBlankIfIsNull(this.geophysicalLogIndexKey),
      geophysicalDocumentKey: Util.getBlankIfIsNull(this.documentkey),
      orderByItem: Util.getBlankIfIsNull(this.orderByItem),
      orderBy: Util.getBlankIfIsNull(this.orderBy),
      pageNumber: this.pageNumber,
      recordPerPage: this.appConstant.recordsPerPage,
    };
    return data;
  }

  deletegeophysicallog(geophysicalLogKey, i) {
    geophysicalLogKey = Util.getBlankIfIsZero(geophysicalLogKey);
    this.geophysicallog = this.GPLLIst;
    this.Index = i;
    this.geophysicalogkey = geophysicalLogKey;
    this.modifyUserName = localStorage.getItem('userID');
  }

  deleterow() {
    this.GPLLIst.contents.splice(this.Index, 1);
    this.GPLLIst.contents.detectChanges();
  }

  getMediaTypeDropdown() {
    this.service.getGPLMediaTypeDropdown().then((response) => {
      if (response) {
        this.mediaTypeList = response;
      }
    });
  }

  getFCDropdown() {
    this.service.getFCListDropdown().then((response) => {
      if (response) {
        this.FCList = response;
      }
    });
  }

  getTypeUIDropdown() {
    this.service.getGPLTypeUIDropdown2().then((response) => {
      if (response) {
        this.TypeList = response;
      }
    });
  }

  getFileLocationDropdown() {
    this.service.getGPLFileLocationDropdown().then((response) => {
      if (response) {
        this.fileLocationList = response;
      }
    });
  }

  getDocumetConditionDropdown() {
    this.service.getGPLdocumentConditionDropdown().then((response) => {
      if (response) {
        this.documentConditionList = response;
      }
    });
  }

  getImageQualityDropdown() {
    this.service.getGPLImageQualityDropdown().then((response) => {
      if (response) {
        this.ImageQualityList = response;
      }
    });
  }

  validateDate(date) {
    this.DateInvalidDateMsg = '';
    if (date && date.value != '') {
      if (moment(date.value).valueOf() <= moment().valueOf()) {
        this.dateInvalidDateFlag = true;
        this.DateInvalidDateMsg = '';
      } else {
        this.dateInvalidDateFlag = false;
        this.DateInvalidDateMsg = this.appConstant.invalidDateMessage;
      }
    }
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
  DateFormatFromUI(paramObject) {
    if (paramObject != null) {
      paramObject = paramObject;
      return paramObject.month + '/' + paramObject.day + '/' + paramObject.year;
    } else {
      return null;
    }
  }

  beginEdit(record, index) {
    this.editIndex = index;
    this.gplDetailsEditMode = true;
    this.NewdocumentProcessingForm.patchValue({
      typeentry: record.geophysicalTypeKey,
      depthFromentry: record.topDepthNbr,
      depthToentry: record.bottomDepthNbr,
      dateentry: record.logRunDate,
      bhtentry: record.bottomHoleTemperatureNbr,
      fc: record.bhtTemperatureUnitText,
      commentsentry: record.commentText,
    });
  }

  updateLog() {
    this.updaterow(
      this.editIndex,
      this.NewdocumentProcessingForm.get('typeentry').value,
      this.NewdocumentProcessingForm.get('depthFromentry').value,
      this.NewdocumentProcessingForm.get('depthToentry').value,
      this.NewdocumentProcessingForm.get('bhtentry').value,
      this.NewdocumentProcessingForm.get('fc').value,
      this.NewdocumentProcessingForm.get('dateentry').value,
      this.NewdocumentProcessingForm.get('commentsentry').value
    );
  }

  updaterow(index, type, depthFrom, depthTo, bht, fc, date, comments) {
    if (date) {
      date = date.date.month + '/' + date.date.day + '/' + date.date.year;
    }
    var result = this.Validate(
      index,
      type,
      depthFrom,
      depthTo,
      bht,
      fc,
      date,
      comments
    );
    if (result) {
      for (let i = 0; i < this.GPLLIst.contents.length; i++) {
        if (i == index) {
          this.GPLLIst.contents[i].logRunDate = date;
          this.GPLLIst.contents[i].geophysicalTypeKey = type;
          if (fc == 'F') {
            this.GPLLIst.contents[i].bhtTemperatureUnitText = 'F';
          } else if (fc == 'C') {
            this.GPLLIst.contents[i].bhtTemperatureUnitText = 'C';
          } else {
            if (Util.getFalseIfNot(bht)) {
              this.GPLLIst.contents[i].bhtTemperatureUnitText = 'C';
            } else {
              this.GPLLIst.contents[i].bhtTemperatureUnitText = '0';
            }
          }
          this.GPLLIst.contents[i].topDepthNbr = depthFrom;
          (this.GPLLIst.contents[i].bottomDepthNbr = depthTo),
            (this.GPLLIst.contents[i].bottomHoleTemperatureNbr = bht);
          this.GPLLIst.contents[i].commentText = comments;
          this.GPLLIst.contents[i].logRunDate = this.GPLLIst.contents[i]
            .logRunDate
            ? this.GPLLIst.contents[i].logRunDate
              ? {
                  date: Util.StringToDatePickerMoment(
                    this.GPLLIst.contents[i].logRunDate
                  ),
                }
              : null
            : null;
        }
      }
      this.gplDetailsEditMode = false;
      this.resetformforlistpage();
    }
  }
  validateDepthTo(data) {
    this.depthTo = data;
    this.depthError = '';
    if (Util.isValid(this.depthFrom) && Util.isValid(this.depthTo)) {
      if (parseFloat(this.depthFrom) >= parseFloat(this.depthTo)) {
        this.depthError =
          'Bottom Depth (ft) should be greater than Top Depth (ft)';
        this.dateInvalidDateFlag = false;
      } else {
        this.depthError = '';
        this.dateInvalidDateFlag = true;
      }
    }
  }
  validateDepthFrom(data) {
    this.depthFrom = data;
    this.depthError = '';
    if (Util.isValid(this.depthFrom) && Util.isValid(this.depthTo)) {
      if (parseFloat(this.depthFrom) >= parseFloat(this.depthTo)) {
        this.depthError =
          'Bottom Depth (ft) should be greater than Top Depth (ft)';
        this.dateInvalidDateFlag = false;
      } else {
        this.depthError = '';
        this.dateInvalidDateFlag = true;
      }
    }
  }
  Validate(index, type, depthFrom, depthTo, bht, fc, date, comments) {
    index = parseInt(index, 0);
    index = index + 1;
    if (type == '0') {
      this.toastrService.show('Please Select type in ' + index + ' row');
      return false;
    }
    if (!Util.isValid(depthFrom)) {
      this.toastrService.show('Please Enter top depth in ' + index + ' row');
      return false;
    }
    if (!Util.isValid(depthTo)) {
      this.toastrService.show('Please Enter bottom depth in ' + index + ' row');
      return false;
    }
    if (
      Util.isValid(depthTo) &&
      Util.isValid(depthFrom) &&
      parseFloat(depthFrom) >= parseFloat(depthTo)
    ) {
      this.toastrService.show(
        'Bottom Depth (ft) should be greater than Top Depth (ft)'
      );
      return false;
    }
    if (!date || date == '') {
      this.toastrService.show('Please Enter date in ' + index + 'row');
      return false;
    }
    return true;
  }
  validateDropdown() {
    if (
      this.BoreholedocumentProcessingForm.get('geophysicalLogMediaKey').value ==
        0 ||
      this.BoreholedocumentProcessingForm.get('conditionKey').value == 0 ||
      this.BoreholedocumentProcessingForm.get('documentSourceText').value == 0 ||
      (this.BoreholedocumentProcessingForm.get('scanFileName').value != '' && 
         this.BoreholedocumentProcessingForm.get('fileStorePathKey').value == null || this.BoreholedocumentProcessingForm.get('fileStorePathKey').value == 0)
    ) {
      return false;
    }else{
    if (this.BoreholedocumentProcessingForm.get('fileStorePathKey').value == 0) {
        this.BoreholedocumentProcessingForm.patchValue({
            fileStorePathKey: '',
        });
     }
    return true;
    }
  }
  
  savedocProcessingDetail() {
    this.formSubmitStatus = true;
    if (this.BoreholedocumentProcessingForm.valid && this.validateDropdown()) {
      const data = this.getfilerData();
      if (
        data['geophysicalDocuments'][0]['geophysicalDocument'][
          'geophysicalLogMediaCode'
        ] &&
        data['geophysicalDocuments'][0]['geophysicalDocument'][
          'conditionCode'
        ] != 0
      ) {
        this.service.saveGPLDocumentModelDetail(data).then((response) => {
          if (response) {
            if (response.Status == 'Success') {
              this.toastrService.success(
                response.Message,
                'GeoPhysical document detail'
              );
              this.createForm();
              this.closeModal.nativeElement.click();
              this.valueChanged();
              this.resetformforlistpage();
              this.messageEvent.emit();
            } else {
              this.toastrService.error(
                response.Message,
                'GeoPhysical document detail'
              );
            }
          }
        });
      }
    }
  }

  dateChangeevent(dt): void {}

  getfilerData() {
    let date = new Date();
    var now = new Date();
    var datetime =
      now.getMonth() + 1 + '/' + now.getDate() + '/' + now.getFullYear();
    datetime +=
      ' ' + now.getHours() + ':' + now.getMinutes() + ':' + now.getSeconds();
    if (this.GPLLIst) {
      this.iGeoPhysicaldocument.geophysicalLogsList = [];
      for (let i = 0; i < this.GPLLIst.contents.length; i++) {
        if (this.GPLLIst.contents[i].logRunDate) {
          // this.GPLLIst.contents[i].logRunDate = Util.DateFormatFromUI(this.GPLLIst.contents[i].logRunDate);
          this.GPLLIst.contents[i].LogRDate = Util.DateFormatFromUI(
            this.GPLLIst.contents[i].logRunDate
          );
        }

        this.iGeoPhysicaldocument.geophysicalLogsList.push({
          geophysicalLogKey: Util.getBlankIfIsNull(
            this.GPLLIst.contents[i].geophysicalLogKey
          ),
          topDepthNbr: Util.getBlankIfIsNull(
            this.GPLLIst.contents[i].topDepthNbr
          ),
          bottomDepthNbr: Util.getBlankIfIsNull(
            this.GPLLIst.contents[i].bottomDepthNbr
          ),

          bottomHoleTemperatureNbr: Util.getBlankIfIsNull(
            this.GPLLIst.contents[i].bottomHoleTemperatureNbr
          ),
          bhtTemperatureUnitText: Util.getBlankIfIsNull(
            this.GPLLIst.contents[i].bhtTemperatureUnitText
          ),
          logRunDate: Util.getBlankIfIsNull(this.GPLLIst.contents[i].LogRDate),
          commentText: Util.getBlankIfIsNull(
            this.GPLLIst.contents[i].commentText
          ),
          bhtInd: 'N',
          createTs: datetime,
          createUserName: localStorage.getItem('userID'),
          modifyUserName: localStorage.getItem('userID'),
          missingDataInd: 'Y',
          geophysicalTypeCode: {
            geophysicalTypeKey: this.GPLLIst.contents[i].geophysicalTypeKey,
          },
        });
      }
    }

    if (this.documentkey == -1) {
      this.geophysicalDocumentKey = 0;
      this.geophysicalLogIndexKey = this.geophysicalLogIndexKey;
    }

    this.iGeoPhysicaldocument.documentSourceText = this.BoreholedocumentProcessingForm.get(
      'documentSourceText'
    ).value;
    this.iGeoPhysicaldocument.geophysicalLogMediaKey = this.BoreholedocumentProcessingForm.get(
      'geophysicalLogMediaKey'
    ).value;
    this.iGeoPhysicaldocument.fileStorePathKey = this.BoreholedocumentProcessingForm.get(
      'fileStorePathKey'
    ).value;
    this.iGeoPhysicaldocument.subfolderPathText = this.BoreholedocumentProcessingForm.get(
      'subfolderPathText'
    ).value;
    this.iGeoPhysicaldocument.scanFileName = this.BoreholedocumentProcessingForm.get(
      'scanFileName'
    ).value;
    this.iGeoPhysicaldocument.scanTs = this.BoreholedocumentProcessingForm.get(
      'scanTs'
    ).value;
    if (this.iGeoPhysicaldocument.scanTs) {
         const scannedDate = this.iGeoPhysicaldocument.scanTs.date;
         const month = String(scannedDate.month).padStart(2, '0');
         const day   = String(scannedDate.day).padStart(2, '0');
         const year  = scannedDate.year;
         this.iGeoPhysicaldocument.scanTs = `${month}/${day}/${year}`;
     }
    this.iGeoPhysicaldocument.conditionKey = this.BoreholedocumentProcessingForm.get(
      'conditionKey'
    ).value;
    this.iGeoPhysicaldocument.scanResolutionNbr = this.BoreholedocumentProcessingForm.get(
      'scanResolutionNbr'
    ).value;
    this.iGeoPhysicaldocument.imageQualityKey = this.BoreholedocumentProcessingForm.get(
      'imageQualityKey'
    ).value;

    this.iGeoPhysicaldocument.scannedBy = this.BoreholedocumentProcessingForm.get(
      'scannedBy'
    ).value;
    this.iGeoPhysicaldocument.documentScanInReverseInd = this.BoreholedocumentProcessingForm.get(
      'documentScanInReverseInd'
    ).value;

    if (this.iGeoPhysicaldocument.documentScanInReverseInd == false) {
      this.iGeoPhysicaldocument.documentScanInReverseIndstr = 'N';
    } else {
      this.iGeoPhysicaldocument.documentScanInReverseIndstr = 'Y';
    }
    this.iGeoPhysicaldocument.commentText = this.BoreholedocumentProcessingForm.get(
      'commentText'
    ).value;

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
      gplNbr: this.GpId,
      createUserName: localStorage.getItem('userID'),
      createTs: Util.getSysCreateTs(),
    };

    if (this.geophysicalLogIndexKey) {
      data[
        'geophysicalLogIndexe'
      ].geophysicalLogIndexKey = this.geophysicalLogIndexKey;
    }
    if (this.BoreholedocumentProcessingForm.get('drillCompanyCode').value) {
      data[
        'geophysicalLogIndexe'
      ].agencyName = this.BoreholedocumentProcessingForm.get(
        'drillCompanyCode'
      ).value;
    }
    if (this.agencyName && this.agencyName.length > 0) {
      data['geophysicalLogIndexe'].agencyName = this.agencyName;
    }
    if (this.wellInfo && this.wellInfo.screenName == 'InventoryWell') {
      data['geophysicalLogIndexe'].verifiedBhIndexe = {
        verifiedBhIndexKey: this.wellInfo.key,
      };
    } else if (this.wellInfo && this.wellInfo.screenName == 'AdditionalWell') {
      data['geophysicalLogIndexe'].verifiedBhQueue = {
        verifiedBhQueueKey: this.wellInfo.key,
      };
    } else {
      if (this.wellInfo && this.wellInfo.boreholeNbr) {
        data['geophysicalLogIndexe'].verifiedBhQueue = {
          verifiedBhQueueKey: this.wellInfo.key,
        };
      } else if (this.wellInfo) {
        data['geophysicalLogIndexe'].stgBhQueue = {
          stgBhQueueKey: this.wellInfo.key,
        };
      }
    }

    let geophysicalDocuments = {
      geophysicalDocument: {
        shortDsc: Util.getBlankIfIsNull(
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
        geophysicalDocumentKey: this.geophysicalDocumentKey,
      },
      geophysicalLogs: this.iGeoPhysicaldocument.geophysicalLogsList,
    };
    if (!this.geophysicalDocumentKey)
      delete geophysicalDocuments.geophysicalDocument.geophysicalDocumentKey;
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

    if (
      this.iGeoPhysicaldocument.imageQualityKey &&
      this.iGeoPhysicaldocument.imageQualityKey != 0
    ) {
      geophysicalDocuments.geophysicalDocument['imageQualityCode'] = {
        imageQualityKey: this.iGeoPhysicaldocument.imageQualityKey,
      };
    }

    if (this.geophysicalLogIndexKey) {
      geophysicalDocuments.geophysicalDocument['geophysicalLogIndexe'] = {
        geophysicalLogIndexKey: this.geophysicalLogIndexKey,
      };
    }

    if (this.iGeoPhysicaldocument.conditionKey) {
      geophysicalDocuments.geophysicalDocument['conditionCode'] = {
        conditionKey: this.iGeoPhysicaldocument.conditionKey,
      };
    }

    if (this.BoreholedocumentProcessingForm.get('drillCompanyCodeKey').value) {
      geophysicalDocuments.geophysicalDocument['drillCompanyCode'] = {
        drillCompanyKey: this.BoreholedocumentProcessingForm.get(
          'drillCompanyCodeKey'
        ).value,
      };
    }

    data['geophysicalDocuments'] = [geophysicalDocuments];

    return data;
  }

  ngOnChanges(change) {
    if (this.documentkey == -1 || !this.documentkey) {
      this.createForm();
      this.createFormfornewlog();
      this.GPLLIst = [];
      this.GPLLIst.contents = [];
      this.GPLLIst.length = 1;
    } else {
      this.BinddocumentProcessingDetailsforUpdate(this.documentkey);
      this.bindGoPhysicalLogforUpdate(this.geophysicalLogIndexKey);
    }
    if (change.agencyName && change.agencyName.currentValue) {
      this.fetchDrillCompany();
      if (this.documentkey == -1 || !this.documentkey) {
        this.createForm();
        this.createFormfornewlog();
        this.GPLLIst = [];
        this.GPLLIst.contents = [];
        this.GPLLIst.length = 1;
      } else {
        this.BinddocumentProcessingDetailsforUpdate(this.documentkey);
        this.bindGoPhysicalLogforUpdate(this.geophysicalLogIndexKey);
      }
    }
    if (
      change &&
      change.refreshData &&
      change.refreshData.currentValue !== change.refreshData.previousValue
    ) {
      if (this.documentkey == -1 || !this.documentkey) {
        this.createForm();
        this.createFormfornewlog();
        this.GPLLIst = [];
        this.GPLLIst.contents = [];
        this.GPLLIst.length = 1;
      } else {
        this.BinddocumentProcessingDetailsforUpdate(this.documentkey);
        this.bindGoPhysicalLogforUpdate(this.geophysicalLogIndexKey);
      }
    }
    // changes.prop contains the old and the new value...
  }

  valueChanged() {
    this.valueChange.emit(null);
  }
}
