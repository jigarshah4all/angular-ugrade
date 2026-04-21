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
import { MseriesSampleInfoVerificationNewModal } from '../mseries-sample-info-verification-new-modal/mseries-sample-info-verification-new-modal';
import { MseriesSampleInformationService } from '@components/MSeriesSampleInformation/mseries-sample-information.service';
import { MyDatePickerModule } from 'mydatepicker';
import { Util } from '@util/app.util';
import { ToastrService } from 'ngx-toastr';
@Component({
    selector: 'app-mseries-sample-info-verification-new-modal',
    templateUrl: './mseries-sample-info-verification-new-modal.component.html',
    styleUrls: [],
    standalone: false
})
export class MseriesSampleInfoVerificationNewModalComponent
  implements OnInit, OnChanges {
  @Input() VerificationInfo: any;
  @Input() msData: any;
  @Input() fetchVerificationData: any;
  public verificationData: any;
  public appConstant = new Constants();
  public formSubmitStatus: boolean;
  public data: MseriesSampleInfoVerificationNewModal;
  @Output() valueChange = new EventEmitter();
  CollectionMethodList: any[];
  LatitudeDireList: any[];
  longitudeDireList: any[];
  HorizontalDatumList: any[];
  Name = localStorage.getItem('userID');
  dateError = '';

  public StateConfig = { ...this.appConstant.StateConfig };
  public CountryConfig = { ...this.appConstant.CountryConfig };
  public County250Config = { ...this.appConstant.County250Config };
  public Quad24KConfig = { ...this.appConstant.Quad24KConfig };
  public isCountyDisabled: boolean = false;
  public countyList;
  public AccuracyConfig = this.appConstant.AccuracyConfig;
  public VerificationMethodConfig = this.appConstant.VerificationMethodConfig;
  constructor(
    public service: MseriesSampleInformationService,
    public toastrService: ToastrService
  ) {}
  //public DatePickerOptions = new Constants().GobalDatePickerConfig;
  today = new Date();
  public DatePickerOptions: MyDatePickerModule = {
    dateFormat: Constants.globalDateFormatForDatePicker,
    height: '30px',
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
  @ViewChild('btnclose', { static: false }) btnSampleProcessing: ElementRef;
  ngOnInit() {
    if (this.verificationData.isLocationMoved) {
      this.VerificationMethodConfig.isRequired = true;
      this.AccuracyConfig.isRequired = true;
    } else {
      this.VerificationMethodConfig.isRequired = false;
      this.AccuracyConfig.isRequired = false;
    }
    this.verificationData = new MseriesSampleInfoVerificationNewModal();
    this.formSubmitStatus = false;
    this.verificationData.verifiedMsIndexKey = this.VerificationInfo.key;
    this.getCollectionMethodDropdown();
    this.getlatitudeDirectionDropdown();
    this.getlongitudeDirectionDropdown();
    this.getHorDatumDropdown();
    this.fetchVerificationDetail();
    this.verificationData.locationVerifiedBy = localStorage.getItem('userID');
  }

  ngAfterViewInit() {
    //this.verificationData = new MseriesSampleInfoVerificationNewModal();
    //this.fetchVerificationDetail();
  }

  verifiedDateChanged(e) {
    this.dateError = '';
    if (!e) {
      this.dateError =
        "Verified On must be a valid date before or equal to today's date";
    }
  }

  validateLocationData() {
    let isLocationValid = true;
    /* validate offshore, country, state, county, 24k quad */
    // if (this.verificationData.isLocationMoved) {
    if (this.verificationData.countryCodeKey == '') {
      isLocationValid = false;
    }

    if (
      !this.verificationData.offshoreInd &&
      this.verificationData.countryCodeKey == 'USA'
    ) {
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
    // }
    return isLocationValid;
  }
  countDecimals(value) {
    if (Math.floor(value) === value) return 0;
    return value.toString().split('.')[1].length || 0;
  }
  saveVerificationDetails() {
    var flag = false;
    this.verificationData.verifiedMsIndexKey = this.VerificationInfo.key;
    this.formSubmitStatus = true;
    if (
      (!this.verificationData.locVerMethodKey &&
        this.verificationData.isLocationMoved) ||
      (!this.verificationData.locAccuracyKey &&
        this.verificationData.isLocationMoved) ||
      !this.verificationData.countryCodeKey ||
      !this.verificationData.latitudeDegreesNbr ||
      !this.verificationData.latitudeDirectionText ||
      !this.verificationData.latitudeMinutesNbr ||
      !this.verificationData.latitudeSecondsNbr ||
      !this.verificationData.longitudeDegreesNbr ||
      !this.verificationData.longitudeDirectionText ||
      !this.verificationData.longitudeMinutesNbr ||
      !this.verificationData.longitudeSecondsNbr
    ) {
      flag = true;
    }

    if (
      this.countDecimals(
        parseFloat(this.verificationData.latitudeDegreesNbr)
      ) != 0 ||
      this.countDecimals(parseFloat(this.verificationData.latitudeMinutesNbr)) >
        6 ||
      this.countDecimals(parseFloat(this.verificationData.latitudeSecondsNbr)) >
        6 ||
      this.countDecimals(
        parseFloat(this.verificationData.longitudeDegreesNbr)
      ) != 0 ||
      this.countDecimals(
        parseFloat(this.verificationData.longitudeMinutesNbr)
      ) > 6 ||
      this.countDecimals(
        parseFloat(this.verificationData.longitudeSecondsNbr)
      ) > 6
    ) {
      flag = true;
    }

    if (
      parseFloat(this.verificationData.latitudeDegreesNbr) >= 90 ||
      parseFloat(this.verificationData.latitudeMinutesNbr) > 59.999999 ||
      parseFloat(this.verificationData.latitudeSecondsNbr) > 59.999999 ||
      parseFloat(this.verificationData.longitudeDegreesNbr) >= 180 ||
      parseFloat(this.verificationData.longitudeMinutesNbr) > 59.999999 ||
      parseFloat(this.verificationData.longitudeSecondsNbr) > 59.999999
    ) {
      flag = true;
    }
    if (!this.validateLocationData()) {
      flag = true;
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
            this.toastrService.error(response.Value, 'Verification Detail');
          } else if (response.Status == 'saved') {
            this.toastrService.success(
              'Saved Successfully',
              'Verification Detail'
            );
            this.valueChanged();
            this.btnSampleProcessing.nativeElement.click();
            this.valueChange.emit(null);
          }
        });
    }
  }

  resetData() {
    this.formSubmitStatus = false;
    let strverifiedMsIndexKey: any;
    strverifiedMsIndexKey = this.verificationData.verifiedMsIndexKey;
    this.verificationData = new MseriesSampleInfoVerificationNewModal();
    this.verificationData.verifiedMsIndexKey = strverifiedMsIndexKey;
    this.markFieldRequired();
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

  fetchVerificationDetail() {
    this.service
      .getMsGeneralDetail(this.verificationData.verifiedMsIndexKey, 'vhIndex')
      .then((response) => {
        if (response) {
          this.verificationData.latitudeDegreesNbr =
            response['latitudeDegreesNbr'];
          this.verificationData.latitudeMinutesNbr =
            response['latitudeMinutesNbr'];
          this.verificationData.latitudeSecondsNbr =
            response['latitudeSecondsNbr'];
          this.verificationData.latitudeDirectionText =
            response['latitudeDirectionText'];
          this.verificationData.longitudeDegreesNbr =
            response['longitudeDegreesNbr'];
          this.verificationData.longitudeMinutesNbr =
            response['longitudeMinutesNbr'];
          this.verificationData.longitudeSecondsNbr =
            response['longitudeSecondsNbr'];
          this.verificationData.longitudeDirectionText =
            response['longitudeDirectionText'];
          this.verificationData.fgsDatumKey = response['fgsDatumCodeKeyHoriz'];
          this.verificationData.fgsDatumCodeKey = response['fgsDatumCodeHoriz'];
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

  ngOnChanges(change) {
    this.verificationData = new MseriesSampleInfoVerificationNewModal();
    if (
      change &&
      change.fetchVerificationData &&
      this.msData &&
      this.msData.locationTab &&
      change.fetchVerificationData.currentValue !=
        change.fetchVerificationData.previousValue
    ) {
      this.verificationData.offshoreInd = this.msData.locationTab.offshoreInd
        ? this.msData.locationTab.offshoreInd
        : '';
      this.verificationData.fgsDatumKey = this.msData.locationTab
        .horizontalDatum
        ? this.msData.locationTab.horizontalDatum
        : '';
      this.verificationData.countryCodeKey = this.msData.locationTab.countryKey
        ? this.msData.locationTab.countryKey
        : 'USA';
      this.verificationData.apiStateCodeKey = this.msData.locationTab
        .apiStateKey
        ? this.msData.locationTab.apiStateKey
        : '';
      this.verificationData.apiCountyCodeKey = this.msData.locationTab
        .apiCountyKey
        ? this.msData.locationTab.apiCountyKey
        : '';
      this.verificationData.quadrangleMapCodeKey = this.msData.locationTab
        .quadrangleMapCodeKey
        ? this.msData.locationTab.quadrangleMapCodeKey
        : '';

      this.verificationData.latitudeDegreesNbr = this.msData.locationTab
        .latitudeDegreesNbr
        ? this.msData.locationTab.latitudeDegreesNbr
        : '';
      this.verificationData.latitudeMinutesNbr = this.msData.locationTab
        .latitudeMinutesNbr
        ? this.msData.locationTab.latitudeMinutesNbr
        : '';
      this.verificationData.latitudeSecondsNbr = this.msData.locationTab
        .latitudeSecondsNbr
        ? this.msData.locationTab.latitudeSecondsNbr
        : '';
      this.verificationData.latitudeDirectionText = this.msData.locationTab
        .latitudeDirectionText
        ? this.msData.locationTab.latitudeDirectionText
        : '';
      this.verificationData.longitudeDegreesNbr = this.msData.locationTab
        .longitudeDegreesNbr
        ? this.msData.locationTab.longitudeDegreesNbr
        : '';
      this.verificationData.longitudeMinutesNbr = this.msData.locationTab
        .longitudeMinutesNbr
        ? this.msData.locationTab.longitudeMinutesNbr
        : '';
      this.verificationData.longitudeSecondsNbr = this.msData.locationTab
        .longitudeSecondsNbr
        ? this.msData.locationTab.longitudeSecondsNbr
        : '';
      this.verificationData.longitudeDirectionText = this.msData.locationTab
        .longitudeDirectionText
        ? this.msData.locationTab.longitudeDirectionText
        : '';
      this.verificationData.fgsDatumCodeKey = this.msData.locationTab
        .fgsDatumCodeHoriz
        ? this.msData.locationTab.fgsDatumCodeHoriz
        : '';
      this.verificationData.fgsDatumCode = this.msData.locationTab
        .fgsDatumCodeVerKey
        ? this.msData.locationTab.fgsDatumCodeVerKey
        : null;
      this.verificationData.locVerMethodCodeKey = this.msData.locationTab
        .locVerMethodKey
        ? this.msData.locationTab.locVerMethodKey
        : '';
      this.verificationData.locAccuracyCodeKey = this.msData.locationTab
        .locAccuracyKey
        ? this.msData.locationTab.locAccuracyKey
        : '';
      this.verificationData.locationVerifiedBy = this.msData.locationTab
        .locationVerifiedByName
        ? this.msData.locationTab.locationVerifiedByName
        : localStorage.getItem('userID');
      this.verificationData.locationVerifiedDate = this.msData.locationTab
        .locationVerifiedDate
        ? this.msData.locationTab.locationVerifiedDate
        : '';
      if (this.verificationData.offshoreInd) {
        if (
          (this.verificationData.countryCodeKey == '' ||
            this.verificationData.countryCodeKey == null) &&
          (this.verificationData.apiStateCodeKey == '' ||
            this.verificationData.apiStateCodeKey == null) &&
          (this.verificationData.apiCountyCodeKey == '' ||
            this.verificationData.apiCountyCodeKey == null) &&
          (this.verificationData.quadrangleMapCodeKey == '' ||
            this.verificationData.quadrangleMapCodeKey == null)
        )
          this.verificationData.offshoreInd = false;
      }
      this.validateLocation();
      this.fetchCounty(this.verificationData.apiStateCodeKey);
      this.fetchQuad24k(this.verificationData.apiCountyCodeKey);
      this.calculateDecimalDegrees();
    }
    if (change.VerificationInfo) {
      this.formSubmitStatus = false;
      this.verificationData.verifiedMsIndexKey = this.VerificationInfo.key;
      this.getCollectionMethodDropdown();
      this.getlatitudeDirectionDropdown();
      this.getlongitudeDirectionDropdown();
      this.getHorDatumDropdown();
    }
  }

  validateLocation() {
    const {
      offshoreInd,
      countryCodeKey,
      apiStateCodeKey,
    } = this.verificationData;

    /* if offshoreInd is true, disable and clear state, county, and quad fields. */
    /* if offshoreInd is false and country is not USA, disable and clear state, county, and quad fields */
    if (
      offshoreInd ||
      (!offshoreInd && (countryCodeKey != 'USA' && countryCodeKey != ''))
    ) {
      if (offshoreInd) this.verificationData.apiStateCodeKey = '';
      this.StateConfig = {
        controller: 'apiStateCode',
        method: 'getIdName',
        controlLabel: 'State/Territory',
        optionalParameterFlag: true,
        isRequired: false,
        disabled: 'true',
      };
      this.County250Config = {
        controller: 'apiCountyCode',
        method: 'getIdNameByApiStateKey',
        controlLabel: 'County / 250K Quad',
        optionalParameterFlag: true,
        isRequired: false,
        disabled: 'true',
      };
      if (this.verificationData.quadrangleMapCodeKey != '') {
        this.Quad24KConfig = {
          controller: 'quadrangleMapCode',
          method: 'getIdNameByApiCountKeyWithIndicator',
          optionalParameterFlag: true,
          controlLabel: 'USGS 24K Quad',
          disabled: 'true',
        };
      } else {
        this.Quad24KConfig = {
          controller: 'quadrangleMapCode',
          method: 'getIdNameByApiCountKey',
          optionalParameterFlag: true,
          controlLabel: 'USGS 24K Quad',
          disabled: 'true',
        };
      }
      this.verificationData.apiStateCodeKey = '';
      this.verificationData.apiCountyKey = '';
      this.verificationData.quadrangleMapCodeKey = '';
    } else if (
      !offshoreInd &&
      (countryCodeKey == 'USA' || countryCodeKey == '')
    ) {
      /* if offshoreInd is false and selected country is USA, state is required and state, county, and quad fields are enabled.*/

      this.StateConfig = {
        controller: 'apiStateCode',
        method: 'getIdName',
        controlLabel: ' State/Territory',
        optionalParameterFlag: false,
        isRequired: true,
        disabled: '',
      };

      /* If the selected state is FL, county is required. Otherwise it is not. */
      if (apiStateCodeKey == 'FL') {
        this.County250Config = {
          controller: 'apiCountyCode',
          method: 'getIdNameByApiStateKey',
          controlLabel: 'County / 250K Quad',
          optionalParameterFlag: true,
          isRequired: true,
          disabled: '',
        };
      } else {
        this.County250Config = {
          controller: 'apiCountyCode',
          method: 'getIdNameByApiStateKey',
          controlLabel: 'County / 250K Quad',
          optionalParameterFlag: true,
          isRequired: false,
          disabled: '',
        };
      }

      if (this.verificationData.quadrangleMapCodeKey != '') {
        this.Quad24KConfig = {
          controller: 'quadrangleMapCode',
          method: 'getIdNameByApiCountKeyWithIndicator',
          optionalParameterFlag: true,
          controlLabel: 'USGS 24K Quad',
          disabled: '',
        };
      } else {
        this.Quad24KConfig = {
          controller: 'quadrangleMapCode',
          method: 'getIdNameByApiCountKey',
          optionalParameterFlag: true,
          controlLabel: 'USGS 24K Quad',
          disabled: '',
        };
      }
    }
  }

  fetchCounty(data) {
    if (data != '' && data != '0') {
      // if (
      //   this.verificationData.offshoreInd != true &&
      //   data == 'FL' &&
      //   this.verificationData.countryCodeKey == 'USA'
      // ) {
      //   //this.inventoryWellData.locationTab.apiCountyCodeKey = '';
      //   this.County250Config.isRequired = true;
      //   this.County250Config.optionalParameterFlag = false;
      // } else {
      //   this.County250Config.isRequired = false;
      //   this.County250Config.optionalParameterFlag = true;
      // }
      this.County250Config.optionalParameterFlag = false;
      this.County250Config = Object.assign({}, this.County250Config, {
        optionalParameter: {
          apiStateKey: data,
        },
      });

      // this.service
      //   .getCountyByState(this.verificationData.apiStateCodeKey)
      //   .then((res) => {
      //     this.countyList = res;
      //   });

      this.fetchQuad24k(this.verificationData.apiCountyCodeKey);
    }
  }
  QuadReconfig(event) {
    this.Quad24KConfig['method'] = 'getIdNameByApiCountKey';
    this.fetchQuad24k(event);
  }

  fetchQuad24k(data) {
    !data && (data = this.verificationData.apiCountyCodeKey);
    if (Util.getStatusOfUndefined(data)) {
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

  markFieldRequired() {
    if (this.verificationData.isLocationMoved) {
      this.VerificationMethodConfig = {
        controller: 'locVerMethodCode',
        method: 'getIdName',
        controlLabel: 'Verification Method',
        isRequired: true,
      };
      this.AccuracyConfig = {
        controller: 'LocAccuracyCode',
        method: 'getIdName',
        controlLabel: 'Confidence Level',
        isRequired: true,
      };
    } else {
      this.VerificationMethodConfig = {
        controller: 'locVerMethodCode',
        method: 'getIdName',
        controlLabel: 'Verification Method',
        isRequired: false,
      };
      this.AccuracyConfig = {
        controller: 'LocAccuracyCode',
        method: 'getIdName',
        controlLabel: 'Confidence Level',
        isRequired: false,
      };
    }
  }
}
