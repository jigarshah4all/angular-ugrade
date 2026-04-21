import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  ElementRef,
} from '@angular/core';
import {Constants} from '@constant/app.constants';
import {VerificationDetailsModel} from '@components/BoreholeInformation/VerificationModals/verification-detail-modal/verification-details-model';
import {BoreholeInformationService} from '@components/BoreholeInformation/borehole-information.service';
//import {DatepickerConfig} from 'ngx-bootstrap';
import {MyDatePickerModule} from 'mydatepicker';
import {Util} from '@util/app.util';
import {ToastrService} from 'ngx-toastr';
//import {error} from 'util';

@Component({
    selector: 'app-verification-detail-modal',
    templateUrl: './verification-detail-modal.component.html',
    styles: [],
    standalone: false
})
export class VerificationDetailModalComponent implements OnInit {
  //#Region properties
  @Input() verificationData: any;
  @Output() refreshSignal = new EventEmitter();
  @ViewChild('closeAddExpenseModal', { static: false }) closeModal: ElementRef;
  // @Input() fetchInventoryWellDataWithThisBinding;

  public appConstant = new Constants();
  public verificationDetails: VerificationDetailsModel;
  public StateConfig = {...this.appConstant.StateConfig};
  public CountryConfig = {...this.appConstant.CountryConfig};
  public County250Config = {...this.appConstant.County250Config};
  public Quad24KConfig = {...this.appConstant.Quad24KIndicatorConfig};
  public countyList;

  public VerificationMethodConfig = this.appConstant.VerificationMethodConfig;
  public AccuracyConfig = this.appConstant.AccuracyConfig;

  public locationMoved = false;
  public boreholeNbr = '';
  public errorMessage = '';
  public onInvalidDateFlag = false;
  public formSubmitStatus = false;
  public onInvalidDateMsg = '';
  public apiCountyCodeKeyStatue: boolean = true;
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
  //End Region
  btnSaveClick: boolean = false;

  constructor(
    public service: BoreholeInformationService,
    public toastrService: ToastrService
  ) {
  }

  ngOnInit() {
    this.btnSaveClick = false;
    this.verificationDetails = new VerificationDetailsModel();
    if (this.locationMoved) {
      /*this.VerificationMethodConfig.isRequired = true;*/
      /*this.AccuracyConfig.isRequired = true;*/
    } else {
      /*this.VerificationMethodConfig.isRequired = false;*/
      /*this.AccuracyConfig.isRequired = false;*/
    }
  }

