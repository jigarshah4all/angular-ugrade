import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { Constants } from '@constant/app.constants';
import { MseriesSampleInformationService } from '@components/MSeriesSampleInformation/mseries-sample-information.service';
import { Util } from '@util/app.util';
import { MseriesSampleInfoLocationTabModel } from '@components/MSeriesSampleInformation/Mseries-sample-info-location-tab/mseries-sample-info-location-tab-model';
import { Alert } from 'selenium-webdriver';
import { Location } from '@angular/common';
import { MseriesSampleInformationModel } from '@components/MSeriesSampleInformation/Model/mseries-sample-information-model';

@Component({
    selector: 'app-mseries-sample-info-location-tab',
    templateUrl: './mseries-sample-info-location-tab.component.html',
    styles: [],
    standalone: false
})
export class MseriesSampleInfoLocationTabComponent implements OnInit {
  @Input() inventoryWellData: MseriesSampleInformationModel;
  @Input() wellInfo: any;
  @Input() loadInViewOrEdit: any;
  public decimalDegreeLat: any;
  public decimalDegreeLong: any;
  public appConstant = new Constants();
  public offshoreDisable: boolean;
  public stateConfig = {
    ...this.appConstant.StateConfig,
    isRequired: false,
  };
  public CountryConfig = {
    ...this.appConstant.CountryConfig,
    isRequired: false,
  };
  horDatumConfig = {
    ...this.appConstant.HorDatumConfig,
  };
  horizontalMethodConfig = {
    ...this.appConstant.HorizontalMethodConfig,
  };
  County250Config;
  Quad24KConfig;

  isDisabled: boolean = false;

  public LatitudeConfig = this.appConstant.LatitudeConfig;
  public LongitudeConfig = this.appConstant.LongitudeConfig;

  public formSubmitStatus = false;
  public todayDate = new Date();
  public isLatLongDisabled = false;

  public DatePickerOptions: any = this.appConstant.GobalDatePickerConfig;
  public quadConfig1 = JSON.parse(JSON.stringify(this.appConstant.QuadConfig));
  public quadConfig2 = JSON.parse(JSON.stringify(this.appConstant.QuadConfig));
  public quadConfig3 = JSON.parse(JSON.stringify(this.appConstant.QuadConfig));
  public quadConfig4 = JSON.parse(JSON.stringify(this.appConstant.QuadConfig));
  public isNewWell;
  @Output() messageEvent = new EventEmitter();

  public quarterDropdownOptions: any[] = [];
  public isQuart2Disabled: boolean = true;
  public isQuart3Disabled: boolean = true;
  public isQuart4Disabled: boolean = true;

  public quart1CardinalDirectionText: string = '';
  public quart2CardinalDirectionText: string = '';
  public quart3CardinalDirectionText: string = '';
  public quart4CardinalDirectionText: string = '';

  public quart1OilGasCodeText: string = '';
  public quart2OilGasCodeText: string = '';
  public quart3OilGasCodeText: string = '';
  public quart4OilGasCodeText: string = '';

  constructor(
    public location: Location,
    public service: MseriesSampleInformationService
  ) {}

