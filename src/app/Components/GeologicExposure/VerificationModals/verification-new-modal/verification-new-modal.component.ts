import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  ElementRef,
  OnChanges,
} from '@angular/core';
import { Constants } from '@constant/app.constants';
import { Router, ActivatedRoute, ActivationStart } from '@angular/router';
import { GeologicExposureService } from '@components/GeologicExposure/geologic-exposure.service';
import { GeologicExosureVerificationNewModal } from '@components/GeologicExposure/VerificationModals/verification-new-modal/verification-new-modal';
import { GeologicExposureInformationModel } from '@components/GeologicExposure/Model/geologic-exposure-information.model';
import { IMyOptions, IMyDateModel } from 'mydatepicker';
import { Util } from '@util/app.util';

import { ToastrService } from 'ngx-toastr';
@Component({
    selector: 'app-verification-new-modal',
    templateUrl: './verification-new-modal.component.html',
    standalone: false
})
export class VerificationNewModalComponent implements OnInit, OnChanges {
  @Input() fetchGeologicExposureDetailWithThisBinding;
  @Output() verificationDataSubmitted = new EventEmitter();
  public verificationData: any;
  public geologicExposIndexKey = '';
  public appConstant = new Constants();
  public formSubmitStatus: boolean;
  public data: GeologicExosureVerificationNewModal;
  @Output() valueChange = new EventEmitter();
  CollectionMethodList: any[];
  LatitudeDireList: any[];
  longitudeDireList: any[];
  HorizontalDatumList: any[];
  public today = new Date();
  public showDateFormatError1: boolean = false;
  public DatePickerOptions = new Constants().GobalDatePickerConfig;
  public VerificationMethodConfig = {
    ...this.appConstant.VerificationMethodConfig,
    isRequired: false,
  };
  public AccuracyConfig = {
    ...this.appConstant.AccuracyConfig,
    isRequired: false,
  };
  public StateConfig = { ...this.appConstant.StateConfig };
  public CountryConfig = { ...this.appConstant.CountryConfig };
  public County250Config = { ...this.appConstant.County250Config };
  public Quad24KConfig = { ...this.appConstant.Quad24KIndicatorConfig };
  public isCountyDisabled: boolean = false;
  public countyList;

  constructor(
    public service: GeologicExposureService,
    public activatedRoute: ActivatedRoute,
    public toastrService: ToastrService
  ) {}
  @ViewChild('btnclose', { static: false }) btnSampleProcessing: ElementRef;
  @ViewChild('locationVerifiedDate1', { static: false }) locationVerifiedDate1: any;
  ngOnInit() {
    this.service.geologicExposureData = new GeologicExposureInformationModel();
    this.activatedRoute.params.subscribe((param) => {
      this.geologicExposIndexKey = param.id;
    });

    this.verificationData = new GeologicExosureVerificationNewModal();
    this.formSubmitStatus = false;
    this.verificationData.geologicExposIndexKey = this.geologicExposIndexKey;
    this.getCollectionMethodDropdown();
    this.getlatitudeDirectionDropdown();
    this.getlongitudeDirectionDropdown();
    this.getHorDatumDropdown();
    this.verificationData.locationVerifiedBy = localStorage.getItem('userID');
    const data = {
      geologicExposureId: Util.getBlankIfIsNull(this.geologicExposIndexKey),
    };
    var today = new Date();
    this.verificationData.locationVerifiedDate = {
      date: {
        year: today.getFullYear(),
        month: today.getMonth() + 1,
        day: today.getDate(),
      },
    };
    this.service.getGeologicExposureSummary(data).then((response) => {
      if (response) {
        this.verificationData.exposureNbr = response.exposureNbr;
      }
    });
    this.DatePickerOptions = {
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
      height: '30px',
    };
  }
  ngOnChanges(newData) {
    this.verificationData = new GeologicExosureVerificationNewModal();
  }
  ngAfterViewInit() {
    this.fetchVerificationDetail();
  }