  ngOnChanges(newData) {
    this.markFieldRequired();
    if (
      newData.verificationData.currentValue !=
      newData.verificationData.previousValue
    ) {
      this.verificationDetails.verifiedBhIndexeKey = this.verificationData.verifiedBhIndexKey;
      this.boreholeNbr = newData.verificationData.currentValue.boreholeNbr;
      this.verificationDetails.verifiedBhQueueKey = this.verificationData.verifiedBhQueueKey;
      this.verificationDetails.verificationId = this.verificationData.verificationId;
      if (newData.verificationData.currentValue.verificationId == 0) {
        this.verificationDetails.offshoreInd = this.verificationData.locationTabData.offshoreInd;
        this.verificationDetails.countryCodeKey = this.verificationData.locationTabData.countryCodeKey;
        this.verificationDetails.apiStateCodeKey = this.verificationData.locationTabData.apiStateCodeKey;
        this.verificationDetails.apiCountyCodeKey = this.verificationData.locationTabData.apiCountyCodeKey;
        this.verificationDetails.quadrangleMapCodeKey = this.verificationData.locationTabData.quadrangleMapCodeKey;
        this.verificationDetails.latitude = this.verificationData.locationTabData.latitude;
        this.verificationDetails.longitude = this.verificationData.locationTabData.longitude;
        this.verificationDetails.fgsDatumCode = this.verificationData.locationTabData.fgsDatumCodeHor;
        this.verificationDetails.fgsDatumCodeKey = this.verificationData.locationTabData.fgsDatumCodeHorKey;
        this.verificationDetails.latitudeDegreesNbr = this.verificationData.locationTabData.latitudeDegreesNbr;
        this.verificationDetails.latitudeDirectionText = this.verificationData.locationTabData.latitudeDirectionText;
        this.verificationDetails.latitudeMinutesNbr = this.verificationData.locationTabData.latitudeMinutesNbr;
        this.verificationDetails.latitudeSecondsNbr = this.verificationData.locationTabData.latitudeSecondsNbr;
        this.verificationDetails.longitudeDegreesNbr = this.verificationData.locationTabData.longitudeDegreesNbr;
        this.verificationDetails.longitudeDirectionText = this.verificationData.locationTabData.longitudeDirectionText;
        this.verificationDetails.longitudeMinutesNbr = this.verificationData.locationTabData.longitudeMinutesNbr;
        this.verificationDetails.longitudeSecondsNbr = this.verificationData.locationTabData.longitudeSecondsNbr;
        if (this.verificationDetails.offshoreInd) {
          if (
            (this.verificationDetails.countryCodeKey == '' ||
              this.verificationDetails.countryCodeKey == null) &&
            (this.verificationDetails.apiStateCodeKey == '' ||
              this.verificationDetails.apiStateCodeKey == null) &&
            (this.verificationDetails.apiCountyCodeKey == '' ||
              this.verificationDetails.apiCountyCodeKey == null) &&
            (this.verificationDetails.quadrangleMapCodeKey == '' ||
              this.verificationDetails.quadrangleMapCodeKey == null)
          ) {
            this.verificationDetails.offshoreInd = false;
          }
        }
        this.validateLocation();
        this.fetchCounty(this.verificationDetails.apiStateCodeKey);
        // this.fetchQuad24k(this.verificationDetails.apiCountyCodeKey);
      }

      if (newData.verificationData.currentValue.verificationId != 0) {
        this.fetchVerificationRecordDetails();
      } else {
        this.fetchLastVerificationRecordDetails();
        this.VerificationMethodConfig = {
          ...this.VerificationMethodConfig,
          disabled: '',
        };
        this.AccuracyConfig = {...this.AccuracyConfig, disabled: ''};
        this.validateLocation();
        this.CountryConfig = {...this.CountryConfig, disabled: ''};
      }
    }
  }

  validateData(): boolean {
    // if (!this.verificationDetails.locVerMethodCodeKey) {
    //   return false;
    // } else if (!this.verificationDetails.locAccuracyCodeKey) {
    //   return false;
    // }
    return true;
  }

  countDecimals(value) {
    if (Math.floor(value) === value) {
      return 0;
    }
    return value.toString().split('.')[1].length || 0;
  }

  save() {
    this.validateForm();
    this.btnSaveClick = true;
    this.formSubmitStatus = true;
    if (!this.validateData()) {
      return;
    }
    if (this.onInvalidDateFlag) {
      this.onInvalidDateMsg =
        'The date must be less than or equal to the Current Date';
    }
    if (this.errorMessage != '') {
      return;
    }
    if (!this.onInvalidDateFlag) {
      let data = this.verificationDetails.getDataForSave();
      if (this.verificationDetails.verificationId != 0) {
        data.verificationId = this.verificationDetails.verificationId;
        data.modifyUserName = localStorage.getItem('userID');

        this.service.updateVerificationDetails(data).then((response) => {
          this.btnSaveClick = false;
          if (response.error) {
            this.toastrService.error(
              response.error.message,
              'Borehole Verification History'
            );
          } else if (response.Status == 'Error') {
            this.toastrService.error(
              response.Value,
              'Borehole Verification History'
            );
          } else if (response.Status == 'Success') {
            this.toastrService.success(
              response.Value,
              'Borehole Verification History'
            );
            this.refreshSignal.emit();
            this.formSubmitStatus = false;
            this.closeModal.nativeElement.click();
            this.resetForm();
            // this.fetchInventoryWellDataWithThisBinding();
          }
        });
      } else {
        if (this.locationMoved) {
          if (
            this.verificationDetails.latitudeDegreesNbr.toString() == '' ||
            this.verificationDetails.latitudeMinutesNbr.toString() == '' ||
            this.verificationDetails.latitudeSecondsNbr.toString() == '' ||
            this.verificationDetails.latitudeDirectionText == '' ||
            this.verificationDetails.longitudeDegreesNbr.toString() == '' ||
            this.verificationDetails.longitudeMinutesNbr.toString() == '' ||
            this.verificationDetails.longitudeSecondsNbr.toString() == '' ||
            this.verificationDetails.longitudeDirectionText == ''
          ) {
            return;
          }

          if (
            this.countDecimals(
              parseFloat(this.verificationDetails.latitudeDegreesNbr)
            ) != 0 ||
            this.countDecimals(
              parseFloat(this.verificationDetails.latitudeMinutesNbr)
            ) > 6 ||
            this.countDecimals(
              parseFloat(this.verificationDetails.latitudeSecondsNbr)
            ) > 6 ||
            this.countDecimals(
              parseFloat(this.verificationDetails.longitudeDegreesNbr)
            ) != 0 ||
            this.countDecimals(
              parseFloat(this.verificationDetails.longitudeMinutesNbr)
            ) > 6 ||
            this.countDecimals(
              parseFloat(this.verificationDetails.longitudeSecondsNbr)
            ) > 6
          ) {
            return;
          }
        }
        //else {
        data.createUserName = localStorage.getItem('userID');
        this.service.saveVerificationDetails(data).then((response) => {
          if (response.error) {
            this.toastrService.error(
              response.error.message,
              'Borehole Verification History'
            );
          } else if (response.Status == 'Error') {
            this.toastrService.error(
              response.Value,
              'Borehole Verification History'
            );
          } else if (response.Status == 'Success') {
            this.toastrService.success(
              response.Value,
              'Borehole Verification History'
            );
            this.refreshSignal.emit();
            this.formSubmitStatus = false;
            this.closeModal.nativeElement.click();
            // this.fetchInventoryWellDataWithThisBinding();
            this.refreshSignal.emit('');
          }
        });
        //}
      }
    }
  }