  ngOnInit() {
    this.quadConfig1.controlLabel = 'Quarter 1';
    this.quadConfig2.controlLabel = 'Quarter 2';
    this.quadConfig3.controlLabel = 'Quarter 3';
    this.quadConfig4.controlLabel = 'Quarter 4';

    this.DatePickerOptions = {
      disableSince: {
        year: this.todayDate.getFullYear(),
        month: this.todayDate.getMonth() + 1,
        day: this.todayDate.getDate() + 1,
      },
      disableUntil: {
        year: 1799,
        month: 12,
        day: 31,
      },
    };

    this.horDatumConfig.isRequired = true;
    this.horizontalMethodConfig.isRequired = false;

    this.County250Config = {
      ...this.appConstant.County250ConfigByStateKey,
      isRequired: false,
    };
    this.County250Config.optionalParameterFlag = false;
    this.County250Config = Object.assign({}, this.County250Config, {
      optionalParameter: {
        apiStateKey: 0,
      },
    });

    this.Quad24KConfig = {
      ...this.appConstant.Quad24KIndicatorConfig,
    };
    this.Quad24KConfig.optionalParameterFlag = false;
    this.Quad24KConfig = Object.assign({}, this.Quad24KConfig, {
      optionalParameter: {
        apiCountyKey: 0,
      },
    });

    if (window.location.href.includes('stgIndex')) {
      this.CountryConfig.disabled = '';
      this.stateConfig.disabled = '';
      this.County250Config.disabled = false;
      this.isLatLongDisabled = false;
      this.Quad24KConfig.disabled = false;
      this.horDatumConfig.disabled = '';
      this.offshoreDisable = false;
    } else if (window.location.href.includes('vhIndex')) {
      this.offshoreDisable = true;
      this.isDisabled = true;
      this.isLatLongDisabled = true;
      this.LatitudeConfig = { ...this.LatitudeConfig, disabled: 'true' };
      this.LongitudeConfig = { ...this.LongitudeConfig, disabled: 'true' };
      this.horDatumConfig = { ...this.horDatumConfig, disabled: 'true' };
    }
    if (window.location.href.includes('vhIndex')) {
      this.isNewWell = false;
    } else {
      if (window.location.href.indexOf('stgIndex') == -1) {
        this.isNewWell = true;
      } else {
        this.isNewWell = false;
      }
    }
    /* if new record, default country to USA */
    if (this.service.inventoryWellData.stgMsIndexKey == 0) {
      this.service.inventoryWellData.locationTab.countryKey = 'USA';
    }

    this.validateQuarters();

    this.service
      .getQuarterDropdownOptions()
      .then((res: any[]) => (this.quarterDropdownOptions = res));
  }
  resetData() {
    this.formSubmitStatus = false;
    this.inventoryWellData.locationTab = new MseriesSampleInfoLocationTabModel();
  }

  //ngOnChanges(change) {

  //  if (change.inventoryWellData.currentValue && change.inventoryWellData.currentValue.locationTab.stateName) {
  //    this.fetchCounty(change.inventoryWellData.currentValue.locationTab.stateName);
  //  }
  //  if (!change.inventoryWellData.previousValue && change.inventoryWellData.currentValue) {
  //    this.inventoryWellData = JSON.parse(JSON.stringify(this.inventoryWellData));

  //  }
  //}

  ngOnChanges(change) {
    if (
      change.inventoryWellData.currentValue &&
      change.inventoryWellData.currentValue.locationTab.offshoreInd
    ) {
      this.County250Config.isRequired = false;
      this.stateConfig.isRequired = false;
      this.stateConfig.optionalParameterFlag = true;
      this.County250Config.optionalParameterFlag = true;
    }

    if (
      change &&
      change.inventoryWellData &&
      change.inventoryWellData.currentValue &&
      change.inventoryWellData.currentValue.locationTab &&
      change.inventoryWellData.currentValue.locationTab.apiCountyKey
    ) {
      this.fetchQuad24k(
        change.inventoryWellData.currentValue.locationTab.apiCountyKey
      );
    }

    if (
      change &&
      change.inventoryWellData &&
      change.inventoryWellData.currentValue &&
      change.inventoryWellData.currentValue.locationTab &&
      change.inventoryWellData.currentValue.locationTab.apiStateKey
    ) {
      this.fetchCounty(
        change.inventoryWellData.currentValue.locationTab.apiStateKey
      );
    }
    //if (!change.inventoryWellData.previousValue && change.inventoryWellData.currentValue) {
    if (
      this.service.inventoryWellData &&
      this.service.inventoryWellData.locationTab.quarterCodes
    ) {
      const objData = this.service.inventoryWellData.locationTab.quarterCodes.split(
        ','
      );
      if (objData && objData.length > 0) {
        this.service.inventoryWellData.locationTab.quart1 = objData[0];
        this.service.inventoryWellData.locationTab.quart2 = objData[1];
        this.service.inventoryWellData.locationTab.quart3 = objData[2];
        this.service.inventoryWellData.locationTab.quart4 = objData[3];
        this.validateQuarters();
        if (!this.quarterDropdownOptions.length) {
          this.service.getQuarterDropdownOptions().then((res: any[]) => {
            this.quarterDropdownOptions = res;
            this.setCardinalDirectionAndOilGasCodeText(objData[0], 'quart1');
            this.setCardinalDirectionAndOilGasCodeText(objData[1], 'quart2');
            this.setCardinalDirectionAndOilGasCodeText(objData[2], 'quart3');
            this.setCardinalDirectionAndOilGasCodeText(objData[3], 'quart4');
          });
        } else {
          this.setCardinalDirectionAndOilGasCodeText(objData[0], 'quart1');
          this.setCardinalDirectionAndOilGasCodeText(objData[1], 'quart2');
          this.setCardinalDirectionAndOilGasCodeText(objData[2], 'quart3');
          this.setCardinalDirectionAndOilGasCodeText(objData[3], 'quart4');
        }
      }
    }

    if (
      change.inventoryWellData.currentValue &&
      change.inventoryWellData.currentValue.locationTab
    ) {
      this.validateLocation(true);
    }
    //}
  }

