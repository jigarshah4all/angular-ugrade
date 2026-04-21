import { GeologicExposureGeneralTabModel } from '@components/GeologicExposure/geologic-exposure-general-tab/geologic-exposure-general-tab-model';
import { GeologicExposureLocationTabModel } from '@components/GeologicExposure/geologic-exposure-location-tab/geologic-exposure-location-tab-model';
import { Util } from '@util/app.util';

// This model is used for General, Location Geologic Exposure Information Tab
export class GeologicExposureInformationModel {
  public generalTab: GeologicExposureGeneralTabModel;
  public locationTab: GeologicExposureLocationTabModel;
  geologicExposIndexKey: string;
  rangeEastWestInd: string;
  createTs: string;
  modifyTs: string;
  createUserName: string;
  modifyUserName: string;
  quarterKey: string;
  locationSourceText: string;
  bhDataConfidentialInd: boolean;
  confidentialityExpireDate: any;

  constructor(data?) {
    this.generalTab = new GeologicExposureGeneralTabModel(data ? data : null);
    this.locationTab = new GeologicExposureLocationTabModel(data ? data : null);
    this.createTs = data
      ? data.createTs
        ? data.createTs
        : Util.getSysCreateTs()
      : Util.getSysCreateTs();
    this.modifyTs = data
      ? data.modifyTs
        ? data.modifyTs
        : Util.getSysCreateTs()
      : Util.getSysCreateTs();
    this.createUserName = data
      ? data.createUserName
        ? data.createUserName
        : localStorage.getItem('userID')
      : localStorage.getItem('userID');
    this.modifyUserName = data
      ? data.modifyUserName
        ? data.modifyUserName
        : localStorage.getItem('userID')
      : localStorage.getItem('userID');
    this.geologicExposIndexKey = data
      ? data.geologicExposIndexKey
        ? data.geologicExposIndexKey
        : ''
      : '';
  }