  validateForm() {
    this.errorMessage = '';
    if (this.locationMoved) {
      if (this.verificationDetails.fgsDatumCodeKey == '') {
        this.errorMessage += 'Horizontal Datum is required\n';
      }
      if (
        this.verificationDetails.latitudeDegreesNbr.toString() == '' ||
        this.verificationDetails.latitudeMinutesNbr.toString() == '' ||
        this.verificationDetails.latitudeSecondsNbr.toString() == '' ||
        this.verificationDetails.latitudeDirectionText == '' ||
        this.verificationDetails.longitudeDegreesNbr.toString() == '' ||
        this.verificationDetails.longitudeMinutesNbr.toString() == '' ||
        this.verificationDetails.longitudeSecondsNbr.toString() == '' ||
        this.verificationDetails.longitudeDirectionText == ''
      ) {
        this.errorMessage += 'Latitude and Longitude is required\r\n';
      }

      if (+this.verificationDetails.latitudeDegreesNbr >= 90) {
        this.errorMessage +=
          'Latitude degrees must be less than or equal to 90';
      }

      if (+this.verificationDetails.latitudeMinutesNbr > 59.999999) {
        this.errorMessage +=
          'Latitude minutes must be less than or equal to 59.999999';
      }

      if (+this.verificationDetails.latitudeSecondsNbr > 59.999999) {
        this.errorMessage +=
          'Latitude seconds must be less than or equal to 59.999999';
      }

      if (+this.verificationDetails.longitudeDegreesNbr >= 180) {
        this.errorMessage +=
          'Longitude degrees must be less than or equal to 180';
      }

      if (+this.verificationDetails.longitudeMinutesNbr > 59.999999) {
        this.errorMessage +=
          'Longitude minutes must be less than or equal to 59.999999';
      }

      if (+this.verificationDetails.longitudeSecondsNbr > 59.999999) {
        this.errorMessage +=
          'Longitude seconds must be less than or equal to 59.999999';
      }
    }
    // if (!this.verificationDetails.locationVerifiedDate) {
    //   this.errorMessage += 'Verified On is required\r\n' + '\n';
    // }

    if (this.verificationDetails.locVerMethodCodeKey == '') {
      this.errorMessage += 'Verification Method is required\r\n';
    }

    if (this.verificationDetails.locAccuracyCodeKey == '') {
      this.errorMessage += 'Confidence Level is required\r\n';
    }

    console.log('this.verificationDetails.locationVerifiedNote: ' + this.verificationDetails.locationVerifiedNote);
    if (this.verificationDetails.locationVerifiedNote == '') {
      this.errorMessage += 'Verification / Location Modification Notes is required\r\n';
    }

    /* validate offshore, country, state, county, 24k quad */
    if (this.verificationDetails.countryCodeKey == '') {
      this.errorMessage += 'Country is required\r\n';
    }

    if (this.verificationDetails.countryCodeKey == 'USA') {
      if (
        !this.verificationDetails.offshoreInd &&
        this.verificationDetails.apiStateCodeKey == ''
      ) {
        this.errorMessage +=
          'State/Territory is required if Country is USA\r\n';
      }

      if (
        this.verificationDetails.apiStateCodeKey == 'FL' &&
        this.verificationDetails.apiCountyCodeKey == ''
      ) {
        this.errorMessage += 'County is required if State/Territory is FL\r\n';
      }
    }
    // if (this.locationMoved) {
    // }
  }