  validateLocationData() {
    let isLocationValid = true;
    /* validate offshore, country, state, county, 24k quad */
    // if (this.verificationData.isLocationMoved) {
    // }
    if (!Util.getFalseIfNot(this.verificationData.countryCodeKey)) {
      isLocationValid = false;
    }

    if (this.verificationData.countryCodeKey == 'USA') {
      if (this.verificationData.apiStateCodeKey == '') {
        isLocationValid = false;
      }

      if (
        this.verificationData.apiStateCodeKey == 'FL' &&
        this.verificationData.apiCountyCodeKey == ''
      ) {
        isLocationValid = false;
      }
    }
    return isLocationValid;
  }
  countDecimals(value) {
    if (Math.floor(value) == value) return 0;
    return value.toString().split('.')[1].length || 0;
  }
  saveVerificationDetails() {
    var flag = false;
    this.verificationData.geologicExposIndexKey = this.geologicExposIndexKey;
    var validCoord = false;
    var validCoordDec = false;
    if (
      this.verificationData.locationVerifiedDate &&
      this.verificationData.locationVerifiedDate.date
    ) {
      this.verificationData.locationVerifiedDate = Util.DateFormatFromUI(
        this.verificationData.locationVerifiedDate
      );
    }

    this.formSubmitStatus = true;

    if (this.verificationData.isLocationMoved) {
      if (
        !this.verificationData.locVerMethodKey ||
        !this.verificationData.locAccuracyKey
      ) {
        flag = true;
        return;
      }
      if (
        !this.verificationData.latitudeDegreesNbr ||
        !this.verificationData.latitudeMinutesNbr ||
        !this.verificationData.latitudeSecondsNbr ||
        !this.verificationData.latitudeDirectionText ||
        !this.verificationData.longitudeDegreesNbr ||
        !this.verificationData.longitudeMinutesNbr ||
        !this.verificationData.longitudeSecondsNbr ||
        !this.verificationData.longitudeDirectionText ||
        !this.verificationData.fgsDatumKey
      ) {
        flag = true;
        return;
      }
      if (
        this.verificationData.latitudeDegreesNbr < 90 &&
        this.verificationData.latitudeMinutesNbr < 60 &&
        this.verificationData.latitudeSecondsNbr < 60 &&
        this.verificationData.longitudeDegreesNbr < 180 &&
        this.verificationData.longitudeMinutesNbr < 60 &&
        this.verificationData.longitudeSecondsNbr < 60
      ) {
        validCoord = true;
      }
      if (
        this.countDecimals(this.verificationData.latitudeDegreesNbr) <= 0 &&
        this.countDecimals(this.verificationData.latitudeMinutesNbr) <= 6 &&
        this.countDecimals(this.verificationData.latitudeSecondsNbr) <= 6 &&
        this.countDecimals(this.verificationData.longitudeDegreesNbr) <= 0 &&
        this.countDecimals(this.verificationData.longitudeMinutesNbr) <= 6 &&
        this.countDecimals(this.verificationData.longitudeSecondsNbr) <= 6
      ) {
        validCoordDec = true;
      }
      if (!validCoord) {
        flag = true;
      }
      if (!validCoordDec) {
        flag = true;
      }
    }
    if (!this.validateLocationData()) {
      flag = true;
      return;
    }
    if (
      this.locationVerifiedDate1.inputBoxEl.nativeElement.classList.contains(
        'invaliddate'
      )
    ) {
      flag = true;
      this.showDateFormatError1 = true;
    } else {
      this.showDateFormatError1 = false;
    }
    if (flag == false) {
      this.service
        .saveVerificationDetails(
          this.verificationData.getVerificationSaveData(this.verificationData)
        )
        .then((response) => {
          if (response.error) {
            this.toastrService.error(this.appConstant.DataSaveFailureMsg);
          } else if (response.Status == 'Error') {
            this.toastrService.error(this.appConstant.DataSaveFailureMsg);
          } else if (response.Status == 'Success') {
            this.toastrService.success(response.Message);
            let strgeologicExposIndexKey = this.verificationData
              .geologicExposIndexKey;
            this.verificationData = new GeologicExosureVerificationNewModal();
            this.verificationData.geologicExposIndexKey = strgeologicExposIndexKey;
            this.verificationData.locationVerifiedBy = localStorage.getItem(
              'userID'
            );
            this.service.geologicExposureData.modifyTs = Util.getSysCreateTs();
            let today = new Date();
            this.verificationData.locationVerifiedDate = {
              date: {
                year: today.getFullYear(),
                month: today.getMonth() + 1,
                day: today.getDate(),
              },
            };
            this.valueChanged();
            this.btnSampleProcessing.nativeElement.click();
            this.fetchVerificationDetail();
            this.formSubmitStatus = false;
            this.verificationDataSubmitted.emit('');
          }
        });
    }
  }

