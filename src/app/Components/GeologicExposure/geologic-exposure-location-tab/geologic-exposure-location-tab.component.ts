import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { Constants } from '@constant/app.constants';
import { GeologicExposureService } from '@components/GeologicExposure/geologic-exposure.service';
import { Util } from '@util/app.util';
import { Router, ActivatedRoute, ActivationStart } from '@angular/router';
import { GeologicExposureLocationTabModel } from '@components/GeologicExposure/geologic-exposure-location-tab/geologic-exposure-location-tab-model';
import { Alert } from 'selenium-webdriver';
import { Location } from '@angular/common';

@Component({
    selector: 'app-geologic-exposure-location-tab',
    templateUrl: './geologic-exposure-location-tab.component.html',
    standalone: false
})
export class GeologicExposureLocationTabComponent implements OnInit {
  @Input() geologicExposureData: any;
  public decimalDegreeLat: any;
  public decimalDegreeLong: any;
  public appConstant = new Constants();
  public countyDisable: boolean = true;
  public stateConfig = {
    ...this.appConstant.StateConfig,
    disabled: true,
    isRequired: false,
  };
  public CountryConfig = {
    ...this.appConstant.CountryConfig,
    disabled: true,
    isRequired: false,
  };
  horDatumConfig = this.appConstant.HorDatumConfig;
  horizontalMethodConfig = this.appConstant.HorizontalMethodConfig;
  public County250Config = {
    ...this.appConstant.County250ConfigByStateKey,
    disabled: true,
  };
  public Quad24KConfig = {
    ...this.appConstant.Quad24KIndicatorConfig,
    disabled: true,
  };
  public formSubmitStatus = false;
  public todayDate = new Date();
  public isCountyDisabled: boolean = false;
  public is24kQuadDisabled: boolean = false;
  geologicExposIndexKey;
  public DatePickerOptions: any = this.appConstant.GobalDatePickerConfig;
  @Output() messageEvent = new EventEmitter();

