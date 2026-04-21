import { GeneralTabModel } from '@components/BoreholeInformation/general-tab/general-tab-model';
import { LocationTabModel } from '@components/BoreholeInformation/location-tab/location-tab-model';
import { DrillingTabModel } from '@components/BoreholeInformation/drilling-tab/drilling-tab-model';
import { LogsTabModel } from '@components/BoreholeInformation/logs-tab/logs-tab-model';
import { SampleTabModel } from '@components/BoreholeInformation/samples-tab/sample-tab-model';
import { Util } from '@util/app.util';

// This model is used for General, Location and Drilling borehole Information Tab
export class BoreholeInformationModel {
  public generalTab: GeneralTabModel;
  public locationTab: LocationTabModel;
  public drillingTab: DrillingTabModel;
  public logsTab: LogsTabModel;
  public sampleTab: SampleTabModel;
  public boreholeNbr: string;
  public verifiedBhIndexKey: number;
  public verifiedBhQueueKey: number;
  public stgBhQueueKey: number;
  /* wellName: string;
    ownerName: string;
    waterMgmtDistrictCodeKey: string;
    bhTypeCodeKey: string;
    bhUsageCodeKey: string;
    bhStatusCodeKey: string;
    wmdSiteId: string;
    commentText: string;
    alternateDesignationText: string;
    wacsFacilityId: string;
    injectionWellId: string;
    monitorWellTestsite: string;
    fluwidId: string;
    usgsSiteNbr: string;
    oilAndGasApiNbr: string; */
  /* latitudeDegreesNbr: string;
    latitudeDirectionText: string;
    latitudeMinutesNbr: string;
    latitudeSecondsNbr: string;
    longitudeDegreesNbr: string;
    longitudeDirectionText: string;
    longitudeMinutesNbr: string;
    longitudeSecondsNbr: string;
    offshoreInd: boolean;
    townshipNbr: string;
    rangeNbr: string; */
  // rangeEastWestInd: string;
  /* sectionNbr: string;
    documentElevationInFtNbr: string;
    elevationRefCodeKey: string;
    digitalElevationInFtNbr: string;
    demReferenceSourceText: string;
    parcelAddressLocationDsc: string;
    fgsDatumKey: string;
    acqMethodCodeHorizKey: string; */
  // acqMethodCodeHoriz: { acqMethodKey: 1 },
  // acqMethodCodeVertKey: string;
  // acqMethodCodeVert: { acqMethodKey: 1 },
  /* drillYearNbr: string;
    drillDate: string;
    totalDepthDrilledNbr: string;
    permitNbr: string;
    drillerName: string; */
  fgsDrillOpsInd: string;
  drillCompanyCodeKey: string;
  // stickUpHeightInFeetNbr: string;
  // verticalRefCodeWatlKey: string;
  //"verticalRefCodeWatl": { "verticalRefKey": "1" },
  // staticWaterLevelFeetNbr: string;
  // verticalRefCodeStkupKey: string;
  //  "verticalRefCodeStkup": { "verticalRefKey": "1" },
  // wellYieldCnt: string;
  createTs: string;
  modifyTs: string;
  createUserName: string;
  modifyUserName: string;
  // fgsProgramAreaKey: string;
  // apiCountyCodeKey: string;
  quadrangleMapKey: string;
  // quartercodes: string;
  // fgsDatumCodeHorKey: string;
  // "fgsDatumCodeHoriz": { "fgsDatumKey": "1" },
  //VertfgsDatumKey: string;
  // "fgsDatumCodeVert": { "fgsDatumKey": "1" },
  locAccuracyCodeKey: string;
  locVerMethodCodeKey: string;
  /* internalPublicationKey: string;*/

  locationSourceText: string;
  bhDataConfidentialInd: boolean;
  confidentialityExpireDate: any;
  coordinateMethodId: string;

  monitorWellTestsite: string;