  resetData() {
    this.formSubmitStatus = false;
    let strgeologicExposIndexKey: any;
    strgeologicExposIndexKey = this.verificationData.geologicExposIndexKey;
    this.verificationData = new GeologicExosureVerificationNewModal();
    this.verificationData.geologicExposIndexKey = strgeologicExposIndexKey;
    this.verificationData.locationVerifiedBy = localStorage.getItem('userID');
    let today = new Date();
    this.verificationData.locationVerifiedDate = {
      date: {
        year: today.getFullYear(),
        month: today.getMonth() + 1,
        day: today.getDate(),
      },
    };

    this.fetchVerificationDetail();
  }

  valueChanged() {
    this.valueChange.emit(null);
    this.fetchVerificationDetail();
  }

  getCollectionMethodDropdown() {
    this.service.getCollectionMethodDropdown().then((response) => {
      if (response) {
        this.CollectionMethodList = response;
      }
    });
  }

  getlatitudeDirectionDropdown() {
    this.service.getlatitudeDirectionDropdown().then((response) => {
      if (response) {
        this.LatitudeDireList = response;
      }
    });
  }

  getlongitudeDirectionDropdown() {
    this.service.getlongitudeDirectionDropdown().then((response) => {
      if (response) {
        this.longitudeDireList = response;
      }
    });
  }

  getHorDatumDropdown() {
    this.service.getHorDatumDropdown().then((response) => {
      if (response) {
        this.HorizontalDatumList = response;
      }
    });
  }
  markFieldRequired() {
    if (this.verificationData.isLocationMoved) {
      this.VerificationMethodConfig = {
        ...this.appConstant.VerificationMethodConfig,
        isRequired: true,
      };
      this.AccuracyConfig = {
        ...this.appConstant.AccuracyConfig,
        isRequired: true,
      };
    } else {
      this.VerificationMethodConfig = {
        ...this.appConstant.VerificationMethodConfig,
        isRequired: false,
      };
      this.AccuracyConfig = {
        ...this.appConstant.AccuracyConfig,
        isRequired: false,
      };
    }
  }
  fetchVerificationDetail() {
    if (!this.verificationData.geologicExposIndexKey) {
      return;
    }
    this.service
      .getGeGeneralDetail(this.verificationData.geologicExposIndexKey)
      .then((response) => {
        if (response) {
          this.verificationData.latitudeDegreesNbr =
            response.latitudeDegreesNbr;
          this.verificationData.latitudeMinutesNbr =
            response.latitudeMinutesNbr;
          this.verificationData.latitudeSecondsNbr =
            response.latitudeSecondsNbr;
          this.verificationData.latitudeDirectionText =
            response.latitudeDirectionText;
          this.verificationData.longitudeDegreesNbr =
            response.longitudeDegreesNbr;
          this.verificationData.longitudeMinutesNbr =
            response.longitudeMinutesNbr;
          this.verificationData.longitudeSecondsNbr =
            response.longitudeSecondsNbr;
          this.verificationData.longitudeDirectionText =
            response.longitudeDirectionText;
          this.verificationData.fgsDatumKey = response.fgsDatumCodeKeyHoriz;
          this.verificationData.fgsDatumCode = response.fgsDatumCodeHoriz;
          this.verificationData.countryCodeKey = response.countryKey
            ? response.countryKey
            : '';
          this.verificationData.apiStateCodeKey = response.apiStateCodeKey
            ? response.apiStateCodeKey
            : '';
          this.verificationData.apiCountyCodeKey = response.apiCountyKey
            ? response.apiCountyKey
            : '';
          this.verificationData.quadrangleMapCodeKey = response.quadrangleMapKey
            ? response.quadrangleMapKey
            : '';
          this.verificationData.offshoreInd = response.offshoreInd;
          if (this.verificationData.countryCodeKey)
            this.changeCountry(this.verificationData.countryCodeKey);
          if (this.verificationData.apiStateCodeKey)
            this.fetchCounty(this.verificationData.apiStateCodeKey);
          if (this.verificationData.apiCountyCodeKey)
            this.fetchQuad24k(this.verificationData.apiCountyCodeKey);
          this.calculateDecimalDegrees();
        }
      });
  }

