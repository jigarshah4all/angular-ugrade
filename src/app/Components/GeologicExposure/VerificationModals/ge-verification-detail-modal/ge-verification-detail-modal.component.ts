import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { Router, ActivatedRoute, ActivationStart } from '@angular/router';
import { Constants } from '@constant/app.constants';
import { GeologicExposureService } from '@components/GeologicExposure/geologic-exposure.service';
import { GeologicExosureVerificationDetailModal } from '@components/GeologicExposure/VerificationModals/ge-verification-detail-modal/verification-detail-modal';
import { IMyOptions, IMyDateModel } from 'mydatepicker';
import { Util } from '@util/app.util';

@Component({
    selector: 'app-Geverification-detail-modal',
    templateUrl: './ge-verification-detail-modal.component.html',
    standalone: false
})
export class GeVerificationDetailModalComponent implements OnInit {
  public geologicExposIndexKey = '';
  @Input() VerificationId;
  public verificationData: any;
  public appConstant = new Constants();
  public formSubmitStatus: boolean;
  public data: any;
  @Input() verificationDetails: any;
  @Output() valueChange = new EventEmitter();
  CollectionMethodList: any[];
  private today = new Date();
  public showDateFormatError: boolean = false;
  public DatePickerOptions = new Constants().GobalDatePickerConfig;
  @ViewChild('btnClose', { static: false }) btnSampleProcessing: ElementRef;
  @ViewChild('locationVerifiedDate', { static: false }) locationVerifiedDate: any;

  public CountryConfig = {
    ...this.appConstant.CountryConfig,
    disabled: 'true',
  };
  public StateConfig = { ...this.appConstant.StateConfig, disabled: 'true' };
  public County250Config = { ...this.appConstant.County250Config };
  public Quad24KConfig = {
    ...this.appConstant.Quad24KIndicatorConfig,
    disabled: 'true',
  };
  public isCountyDisabled: boolean = false;
  public countyList;

  public VerificationMethodConfig = {
    ...this.appConstant.VerificationMethodConfig,
    isRequired: false,
    disabled: 'true',
  };

  public AccuracyConfig = {
    ...this.appConstant.AccuracyConfig,
    isRequired: false,
    disabled: 'true',
  };

  constructor(
    private service: GeologicExposureService,
    private activatedRoute: ActivatedRoute
  ) {}
  private myDatePickerOptions = {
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
    this.activatedRoute.params.subscribe((param) => {
      this.geologicExposIndexKey = param.id;
    });

    this.verificationData = new GeologicExosureVerificationDetailModal();
    this.verificationData.geologicExposIndexKey = this.geologicExposIndexKey;
    const data = {
      geologicExposureId: Util.getBlankIfIsNull(this.geologicExposIndexKey),
    };
    this.service.getGeologicExposureSummary(data).then((response) => {
      if (response) {
        this.verificationData.exposureNbr = response.exposureNbr;
      }
      this.data = new GeologicExosureVerificationDetailModal();
      this.formSubmitStatus = false;
      this.getCollectionMethodDropdown();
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

  updateVerificationDetails() {
    var flag = false;
    this.formSubmitStatus = true;
    if (this.verificationData.locationVerifiedDate) {
      this.verificationData.locationVerifiedDate = Util.DateFormatFromUI(
        this.verificationData.locationVerifiedDate
      );
    }
    if (
      !this.locationVerifiedDate.inputBoxEl.nativeElement.classList.contains(
        'invaliddate'
      ) &&
      (this.verificationData.locVerMethodCodeKey != '0' ||
        this.verificationData.locAccuracyCodeKey != '0')
    ) {
      this.showDateFormatError = false;
      this.service
        .updateVerificationDetails(
          this.data.getVerificationUpdateData(this.verificationData)
        )
        .then((response) => {
          if (response.error) {
            alert(response.error);
          } else if (response.Status == 'Error') {
          } else if (response.Status == 'Success') {
            alert(response.Message);
            this.btnSampleProcessing.nativeElement.click();
            this.valueChanged();
          }
        });
    } else {
      this.showDateFormatError = true;
    }
  }

  resetData() {
    this.formSubmitStatus = false;
    this.verificationData = new GeologicExosureVerificationDetailModal();
  }

  fetchData() {
    if (typeof this.service.VerificationId != 'undefined') {
      if (this.service.VerificationId > 0) {
        this.service
          .getVerificationTabDetailsEditList(this.service.VerificationId)
          .then((response) => {
            this.verificationData = new GeologicExosureVerificationDetailModal(
              response
            );

            if (this.verificationData.countryCodeKey !== 'USA') {
              this.verificationData.offshoreInd = true;
            }
            if (this.verificationData.countryCodeKey) {
              this.changeCountry(this.verificationData.countryCodeKey);
            }
            if (this.verificationData.apiStateCodeKey) {
              this.fetchCounty(this.verificationData.apiStateCodeKey);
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
            //this.verificationData.locationVerifiedDate = Util.StringToDatePickerMoment(response.locationVerifiedDate);
          });
      }
    }
  }

  ngOnChanges() {}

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
        controlLabel: 'State/Territory',
        optionalParameterFlag: false,
        isRequired: true,
        disabled: 'true',
      };
      this.Quad24KConfig = {
        controller: 'quadrangleMapCode',
        method: 'getIdNameByApiCountKeyWithIndicator',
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
      };
      this.StateConfig = {
        controller: 'apiStateCode',
        method: 'getIdName',
        controlLabel: 'State/Territory',
        optionalParameterFlag: false,
        isRequired: false,
        disabled: 'true',
      };
      this.Quad24KConfig = {
        controller: 'quadrangleMapCode',
        method: 'getIdNameByApiCountKeyWithIndicator',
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
        .getCounty(this.verificationData.apiStateCodeKey)
        .then((res) => {
          this.countyList = res;
        });

      this.fetchQuad24k(this.verificationData.apiCountyCodeKey);
    }
  }

  fetchQuad24k(data) {
    // !data && (data = this.verificationData.apiCountyCodeKey);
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
        method: 'getIdNameByApiCountKeyWithIndicator',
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
      };
      this.Quad24KConfig = {
        controller: 'quadrangleMapCode',
        method: 'getIdNameByApiCountKeyWithIndicator',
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