  setCardinalDirectionAndOilGasCodeText(event, fieldName) {
    const entry = this.quarterDropdownOptions.find(
      (entry) => entry.id == event
    );

    let cardinalAccessor: string, oilGasCodeAccessor: string;

    switch (fieldName) {
      case 'quart1':
        cardinalAccessor = 'quart1CardinalDirectionText';
        oilGasCodeAccessor = 'quart1OilGasCodeText';
        break;
      case 'quart2':
        cardinalAccessor = 'quart2CardinalDirectionText';
        oilGasCodeAccessor = 'quart2OilGasCodeText';
        break;
      case 'quart3':
        cardinalAccessor = 'quart3CardinalDirectionText';
        oilGasCodeAccessor = 'quart3OilGasCodeText';
        break;
      case 'quart4':
        cardinalAccessor = 'quart4CardinalDirectionText';
        oilGasCodeAccessor = 'quart4OilGasCodeText';
        break;
    }

    this[cardinalAccessor] = entry ? entry.cardinalDirectionText || '' : '';
    this[oilGasCodeAccessor] = entry ? entry.oilGasCodeText || '' : '';
  }

  /**
   * If quarter 1 is empty, quarter 2, quarter 3, and quarter 4 are empty and disabled.
   * If quarter 2 is empty, quarter 3 and 4 are empty and disabled, etc.
   * @params shouldFetch - An optional paramter. Passing true causes dropdown
   * component to fetch its dataList options via API.
   * @returns undefined
   */
  validateQuarters() {
    if (this.inventoryWellData && this.inventoryWellData.locationTab) {
      const { locationTab } = this.inventoryWellData;
      const isEmpty = (param) =>
        param === '' || param === null || param === undefined;

      if (isEmpty(locationTab.quart1)) {
        locationTab.quart2 = '';
        this.setCardinalDirectionAndOilGasCodeText(
          locationTab.quart2,
          'quart2'
        );
        this.isQuart2Disabled = true;
      } else {
        this.isQuart2Disabled = false;
      }

      if (isEmpty(locationTab.quart2)) {
        locationTab.quart3 = '';
        this.setCardinalDirectionAndOilGasCodeText(
          locationTab.quart3,
          'quart3'
        );
        this.isQuart3Disabled = true;
      } else {
        this.isQuart3Disabled = false;
      }

      if (isEmpty(locationTab.quart3)) {
        locationTab.quart4 = '';
        this.setCardinalDirectionAndOilGasCodeText(
          locationTab.quart4,
          'quart4'
        );
        this.isQuart4Disabled = true;
      } else {
        this.isQuart4Disabled = false;
      }
    }
  }

  updateLocationTab() {
    this.service.tabIndex = 2;
    this.service.inventoryWellData.locationTab.validateLocation = false;
    this.formSubmitStatus = true;
    this.messageEvent.emit();
  }

  calculateDecimalDegrees() {
    let decimalDegreee: any = [];
    decimalDegreee = Util.Convert_LatLong(
      +this.service.inventoryWellData.locationTab.latitudeDegreesNbr,
      +this.service.inventoryWellData.locationTab.latitudeMinutesNbr,
      +this.service.inventoryWellData.locationTab.latitudeSecondsNbr,
      this.service.inventoryWellData.locationTab.latitudeDirectionText,
      +this.service.inventoryWellData.locationTab.longitudeDegreesNbr,
      +this.service.inventoryWellData.locationTab.longitudeMinutesNbr,
      +this.service.inventoryWellData.locationTab.longitudeSecondsNbr,
      this.service.inventoryWellData.locationTab.longitudeDirectionText
    );
    this.service.inventoryWellData.locationTab.latitudeDecimalDegreesNbr =
      decimalDegreee[0];
    this.service.inventoryWellData.locationTab.longitudeDecimalDegreesNbr =
      decimalDegreee[1];
   if (this.service.inventoryWellData.locationTab.longitudeDirectionText === 'W') {
      var lon = Math.abs(decimalDegreee[1]) * -1;
    } else {
      var lon = Math.abs(decimalDegreee[1]);
    }
    if (this.service.inventoryWellData.locationTab.latitudeDirectionText === 'S') {
      var lat = Math.abs(decimalDegreee[0]) * -1;
    } else {
      var lat = Math.abs(decimalDegreee[0]);
    }
    this.service.inventoryWellData.locationTab.latitudeDecimalDegreesNbr = lat;
    this.service.inventoryWellData.locationTab.longitudeDecimalDegreesNbr = lon;

  }