  calculateDecimalDegrees() {
    let decimalDegreee: any = [];
    decimalDegreee = Util.Convert_LatLong(
      +this.verificationData.latitudeDegreesNbr,
      +this.verificationData.latitudeMinutesNbr,
      +this.verificationData.latitudeSecondsNbr,
      'N',
      +this.verificationData.longitudeDegreesNbr,
      +this.verificationData.longitudeMinutesNbr,
      +this.verificationData.longitudeSecondsNbr,
      'W'
    );
    this.verificationData.strlatitudeDegrees = decimalDegreee[0];
    this.verificationData.strlongitudeDegrees = decimalDegreee[1];
  }

  changeCountry(data) {
    if (this.verificationData.offshoreInd != true && data == 'USA') {
      this.County250Config = {
        controller: 'apiCountyCode',
        method: 'getIdNameByApiStateKey',
        controlLabel: 'County / 250K Quad',
        optionalParameterFlag: true,
        isRequired: false,
      };
      this.StateConfig = {
        controller: 'apiStateCode',
        method: 'getIdName',
        controlLabel: ' State/Territory',
        optionalParameterFlag: false,
        isRequired: true,
      };
      if (this.verificationData.quadrangleMapCodeKey != '') {
        this.Quad24KConfig = {
          controller: 'quadrangleMapCode',
          method: 'getIdNameByApiCountKeyWithIndicator',
          optionalParameterFlag: true,
          controlLabel: '24K Quad',
        };
      } else {
        this.Quad24KConfig = {
          controller: 'quadrangleMapCode',
          method: 'getIdNameByApiCountKey',
          optionalParameterFlag: true,
          controlLabel: '24K Quad',
        };
      }
    } else {
      this.County250Config = {
        controller: 'apiCountyCode',
        method: 'getIdNameByApiStateKey',
        controlLabel: 'County / 250K Quad',
        optionalParameterFlag: true,
        isRequired: false,
      };
      this.StateConfig = {
        controller: 'apiStateCode',
        method: 'getIdName',
        controlLabel: ' State/Territory',
        optionalParameterFlag: false,
        isRequired: false,
      };
      if (this.verificationData.quadrangleMapCodeKey != '') {
        this.Quad24KConfig = {
          controller: 'quadrangleMapCode',
          method: 'getIdNameByApiCountKeyWithIndicator',
          optionalParameterFlag: true,
          controlLabel: '24K Quad',
        };
      } else {
        this.Quad24KConfig = {
          controller: 'quadrangleMapCode',
          method: 'getIdNameByApiCountKey',
          optionalParameterFlag: true,
          controlLabel: '24K Quad',
        };
      }
    }
    if (data != 'USA') {
      this.StateConfig.disabled = 'true';
      this.isCountyDisabled = true;
      this.Quad24KConfig.disabled = 'true';
      this.verificationData.apiStateCodeKey = '';
      this.verificationData.apiCountyCodeKey = '';
      this.verificationData.quadrangleMapCodeKey = '';
      this.verificationData.offshoreInd = true;
    } else {
      this.isCountyDisabled = false;
      this.verificationData.offshoreInd = false;
    }
  }