  resetForm() {
    this.btnSaveClick = false;
    this.formSubmitStatus = false;
    //this.locationMoved = true;
    this.locationMoved = false;
    this.verificationDetails = new VerificationDetailsModel();
  }

  validateOnDate(date) {
    this.onInvalidDateMsg = '';
    if (date.value != '' && !date.valid) {
      this.onInvalidDateFlag = true;
    } else {
      this.onInvalidDateFlag = false;
    }
  }

  fetchVerificationRecordDetails() {
    this.CountryConfig = {...this.CountryConfig, disabled: 'true'};

    this.StateConfig = {...this.StateConfig, disabled: 'true'};

    this.County250Config = {...this.County250Config, disabled: 'true'};

    this.Quad24KConfig = {...this.Quad24KConfig, disabled: 'true'};

    this.VerificationMethodConfig = {
      ...this.VerificationMethodConfig,
      disabled: 'true',
    };

    this.AccuracyConfig = {...this.AccuracyConfig, disabled: 'true'};

    this.service
      .getVerificationDetailByVerificationId(
        this.verificationData.verificationId
      )
      .then((response) => {
        this.verificationDetails = new VerificationDetailsModel(response);

        this.service
          .getCounty(this.verificationDetails.apiStateCodeKey)
          .then((res) => {
            this.countyList = res;
          });
        this.fetchQuad24k(this.verificationDetails.apiCountyCodeKey);
      });
  }

  fetchLastVerificationRecordDetails() {
    this.service
      .getLastVerificationByIndexKey(
        this.verificationData.verifiedBhIndexKey
      )
      .then((response) => {
        this.verificationDetails.locVerMethodCodeKey = response
          ? response.locVerMethodCode.locVerMethodKey
            ? response.locVerMethodCode.locVerMethodKey : '' : '';
        this.verificationDetails.locAccuracyCodeKey = response
          ? response.locAccuracyCode.locAccuracyKey
            ? response.locAccuracyCode.locAccuracyKey : '' : '';
        this.verificationDetails.locationVerifiedNote = response ? response.locationVerifiedNote ? response.locationVerifiedNote : '' : '';
      });
  }

  validateLocation() {
    const {
      offshoreInd,
      countryCodeKey,
      apiStateCodeKey,
    } = this.verificationDetails;

    /* if offshoreInd is true, disable and clear state, county, and quad fields. */
    /* if offshoreInd is false and country is not USA, disable and clear state, county, and quad fields */
    if (
      offshoreInd ||
      (!offshoreInd && (countryCodeKey != 'USA' && countryCodeKey != ''))
    ) {
      this.StateConfig = {
        controller: 'apiStateCode',
        method: 'getIdName',
        controlLabel: ' State/Territory',
        optionalParameterFlag: true,
        isRequired: false,
        disabled: '',
      };
      this.apiCountyCodeKeyStatue = true;
      /*this.County250Config = {
        controller: 'apiCountyCode',
        method: 'getIdNameByApiStateKey',
        controlLabel: 'County / 250K Quad',
        optionalParameterFlag: true,
        isRequired: false,
        disabled: 'true',
      };*/

      //   this.Quad24KConfig = {
      //    controller: 'quadrangleMapCode',
      //    method: 'getIdNameByApiCountKeyWithIndicator',
      //    optionalParameterFlag: true,
      //    controlLabel: '24K Quad',
      //    disabled: 'true',
      //  };
      if (this.verificationDetails.quadrangleMapCodeKey != '') {
        this.Quad24KConfig = {
          controller: 'quadrangleMapCode',
          method: 'getIdNameByApiCountKeyWithIndicator',
          optionalParameterFlag: true,
          controlLabel: '24K Quad',
          disabled: '',
        };
      } else {
        this.Quad24KConfig = {
          controller: 'quadrangleMapCode',
          method: 'getIdNameByApiCountKey',
          optionalParameterFlag: true,
          controlLabel: '24K Quad',
          disabled: '',
        };
      }

      /*this.verificationDetails.apiStateCodeKey = '';
      this.verificationDetails.apiCountyCodeKey = '';
      this.verificationDetails.quadrangleMapCodeKey = '';*/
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
      this.apiCountyCodeKeyStatue = false;
      /*if (apiStateCodeKey == 'FL') {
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
      }*/

      if (this.verificationDetails.quadrangleMapCodeKey != '') {
        this.Quad24KConfig = {
          controller: 'quadrangleMapCode',
          method: 'getIdNameByApiCountKeyWithIndicator',
          optionalParameterFlag: true,
          controlLabel: '24K Quad',
          disabled: '',
        };
      } else {
        this.Quad24KConfig = {
          controller: 'quadrangleMapCode',
          method: 'getIdNameByApiCountKey',
          optionalParameterFlag: true,
          controlLabel: '24K Quad',
          disabled: '',
        };
      }
    }
  }

