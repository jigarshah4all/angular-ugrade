import {
  Component,
  OnInit,
  Input,
  Output,
  ViewChild,
  ElementRef,
  EventEmitter,
} from '@angular/core';
import { Constants } from '@constant/app.constants';
import { MseriesSampleInfoVerificationModal } from '../mseries-sample-info-verification-modal/mseries-sample-info-verification-modal';
import { MseriesSampleInformationService } from '../mseries-sample-information.service';
import { MyDatePickerModule } from 'mydatepicker';
import { Util } from '@util/app.util';
import { ToastrService } from 'ngx-toastr';
@Component({
    selector: 'app-mseries-sample-info-verification-modal',
    templateUrl: './mseries-sample-info-verification-modal.component.html',
    styles: [],
    standalone: false
})
export class MseriesSampleInfoVerificationModalComponent implements OnInit {
  @Input() VerificationInfo: any;
  @Input() msVerificationId;
  public verificationData: any;
  public appConstant = new Constants();
  public formSubmitStatus: boolean;
  public data: any;

  public StateConfig = { ...this.appConstant.StateConfig, disabled: 'true' };
  public CountryConfig = {
    ...this.appConstant.CountryConfig,
    disabled: 'true',
  };
  public County250Config = {
    ...this.appConstant.County250Config,
    // disabled: 'true',
  };
  public Quad24KConfig = {
    ...this.appConstant.Quad24KConfig,
    disabled: 'true',
  };
  public isCountyDisabled: boolean = false;
  public countyList;

  public VerificationMethodConfig = {
    ...this.appConstant.VerificationMethodConfig,
    disabled: 'true',
  };

  public AccuracyConfig = {
    ...this.appConstant.AccuracyConfig,
    disabled: 'true',
  };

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
  @ViewChild('btnsampleclose', { static: false }) btnSampleProcessing: ElementRef;
  @Input() verificationDetails: any;
  @Output() valueChange = new EventEmitter();
  CollectionMethodList: any[];
  constructor(
    public service: MseriesSampleInformationService,
    public toastrService: ToastrService
  ) {}

  ngOnInit() {
    this.verificationData = new MseriesSampleInfoVerificationModal();
    this.data = new MseriesSampleInfoVerificationModal();
    this.formSubmitStatus = false;
    this.getCollectionMethodDropdown();
  }

  updateVerificationDetails() {
    var flag = false;
    if (this.verificationData.locationVerifiedDate) {
      this.verificationData.locationVerifiedDate = Util.DateFormatFromUI(
        this.verificationData.locationVerifiedDate
      );
    }
    this.verificationData.verifiedMsIndexKey = this.VerificationInfo.key;
    this.formSubmitStatus = true;
    if (
      this.verificationData.locVerMethodCodeKey != '0' ||
      this.verificationData.locAccuracyCodeKey != '0' ||
      this.verificationData.colmthdCoordinateMethodKey != '0'
    ) {
      if (this.verificationData.coordinateMethodCodes)
        delete this.verificationData.coordinateMethodCodes;
      this.service
        .updateVerificationDetails(
          this.data.getVerificationUpdateData(this.verificationData)
        )
        .then((response) => {
          if (response.error) {
            this.toastrService.error(this.appConstant.DataSaveFailureMsg);
          } else if (response.Status == 'Error') {
            this.toastrService.error(this.appConstant.DataSaveFailureMsg);
          } else if (response.Status == 'Success') {
            this.toastrService.success(
              'Saved Successfully',
              'Verification Detail'
            );
            //alert(response.Message);
            this.valueChanged();
            this.btnSampleProcessing.nativeElement.click();
          }
        });
    }
  }

  resetData() {
    this.formSubmitStatus = false;
    let strverifiedMsIndexKey: any;
    strverifiedMsIndexKey = this.verificationData.verifiedMsIndexKey;
    this.verificationData = new MseriesSampleInfoVerificationModal();
    this.verificationData.verifiedMsIndexKey = strverifiedMsIndexKey;
    this.service.msVerificationId = 0;
  }