  fetchCounty(data) {
    if (data != '' && data != '0') {
      if (
        this.verificationData.offshoreInd != true &&
        data == 'FL' &&
        this.verificationData.countryCodeKey == 'USA'
      ) {
        //this.inventoryWellData.locationTab.apiCountyCodeKey = '';
        this.County250Config.isRequired = true;
        this.County250Config.optionalParameterFlag = false;
      } else {
        this.County250Config.isRequired = false;
        this.County250Config.optionalParameterFlag = true;
      }
      //this.County250Config.optionalParameterFlag = false;

      this.County250Config = Object.assign({}, this.County250Config, {
        optionalParameter: {
          apiStateKey: data,
        },
      });
      if (this.verificationData.apiCountyCodeKey == '-1') {
        this.verificationData.quadrangleMapCodeKey = '';
      }
      this.service
        .getCounty(this.verificationData.apiStateCodeKey)
        .then((res) => {
          this.countyList = res;
          this.fetchQuad24k(this.verificationData.apiCountyCodeKey);
        });
    }
  }
  QuadReconfig(event) {
    this.Quad24KConfig['method'] = 'getIdNameByApiCountKey';
    this.verificationData.quadrangleMapCodeKey = '';
    this.fetchQuad24k(event);
  }
  fetchQuad24k(data) {
    // !data && (data = this.verificationData.apiCountyCodeKey);
    if (Util.getFalseIfNot(data)) {
      if (data != '' && data != '0') {
        this.Quad24KConfig.optionalParameterFlag = false;
        this.Quad24KConfig = Object.assign({}, this.Quad24KConfig, {
          optionalParameter: {
            apiCountyKey: data,
          },
        });
      }
    }
  }

  validateLocation(isOffshore) {
    if (isOffshore) {
      this.County250Config = {
        controller: 'apiCountyCode',
        method: 'getIdNameByApiStateKey',
        controlLabel: 'County / 250K Quad',
        optionalParameterFlag: true,
        isRequired: false,
      };
      this.StateConfig = {
        controller: 'apiStateCode',
        method: 'getIdName',
        controlLabel: ' State/Territory',
        optionalParameterFlag: false,
        isRequired: false,
      };
      if (this.verificationData.quadrangleMapCodeKey != '') {
        this.Quad24KConfig = {
          controller: 'quadrangleMapCode',
          method: 'getIdNameByApiCountKeyWithIndicator',
          optionalParameterFlag: true,
          controlLabel: '24K Quad',
        };
      } else {
        this.Quad24KConfig = {
          controller: 'quadrangleMapCode',
          method: 'getIdNameByApiCountKey',
          optionalParameterFlag: true,
          controlLabel: '24K Quad',
        };
      }
      if (this.verificationData.countryCodeKey == 'USA') {
        this.verificationData.countryCodeKey = '';
      }
    } else {
      if (this.verificationData.countryCodeKey != 'USA') {
        this.verificationData.countryCodeKey = '';
      }

      var isStateRequired = false;
      var iscountyRequired = false;
      if (
        this.verificationData.offshoreInd != true &&
        this.verificationData.countryCodeKey == 'USA'
      ) {
        isStateRequired = true;
      }
      if (
        this.verificationData.offshoreInd != true &&
        this.verificationData.countryCodeKey == 'USA' &&
        this.verificationData.apiStateCodeKey == 'FL'
      ) {
        //this.verificationData.apiCountyCodeKey = '';
        iscountyRequired = true;
      }
      this.StateConfig = {
        controller: 'apiStateCode',
        method: 'getIdName',
        controlLabel: ' State/Territory',
        optionalParameterFlag: false,
        isRequired: isStateRequired,
      };
      this.County250Config = {
        controller: 'apiCountyCode',
        method: 'getIdNameByApiStateKey',
        controlLabel: 'County / 250K Quad',
        optionalParameterFlag: !iscountyRequired,
        isRequired: iscountyRequired,
      };
      if (this.verificationData.quadrangleMapCodeKey != '') {
        this.Quad24KConfig = {
          controller: 'quadrangleMapCode',
          method: 'getIdNameByApiCountKeyWithIndicator',
          optionalParameterFlag: true,
          controlLabel: '24K Quad',
        };
      } else {
        this.Quad24KConfig = {
          controller: 'quadrangleMapCode',
          method: 'getIdNameByApiCountKey',
          optionalParameterFlag: true,
          controlLabel: '24K Quad',
        };
      }
    }
    // if (this.verificationData.countryCode != 'USA') {
    if (this.verificationData.countryCodeKey != 'USA') {
      this.StateConfig.disabled = 'true';
      this.isCountyDisabled = true;
      this.Quad24KConfig.disabled = 'true';
      this.verificationData.apiStateCodeKey = '';
      this.verificationData.apiCountyCodeKey = '';
      this.verificationData.quadrangleMapCodeKey = '';
    } else {
      this.isCountyDisabled = false;
    }
  }
}
