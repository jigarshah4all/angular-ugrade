import {
  Component,
  OnInit,
  Input,
  EventEmitter,
  Output,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { Constants } from '@constant/app.constants';
import { Util } from '@util/app.util';
import { Location } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { BoreholeInformationService } from '@components/BoreholeInformation/borehole-information.service';
import { BoreholeInformationModel } from '@components/BoreholeInformation/Model/borehole-information-model';
import { LocationTabModel } from '@components/BoreholeInformation/location-tab/location-tab-model';
@Component({
    selector: 'app-location-tab',
    templateUrl: './location-tab.component.html',
    styles: [],
    standalone: false
})
export class LocationTabComponent implements OnInit {
  @Input() inventoryWellData: any;
  @Input() wellInfo: any;

  @Output() messageEvent = new EventEmitter();
  @Output() refreshSignal = new EventEmitter();
  public data: BoreholeInformationModel;
  public appConstant = new Constants();
  public StateConfig = {
    ...this.appConstant.StateConfig,
    disabled: 'true',
    isRequired: false,
  };
  public CountryConfig = {
    ...this.appConstant.CountryConfig,
    disabled: 'true',
    isRequired: false,
  };
  public County250Config = {
    ...this.appConstant.County250Config,
    disabled: 'true',
  };
  public Quad24KConfig = {
    ...this.appConstant.Quad24KIndicatorConfig,
    disabled: 'true',
  };
  public selectedusgs250kSheetName = '';
  public HorizontalMethodConfig = this.appConstant.HorizontalMethodConfig;
  isFromSampOrDocPage = false;

  public formSubmitStatus = false;
  public countyIsEnable: boolean = false;
  countyList;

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
    public toastrService: ToastrService,
    public service: BoreholeInformationService
  ) {}

  ngOnInit() {
    this.data = new BoreholeInformationModel();
    this.County250Config.isRequired = true;

    if (
      this.wellInfo.screenName == 'sampleProcessing' ||
      this.wellInfo.screenName == 'documentProcessing'
    ) {
      this.isFromSampOrDocPage = true;
      this.HorizontalMethodConfig.isRequired = false;
    } else {
      this.HorizontalMethodConfig.isRequired = true;
    }

    this.validateQuarters();

    this.service
      .getQuarterDropdownOptions()
      .then((res: any[]) => (this.quarterDropdownOptions = res));
  }
  ngOnChanges(change) {
    if (
      change.inventoryWellData.currentValue &&
      change.inventoryWellData.currentValue.locationTab.offshoreInd
    ) {
      this.County250Config.isRequired = false;
      this.StateConfig.isRequired = false;
      this.StateConfig.optionalParameterFlag = false;
      this.County250Config.optionalParameterFlag = true;
    }

    /*if (
      change.inventoryWellData.currentValue &&
      change.inventoryWellData.currentValue.locationTab.countryCodeKey
    ) {
    }*/
    if (
      change.inventoryWellData.currentValue &&
      change.inventoryWellData.currentValue.locationTab.apiStateCodeKey
    ) {
      this.fetchCounty(
        change.inventoryWellData.currentValue.locationTab.apiStateCodeKey
      );
    }
    if (
      !change.inventoryWellData.previousValue &&
      change.inventoryWellData.currentValue
    ) {
      this.inventoryWellData = JSON.parse(
        JSON.stringify(this.inventoryWellData)
      );
      if (
        this.inventoryWellData &&
        this.inventoryWellData.locationTab.quarterCodes
      ) {
        const objData = this.inventoryWellData.locationTab.quarterCodes.split(
          ','
        );
        if (objData && objData.length > 0) {
          this.inventoryWellData.locationTab.quart1 = objData[0];
          this.inventoryWellData.locationTab.quart2 = objData[1];
          this.inventoryWellData.locationTab.quart3 = objData[2];
          this.inventoryWellData.locationTab.quart4 = objData[3];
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
    }
    /* if(this.inventoryWellData.locationTab.countryCode != 'USA'){
      this.StateConfig.disabled = 'true';
      this.countyIsEnable = true;
      this.Quad24KConfig.disabled = 'true';
      this.inventoryWellData.locationTab.apiStateCodeKey = '';
      this.inventoryWellData.locationTab.apiCountyCodeKey = '';
      this.inventoryWellData.locationTab.quadrangleMapCodeKey = ''; 
    }*/
  }
  calculateDecimalDegrees() {
    let decimalDegreee: any = [];
    decimalDegreee = Util.Convert_LatLong(
      this.inventoryWellData.locationTab.latitudeDegreesNbr,
      this.inventoryWellData.locationTab.latitudeMinutesNbr,
      this.inventoryWellData.locationTab.latitudeSecondsNbr,
      this.inventoryWellData.locationTab.latitudeDirectionText,
      this.inventoryWellData.locationTab.longitudeDegreesNbr,
      this.inventoryWellData.locationTab.longitudeMinutesNbr,
      this.inventoryWellData.locationTab.longitudeSecondsNbr,
      this.inventoryWellData.locationTab.longitudeDirectionText
    );
    if (this.inventoryWellData.locationTab.longitudeDirectionText == 'W') {
      var lon = Math.abs(decimalDegreee[1]) * -1;
    } else {
      var lon = Math.abs(decimalDegreee[1]);
    }
    if (this.inventoryWellData.locationTab.latitudeDirectionText == 'S') {
      var lat = Math.abs(decimalDegreee[0]) * -1;
    } else {
      var lat = Math.abs(decimalDegreee[0]);
    }
    this.inventoryWellData.locationTab.latitudeDecimalDegreesNbr = lat;
    this.inventoryWellData.locationTab.longitudeDecimalDegreesNbr = lon;
  }
  changeCountry(data) {
    if (
      this.inventoryWellData.locationTab.offshoreInd != true &&
      data == 'USA'
    ) {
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
        method: 'getIdNameByApiCountKeyWithIndicator',
        optionalParameterFlag: true,
        controlLabel: '24K Quad',
        disabled: 'true',
      };
    }
    if (data != 'USA') {
      this.StateConfig.disabled = 'true';
      this.countyIsEnable = true;
      this.Quad24KConfig.disabled = 'true';
      this.inventoryWellData.locationTab.apiStateCodeKey = '';
      this.inventoryWellData.locationTab.apiCountyCodeKey = '';
      this.inventoryWellData.locationTab.quadrangleMapCodeKey = '';
    } else {
      this.countyIsEnable = false;
    }
  }

  handleCountySelect() {}

  fetchCounty(data) {
    if (data != '' && data != '0') {
      if (
        this.inventoryWellData.locationTab.offshoreInd != true &&
        data == 'FL' &&
        this.inventoryWellData.locationTab.countryCodeKey == 'USA'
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
        .getCounty(this.inventoryWellData.locationTab.apiStateCodeKey)
        .then((res) => {
          this.countyList = res;
        });

      this.fetchQuad24k(this.inventoryWellData.locationTab.apiCountyCodeKey);
    }
  }

  fetchQuad24k(data) {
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
    let h = this.inventoryWellData;
    //if (!this.checkLatitudeAndLongitude() && !this.inventoryWellData.locationTab.offshoreInd && this.inventoryWellData.locationTab.townshipNbr != ''
    //	&& this.inventoryWellData.locationTab.latitudeDirectionText == '' && this.inventoryWellData.locationTab.rangeNbr != '' && this.inventoryWellData.locationTab.longitudeDirectionText != ''
    //	&& this.inventoryWellData.locationTab.sectionNbr != '') {
    //	this.updateBoreholeInfo();
    //}
    //else if (this.inventoryWellData.locationTab.apiCountyCodeKey != "" && this.inventoryWellData.locationTab.acqMethodCodeHorizKey != '' && this.inventoryWellData.locationTab.locationSourceText != '' && this.checkLatitudeAndLongitude()) {
    //	this.updateBoreholeInfo()
    //}
    this.service.tabIndex = 2;
    this.messageEvent.emit(this.inventoryWellData);
  }
  //updateBoreholeInfo() {
  //	this.calculateDecimalDegrees();
  //	this.service.updateInventoryWellDetails(this.data.getDataForSave(this.inventoryWellData)).then(response => {
  //		if (response.error) {
  //			//alert(response.error);
  //			this.toastrService.error(response.error.message, "Borehole Location Tab");
  //		}
  //		else if (response.Status == 'Error') {
  //			this.toastrService.error(response.Message, "Borehole Location Tab");
  //		}
  //		else if (response.Status == 'Success') {
  //			this.toastrService.success(response.Message, "Borehole Location Tab");
  //		}
  //	});
  //}
  checkLatitudeAndLongitude() {
    if (
      this.inventoryWellData.locationTab.latitudeDegreesNbr != '' &&
      this.inventoryWellData.locationTab.latitudeMinutesNbr != '' &&
      this.inventoryWellData.locationTab.latitudeSecondsNbr != '' &&
      this.inventoryWellData.locationTab.latitudeDirectionText != '' &&
      this.inventoryWellData.locationTab.longitudeDegreesNbr != '' &&
      this.inventoryWellData.locationTab.longitudeMinutesNbr != '' &&
      this.inventoryWellData.locationTab.longitudeSecondsNbr != '' &&
      this.inventoryWellData.locationTab.longitudeDirectionText != ''
    ) {
      return true;
    }
    return false;
  }
  copyToArchiveData() {
    // let data = this.inventoryWellData.locationTab;
    let quarterKey = '';
    if (this.inventoryWellData.locationTab.quart1) {
      quarterKey += this.inventoryWellData.locationTab.quart1 + ',';
    }
    if (this.inventoryWellData.locationTab.quart2) {
      quarterKey += this.inventoryWellData.locationTab.quart2 + ',';
    }
    if (this.inventoryWellData.locationTab.quart3) {
      quarterKey += this.inventoryWellData.locationTab.quart3 + ',';
    }
    if (this.inventoryWellData.locationTab.quart4) {
      quarterKey += this.inventoryWellData.locationTab.quart4 + ',';
    }
    if (quarterKey && quarterKey.length > 0) {
      quarterKey = quarterKey.substring(0, quarterKey.length - 1);
    }
    let objCopyArchive = {
      townshipNbr: this.inventoryWellData.locationTab.townshipNbr,
      rangeNbr: this.inventoryWellData.locationTab.rangeNbr,
      sectionNbr: this.inventoryWellData.locationTab.sectionNbr,
      // 'quarterCode': { "quarterKey": quarterKey }, need to pass
      latitudeDegreesNbr: this.inventoryWellData.locationTab.latitudeDegreesNbr,
      latitudeDirectionText: this.inventoryWellData.locationTab
        .latitudeDirectionText,
      latitudeMinutesNbr: this.inventoryWellData.locationTab.latitudeMinutesNbr,
      latitudeSecondsNbr: this.inventoryWellData.locationTab.latitudeSecondsNbr,
      longitudeDegreesNbr: this.inventoryWellData.locationTab
        .longitudeDegreesNbr,
      longitudeDirectionText: this.inventoryWellData.locationTab
        .longitudeDirectionText,
      longitudeMinutesNbr: this.inventoryWellData.locationTab
        .longitudeMinutesNbr,
      longitudeSecondsNbr: this.inventoryWellData.locationTab
        .longitudeSecondsNbr,
      // "fgsDatumCodeHoriz": { "fgsDatumKey": this.inventoryWellData.locationTab.acqMethodCodeHorizKey }, need to pass
      documentedElevationNbr: this.inventoryWellData.locationTab
        .documentElevationInFtNbr,
      // "fgsDatumCodeVert": { "fgsDatumKey": this.inventoryWellData.locationTab.fgsDatumCodeVerKey }, //need to pass
      // "altCoordSysCode": { "altCoordSysKey": "1" },
      // "yCoordinateNbr": "15",
      // "xCoordinateNbr": "25",
      fgsDatumCode: {
        fgsDatumKey: this.inventoryWellData.locationTab.fgsDatumCodeVerKey,
      },
      // "drillDate": "10/16/2018",
      sourceLocationText: this.inventoryWellData.locationTab.locationSourceText,
      // "sourceDocumentHyperlinkText": "Testing",
      // "commentText": "Testing",
      // "subfolderPathText": "temp",
      // "sourceFileName": "flie.xml",
      // "fileStorePathCode": { "fileStorePathKey": "1" },
      createUserName: localStorage.getItem('userID'),
    };
    if (this.inventoryWellData.verifiedBhIndexKey > 0) {
      const objData = {
        verifiedBhIndexe: {
          verifiedBhIndexKey: this.inventoryWellData.verifiedBhIndexKey,
        },
      };
      objCopyArchive = Object.assign(objCopyArchive, objData);
    } else if (this.inventoryWellData.verifiedBhQueueKey > 0) {
      const objData = {
        verifiedBhQueue: {
          verifiedBhQueueKey: this.inventoryWellData.verifiedBhQueueKey,
        },
      };
      objCopyArchive = Object.assign(objCopyArchive, objData);
    }
    this.service.saveArchiveDetail(objCopyArchive).then(
      (response) => {
        this.toastrService.success(
          this.appConstant.DataSaveSucessMsg,
          'Copy to Archive'
        );
        this.refreshSignal.emit();
      },
      (error) => {
        this.toastrService.error(
          this.appConstant.DataSaveFailureMsg,
          'Copy to Archive'
        );
      }
    );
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

  validatelocation(data) {
    if (data) {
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
        method: 'getIdNameByApiCountKeyWithIndicator',
        optionalParameterFlag: true,
        controlLabel: '24K Quad',
        disabled: 'true',
      };
    } else {
      var isStateRequired = false;
      var iscountyRequired = false;
      if (
        this.inventoryWellData.locationTab.offshoreInd != true &&
        this.inventoryWellData.locationTab.countryCodeKey == 'USA'
      ) {
        isStateRequired = true;
      }
      if (
        this.inventoryWellData.locationTab.offshoreInd != true &&
        this.inventoryWellData.locationTab.countryCodeKey == 'USA' &&
        this.inventoryWellData.locationTab.apiStateCodeKey == 'FL'
      ) {
        //this.inventoryWellData.locationTab.apiCountyCodeKey = '';
        iscountyRequired = true;
      }
      this.StateConfig = {
        controller: 'apiStateCode',
        method: 'getIdName',
        controlLabel: ' State/Territory',
        optionalParameterFlag: !isStateRequired,
        isRequired: false,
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
        method: 'getIdNameByApiCountKeyWithIndicator',
        optionalParameterFlag: true,
        controlLabel: '24K Quad',
        disabled: 'true',
      };
    }
    if (this.inventoryWellData.locationTab.countryCode != 'USA') {
      this.StateConfig.disabled = 'true';
      this.countyIsEnable = true;
      this.Quad24KConfig.disabled = 'true';
      this.inventoryWellData.locationTab.apiStateCodeKey = '';
      this.inventoryWellData.locationTab.apiCountyCodeKey = '';
      this.inventoryWellData.locationTab.quadrangleMapCodeKey = '';
    } else {
      this.countyIsEnable = false;
    }
  }
}
