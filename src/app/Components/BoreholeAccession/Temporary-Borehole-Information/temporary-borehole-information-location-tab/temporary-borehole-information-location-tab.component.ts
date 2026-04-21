import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { TemporaryBoreholeInformationModel } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information.model';
import { Constants } from '@constant/app.constants';
import { TemporaryBoreholeInformationService } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information.service';
import { Util } from '@util/app.util';
import { Location } from '@angular/common';
import { TemporaryBoreholeInformationLocationTabModel } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information-location-tab/temporary-borehole-information-location-tab.model';
import { TemporaryBoreholeInformationGeneralTabComponent } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information-general-tab/temporary-borehole-information-general-tab.component';

@Component({
    selector: 'app-temporary-borehole-information-location-tab',
    templateUrl: './temporary-borehole-information-location-tab.component.html',
    standalone: false
})
export class TemporaryBoreholeInformationLocationTabComponent
  implements OnInit {
  //@Input() inventoryWellData: TemporaryBoreholeInformationModel;
  @Input() wellInfo: any;
  @Input() loadInViewOrEdit: any;
  @Output() messageEvent = new EventEmitter();
  @Input() data: TemporaryBoreholeInformationModel;
  //public data: TemporaryBoreholeInformationModel;
  public appConstant = new Constants();
  public stateConfig = { ...this.appConstant.StateConfig };
  public CountryConfig = { ...this.appConstant.CountryConfig };
  County250Config;
  Quad24KConfig;
  public HorizontalMethodConfig = this.appConstant.HorizontalMethodConfig;
  public selectedusgs250kSheetName = '';
  public selectedQuadrangle2 = '';
  isFromSampOrDocPage = false;

  public formSubmitStatus = false;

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
    public service: TemporaryBoreholeInformationService
  ) {}

  ngOnInit() {
    this.service.inventoryWellData.locationTab = new TemporaryBoreholeInformationLocationTabModel();
    //this.data = new TemporaryBoreholeInformationModel();

    this.stateConfig = { ...this.appConstant.StateConfig };
    //this.stateConfig.isRequired = true;

    this.County250Config = { ...this.appConstant.County250ConfigByStateKey };
    //this.County250Config.optionalParameterFlag = false;
    this.County250Config.isRequired = false;
    this.County250Config = Object.assign({}, this.County250Config, {
      optionalParameter: {
        apiStateKey: 0,
      },
    });

    this.Quad24KConfig = { ...this.appConstant.Quad24KIndicatorConfig };
    this.Quad24KConfig.optionalParameterFlag = false;
    this.Quad24KConfig = Object.assign({}, this.Quad24KConfig, {
      optionalParameter: {
        apiCountyKey: 0,
      },
    });

    if (
      this.wellInfo.screenName == 'sampleProcessing' ||
      this.wellInfo.screenName == 'documentProcessing'
    ) {
      this.isFromSampOrDocPage = true;
      this.HorizontalMethodConfig.isRequired = false;
    }

    /* if new record, default country to USA */
    if (this.service.inventoryWellData.stgBhQueueKey == 0) {
      this.service.inventoryWellData.locationTab.countryCodeKey = 'USA';
    }

    this.validateQuarters();

    this.service
      .getQuarterDropdownOptions()
      .then((res: any[]) => (this.quarterDropdownOptions = res));
  }

  ngOnChanges(change) {
    if (
      change.data &&
      change.data.currentValue &&
      change.data.currentValue.locationTab &&
      change.data.currentValue.locationTab.apiStateCodeKey &&
      change.data.currentValue.locationTab.apiCountyCodeKey
    ) {
      this.fetchQuad24k(change.data.currentValue.locationTab.apiCountyCodeKey);
      this.fetchCounty(change.data.currentValue.locationTab.apiStateCodeKey);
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

    if (change.data.currentValue.locationTab) {
      this.validateLocation(true);
    }
    //}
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
      this.service.inventoryWellData &&
      this.service.inventoryWellData.locationTab
    ) {
      const { locationTab } = this.service.inventoryWellData;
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

  fetchCounty(data) {
    if (data != '' && data != '0') {
      if (
        // this.service.inventoryWellData.locationTab.offshoreInd != true &&
        data == 'FL' &&
        this.service.inventoryWellData.locationTab.countryCodeKey == 'USA'
      ) {
        this.County250Config.isRequired = true;
        this.County250Config.optionalParameterFlag = false;
      } else {
        this.County250Config.isRequired = false;
        this.County250Config.optionalParameterFlag = true;
      }
      this.County250Config.optionalParameterFlag = false;
      this.County250Config = Object.assign({}, this.County250Config, {
        optionalParameter: {
          apiStateKey: data,
        },
      });
      this.fetchQuad24k(
        this.service.inventoryWellData.locationTab.apiCountyCodeKey
      );
    }
  }

  fetchCounty2(data) {
    if (data != '' && data != '0') {
      this.County250Config.optionalParameterFlag = false;
      this.County250Config = Object.assign({}, this.County250Config, {
        optionalParameter: {
          apiStateKey: data,
        },
      });
      this.fetchQuad24k(
        this.service.inventoryWellData.locationTab.apiCountyCodeKey
      );
    }
  }

  fetchQuad24k(data) {
    if (this.service.inventoryWellData) {
      if (
        this.service.inventoryWellData.stgBhIndexKey != 0 ||
        this.service.inventoryWellData.stgBhQueueKey != 0
      ) {
        this.Quad24KConfig['method'] = 'getIdNameByApiCountKeyWithIndicator';
      } else {
        this.Quad24KConfig['method'] = 'getIdNameByApiCountKey';
      }
    }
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

  updateLocationTab() {
    this.formSubmitStatus = true;
    this.service.tabIndex = 2;
    this.messageEvent.emit();
  }

  copyToArchiveData() {
    // let data = this.archiveDetails.getDataForSave();
    // if (this.archiveDetails.bhAltLocationKey) {
    // 	data.bhAltLocationKey = this.archiveDetails.bhAltLocationKey;
    // 	data.modifyUserName = localStorage.getItem("userID");
    // }
    // else {
    // 	data.createUserName = 'ksls1'//localStorage.getItem("userID");
    // }
    // this.service.saveArchiveDetail(data).then(response => {
    // 	if (response.error) {
    // 		this.toastrService.error(response.error.message, "Borehole Archive Well Information");
    // 	}
    // 	else if (response.Status == 'Error') {
    // 		this.toastrService.error(response.Value, "Borehole Archive Well Information");
    // 	}
    // 	else if (response.Status == 'Success') {
    // 		this.toastrService.success(response.Value, "Borehole Archive Well Information");
    // 		this.refreshSignal.emit();
    // 		this.closeModal.nativeElement.click();
    // 	}
    //});
  }

  validateLocation(fetchQuadAndCounty?) {
    const {
      offshoreInd,
      countryCodeKey,
      apiStateCodeKey,
      apiCountyCodeKey,
    } = this.service.inventoryWellData.locationTab;

    /* if offshoreInd is true, disable and clear state, county, and quad fields. */
    /* if offshoreInd is false and country is not USA, disable and clear state, county, and quad fields */
    if (
      offshoreInd ||
      (!offshoreInd && (countryCodeKey != 'USA' && countryCodeKey != ''))
    ) {
      this.stateConfig = {
        controller: 'apiStateCode',
        method: 'getIdName',
        controlLabel: ' State/Territory',
        optionalParameterFlag: true,
        isRequired: false,
        disabled: '',
      };
      this.County250Config = {
        controller: 'apiCountyCode',
        method: 'getIdNameByApiStateKey',
        controlLabel: 'County / 250K Quad',
        optionalParameterFlag: true,
        isRequired: false,
        disabled: '',
      };
      this.Quad24KConfig = {
        controller: 'quadrangleMapCode',
        method: 'getIdNameByApiCountKeyWithIndicator',
        optionalParameterFlag: true,
        controlLabel: '24K Quad',
        disabled: '',
      };

      /*this.service.inventoryWellData.locationTab.apiStateCodeKey = '';
      this.service.inventoryWellData.locationTab.apiCountyCodeKey = '';
      this.service.inventoryWellData.locationTab.quadrangleMapCodeKey = '';*/
    } else if (
      !offshoreInd &&
      (countryCodeKey == 'USA' || countryCodeKey == '')
    ) {
      /* if offshoreInd is false and selected country is USA, state is required and state, county, and quad fields are enabled.*/
      this.stateConfig = {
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

      this.Quad24KConfig = {
        controller: 'quadrangleMapCode',
        method: 'getIdNameByApiCountKeyWithIndicator',
        optionalParameterFlag: true,
        controlLabel: '24K Quad',
        disabled: '',
      };
    }

    if (fetchQuadAndCounty) {
      this.fetchCounty2(apiStateCodeKey);
      this.fetchQuad24k(apiCountyCodeKey);
    }
  }

  goBack() {
    if (this.wellInfo.screenName == 'documentProcessing') {
      localStorage.setItem('activetab', 'Designated-Additional-Well-tab');
    } else {
      localStorage.setItem('activetab', 'Designated-Inventory-Well-tab');
    }
  }
}