  // changeCountry(data) {
  //   if (this.verificationDetails.offshoreInd != true && data == 'USA') {
  //     this.County250Config = {
  //       controller: 'apiCountyCode',
  //       method: 'getIdNameByApiStateKey',
  //       controlLabel: 'County / 250K Quad',
  //       optionalParameterFlag: true,
  //       isRequired: false,
  //     };
  //     this.StateConfig = {
  //       controller: 'apiStateCode',
  //       method: 'getIdName',
  //       controlLabel: ' State/Territory',
  //       optionalParameterFlag: false,
  //       isRequired: true,
  //     };
  //     this.Quad24KConfig = {
  //       controller: 'quadrangleMapCode',
  //       method: 'getIdNameByApiCountKey',
  //       optionalParameterFlag: true,
  //       controlLabel: '24K Quad',
  //     };
  //   } else {
  //     this.County250Config = {
  //       controller: 'apiCountyCode',
  //       method: 'getIdNameByApiStateKey',
  //       controlLabel: 'County / 250K Quad',
  //       optionalParameterFlag: true,
  //       isRequired: false,
  //     };
  //     this.StateConfig = {
  //       controller: 'apiStateCode',
  //       method: 'getIdName',
  //       controlLabel: ' State/Territory',
  //       optionalParameterFlag: false,
  //       isRequired: false,
  //     };
  //     this.Quad24KConfig = {
  //       controller: 'quadrangleMapCode',
  //       method: 'getIdNameByApiCountKey',
  //       optionalParameterFlag: true,
  //       controlLabel: '24K Quad',
  //     };
  //   }
  //   if (data != 'USA') {
  //     this.StateConfig.disabled = 'true';
  //     this.isCountyDisabled = true;
  //     this.Quad24KConfig.disabled = 'true';
  //     this.verificationDetails.apiStateCodeKey = '';
  //     this.verificationDetails.apiCountyCodeKey = '';
  //     this.verificationDetails.quadrangleMapCodeKey = '';
  //     this.verificationDetails.offshoreInd = true;
  //   } else {
  //     this.isCountyDisabled = false;
  //     this.verificationDetails.offshoreInd = false;
  //   }
  // }
  resetQuad(event) {
    this.verificationDetails.apiCountyCodeKey = '-1';
  }