  ngOnChanges() {
    if (typeof this.service.msVerificationId != 'undefined') {
      if (this.service.msVerificationId > 0) {
        this.service
          .getVerificationTabDetailsEditList(this.service.msVerificationId)
          .then((response) => {
            this.verificationData = new MseriesSampleInfoVerificationModal(
              response
            );
            if (this.verificationData.countryCodeKey !== 'USA') {
              this.verificationData.offshoreInd = true;
            }
            this.verificationData.locationVerifiedDate = response.locationVerifiedDate
              ? response.locationVerifiedDate
                ? {
                    date: Util.StringToDatePickerMoment(
                      response.locationVerifiedDate
                    ),
                  }
                : null
              : null;
            this.calculateDecimalDegrees();
            this.fetchCounty(this.verificationData.apiStateCodeKey);
          });
      }
    }
  }

  valueChanged() {
    this.valueChange.emit(null);
  }

  getCollectionMethodDropdown() {
    this.service.getCollectionMethodDropdown().then((response) => {
      if (response) {
        this.CollectionMethodList = response;
      }
    });
  }

  calculateDecimalDegrees() {
    let object: any = {};
    let strlatitude: any, strlongitude: any;
    strlatitude = this.verificationData.latitude
      .replace("'", '')
      .replace("''", '')
      .replace('°', '')
      .split(' ');
    strlongitude = this.verificationData.longitude
      .replace("'", '')
      .replace("''", '')
      .replace('°', '')
      .split(' ');
    let decimalDegreee: any = [];
    decimalDegreee = Util.Convert_LatLong(
      +strlatitude[0],
      +strlatitude[1],
      +strlatitude[2],
      'N',
      +strlongitude[0],
      +strlongitude[1],
      +strlongitude[2],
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
        disabled: 'true',
      };
      this.StateConfig = {
        controller: 'apiStateCode',
        method: 'getIdName',
        controlLabel: ' State/Territory',
        optionalParameterFlag: false,
        isRequired: true,
        disabled: 'true',
      };
      this.Quad24KConfig = {
        controller: 'quadrangleMapCode',
        method: 'getIdNameByApiCountKeyNoExpiry',
        optionalParameterFlag: true,
        controlLabel: '24K Quad',
        disabled: 'true',
      };
    } else {
      this.County250Config = {
        controller: 'apiCountyCode',
        method: 'getIdNameByApiStateKey',
        controlLabel: 'County / 250K Quad',
        optionalParameterFlag: true,
        isRequired: false,
        disabled: 'true',
      };
      this.StateConfig = {
        controller: 'apiStateCode',
        method: 'getIdName',
        controlLabel: ' State/Territory',
        optionalParameterFlag: false,
        isRequired: false,
        disabled: 'true',
      };
      this.Quad24KConfig = {
        controller: 'quadrangleMapCode',
        method: 'getIdNameByApiCountKeyNoExpiry',
        optionalParameterFlag: true,
        controlLabel: '24K Quad',
        disabled: 'true',
      };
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

      this.service
        .getCountyByState(this.verificationData.apiStateCodeKey)
        .then((res) => {
          this.countyList = res;
        });

      this.fetchQuad24k(this.verificationData.apiCountyCodeKey);
    }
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

  validateLocation(isOffshore) {
    if (isOffshore) {
      this.County250Config = {
        controller: 'apiCountyCode',
        method: 'getIdNameByApiStateKey',
        controlLabel: 'County / 250K Quad',
        optionalParameterFlag: true,
        isRequired: false,
        disabled: 'true',
      };
      this.StateConfig = {
        controller: 'apiStateCode',
        method: 'getIdName',
        controlLabel: ' State/Territory',
        optionalParameterFlag: false,
        isRequired: false,
        disabled: 'true',
      };
      this.Quad24KConfig = {
        controller: 'quadrangleMapCode',
        method: 'getIdNameByApiCountKeyNoExpiry',
        optionalParameterFlag: true,
        controlLabel: '24K Quad',
        disabled: 'true',
      };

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
        disabled: 'true',
      };
      this.County250Config = {
        controller: 'apiCountyCode',
        method: 'getIdNameByApiStateKey',
        controlLabel: 'County / 250K Quad',
        optionalParameterFlag: !iscountyRequired,
        isRequired: iscountyRequired,
        disabled: 'true',
      };
      this.Quad24KConfig = {
        controller: 'quadrangleMapCode',
        method: 'getIdNameByApiCountKeyNoExpiry',
        optionalParameterFlag: true,
        controlLabel: '24K Quad',
        disabled: 'true',
      };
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