  countyList;
  quadsList;
  countyIsRequired = false;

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
    public service: GeologicExposureService,
    public activatedRoute: ActivatedRoute,
    public location: Location
  ) {}

  ngOnInit() {
    this.activatedRoute.params.subscribe((param) => {
      this.geologicExposIndexKey = param.id;
    });
    this.DatePickerOptions.disableSince = {
      year: this.todayDate.getFullYear(),
      month: this.todayDate.getMonth() + 1,
      day: this.todayDate.getDate() + 1,
    };

    //this.horDatumConfig.isRequired = true;
    this.horizontalMethodConfig.isRequired = false;

    this.County250Config.optionalParameterFlag = false;
    this.County250Config = Object.assign({}, this.County250Config, {
      optionalParameter: {
        apiStateKey: 0,
      },
    });
    this.validateQuarters();
    this.initializeDisables();

    this.service.getQuarterDropdownOptions().then((res: any[]) => {
      this.quarterDropdownOptions = res;
      if (
        this.service.geologicExposureData &&
        this.service.geologicExposureData.locationTab
      ) {
        const { locationTab } = this.service.geologicExposureData;
        this.setCardinalDirectionAndOilGasCodeText(
          locationTab.quart1,
          'quart1'
        );
        this.setCardinalDirectionAndOilGasCodeText(
          locationTab.quart2,
          'quart2'
        );
        this.setCardinalDirectionAndOilGasCodeText(
          locationTab.quart3,
          'quart3'
        );
        this.setCardinalDirectionAndOilGasCodeText(
          locationTab.quart4,
          'quart4'
        );
      }
    });
    //this.geologicExposureData.locationTab.apiStateCodeKey = localStorage.getItem('StateCodeKey');
    //this.geologicExposureData.locationTab.apiCountyKey = localStorage.getItem('CountyKey');
    //this.geologicExposureData.locationTab.quadrangleMapKey = localStorage.getItem('QuadrangleMapKey');
    this.fetchCounty(
      this.service.geologicExposureData.locationTab.apiStateCodeKey
    );
  }
  initializeDisables() {
    if (this.geologicExposIndexKey && this.geologicExposIndexKey > 0) {
      this.CountryConfig.disabled = true;
      this.stateConfig.disabled = true;
      this.County250Config.disabled = true;
      this.Quad24KConfig.disabled = true;
      this.countyDisable = true;
    } else {
      this.CountryConfig.disabled = false;
      this.stateConfig.disabled = false;
      this.County250Config.disabled = false;
      this.Quad24KConfig.disabled = false;
      this.countyDisable = false;
    }
  }
  resetData() {
    this.formSubmitStatus = false;
    this.geologicExposureData.locationTab = new GeologicExposureLocationTabModel();
  }
  disableLocationFields() {
    return this.geologicExposIndexKey && this.geologicExposIndexKey > 0;
  }
  fetchCounty(data) {
    this.service.geologicExposureData.locationTab.quadrangleMapKey = '';
    if (data != '' && data != '0' && data != null) {
      this.service.geologicExposureData.locationTab.apiCountyKey = '-1';

      if (
        data == 'FL' &&
        this.service.geologicExposureData.locationTab.countryKey == 'USA'
      ) {
        this.countyIsRequired = true;
      } else {
        this.countyIsRequired = false;
      }
      this.service.getCounty(data).then((res) => {
        this.countyList = res;
      });
    }
  }

  fetchQuad24k(data) {
    if (this.service.geologicExposureData) {
      if (this.service.geologicExposureData.geologicExposIndexKey != '') {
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

  // fetchQuad24k(data) {
  //   if (Util.getStatusOfUndefined(data)) {
  //     if (data != '' && data != '0' && data != null) {
  //       this.service.getQuads(data).then((res) => {
  //         this.quadsList = res;
  //       });
  //     }
  //   }
  // }

  ngOnChanges(change) {
    if (
      change.geologicExposureData.currentValue.locationTab &&
      change.geologicExposureData.currentValue.locationTab.apiStateCodeKey
    ) {
      if (
        change.geologicExposureData.currentValue.locationTab.apiStateCodeKey ==
        'FL'
      ) {
        this.countyIsRequired = true;
      }
      this.service
        .getCounty(
          change.geologicExposureData.currentValue.locationTab.apiStateCodeKey
        )
        .then((res) => {
          this.countyList = res;
        });
    }

    if (
      change.geologicExposureData.currentValue.locationTab &&
      change.geologicExposureData.currentValue.locationTab.apiCountyKey
    ) {
      this.fetchQuad24k(
        change.geologicExposureData.currentValue.locationTab.apiCountyKey
      );
      // .then((res) => {
      //   this.quadsList = res;
      // });
    }

    if (
      this.service.geologicExposureData &&
      this.service.geologicExposureData.locationTab
    ) {
      this.validateQuarters();
      const { locationTab } = this.service.geologicExposureData;
      if (!this.quarterDropdownOptions.length) {
        this.service.getQuarterDropdownOptions().then((res: any[]) => {
          this.quarterDropdownOptions = res;
          this.setCardinalDirectionAndOilGasCodeText(
            locationTab.quart1,
            'quart1'
          );
          this.setCardinalDirectionAndOilGasCodeText(
            locationTab.quart2,
            'quart2'
          );
          this.setCardinalDirectionAndOilGasCodeText(
            locationTab.quart3,
            'quart3'
          );
          this.setCardinalDirectionAndOilGasCodeText(
            locationTab.quart4,
            'quart4'
          );
        });
      } else {
        this.setCardinalDirectionAndOilGasCodeText(
          locationTab.quart1,
          'quart1'
        );
        this.setCardinalDirectionAndOilGasCodeText(
          locationTab.quart2,
          'quart2'
        );
        this.setCardinalDirectionAndOilGasCodeText(
          locationTab.quart3,
          'quart3'
        );
        this.setCardinalDirectionAndOilGasCodeText(
          locationTab.quart4,
          'quart4'
        );
      }
    }

    if (
      this.service.geologicExposureData &&
      this.service.geologicExposureData.locationTab.quarterCode
    ) {
      const objData = this.service.geologicExposureData.locationTab.quarterCode.split(
        ','
      );
      if (objData && objData.length > 0) {
        this.service.geologicExposureData.locationTab.quart1 = objData[0];
        this.service.geologicExposureData.locationTab.quart2 = objData[1];
        this.service.geologicExposureData.locationTab.quart3 = objData[2];
        this.service.geologicExposureData.locationTab.quart4 = objData[3];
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
    this.changeCountry(
      this.service.geologicExposureData.locationTab.countryKey,
      true
    );
    if (change.geologicExposureData.currentValue.geologicExposIndexKey) {
      this.initializeDisables();
    }
  }

  updateLocationTab() {
    this.formSubmitStatus = true;
    this.service.tabIndex = 2;
    this.messageEvent.emit();
  }

  calculateDecimalDegrees() {
    let decimalDegreee: any = [];
    decimalDegreee = Util.Convert_LatLong(
      +this.service.geologicExposureData.locationTab.latitudeDegreesNbr,
      +this.service.geologicExposureData.locationTab.latitudeMinutesNbr,
      +this.service.geologicExposureData.locationTab.latitudeSecondsNbr,
      this.service.geologicExposureData.locationTab.latitudeDirectionText,
      +this.service.geologicExposureData.locationTab.longitudeDegreesNbr,
      +this.service.geologicExposureData.locationTab.longitudeMinutesNbr,
      +this.service.geologicExposureData.locationTab.longitudeSecondsNbr,
      this.service.geologicExposureData.locationTab.longitudeDirectionText
    );
    this.service.geologicExposureData.locationTab.latitudeDecimalDegreesNbr =
      decimalDegreee[0];
    this.service.geologicExposureData.locationTab.longitudeDecimalDegreesNbr =
      decimalDegreee[1];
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
    if (
      this.service.geologicExposureData &&
      this.service.geologicExposureData.locationTab
    ) {
      const { locationTab } = this.service.geologicExposureData;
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

  changeCountry(data, flag?) {
    if (data == 'USA') {
      this.County250Config = {
        controller: 'apiCountyCode',
        method: 'getIdNameByApiStateKey',
        controlLabel: 'County / 250K Quad',
        optionalParameterFlag: true,
        isRequired: false,
        disabled: false,
      };
      this.stateConfig = {
        controller: 'apiStateCode',
        method: 'getIdName',
        controlLabel: ' State/Territory',
        isRequired: false,
        disabled: true,
      };
      this.Quad24KConfig = {
        controller: 'quadrangleMapCode',
        method: 'getIdNameByApiCountKeyWithIndicator',
        optionalParameterFlag: true,
        controlLabel: '24K Quad',
        disabled: true,
      };
    } else {
      this.County250Config = {
        controller: 'apiCountyCode',
        method: 'getIdNameByApiStateKey',
        controlLabel: 'County / 250K Quad',
        optionalParameterFlag: true,
        isRequired: false,
        disabled: false,
      };
      this.stateConfig = {
        controller: 'apiStateCode',
        method: 'getIdName',
        controlLabel: ' State/Territory',
        isRequired: false,
        disabled: true,
      };
      this.Quad24KConfig = {
        controller: 'quadrangleMapCode',
        method: 'getIdNameByApiCountKeyWithIndicator',
        optionalParameterFlag: true,
        controlLabel: '24K Quad',
        disabled: true,
      };
    }
    if (data != 'USA') {
      this.stateConfig.disabled = true;
      this.County250Config.disabled = true;
      this.Quad24KConfig.disabled = true;
      this.isCountyDisabled = true;
      this.is24kQuadDisabled = true;
      this.countyIsRequired = false;
      this.service.geologicExposureData.locationTab.apiStateCodeKey = '';
      this.service.geologicExposureData.locationTab.apiCountyKey = '-1';
      this.service.geologicExposureData.locationTab.quadrangleMapKey = '-1';
    } else {
      this.isCountyDisabled = false;
      this.is24kQuadDisabled = false;
    }
    if (flag) {
      this.fetchQuad24k(
        this.service.geologicExposureData.locationTab.apiCountyKey
      );
    }
  }
}