  getSaveData(data: any) {
    let quarts = [];
    quarts.push(data.locationTab.quart1);
    quarts.push(data.locationTab.quart2);
    quarts.push(data.locationTab.quart3);
    quarts.push(data.locationTab.quart4);
    let quartCode = quarts.join(',');

    let objBhIndex: any = {};
    objBhIndex.geologicExposIndexe = {};

    objBhIndex.geologicExposIndexe.geologicExposIndexKey =
      data.geologicExposIndexKey;
    objBhIndex.geologicExposIndexe.modifyUserName = data.modifyUserName;
    objBhIndex.geologicExposIndexe.createUserName = data.createUserName;
    objBhIndex.geologicExposIndexe.createTs = data.createTs;
    //objBhIndex.geologicExposIndexe.modifyTs = Util.getSysCreateTs();

    //General Tab
    objBhIndex.geologicExposIndexe.exposureNbr = data.generalTab.exposureNbr;
    //objBhIndex.geologicExposIndexe.exposureNbr = data.generalTab.exposureNbr;  //Todo - Change object (LocalityId)
    objBhIndex.geologicExposIndexe.localitySiteName =
      data.generalTab.localitySiteName;
    objBhIndex.geologicExposIndexe.alternateIdName =
      data.generalTab.alternateIdName;
    objBhIndex.geologicExposIndexe.usgsLocalityText =
      data.generalTab.usgsLocalityText;
    objBhIndex.geologicExposIndexe.commentText = data.generalTab.commentText;

    //Todo -- UI mapping padding

    if (
      data.generalTab.locAccuracyKey != '0' &&
      data.generalTab.locAccuracyKey != ''
    ) {
      objBhIndex.geologicExposIndexe.locAccuracyCode = {
        locAccuracyKey: data.generalTab.locAccuracyKey,
      };
    }
    //Todo -- UI mapping padding
    if (
      data.locationTab.quadrangleMapKey != '0' &&
      data.locationTab.quadrangleMapKey != '' &&
      data.locationTab.quadrangleMapKey != null
    ) {
      objBhIndex.geologicExposIndexe.quadrangleMapCode = {
        quadrangleMapKey: data.locationTab.quadrangleMapKey,
      };
    }

    //Todo -- UI mapping padding
    if (
      data.generalTab.coordinateMethodId != '0' &&
      data.generalTab.coordinateMethodId != ''
    ) {
      objBhIndex.geologicExposIndexe.coordinateMethodCodes = {
        coordinateMethodId: data.generalTab.coordinateMethodId,
      };
    }

    if (data.generalTab.internalPublicationKey != '') {
      objBhIndex.bhPublicationAssoc = {};
      objBhIndex.bhPublicationAssoc.bhPublicationAssocKey =
        data.generalTab.bhPublicationAssocKey;
      objBhIndex.bhPublicationAssoc.internalPublication = {
        internalPublicationKey: data.generalTab.internalPublicationKey,
      };
      objBhIndex.bhPublicationAssoc.publicationType =
        data.generalTab.publicationType;
      objBhIndex.bhPublicationAssoc.createTs = data.createTs;
      objBhIndex.bhPublicationAssoc.createUserName = data.createUserName;
      //objBhIndex.bhPublicationAssoc.modifyTs = Util.getSysCreateTs();   //Todo - Not available in API
      objBhIndex.bhPublicationAssoc.modifyUserName = localStorage.getItem(
        'userID'
      );
    }

    if (
      data.generalTab.geologicExposTypeKey != '0' &&
      data.generalTab.geologicExposTypeKey != ''
    ) {
      objBhIndex.geologicExposIndexe.geologicExposTypeCode = {
        geologicExposTypeKey: data.generalTab.geologicExposTypeKey,
      };
    }

    if (
      data.generalTab.geologicExposStatusKey != '0' &&
      data.generalTab.geologicExposStatusKey != ''
    ) {
      objBhIndex.geologicExposIndexe.geologicExposStatusCode = {
        geologicExposStatusKey: data.generalTab.geologicExposStatusKey,
      };
    }

    if (
      data.generalTab.waterMgmtDistrictKey != '0' &&
      data.generalTab.waterMgmtDistrictKey != ''
    ) {
      objBhIndex.geologicExposIndexe.waterMgmtDistrictCode = {
        waterMgmtDistrictKey: data.generalTab.waterMgmtDistrictKey,
      };
    }
    //end General Tab

    //location tab
    objBhIndex.geologicExposIndexe.latitudeDecimalDegreesNbr =
      data.locationTab.latitudeDecimalDegreesNbr;
    objBhIndex.geologicExposIndexe.latitudeDegreesNbr =
      data.locationTab.latitudeDegreesNbr;
    objBhIndex.geologicExposIndexe.latitudeDirectionText =
      data.locationTab.latitudeDirectionText;
    objBhIndex.geologicExposIndexe.latitudeMinutesNbr =
      data.locationTab.latitudeMinutesNbr;
    objBhIndex.geologicExposIndexe.latitudeSecondsNbr =
      data.locationTab.latitudeSecondsNbr;
    objBhIndex.geologicExposIndexe.longitudeDecimalDegreesNbr =
      data.locationTab.longitudeDecimalDegreesNbr;
    objBhIndex.geologicExposIndexe.longitudeDegreesNbr =
      data.locationTab.longitudeDegreesNbr;
    objBhIndex.geologicExposIndexe.longitudeDirectionText =
      data.locationTab.longitudeDirectionText;
    objBhIndex.geologicExposIndexe.longitudeMinutesNbr =
      data.locationTab.longitudeMinutesNbr;
    objBhIndex.geologicExposIndexe.longitudeSecondsNbr =
      data.locationTab.longitudeSecondsNbr;

    //Db Issue commented
    objBhIndex.geologicExposIndexe.townshipNorthSouthInd = 'N';
    //objBhIndex.geologicExposIndexe.townshipNorthSouthInd = data.locationTab.townshipNorthSouthInd;
    objBhIndex.geologicExposIndexe.rangeEastWestInd = 'E';
    //objBhIndex.geologicExposIndexe.rangeEastWestInd = data.locationTab.rangeEastWestInd;
    objBhIndex.geologicExposIndexe.sectionNbr = data.locationTab.sectionNbr;
    objBhIndex.geologicExposIndexe.quarterCode = quartCode;

    (objBhIndex.geologicExposIndexe.locationVerifiedDate = data.locationTab
      .locationVerifiedDate
      ? Util.DateFormatFromUI(data.locationTab.locationVerifiedDate)
      : null),
      (objBhIndex.geologicExposIndexe.townshipNbr =
        data.locationTab.townshipNbr);
    objBhIndex.geologicExposIndexe.rangeNbr = data.locationTab.rangeNbr;

    //Todo Missing in API
    if (
      data.locationTab.apiStateCodeKey != '0' &&
      data.locationTab.apiStateCodeKey != ''
    ) {
      objBhIndex.geologicExposIndexe.apiStateCode = {
        apiStateKey: data.locationTab.apiStateCodeKey,
      };
    }

    if (
      data.locationTab.apiCountyKey != '0' &&
      data.locationTab.apiCountyKey != ''
    ) {
      objBhIndex.geologicExposIndexe.apiCountyCode = {
        apiCountyKey: data.locationTab.apiCountyKey,
      };
    }

    if (
      data.locationTab.fgsDatumCodeKeyHoriz != '0' &&
      data.locationTab.fgsDatumCodeKeyHoriz != ''
    ) {
      objBhIndex.geologicExposIndexe.fgsDatumCode = {
        fgsDatumKey: data.locationTab.fgsDatumCodeKeyHoriz,
      };
    }

    objBhIndex.geologicExposIndexe.coordinateMethodCodes = {
      coordinateMethodId: 'CSUR',
    };
    objBhIndex.geologicExposIndexe.waterMgmtDistrictCode = {
      waterMgmtDistrictKey: 1,
    };
    objBhIndex.geologicExposIndexe.quadrangleMapCode = { quadrangleMapKey: 1 };
    objBhIndex.geologicExposIndexe.locAccuracyCode = { locAccuracyKey: 22 };
    objBhIndex.geologicExposIndexe.geologicExposTypeCode = {
      geologicExposTypeKey: 1,
    };
    return objBhIndex;
  }
}