  fetchCounty(data) {
    if (data != '' && data != '0' && data != null) {
      // if (
      //   this.service.inventoryWellData.locationTab.offshoreInd != true &&
      //   data == 'FL' &&
      //   this.service.inventoryWellData.locationTab.countryKey == 'USA'
      // ) {
      //   this.service.inventoryWellData.locationTab.apiCountyKey = '';
      //   this.County250Config.isRequired = false;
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
      this.fetchQuad24k(
        this.service.inventoryWellData.locationTab.apiCountyKey
      );
    }
  }

  fetchQuad24k(data) {
    if (this.service.inventoryWellData) {
      if (
        this.service.inventoryWellData.stgMsIndexKey != 0 ||
        this.service.inventoryWellData.verifiedMsIndexKey != 0
      ) {
        this.Quad24KConfig['method'] = 'getIdNameByApiCountKeyWithIndicator';
      } else {
        this.Quad24KConfig['method'] = 'getIdNameByApiCountKey';
      }
    }
    if (Util.getStatusOfUndefined(data)) {
      if (data != '' && data != '0' && data != null) {
        this.Quad24KConfig.optionalParameterFlag = false;
        this.Quad24KConfig = Object.assign({}, this.Quad24KConfig, {
          optionalParameter: {
            apiCountyKey: data,
          },
        });
      }
    }
  }

  validateLocation(fetchCountyQuadFlag?) {
    const {
      offshoreInd,
      countryKey,
      apiStateKey,
      apiCountyKey,
    } = this.service.inventoryWellData.locationTab;

    if (this.isDisabled) {
      this.CountryConfig = { ...this.CountryConfig, disabled: 'true' };
    }

    /* if offshoreInd is true, disable and clear state, county, and quad fields. */
    /* if offshoreInd is false and country is not USA, disable and clear state, county, and quad fields */
    if (
      offshoreInd ||
      (!offshoreInd && (countryKey != 'USA' && countryKey != ''))
    ) {
      this.stateConfig = {
        controller: 'apiStateCode',
        method: 'getIdName',
        controlLabel: ' State/Territory',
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
      this.Quad24KConfig = {
        controller: 'quadrangleMapCode',
        method: 'getIdNameByApiCountKey',
        optionalParameterFlag: true,
        controlLabel: 'USGS 24K Quad',
        disabled: 'true',
      };

      this.service.inventoryWellData.locationTab.apiStateKey = '';
      this.service.inventoryWellData.locationTab.apiCountyKey = '';
      this.service.inventoryWellData.locationTab.quadrangleMapCodeKey = '';
    } else if (!offshoreInd && (countryKey == 'USA' || countryKey == '')) {
      /* if offshoreInd is false and selected country is USA, state is required and state, county, and quad fields are enabled.*/

      this.stateConfig = {
        controller: 'apiStateCode',
        method: 'getIdName',
        controlLabel: ' State/Territory',
        optionalParameterFlag: false,
        isRequired: true,
        disabled: this.isDisabled ? 'true' : '',
      };

      /* If the selected state is FL, county is required. Otherwise it is not. */
      if (apiStateKey == 'FL') {
        this.County250Config = {
          controller: 'apiCountyCode',
          method: 'getIdNameByApiStateKey',
          controlLabel: 'County / 250K Quad',
          optionalParameterFlag: true,
          isRequired: true,
          disabled: this.isDisabled ? 'true' : '',
        };
      } else {
        this.County250Config = {
          controller: 'apiCountyCode',
          method: 'getIdNameByApiStateKey',
          controlLabel: 'County / 250K Quad',
          optionalParameterFlag: true,
          isRequired: false,
          disabled: this.isDisabled ? 'true' : '',
        };
      }

      this.Quad24KConfig = {
        controller: 'quadrangleMapCode',
        method: 'getIdNameByApiCountKey',
        optionalParameterFlag: true,
        controlLabel: 'USGS 24K Quad',
        disabled: this.isDisabled ? 'true' : '',
      };
    }

    if (fetchCountyQuadFlag) {
      this.Quad24KConfig['method'] = 'getIdNameByApiCountKeyWithIndicator';
      this.fetchCounty(apiStateKey);
      this.fetchQuad24k(apiCountyKey);
    }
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