  constructor(data?) {
    this.generalTab = new GeneralTabModel(data ? data : null);
    this.locationTab = new LocationTabModel(data ? data : null);
    this.drillingTab = new DrillingTabModel(data ? data : null);
    this.logsTab = new LogsTabModel(data ? data : null);
    this.sampleTab = new SampleTabModel(data ? data : null);
    this.boreholeNbr = data ? (data.boreholeNbr ? data.boreholeNbr : '') : '';
    this.coordinateMethodId = data
      ? data.coordinateMethodId
        ? data.coordinateMethodId
        : ''
      : '';

    //  this.agencyCodeShortName = data ? data.agencyCodeShortName : ;
    /* this.wellName = data ? data.wellName ? data.wellName : "" : "";
        this.ownerName = data ? data.ownerName ? data.ownerName : "" : "";
        this.waterMgmtDistrictCodeKey = data ? data.waterMgmtDistrictCodeKey ? data.waterMgmtDistrictCodeKey : "" : "";
        this.bhTypeCodeKey = data ? data.bhTypeCodeKey ? data.bhTypeCodeKey : "" : "";
        this.bhUsageCodeKey = data ? data.bhUsageCodeKey ? data.bhUsageCodeKey : "" : "";
        this.bhStatusCodeKey = data ? data.bhStatusCodeKey ? data.bhStatusCodeKey : "" : "";
        this.wmdSiteId = data ? data.wmdSiteId ? data.wmdSiteId : "" : "";
        this.commentText = data ? data.commentText ? data.commentText : "" : "";
        this.alternateDesignationText = data ? data.alternateDesignationText ? data.alternateDesignationText : "" : "";
        this.wacsFacilityId = data ? data.wacsFacilityId ? data.wacsFacilityId : "" : "";
        this.injectionWellId = data ? data.injectionWellId ? data.injectionWellId : "" : "";
        this.monitorWellTestsite = data ? data.monitorWellTestsite ? data.monitorWellTestsite : "" : "";
        this.fluwidId = data ? data.fluwidId ? data.fluwidId : "" : "";
         this.apiStateCodeKey = data ? data.apiStateCodeKey ? data.apiStateCodeKey : "" : "";
        this.usgsSiteNbr = data ? data.usgsSiteNbr ? data.usgsSiteNbr : "" : "";
        this.oilAndGasApiNbr = data ? data.oilAndGasApiNbr ? data.oilAndGasApiNbr : "" : ""; */
    /* this.locationTab.latitudeDegreesNbr = data ? data.latitudeDegreesNbr ? data.latitudeDegreesNbr : "" : "";
        this.locationTab.latitudeDirectionText = data ? data.latitudeDirectionText ? data.latitudeDirectionText : "" : "";
        this.locationTab.latitudeMinutesNbr = data ? data.latitudeMinutesNbr ? data.latitudeMinutesNbr : "" : "";
        this.locationTab.latitudeSecondsNbr = data ? data.latitudeSecondsNbr ? data.latitudeSecondsNbr : "" : "";
        this.locationTab.longitudeDegreesNbr = data ? data.longitudeDegreesNbr ? data.longitudeDegreesNbr : "" : "";
        this.locationTab.longitudeDirectionText = data ? data.longitudeDirectionText ? data.longitudeDirectionText : "" : "";
        this.locationTab.longitudeMinutesNbr = data ? data.longitudeMinutesNbr ? data.longitudeMinutesNbr : "" : "";
        this.locationTab.longitudeSecondsNbr = data ? data.longitudeSecondsNbr ? data.longitudeSecondsNbr : "" : "";
        this.locationTab.offshoreInd = data ? data.offshoreInd ? data.offshoreInd == "Y" || data.offshoreInd == true : false : false;
        this.locationTab.townshipNbr = data ? data.townshipNbr ? data.townshipNbr : "" : "";
        this.locationTab.rangeNbr = data ? data.rangeNbr ? data.rangeNbr : "" : ""; */
    // this.rangeEastWestInd = data ? data.rangeEastWestInd ? data.rangeEastWestInd : "" : "";
    /* this.locationTab.sectionNbr = data ? data.sectionNbr ? data.sectionNbr : "" : "";
        this.locationTab.documentElevationInFtNbr = data ? data.documentElevationInFtNbr ? data.documentElevationInFtNbr : "" : "";
        this.locationTab.elevationRefCodeKey = data ? data.elevationRefCodeKey ? data.elevationRefCodeKey : "" : "";
        this.locationTab.digitalElevationInFtNbr = data ? data.digitalElevationInFtNbr ? data.digitalElevationInFtNbr : "" : "";
        this.locationTab.demReferenceSourceText = data ? data.demReferenceSourceText ? data.demReferenceSourceText : "" : "";
        this.locationTab.parcelAddressLocationDsc = data ? data.parcelAddressLocationDsc ? data.parcelAddressLocationDsc : "" : "";
        this.locationTab.acqMethodCodeHorizKey = data ? data.acqMethodCodeHorizKey ? data.acqMethodCodeHorizKey : "" : "";
        this.locationTab.acqMethodCodeVertKey = data ? data.acqMethodCodeVertKey ? data.acqMethodCodeVertKey : "" : ""; */
    /* this.drillYearNbr = data ? data.drillYearNbr ? data.drillYearNbr : "" : "";
        this.drillDate = data ? data.drillDate ? data.drillDate : "" : "";
        this.totalDepthDrilledNbr = data ? data.totalDepthDrilledNbr ? data.totalDepthDrilledNbr : "" : "";
        this.permitNbr = data ? data.permitNbr ? data.permitNbr : "" : "";
        this.drillerName = data ? data.drillerName ? data.drillerName : "" : ""; */
    // this.fgsDrillOpsInd = data ? data.fgsDrillOpsInd ? data.fgsDrillOpsInd : "" : "";
    // this.drillCompanyCodeKey = data ? data.drillCompanyCodeKey ? data.drillCompanyCodeKey : "" : "";
    /* this.stickUpHeightInFeetNbr = data ? data.stickUpHeightInFeetNbr ? data.stickUpHeightInFeetNbr : "" : "";
        this.verticalRefCodeWatlKey = data ? data.verticalRefCodeWatlKey ? data.verticalRefCodeWatlKey : "" : "";
        this.staticWaterLevelFeetNbr = data ? data.staticWaterLevelFeetNbr ? data.staticWaterLevelFeetNbr : "" : "";
        this.verticalRefCodeStkupKey = data ? data.verticalRefCodeStkupKey ? data.verticalRefCodeStkupKey : "" : "";
        this.wellYieldCnt = data ? data.wellYieldCnt ? data.wellYieldCnt : "" : ""; */
    this.createTs = data
      ? data.createTs
        ? data.createTs
        : Util.getSysCreateTs()
      : Util.getSysCreateTs();
    this.modifyTs = data ? (data.modifyTs ? data.modifyTs : '') : '';
    this.createUserName = data
      ? data.createUserName
        ? data.createUserName
        : localStorage.getItem('userID')
      : localStorage.getItem('userID');
    this.modifyUserName = data
      ? data.modifyUserName
        ? data.modifyUserName
        : ''
      : '';
    this.verifiedBhIndexKey = data
      ? data.verifiedBhIndexKey
        ? data.verifiedBhIndexKey
        : 0
      : 0;
    this.verifiedBhQueueKey = data
      ? data.verifiedBhQueueKey
        ? data.verifiedBhQueueKey
        : 0
      : 0;
    this.stgBhQueueKey = data
      ? data.stgBhQueueKey
        ? data.stgBhQueueKey
        : 0
      : 0;
    /* this.fgsProgramAreaKey = data ? data.fgsProgramAreaKey ? data.fgsProgramAreaKey : "" : ""; */
    // this.locationTab.apiCountyKey = data ? data.apiCountyKey ? data.apiCountyKey : "" : "";
    this.quadrangleMapKey = data
      ? data.quadrangleMapKey
        ? data.quadrangleMapKey
        : ''
      : '';
    // this.quartercodes = data ? data.quartercodes ? data.quartercodes : "" : "";
    // this.locationTab.fgsDatumCodeHorKey = data ? data.fgsDatumCodeHorKey ? data.fgsDatumCodeHorKey : "" : "";
    //  this.VertfgsDatumKey = data ? data.VertfgsDatumKey ? data.VertfgsDatumKey : "" : "";
    // this.locationTab.fgsDatumKey = data ? data.fgsDatumKey ? data.fgsDatumKey : "" : "";
    this.locAccuracyCodeKey = data
      ? data.locAccuracyCodeKey
        ? data.locAccuracyCodeKey
        : ''
      : '';
    this.locVerMethodCodeKey = data
      ? data.locVerMethodCodeKey
        ? data.locVerMethodCodeKey
        : ''
      : '';

    this.locationSourceText = data
      ? data.locationSourceText
        ? data.locationSourceText
        : ''
      : '';
    this.bhDataConfidentialInd = data
      ? data.bhDataConfidentialInd
        ? data.bhDataConfidentialInd == 'Y' ||
          data.bhDataConfidentialInd == true
        : true
      : false;
    this.confidentialityExpireDate = data
      ? data.confidentialityExpireDate
        ? {
            date: Util.StringToDatePickerMoment(data.confidentialityExpireDate),
          }
        : null
      : null;

    this.monitorWellTestsite = data
      ? data.monitorWellTestsiteId
        ? data.monitorWellTestsiteId
        : ''
      : '';
    //     "drillersLogInd":"Y",
    // "fgsLithoInd":"Y",
    // "fieldLithoLogInd":"Y",
    // "hydrogeologistLogInd":"Y",
    // "paleoLogInd":"Y",
    // "rangeEastWestInd":"Y",

    // "fgsDatumCode":{
    //     "fgsDatumKey":"1"
    //   },
    // "locationVerifiedNote":"Verified By ",
    // "locationVerifiedDate":"2018-08-27",
    // "locationVerifiedBy":"ksls1",
    // "modifyUserName":"ksls1"
  }