  fetchCounty(data) {
    if (data != '' && data != '0') {
      if (
        this.verificationDetails.offshoreInd != true &&
        data == 'FL' &&
        this.verificationDetails.countryCodeKey == 'USA'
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
      if (this.verificationDetails.apiCountyCodeKey == '-1') {
        this.verificationDetails.quadrangleMapCodeKey = '';
      }
      this.service
        .getCounty(this.verificationDetails.apiStateCodeKey)
        .then((res) => {
          this.countyList = res;
          this.fetchQuad24k(this.verificationDetails.apiCountyCodeKey);
        });
    }
  }

  // fetchQuadrangles(apiCountyCodeKey){
  //   this.service.getQuadrangle(apiCountyCodeKey).then(res=>{

  //   })
  // }
  QuadReconfig(event) {
    this.Quad24KConfig['method'] = 'getIdNameByApiCountKey';
    this.fetchQuad24k(event);
  }

  fetchQuad24k(data) {
    // if (!data && (data = this.verificationDetails.apiCountyCodeKey)) return;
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

  // validateLocation(isOffshore) {
  //   if (isOffshore) {
  //     this.County250Config = {
  //       controller: 'apiCountyCode',
  //       method: 'getIdNameByApiStateKey',
  //       controlLabel: 'County / 250K Quad',
  //       optionalParameterFlag: true,
  //       isRequired: false,
  //     };
  //     this.StateConfig = {
  //       controller: 'apiStateCode',
  //       method: 'getIdName',
  //       controlLabel: ' State/Territory',
  //       optionalParameterFlag: false,
  //       isRequired: false,
  //     };
  //     this.Quad24KConfig = {
  //       controller: 'quadrangleMapCode',
  //       method: 'getIdNameByApiCountKey',
  //       optionalParameterFlag: true,
  //       controlLabel: '24K Quad',
  //     };

  //     if (this.verificationDetails.countryCodeKey == 'USA') {
  //       this.verificationDetails.countryCodeKey = '';
  //     }
  //   } else {
  //     if (this.verificationDetails.countryCodeKey != 'USA') {
  //       this.verificationDetails.countryCodeKey = '';
  //     }

  //     var isStateRequired = false;
  //     var iscountyRequired = false;
  //     if (
  //       this.verificationDetails.offshoreInd != true &&
  //       this.verificationDetails.countryCodeKey == 'USA'
  //     ) {
  //       isStateRequired = true;
  //     }
  //     if (
  //       this.verificationDetails.offshoreInd != true &&
  //       this.verificationDetails.countryCodeKey == 'USA' &&
  //       this.verificationDetails.apiStateCodeKey == 'FL'
  //     ) {
  //       //this.verificationDetails.apiCountyCodeKey = '';
  //       iscountyRequired = true;
  //     }
  //     this.StateConfig = {
  //       controller: 'apiStateCode',
  //       method: 'getIdName',
  //       controlLabel: ' State/Territory',
  //       optionalParameterFlag: false,
  //       isRequired: isStateRequired,
  //     };
  //     this.County250Config = {
  //       controller: 'apiCountyCode',
  //       method: 'getIdNameByApiStateKey',
  //       controlLabel: 'County / 250K Quad',
  //       optionalParameterFlag: !iscountyRequired,
  //       isRequired: iscountyRequired,
  //     };
  //     this.Quad24KConfig = {
  //       controller: 'quadrangleMapCode',
  //       method: 'getIdNameByApiCountKey',
  //       optionalParameterFlag: true,
  //       controlLabel: '24K Quad',
  //     };
  //   }
  //   // if (this.verificationDetails.countryCode != 'USA') {
  //   if (this.verificationDetails.countryCodeKey != 'USA') {
  //     this.StateConfig.disabled = 'true';
  //     this.isCountyDisabled = true;
  //     this.Quad24KConfig.disabled = 'true';
  //     this.verificationDetails.apiStateCodeKey = '';
  //     this.verificationDetails.apiCountyCodeKey = '';
  //     this.verificationDetails.quadrangleMapCodeKey = '';
  //   } else {
  //     this.isCountyDisabled = false;
  //   }
  // }

  markFieldRequired() {
    if (this.locationMoved) {
      /*this.VerificationMethodConfig = {
        controller: 'locVerMethodCode',
        method: 'getIdName',
        controlLabel: 'Verification Method',
        isRequired: true,
      };*/
      /*this.AccuracyConfig = {
        controller: 'LocAccuracyCode',
        method: 'getIdName',
        controlLabel: 'Confidence Level',
        isRequired: true,
      };*/
    } else {
      /*this.VerificationMethodConfig = {
        controller: 'locVerMethodCode',
        method: 'getIdName',
        controlLabel: 'Verification Method',
        isRequired: false,
      };*/
      /*this.AccuracyConfig = {
        controller: 'LocAccuracyCode',
        method: 'getIdName',
        controlLabel: 'Confidence Level',
        isRequired: false,
      };*/
    }
  }
}