  public getDataForSave(data, screenName) {
    let quarts = [];
    quarts.push(data.locationTab.quart1);
    quarts.push(data.locationTab.quart2);
    quarts.push(data.locationTab.quart3);
    quarts.push(data.locationTab.quart4);
    let object: any = {};
    if (screenName == 'InventoryWell') {
      object.verifiedBhIndexe = {
        verifiedBhIndexKey: data.verifiedBhIndexKey,
        wellName: data.generalTab.wellName,
        boreholeNbr: data.boreholeNbr,
        ownerName: data.generalTab.ownerName,
        statusDate: data.generalTab.statusDate
          ? Util.DateFormatForDBWithSlash(data.generalTab.statusDate.date)
          : null,
        wmdSiteId: data.generalTab.wmdSiteId,
        commentText: data.generalTab.commentText,
        alternateDesignationText: data.generalTab.alternateDesignationText,
        fluwidId: data.generalTab.fluwidId,
        usgsSiteNbr: data.generalTab.usgsSiteNbr,
        oilAndGasApiNbr: data.generalTab.oilAndGasApiNbr,
        latitudeDegreesNbr: data.locationTab.latitudeDegreesNbr,
        latitudeDirectionText: data.locationTab.latitudeDirectionText,
        latitudeMinutesNbr: data.locationTab.latitudeMinutesNbr,
        latitudeSecondsNbr: data.locationTab.latitudeSecondsNbr,
        longitudeDegreesNbr: data.locationTab.longitudeDegreesNbr,
        longitudeDirectionText: data.locationTab.longitudeDirectionText,
        longitudeMinutesNbr: data.locationTab.longitudeMinutesNbr,
        longitudeSecondsNbr: data.locationTab.longitudeSecondsNbr,
        latitudeDecimalDegreesNbr: data.locationTab.latitudeDecimalDegreesNbr,
        longitudeDecimalDegreesNbr: data.locationTab.longitudeDecimalDegreesNbr,
        offshoreInd: data.locationTab.offshoreInd ? 'Y' : 'N',
        locationSourceText: data.locationTab.locationSourceText,
        townshipNbr: data.locationTab.townshipNbr,
        townshipNorthSouthInd: data.locationTab.townshipNorthSouthInd,
        rangeNbr: data.locationTab.rangeNbr,
        rangeEastWestInd: data.locationTab.rangeEastWestInd,
        sectionNbr: data.locationTab.sectionNbr,
        documentElevationInFtNbr: data.locationTab.documentElevationInFtNbr,
        digitalElevationInFtNbr: data.locationTab.digitalElevationInFtNbr,
        demReferenceSourceText: data.locationTab.demReferenceSourceText,
        parcelAddressLocationDsc: data.locationTab.parcelAddressLocationDsc,
        drillDate: data.drillingTab.drillDate
          ? Util.DateFormatForDBWithSlash(data.drillingTab.drillDate.date)
          : null,
        drillYearNbr: data.drillingTab.drillYearNbr,
        totalDepthDrilledNbr: data.drillingTab.totalDepthDrilledNbr,
        permitNbr: data.drillingTab.permitNbr,
        drillerName: data.drillingTab.drillerName,
        fgsDrillOpsInd: data.drillingTab.fgsDrillOpsInd ? 'Y' : 'N',
        stickUpHeightInFeetNbr: data.drillingTab.stickUpHeightInFeetNbr,
        staticWaterLevelFeetNbr: data.drillingTab.staticWaterLevelFeetNbr,
        staticWaterLevelUnits: data.drillingTab.staticWaterLevelUnits,
        wellYieldCnt: data.drillingTab.wellYieldCnt,
        createTs: data.createTs,
        createUserName: data.createUserName,
        bhDataConfidentialInd: data.bhDataConfidentialInd ? 'Y' : 'N',
        confidentialityExpireDate: data.confidentialityExpireDate
          ? Util.DateFormatForDBWithSlash(data.confidentialityExpireDate.date)
          : null,
        drillersLogInd: data.logsTab.drillersLogInd ? 'Y' : 'N',
        fgsLithoInd: data.logsTab.fgsLithoInd ? 'Y' : 'N',
        fieldLithoLogInd: data.logsTab.fieldLithoLogInd ? 'Y' : 'N',
        hydrogeologistLogInd: data.logsTab.hydrogeologistLogInd ? 'Y' : 'N',
        waterQualityDataInd: data.sampleTab.waterQualityDataInd ? 'Y' : 'N',
        waterLevelDataInd: data.sampleTab.waterLevelDataInd ? 'Y' : 'N',
        paleoLogInd: data.logsTab.paleoLogInd ? 'Y' : 'N',
      };

      if (data.verifiedBhIndexKey) {
        object.verifiedBhIndexe.modifyUserName = localStorage.getItem('userID');
        object.verifiedBhIndexe.modifyTs = Util.getSysCreateTs();
      }
      if (data.coordinateMethodId) {
        object.verifiedBhIndexe.coordinateMethodCodes = {
          coordinateMethodId: data.coordinateMethodId,
        };
      }
      if (data.generalTab.waterMgmtDistrictCodeKey != '') {
        object.verifiedBhIndexe.waterMgmtDistrictCode = {
          waterMgmtDistrictKey: data.generalTab.waterMgmtDistrictCodeKey,
        };
      }

      if (data.generalTab.bhTypeCodeKey != '') {
        object.verifiedBhIndexe.bhTypeCode = {
          bhTypeKey: data.generalTab.bhTypeCodeKey,
        };
      }

      if (data.generalTab.bhUsageCodeKey != '') {
        object.verifiedBhIndexe.bhUsageCode = {
          bhUsageKey: data.generalTab.bhUsageCodeKey,
        };
      }
      if (data.generalTab.bhStatusCodeKey != '') {
        object.verifiedBhIndexe.bhStatusCode = {
          bhStatusKey: data.generalTab.bhStatusCodeKey,
        };
      }
      // if (data.generalTab.wacsFacilityId != '') {
      //   object.verifiedBhIndexe.wacsFacility = {
      //     wacsFacilityId: data.generalTab.wacsFacilityId,
      //   };
      // }
      object.verifiedBhIndexe.wacsFacilityId = data.generalTab.wacsFacilityId;

      // if (data.generalTab.injectionWellId != '') {
      //   object.verifiedBhIndexe.injectionWell = {
      //     injectionWellId: data.generalTab.injectionWellId,
      //   };
      // }
      object.verifiedBhIndexe.injectionWellId = data.generalTab.injectionWellId;
      // if (data.generalTab.monitorWellTestsite != '') {
      //   object.verifiedBhIndexe.monitorWellTestsite = {
      //     nullSetGenerated336: data.generalTab.monitorWellTestsite,
      //   };
      // }
      object.verifiedBhIndexe.monitorWellTestsiteId =
        data.generalTab.monitorWellTestsite;

      if (data.locationTab.elevationRefCodeKey != '') {
        object.verifiedBhIndexe.elevationRefCode = {
          elevationRefKey: data.locationTab.elevationRefCodeKey,
        };
      }
      if (data.locationTab.acqMethodCodeHorizKey != '') {
        object.verifiedBhIndexe.acqMethodCodeHoriz = {
          acqMethodKey: data.locationTab.acqMethodCodeHorizKey,
        };
      }
      if (data.locationTab.acqMethodCodeVertKey != '') {
        object.verifiedBhIndexe.acqMethodCodeVert = {
          acqMethodKey: data.locationTab.acqMethodCodeVertKey,
        };
      }
      if (data.drillingTab.drillCompanyCodeKey != '') {
        object.verifiedBhIndexe.drillCompanyCode = {
          drillCompanyKey: data.drillingTab.drillCompanyCodeKey,
        };
      }
      if (data.drillingTab.verticalRefCodeWatlKey != '') {
        object.verifiedBhIndexe.verticalRefCodeWatl = {
          verticalRefKey: data.drillingTab.verticalRefCodeWatlKey,
        };
      }
      if (data.drillingTab.verticalRefCodeStkupKey != '') {
        object.verifiedBhIndexe.verticalRefCodeStkup = {
          verticalRefKey: data.drillingTab.verticalRefCodeStkupKey,
        };
      }
      if (data.generalTab.fgsProgramAreaCodeKey != '') {
        object.verifiedBhIndexe.fgsProgramAreaCode = {
          fgsProgramAreaKey: data.generalTab.fgsProgramAreaCodeKey,
        };
      }
      if (data.locationTab.apiCountyCodeKey != '') {
        object.verifiedBhIndexe.apiCountyCode = {
          apiCountyKey: data.locationTab.apiCountyCodeKey,
        };
      }
      if (data.locationTab.apiStateCodeKey != '') {
        object.verifiedBhIndexe.apiStateCode = {
          apiStateKey: data.locationTab.apiStateCodeKey,
        };
      }
      if (data.locationTab.quadrangleMapCodeKey != '') {
        object.verifiedBhIndexe.quadrangleMapCode = {
          quadrangleMapKey: data.locationTab.quadrangleMapCodeKey,
        };
      }
      if (data.locationTab.quarterKey != '') {
        object.verifiedBhIndexe.quarterCode = quarts.join(',');
      }
      if (data.locationTab.fgsDatumCodeHorKey != '') {
        object.verifiedBhIndexe.fgsDatumCodeHor = {
          fgsDatumKey: data.locationTab.fgsDatumCodeHorKey,
        };
      }
      if (data.locationTab.fgsDatumCodeVerKey != '') {
        object.verifiedBhIndexe.fgsDatumCodeVer = {
          fgsDatumKey: data.locationTab.fgsDatumCodeVerKey,
        };
      }
      if (data.locAccuracyCodeKey != '') {
        object.verifiedBhIndexe.locAccuracyCode = {
          locAccuracyKey: data.locAccuracyCodeKey,
        };
      }
      if (data.locVerMethodCodeKey != '') {
        object.verifiedBhIndexe.locVerMethodCode = {
          locVerMethodKey: data.locVerMethodCodeKey,
        };
      }

      if (data.locationTab.countryCodeKey) {
        object.verifiedBhIndexe.countryCode = {
          countryKey: data.locationTab.countryCodeKey,
        };
      }

      object.verifiedBhIndexe.selectedStaticWaterLevelUnit =
        data.drillingTab.selectedStaticWaterLevelUnit;
    } else {
      object.verifiedBhQueue = {
        verifiedBhQueueKey: data.verifiedBhQueueKey,
        wellName: data.generalTab.wellName,
        boreholeNbr: data.boreholeNbr,
        ownerName: data.generalTab.ownerName,
        statusDate: data.generalTab.statusDate
          ? Util.DateFormatForDBWithSlash(data.generalTab.statusDate.date)
          : null,
        wmdSiteId: data.generalTab.wmdSiteId,
        commentText: data.generalTab.commentText,
        alternateDesignationText: data.generalTab.alternateDesignationText,
        fluwidId: data.generalTab.fluwidId,
        usgsSiteNbr: data.generalTab.usgsSiteNbr,
        oilAndGasApiNbr: data.generalTab.oilAndGasApiNbr,
        latitudeDegreesNbr: data.locationTab.latitudeDegreesNbr,
        latitudeDirectionText: data.locationTab.latitudeDirectionText,
        latitudeMinutesNbr: data.locationTab.latitudeMinutesNbr,
        latitudeSecondsNbr: data.locationTab.latitudeSecondsNbr,
        longitudeDegreesNbr: data.locationTab.longitudeDegreesNbr,
        longitudeDirectionText: data.locationTab.longitudeDirectionText,
        longitudeMinutesNbr: data.locationTab.longitudeMinutesNbr,
        longitudeSecondsNbr: data.locationTab.longitudeSecondsNbr,
        latitudeDecimalDegreesNbr: data.locationTab.latitudeDecimalDegreesNbr,
        longitudeDecimalDegreesNbr: data.locationTab.longitudeDecimalDegreesNbr,
        offshoreInd: data.locationTab.offshoreInd ? 'Y' : 'N',
        locationSourceText: data.locationTab.locationSourceText,
        townshipNbr: data.locationTab.townshipNbr,
        townshipNorthSouthInd: data.locationTab.townshipNorthSouthInd,
        rangeNbr: data.locationTab.rangeNbr,
        rangeEastWestInd: data.locationTab.rangeEastWestInd,
        sectionNbr: data.locationTab.sectionNbr,
        documentElevationInFtNbr: data.locationTab.documentElevationInFtNbr,
        digitalElevationInFtNbr: data.locationTab.digitalElevationInFtNbr,
        demReferenceSourceText: data.locationTab.demReferenceSourceText,
        parcelAddressLocationDsc: data.locationTab.parcelAddressLocationDsc,
        drillDate: data.drillingTab.drillDate
          ? Util.DateFormatForDBWithSlash(data.drillingTab.drillDate.date)
          : null,
        drillYearNbr: data.drillingTab.drillYearNbr,
        totalDepthDrilledNbr: data.drillingTab.totalDepthDrilledNbr,
        permitNbr: data.drillingTab.permitNbr,
        drillerName: data.drillingTab.drillerName,
        fgsDrillOpsInd: data.drillingTab.fgsDrillOpsInd ? 'Y' : 'N',
        stickUpHeightInFeetNbr: data.drillingTab.stickUpHeightInFeetNbr,
        staticWaterLevelFeetNbr: data.drillingTab.staticWaterLevelFeetNbr,
        staticWaterLevelUnits: data.drillingTab.staticWaterLevelUnits,
        wellYieldCnt: data.drillingTab.wellYieldCnt,
        createTs: data.createTs,
        createUserName: data.createUserName,
        bhDataConfidentialInd: data.confidentialityExpireDate ? 'Y' : 'N',
        confidentialityExpireDate: data.confidentialityExpireDate
          ? Util.DateFormatForDBWithSlash(data.confidentialityExpireDate.date)
          : null,
        // TODO:missing
        // locationTab StateKey
        drillersLogInd: data.logsTab.drillersLogInd ? 'Y' : 'N',
        fgsLithoInd: data.logsTab.fgsLithoInd ? 'Y' : 'N',
        fieldLithoLogInd: data.logsTab.fieldLithoLogInd ? 'Y' : 'N',
        hydrogeologistLogInd: data.logsTab.hydrogeologistLogInd ? 'Y' : 'N',
        verifiedBhIndexKey: Util.getBlankIfIsNull(
          data.generalTab.bhverifiedIndexkey
        ),
        waterQualityDataInd: data.sampleTab
          ? data.sampleTab.waterQualityDataInd
            ? 'Y'
            : 'N'
          : '',
        waterLevelDataInd: data.sampleTab
          ? data.sampleTab.waterLevelDataInd
            ? 'Y'
            : 'N'
          : '',
        paleoLogInd: data.logsTab.paleoLogInd ? 'Y' : 'N',
      };

      if (data.generalTab.verifiedBhIndexKey) {
        object.verifiedBhQueue.verifiedBhIndexe = {
          verifiedBhIndexKey: data.generalTab.verifiedBhIndexKey,
        };
      }

      if (data.verifiedBhQueueKey) {
        object.verifiedBhQueue.modifyUserName = localStorage.getItem('userID');
        object.verifiedBhQueue.modifyTs = Util.getSysCreateTs();
      }
      if (data.coordinateMethodId) {
        object.verifiedBhQueue.coordinateMethodCodes = {
          coordinateMethodId: data.coordinateMethodId,
        };
      }
      if (data.generalTab.waterMgmtDistrictCodeKey != '') {
        object.verifiedBhQueue.waterMgmtDistrictCode = {
          waterMgmtDistrictKey: data.generalTab.waterMgmtDistrictCodeKey,
        };
      }

      if (data.generalTab.bhTypeCodeKey != '') {
        object.verifiedBhQueue.bhTypeCode = {
          bhTypeKey: data.generalTab.bhTypeCodeKey,
        };
      }

      if (data.generalTab.bhUsageCodeKey != '') {
        object.verifiedBhQueue.bhUsageCode = {
          bhUsageKey: data.generalTab.bhUsageCodeKey,
        };
      }
      if (data.generalTab.bhStatusCodeKey != '') {
        object.verifiedBhQueue.bhStatusCode = {
          bhStatusKey: data.generalTab.bhStatusCodeKey,
        };
      }
      // if (data.generalTab.wacsFacilityId != '') {
      //   object.verifiedBhQueue.wacsFacility = {
      //     wacsFacilityId: data.generalTab.wacsFacilityId,
      //   };
      // }
      // if (data.generalTab.injectionWellId != '') {
      //   object.verifiedBhQueue.injectionWell = {
      //     injectionWellId: data.generalTab.injectionWellId,
      //   };
      // }
      if (data.generalTab.monitorWellTestsite != '') {
        object.verifiedBhQueue.monitorWellTestsite = {
          nullSetGenerated336: data.generalTab.monitorWellTestsite,
        };
      }

      if (data.locationTab.elevationRefCodeKey != '') {
        object.verifiedBhQueue.elevationRefCode = {
          elevationRefKey: data.locationTab.elevationRefCodeKey,
        };
      }
      if (data.locationTab.acqMethodCodeHorizKey != '') {
        object.verifiedBhQueue.acqMethodCodeHoriz = {
          acqMethodKey: data.locationTab.acqMethodCodeHorizKey,
        };
      }
      if (data.locationTab.acqMethodCodeVertKey != '') {
        object.verifiedBhQueue.acqMethodCodeVert = {
          acqMethodKey: data.locationTab.acqMethodCodeVertKey,
        };
      }

      if (data.drillingTab.drillCompanyCodeKey != '') {
        object.verifiedBhQueue.drillCompanyCode = {
          drillCompanyKey: data.drillingTab.drillCompanyCodeKey,
        };
      }
      if (data.drillingTab.verticalRefCodeWatlKey != '') {
        object.verifiedBhQueue.verticalRefCodeWatl = {
          verticalRefKey: data.drillingTab.verticalRefCodeWatlKey,
        };
      }
      if (data.drillingTab.verticalRefCodeStkupKey != '') {
        object.verifiedBhQueue.verticalRefCodeStkup = {
          verticalRefKey: data.drillingTab.verticalRefCodeStkupKey,
        };
      }
      if (data.generalTab.fgsProgramAreaCodeKey != '') {
        object.verifiedBhQueue.fgsProgramAreaCode = {
          fgsProgramAreaKey: data.generalTab.fgsProgramAreaCodeKey,
        };
      }
      if (data.locationTab.apiCountyCodeKey != '') {
        object.verifiedBhQueue.apiCountyCode = {
          apiCountyKey: data.locationTab.apiCountyCodeKey,
        };
      }
      if (data.locationTab.quadrangleMapCodeKey != '') {
        object.verifiedBhQueue.quadrangleMapCode = {
          quadrangleMapKey: data.locationTab.quadrangleMapCodeKey,
        };
      }
      if (data.locationTab.quarterKey != '') {
        object.verifiedBhQueue.quarterCode = quarts.join(',');
      }
      if (data.locationTab.fgsDatumCodeHorKey != '') {
        object.verifiedBhQueue.fgsDatumCodeHoriz = {
          fgsDatumKey: data.locationTab.fgsDatumCodeHorKey,
        };
      }
      if (data.locationTab.fgsDatumCodeVerKey != '') {
        object.verifiedBhQueue.fgsDatumCodeVert = {
          fgsDatumKey: data.locationTab.fgsDatumCodeVerKey,
        };
      }
      if (data.locAccuracyCodeKey != '') {
        object.verifiedBhQueue.locAccuracyCode = {
          locAccuracyKey: data.locAccuracyCodeKey,
        };
      }
      if (data.locVerMethodCodeKey != '') {
        object.verifiedBhQueue.locVerMethodCode = {
          locVerMethodKey: data.locVerMethodCodeKey,
        };
      }

      if (data.locationTab.countryCodeKey) {
        object.verifiedBhQueue.countryCode = {
          countryKey: data.locationTab.countryCodeKey,
        };
      }

      if (data.locationTab.apiStateCodeKey != '') {
        object.verifiedBhQueue.apiStateCode = {
          apiStateKey: data.locationTab.apiStateCodeKey,
        };
      }

      object.verifiedBhQueue.wacsFacilityId = data.generalTab.wacsFacilityId;
      object.verifiedBhQueue.injectionWellId = data.generalTab.injectionWellId;
      object.verifiedBhQueue.monitorWellTestsiteId =
        data.generalTab.monitorWellTestsite;
    }

    // object.drillDetails = [
    //     {
    //         "drillingActivityName": data.drillingActivityName,
    //         "startDepthNbr": data.startDepthNbr,
    //         "endDepthNbr": data.endDepthNbr,
    //         "drillDiameterNbr": data.drillDiameterNbr,
    //         "drillMaterialName": data.drillMaterialName,
    //         "drillMethodCode": { "drillMethodKey": data.drillMethodKey },
    //         "completionDate": data.completionDate,
    //         "drillEquipmentCode": { "drillEquipmentKey": data.drillEquipmentKey },
    //         "commentText": data.drillcommentText,
    //         "createTs": data.createTs,
    //         "createUserName": data.createUserName
    //     }
    // ]
    //if (data.verifiedBhIndexKey) {
    //    object.verifiedBhIndexe.modifyUserName = localStorage.getItem('userID');
    //}
    //if (data.coordinateMethodId) {
    //    object.verifiedBhIndexe.coordinateMethodCodes = {
    //        "coordinateMethodId": data.coordinateMethodId
    //    }
    //}
    //if (data.generalTab.waterMgmtDistrictCodeKey != "") {
    //    object.verifiedBhIndexe.waterMgmtDistrictCode = {
    //        "waterMgmtDistrictKey": data.generalTab.waterMgmtDistrictCodeKey
    //    }
    //}

    //if (data.generalTab.bhTypeCodeKey != "") {
    //    object.verifiedBhIndexe.bhTypeCode = {
    //        "bhTypeKey": data.generalTab.bhTypeCodeKey
    //    }
    //}

    //if (data.generalTab.bhUsageCodeKey != "") {
    //    object.verifiedBhIndexe.bhUsageCode = {
    //        "bhUsageKey": data.generalTab.bhUsageCodeKey
    //    }
    //}
    //if (data.generalTab.bhStatusCodeKey != "") {
    //    object.verifiedBhIndexe.bhStatusCode = {
    //        "bhStatusKey": data.generalTab.bhStatusCodeKey
    //    }
    //}
    //if (data.generalTab.wacsFacilityId != "") {
    //    object.verifiedBhIndexe.wacsFacility = {
    //        "wacsFacilityId": data.generalTab.wacsFacilityId
    //    }
    //}
    //if (data.generalTab.injectionWellId != "") {
    //    object.verifiedBhIndexe.injectionWell = {
    //        "injectionWellId": data.generalTab.injectionWellId
    //    }
    //}
    //if (data.generalTab.monitorWellTestsite != "") {
    //    object.verifiedBhIndexe.monitorWellTestsite = {
    //        "nullSetGenerated336": data.generalTab.monitorWellTestsite
    //    }
    //}

    //if (data.locationTab.elevationRefCodeKey != "") {
    //    object.verifiedBhIndexe.elevationRefCode = {
    //        "elevationRefKey": data.locationTab.elevationRefCodeKey
    //    }
    //}
    //if (data.locationTab.acqMethodCodeHorizKey != "") {
    //    object.verifiedBhIndexe.acqMethodCodeHoriz = {
    //        "acqMethodKey": data.locationTab.acqMethodCodeHorizKey
    //    }
    //}
    //if (data.locationTab.acqMethodCodeVertKey != "") {
    //    object.verifiedBhIndexe.acqMethodCodeVert = {
    //        "acqMethodKey": data.locationTab.acqMethodCodeVertKey
    //    }
    //}

    //if (data.drillingTab.drillCompanyCodeKey != "") {
    //    object.verifiedBhIndexe.drillCompanyCode = {
    //        "drillCompanyKey": data.drillingTab.drillCompanyCodeKey
    //    }
    //}
    //if (data.drillingTab.verticalRefCodeWatlKey != "") {
    //    object.verifiedBhIndexe.verticalRefCodeWatl = {
    //        "verticalRefKey": data.drillingTab.verticalRefCodeWatlKey
    //    }
    //}
    //if (data.drillingTab.verticalRefCodeStkupKey != "") {
    //    object.verifiedBhIndexe.verticalRefCodeStkup = {
    //        "verticalRefKey": data.drillingTab.verticalRefCodeStkupKey
    //    }
    //}
    //if (data.generalTab.fgsProgramAreaCodeKey != "") {
    //    object.verifiedBhIndexe.fgsProgramAreaCode = {
    //        "fgsProgramAreaKey": data.generalTab.fgsProgramAreaCodeKey
    //    }
    //}
    //if (data.locationTab.apiCountyCodeKey != "") {
    //    object.verifiedBhIndexe.apiCountyCode = {
    //        "apiCountyKey": data.locationTab.apiCountyCodeKey
    //    }
    //}
    //if (data.locationTab.quadrangleMapCodeKey != "") {
    //    object.verifiedBhIndexe.quadrangleMapCode = {
    //        "quadrangleMapKey": data.locationTab.quadrangleMapCodeKey
    //    }
    //}
    //if (data.locationTab.quarterKey != "") {
    //    object.verifiedBhIndexe.quarterCode =  quarts.join(",")
    //}
    //if (data.locationTab.fgsDatumCodeHorKey != "") {
    //    object.verifiedBhIndexe.fgsDatumCodeHor = {
    //        "fgsDatumKey": data.locationTab.fgsDatumCodeHorKey
    //    }
    //}
    //if (data.locationTab.fgsDatumCodeVerKey != "") {
    //    object.verifiedBhIndexe.fgsDatumCodeVer = {
    //        "fgsDatumKey": data.locationTab.fgsDatumCodeVerKey
    //    }
    //}
    //if (data.locAccuracyCodeKey != "") {
    //    object.verifiedBhIndexe.locAccuracyCode = {
    //        "locAccuracyKey": data.locAccuracyCodeKey
    //    }
    //}
    //if (data.locVerMethodCodeKey != "") {
    //    object.verifiedBhIndexe.locVerMethodCode = {
    //        "locVerMethodKey": data.locVerMethodCodeKey
    //    }
    //}

    if (
      data.generalTab.internalPublicationKey &&
      data.generalTab.internalPublicationKey.length > 0
    ) {
      var array = [];
      for (var i = 0; i < data.generalTab.internalPublicationKey.length; i++) {
        var record = data.generalTab.internalPublicationKey[i];
        if (record.internalPublicationKey) {
          array.push({
            internalPublication: {
              internalPublicationKey: record.internalPublicationKey,
            },
            createUserName: record.createUserName
              ? record.createUserName
              : localStorage.getItem('userID'),
          });
        }
      }
      object.bhPublicationAssoc = array;
      // if (!object.bhPublicationAssoc) object.bhPublicationAssoc = {};
      // object.bhPublicationAssoc.bhPublicationAssocKey =
      //   data.generalTab.bhPublicationAssocKey;
      // object.bhPublicationAssoc.internalPublication = {
      //   internalPublicationKey: data.generalTab.internalPublicationKey,
      // };
      // object.bhPublicationAssoc.createUserName = data.createUserName;
      // object.bhPublicationAssoc.createTs = data.createTs;
    }

    if (data.generalTab.internalProjectKey != '') {
      if (!object.bhProjectAssoc) object.bhProjectAssoc = {};
      //object.bhProjectAssoc.bhProjectAssocKey = data.generalTab.bhProjectAssocKey
      object.bhProjectAssoc.internalProject = {
        internalProjectKey: data.generalTab.internalProjectKey,
      };
      object.bhProjectAssoc.createUserName = data.createUserName;
      object.bhProjectAssoc.createTs = data.createTs;
    }
    return object;
  }
}
// "fgsDatumCode": {
//     "fgsDatumKey": "1"
// },
// "coordinateMethodCodes": {
//     "coordinateMethodId": "1"
// }
