import { MseriesSampleInfoGeneralTabModel } from '@components/MSeriesSampleInformation/Mseries-sample-info-general-tab/mseries-sample-info-general-tab-model';
import { MseriesSampleInfoLocationTabModel } from '@components/MSeriesSampleInformation/Mseries-sample-info-location-tab/mseries-sample-info-location-tab-model';
import { MseriesSampleInfoAnalysisTabModel } from '@components/MSeriesSampleInformation/mseries-sample-info-analysis-tab/mseries-sample-info-analysis-tab-model';
import { Util } from '@util/app.util';

// This model is used for General, Location and Drilling borehole Information Tab
export class MseriesSampleInformationModel {
  public generalTab: MseriesSampleInfoGeneralTabModel;
  public locationTab: MseriesSampleInfoLocationTabModel;
  public analysisTab: MseriesSampleInfoAnalysisTabModel;
  rangeEastWestInd: string;
  fgsDrillOpsInd: string;
  drillCompanyKey: string;
  createTs: string;
  modifyTs: string;
  createUserName: string;
  modifyUserName: string;
  quadrangleMapKey: string;
  quarterKey: string;
  VertfgsDatumKey: string;
  locAccuracyKey: string;
  locVerMethodKey: string;
  verifiedMsIndexKey: string;
  locationSourceText: string;
  bhDataConfidentialInd: boolean;
  confidentialityExpireDate: any;
  mSeriesNbr: any;
  stgMsIndexKey: any;
  createaTs: any;
  CreateUserName: any;

  constructor(data?) {
    this.generalTab = new MseriesSampleInfoGeneralTabModel(data ? data : null);
    this.locationTab = new MseriesSampleInfoLocationTabModel(
      data ? data : null
    );
    this.analysisTab = new MseriesSampleInfoAnalysisTabModel(
      data ? data : null
    );
    this.fgsDrillOpsInd = data
      ? data.fgsDrillOpsInd
        ? data.fgsDrillOpsInd
        : ''
      : '';
    this.drillCompanyKey = data
      ? data.drillCompanyKey
        ? data.drillCompanyKey
        : ''
      : '';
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
    this.quadrangleMapKey = data
      ? data.quadrangleMapKey
        ? data.quadrangleMapKey
        : ''
      : '';
    this.quarterKey = data ? (data.quarterKey ? data.quarterKey : '') : '';
    this.VertfgsDatumKey = data
      ? data.VertfgsDatumKey
        ? data.VertfgsDatumKey
        : ''
      : '';
    this.locAccuracyKey = data
      ? data.locAccuracyKey
        ? data.locAccuracyKey
        : ''
      : '';
    this.locVerMethodKey = data
      ? data.locVerMethodKey
        ? data.locVerMethodKey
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
    this.verifiedMsIndexKey = data
      ? data.verifiedMsIndexKey
        ? data.verifiedMsIndexKey
        : '0'
      : '0';
    this.stgMsIndexKey = data
      ? data.stgMsIndexKey
        ? data.stgMsIndexKey
        : '0'
      : '0';
    this.mSeriesNbr = data ? (data.mSeriesNbr ? data.mSeriesNbr : '') : '';
  }

  public getSaveData(data: any, screenName: any) {
    let quarts = [];
    let updateUser = localStorage.getItem('userID');
    quarts.push(data.locationTab.quart1);
    quarts.push(data.locationTab.quart2);
    quarts.push(data.locationTab.quart3);
    quarts.push(data.locationTab.quart4);
    let quartCode = quarts.join(',');
    let objBhIndex: any = {};

    if (screenName == 'vhIndex') {
      objBhIndex.verifiedMsIndexe = {};
      //objBhIndex.bhProjectAssoc = {};
      //objBhIndex.bhPublicationAssoc = {};
      //objBhIndex.indexFossilAssoc = {};
      if (data.verifiedMsIndexKey != '0') {
        objBhIndex.verifiedMsIndexe.verifiedMsIndexKey =
          data.verifiedMsIndexKey;
        objBhIndex.verifiedMsIndexe.modifyUserName = data.modifyUserName;
        objBhIndex.verifiedMsIndexe.createUserName = data.createUserName;
        objBhIndex.verifiedMsIndexe.createTs = data.createTs;
        objBhIndex.verifiedMsIndexe.modifyTs = Util.getSysCreateTs();
      } else {
        objBhIndex.verifiedMsIndexe.createUserName = updateUser;
        objBhIndex.verifiedMsIndexe.createTs = Util.getSysCreateTs();
      }
      //General Tab
      objBhIndex.verifiedMsIndexe.mSeriesNbr = data.mSeriesNbr;
      objBhIndex.verifiedMsIndexe.subsampleId = data.generalTab.subsampleId;
      objBhIndex.verifiedMsIndexe.sampleId = data.generalTab.sampleId;
      objBhIndex.verifiedMsIndexe.sampleCollectedDate = Util.DateFormatFromUI(
        data.generalTab.sampleCollectedDate
      );
      objBhIndex.verifiedMsIndexe.sampleCollectedYearNbr =
        data.generalTab.sampleCollectedYearNbr;
      objBhIndex.verifiedMsIndexe.sampleCollectedByName =
        data.generalTab.sampleCollectedByName;
      objBhIndex.verifiedMsIndexe.landOwnerName = data.generalTab.landOwnerName;
      objBhIndex.verifiedMsIndexe.miscCodeUnknownOriginText =
        data.generalTab.MiscCode;
      objBhIndex.verifiedMsIndexe.alternateIdName =
        data.generalTab.alternateIdName;
      objBhIndex.verifiedMsIndexe.mSeriesCardMissingInd = data.generalTab
        .mSeriesCardMissingInd
        ? 'Y'
        : 'N';
      objBhIndex.verifiedMsIndexe.commentText = data.generalTab.commentText;
      objBhIndex.verifiedMsIndexe.localityShortName =
        data.generalTab.localityShortName;
      objBhIndex.verifiedMsIndexe.fieldBookUrlText =
        data.generalTab.fieldBookUrlText;
      //objBhIndex.verifiedMsIndexe.exposureId = data.generalTab.exposureId;
      if (data.generalTab.exposureId != '') {
        objBhIndex.verifiedMsIndexe.geologicExposIndexe = {
          geologicExposIndexKey: data.generalTab.geologicExposIndexKey,
        };
      }
      if (data.generalTab.bhProjectAssocKey != '') {
        objBhIndex.bhProjectAssoc = {};
        objBhIndex.bhProjectAssocKey = data.generalTab.bhProjectAssocKey;
        objBhIndex.bhProjectAssoc.internalProject = {
          internalProjectKey: data.generalTab.internalProjectKey,
        };
        if (data.verifiedMsIndexKey != '0') {
          objBhIndex.bhProjectAssoc.createTs = data.createTs;
          objBhIndex.bhProjectAssoc.createUserName = data.createUserName;
          objBhIndex.bhProjectAssoc.modifyTs = Util.getSysCreateTs();
          objBhIndex.bhProjectAssoc.modifyUserName = updateUser;
        } else {
          objBhIndex.bhProjectAssoc.createTs = Util.getSysCreateTs();
          objBhIndex.bhProjectAssoc.createUserName = updateUser;
        }
      }
      if (data.generalTab.bhPublicationAssocKey != '') {
        objBhIndex.bhPublicationAssoc = data.generalTab.publicationType.map(
          (publication) => ({
            internalPublication: {
              internalPublicationKey: publication.internalPublicationKey,
            },
            createUserName: localStorage.getItem('userID'),
          })
        );
        // objBhIndex.bhPublicationAssoc = {};
        // objBhIndex.bhPublicationAssoc.bhPublicationAssocKey =
        //   data.generalTab.bhPublicationAssocKey;
        // if (data.generalTab.internalPublicationKey) {
        //   objBhIndex.bhPublicationAssoc.internalPublication = {
        //     internalPublicationKey: data.generalTab.internalPublicationKey,
        //   };
        // }
        // if (data.verifiedMsIndexKey != '0') {
        //   objBhIndex.bhPublicationAssoc.createTs = data.createTs;
        //   objBhIndex.bhPublicationAssoc.createUserName = data.createUserName;
        //   objBhIndex.bhPublicationAssoc.modifyTs = Util.getSysCreateTs();
        //   objBhIndex.bhPublicationAssoc.modifyUserName = updateUser;
        // } else {
        //   objBhIndex.bhPublicationAssoc.createTs = Util.getSysCreateTs();
        //   objBhIndex.bhPublicationAssoc.createUserName = updateUser;
        // }
      }
      if (
        data.analysisTab.indexFossilKey &&
        data.analysisTab.indexFossilKey.length > 0
      ) {
        if (data.verifiedMsIndexKey != '0' || data.stgMsIndexKey != '0') {
          this.createaTs = data.createTs;
          this.CreateUserName = data.createUserName;
        } else {
          this.createaTs = Util.getSysCreateTs();
          this.CreateUserName = updateUser;
        }

        objBhIndex.indexFossilAssocs = [];
        if (data.analysisTab.indexFossilKey.length > 0) {
          objBhIndex.indexFossilAssocs = data.analysisTab.indexFossilKey.map(
            (fossil) => ({
              indexFossilCode: {
                indexFossilKey: fossil,
              },
              createTs: this.createaTs,
              createUserName: this.CreateUserName,
            })
          );
        }
      }

      if (
        data.generalTab.fgsProgramAreaKey != '0' &&
        data.generalTab.fgsProgramAreaKey != ''
      ) {
        objBhIndex.verifiedMsIndexe.fgsProgramAreaCode = {
          fgsProgramAreaKey: data.generalTab.fgsProgramAreaKey,
        };
      }
      if (
        data.generalTab.specimenTypeKey != '0' &&
        data.generalTab.specimenTypeKey != ''
      ) {
        objBhIndex.verifiedMsIndexe.specimenTypeCode = {
          specimenTypeKey: data.generalTab.specimenTypeKey,
        };
      }
      if (
        data.generalTab.waterMgmtDistrictKey != '0' &&
        data.generalTab.waterMgmtDistrictKey != ''
      ) {
        objBhIndex.verifiedMsIndexe.waterMgmtDistrictCode = {
          waterMgmtDistrictKey: data.generalTab.waterMgmtDistrictKey,
        };
      }
      //end General Tab

      //location tab
      objBhIndex.verifiedMsIndexe.latitudeDegreesNbr =
        data.locationTab.latitudeDegreesNbr;
      objBhIndex.verifiedMsIndexe.latitudeDirectionText =
        data.locationTab.latitudeDirectionText;
      objBhIndex.verifiedMsIndexe.latitudeMinutesNbr =
        data.locationTab.latitudeMinutesNbr;
      objBhIndex.verifiedMsIndexe.latitudeSecondsNbr =
        data.locationTab.latitudeSecondsNbr;
      objBhIndex.verifiedMsIndexe.longitudeDegreesNbr =
        data.locationTab.longitudeDegreesNbr;
      objBhIndex.verifiedMsIndexe.longitudeDirectionText =
        data.locationTab.longitudeDirectionText;
      objBhIndex.verifiedMsIndexe.longitudeMinutesNbr =
        data.locationTab.longitudeMinutesNbr;
      objBhIndex.verifiedMsIndexe.longitudeSecondsNbr =
        data.locationTab.longitudeSecondsNbr;

      let decimalDegreee: any = [];
      decimalDegreee = Util.Convert_LatLong(
        +data.locationTab.latitudeDegreesNbr,
        +data.locationTab.latitudeMinutesNbr,
        +data.locationTab.latitudeSecondsNbr,
        data.locationTab.latitudeDirectionText,
        +data.locationTab.longitudeDegreesNbr,
        +data.locationTab.longitudeMinutesNbr,
        +data.locationTab.longitudeSecondsNbr,
        data.locationTab.longitudeDirectionText
      );

      objBhIndex.verifiedMsIndexe.latitudeDecimalDegreesNbr = data.locationTab.latitudeDecimalDegreesNbr;
      objBhIndex.verifiedMsIndexe.longitudeDecimalDegreesNbr = data.locationTab.longitudeDecimalDegreesNbr;

      objBhIndex.verifiedMsIndexe.offshoreInd = data.locationTab.offshoreInd
        ? 'Y'
        : 'N';
      objBhIndex.verifiedMsIndexe.townshipNorthSouthInd =
        data.locationTab.townshipNorthSouthInd;
      objBhIndex.verifiedMsIndexe.rangeEastWestInd =
        data.locationTab.rangeEastWestInd;
      objBhIndex.verifiedMsIndexe.sectionNbr = data.locationTab.sectionNbr;
      objBhIndex.verifiedMsIndexe.quarterCode = quartCode;
      objBhIndex.verifiedMsIndexe.documentElevationInFtNbr =
        data.locationTab.documentElevationInFtNbr;
      //Db Issue
      (objBhIndex.verifiedMsIndexe.locationVerifiedDate = data.locationTab
        .locationVerifiedDate
        ? Util.DateFormatFromUI(data.locationTab.locationVerifiedDate)
        : ''),
        (objBhIndex.verifiedMsIndexe.locationVerifiedByName =
          data.locationTab.locationVerifiedByName);
      objBhIndex.verifiedMsIndexe.locationCommentText =
        data.locationTab.locationCommentText;
      objBhIndex.verifiedMsIndexe.townshipNbr = data.locationTab.townshipNbr;
      objBhIndex.verifiedMsIndexe.rangeNbr = data.locationTab.rangeNbr;
      if (
        data.locationTab.countryKey != '0' &&
        data.locationTab.countryKey != ''
      ) {
        objBhIndex.verifiedMsIndexe.countryCode = {
          countryKey: data.locationTab.countryKey,
        };
      }
      if (
        data.locationTab.apiStateKey != '0' &&
        data.locationTab.apiStateKey != ''
      ) {
        objBhIndex.verifiedMsIndexe.apiStateCode = {
          apiStateKey: data.locationTab.apiStateKey,
        };
      }
      if (
        data.locationTab.apiCountyKey != '0' &&
        data.locationTab.apiCountyKey != ''
      ) {
        objBhIndex.verifiedMsIndexe.apiCountyCode = {
          apiCountyKey: data.locationTab.apiCountyKey,
        };
      }
      if (
        data.locationTab.quadrangleMapCodeKey != '0' &&
        data.locationTab.quadrangleMapCodeKey != ''
      ) {
        objBhIndex.verifiedMsIndexe.quadrangleMapCode = {
          quadrangleMapKey: data.locationTab.quadrangleMapCodeKey,
        };
      }
      if (
        data.locationTab.horizontalDatum != '0' &&
        data.locationTab.horizontalDatum != ''
      ) {
        objBhIndex.verifiedMsIndexe.fgsDatumCodeHoriz = {
          fgsDatumKey: data.locationTab.horizontalDatum,
        };
      }

      if (
        data.locationTab.verticalDatum != '0' &&
        data.locationTab.verticalDatum != ''
      ) {
        objBhIndex.verifiedMsIndexe.fgsDatumCodeVert = {
          fgsDatumKey: data.locationTab.verticalDatum,
        };
      }

      if (
        data.locationTab.fgsDatumCodeKeyHoriz != '0' &&
        data.locationTab.fgsDatumCodeKeyHoriz != ''
      ) {
        objBhIndex.verifiedMsIndexe.acqMethodCodeHoriz = {
          acqMethodKey: data.locationTab.fgsDatumCodeKeyHoriz,
        };
      }

      if (
        data.locationTab.fgsDatumCodeKeyVert != '0' &&
        data.locationTab.fgsDatumCodeKeyVert != ''
      ) {
        objBhIndex.verifiedMsIndexe.acqMethodCodeVert = {
          acqMethodKey: data.locationTab.fgsDatumCodeKeyVert,
        };
      }

      objBhIndex.verifiedMsIndexe.lithologyText =
        data.analysisTab.lithologyText;
      objBhIndex.verifiedMsIndexe.lithologyVerifiedByName =
        data.analysisTab.lithologyVerifiedByName;
      //DB Issue
      (objBhIndex.verifiedMsIndexe.lithologyVerifiedDate = data.analysisTab
        .lithologyVerifiedDate
        ? Util.DateFormatFromUI(data.analysisTab.lithologyVerifiedDate)
        : ''),
        (objBhIndex.verifiedMsIndexe.geochemAnalysisInd = data.analysisTab
          .geochemAnalysisInd
          ? 'Y'
          : 'N');
      objBhIndex.verifiedMsIndexe.grainSizeAnalysisInd = data.analysisTab
        .grainSizeAnalysisInd
        ? 'Y'
        : 'N';
      objBhIndex.verifiedMsIndexe.bedTopDepthNbr =
        data.analysisTab.bedTopDepthNbr;
      objBhIndex.verifiedMsIndexe.bedBottomDepthNbr =
        data.analysisTab.bedBottomDepthNbr;
      objBhIndex.verifiedMsIndexe.bedDepthReferencePointText =
        data.analysisTab.bedDepthReferencePointText;
      objBhIndex.verifiedMsIndexe.mapLabelText = data.analysisTab.mapLabelText;

      if (
        data.analysisTab.formationKey != '0' &&
        data.analysisTab.formationKey != ''
      ) {
        objBhIndex.verifiedMsIndexe.formationCodeForm = {
          formationKey: data.analysisTab.formationKey,
        };
      }
      return objBhIndex;
    } else if (screenName == 'stgIndex') {
      objBhIndex.stgMsIndexe = {};
      //objBhIndex.bhProjectAssoc = {};
      //objBhIndex.bhPublicationAssoc = {};
      //objBhIndex.indexFossilAssoc = {};
      if (data.stgMsIndexKey != '0') {
        objBhIndex.stgMsIndexe.stgMsIndexKey = data.stgMsIndexKey;
        objBhIndex.stgMsIndexe.modifyUserName = localStorage.getItem('userID');
        objBhIndex.stgMsIndexe.createUserName = data.createUserName;
        objBhIndex.stgMsIndexe.createTs = data.createTs;
        objBhIndex.stgMsIndexe.modifyTs = Util.getSysCreateTs();
      } else {
        objBhIndex.stgMsIndexe.createUserName = updateUser;
        objBhIndex.stgMsIndexe.createTs = Util.getSysCreateTs();
      }
      //General Tab
      objBhIndex.stgMsIndexe.subsampleId = data.generalTab.subsampleId;
      objBhIndex.stgMsIndexe.sampleId = data.generalTab.sampleId;
      objBhIndex.stgMsIndexe.sampleCollectedDate = Util.DateFormatFromUI(
        data.generalTab.sampleCollectedDate
      );
      objBhIndex.stgMsIndexe.fieldBookUrlText =
        data.generalTab.fieldBookUrlText;
      objBhIndex.stgMsIndexe.localityShortName =
        data.generalTab.localityShortName;
      objBhIndex.stgMsIndexe.sampleCollectedYearNbr =
        data.generalTab.sampleCollectedYearNbr;
      objBhIndex.stgMsIndexe.sampleCollectedByName =
        data.generalTab.sampleCollectedByName;
      objBhIndex.stgMsIndexe.landOwnerName = data.generalTab.landOwnerName;
      objBhIndex.stgMsIndexe.miscCodeUnknownOriginText =
        data.generalTab.MiscCode;
      objBhIndex.stgMsIndexe.alternateIdName = data.generalTab.alternateIdName;
      objBhIndex.stgMsIndexe.mSeriesCardMissingInd = data.generalTab
        .mSeriesCardMissingInd
        ? 'Y'
        : 'N';
      objBhIndex.stgMsIndexe.commentText = data.generalTab.commentText;
      //objBhIndex.stgMsIndexe.exposureId = data.generalTab.exposureId;
      if (data.generalTab.exposureId != '') {
        objBhIndex.stgMsIndexe.geologicExposIndexe = {
          geologicExposIndexKey: data.generalTab.geologicExposIndexKey,
        };
      }
      if (data.generalTab.bhProjectAssocKey != '') {
        objBhIndex.bhProjectAssoc = {};
        objBhIndex.bhProjectAssoc.internalProject = {
          internalProjectKey: data.generalTab.internalProjectKey,
        };
        if (data.stgMsIndexKey != '0') {
          objBhIndex.bhProjectAssoc.createTs = data.createTs;
          objBhIndex.bhProjectAssoc.createUserName = data.createUserName;
          objBhIndex.bhProjectAssoc.modifyTs = Util.getSysCreateTs();
          objBhIndex.bhProjectAssoc.modifyUserName = localStorage.getItem(
            'userID'
          );
        } else {
          objBhIndex.bhProjectAssoc.createTs = Util.getSysCreateTs();
          objBhIndex.bhProjectAssoc.createUserName = localStorage.getItem(
            'userID'
          );
        }
      }
      if (data.generalTab.publicationType != '') {
        objBhIndex.bhPublicationAssoc = data.generalTab.publicationType.map(
          (publication) => ({
            internalPublication: {
              internalPublicationKey: publication.internalPublicationKey,
            },
            createUserName: localStorage.getItem('userID'),
          })
        );
        // objBhIndex.bhPublicationAssoc = {};
        // //objBhIndex.bhPublicationAssoc.bhPublicationAssocKey = data.generalTab.bhPublicationAssocKey;
        // objBhIndex.bhPublicationAssoc.internalPublication = {
        //   internalPublicationKey: data.generalTab.publicationType,
        // };
        // if (data.stgMsIndexKey != '0') {
        //   objBhIndex.bhPublicationAssoc.createTs = data.createTs;
        //   objBhIndex.bhPublicationAssoc.createUserName = data.createUserName;
        //   objBhIndex.bhPublicationAssoc.modifyTs = Util.getSysCreateTs();
        //   objBhIndex.bhPublicationAssoc.modifyUserName = updateUser;
        // } else {
        //   objBhIndex.bhPublicationAssoc.createTs = Util.getSysCreateTs();
        //   objBhIndex.bhPublicationAssoc.createUserName = updateUser;
        // }
      }
      if (
        data.analysisTab.indexFossilKey &&
        data.analysisTab.indexFossilKey.length > 0
      ) {
        if (data.verifiedMsIndexKey != '0' || data.stgMsIndexKey != '0') {
          this.createaTs = data.createTs;
          this.CreateUserName = data.createUserName;
        } else {
          this.createaTs = Util.getSysCreateTs();
          this.CreateUserName = updateUser;
        }

        objBhIndex.indexFossilAssocs = [];
        if (data.analysisTab.indexFossilKey.length > 0) {
          objBhIndex.indexFossilAssocs = data.analysisTab.indexFossilKey.map(
            (fossil) => ({
              indexFossilCode: {
                indexFossilKey: fossil,
              },
              createTs: this.createaTs,
              createUserName: this.CreateUserName,
            })
          );
        }
      } else if (data.analysisTab.fossilType.length > 0) {
        if (data.verifiedMsIndexKey != '0' || data.stgMsIndexKey != '0') {
          this.createaTs = data.createTs;
          this.CreateUserName = data.createUserName;
        } else {
          this.createaTs = Util.getSysCreateTs();
          this.CreateUserName = updateUser;
        }
        objBhIndex.indexFossilAssocs = [];
        if (data.analysisTab.fossilType.length > 0) {
          objBhIndex.indexFossilAssocs = data.analysisTab.fossilType.map(
            (fossil) => ({
              indexFossilCode: {
                indexFossilKey: fossil.indexFossilKey,
              },
              createTs: this.createaTs,
              createUserName: this.CreateUserName,
            })
          );
        }
      }
      //Db Issue
      //objBhIndex.stgMsIndexe.fgsProgramAreaCode = { "fgsProgramAreaKey": 2 };
      if (
        data.generalTab.fgsProgramAreaKey != '0' &&
        data.generalTab.fgsProgramAreaKey != ''
      ) {
        objBhIndex.stgMsIndexe.fgsProgramAreaCode = {
          fgsProgramAreaKey: data.generalTab.fgsProgramAreaKey,
        };
      }

      if (
        data.generalTab.specimenTypeKey != '0' &&
        data.generalTab.specimenTypeKey != ''
      ) {
        objBhIndex.stgMsIndexe.specimenTypeCode = {
          specimenTypeKey: data.generalTab.specimenTypeKey,
        };
      }
      //Db Issue
      //objBhIndex.stgMsIndexe.waterMgmtDistrictCode = { "waterMgmtDistrictKey": 1 };
      if (
        data.generalTab.waterMgmtDistrictKey != '0' &&
        data.generalTab.waterMgmtDistrictKey != ''
      ) {
        objBhIndex.stgMsIndexe.waterMgmtDistrictCode = {
          waterMgmtDistrictKey: data.generalTab.waterMgmtDistrictKey,
        };
      }

      //end General Tab

      //location tab
      objBhIndex.stgMsIndexe.latitudeDegreesNbr =
        data.locationTab.latitudeDegreesNbr;
      objBhIndex.stgMsIndexe.latitudeDirectionText =
        data.locationTab.latitudeDirectionText;
      objBhIndex.stgMsIndexe.latitudeMinutesNbr =
        data.locationTab.latitudeMinutesNbr;
      objBhIndex.stgMsIndexe.latitudeSecondsNbr =
        data.locationTab.latitudeSecondsNbr;
      objBhIndex.stgMsIndexe.longitudeDegreesNbr =
        data.locationTab.longitudeDegreesNbr;
      objBhIndex.stgMsIndexe.longitudeDirectionText =
        data.locationTab.longitudeDirectionText;
      objBhIndex.stgMsIndexe.longitudeMinutesNbr =
        data.locationTab.longitudeMinutesNbr;
      objBhIndex.stgMsIndexe.longitudeSecondsNbr =
        data.locationTab.longitudeSecondsNbr;

      objBhIndex.stgMsIndexe.latitudeDecimalDegreesNbr = data.locationTab.latitudeDecimalDegreesNbr;
      objBhIndex.stgMsIndexe.longitudeDecimalDegreesNbr = data.locationTab.longitudeDecimalDegreesNbr;

      objBhIndex.stgMsIndexe.offshoreInd = data.locationTab.offshoreInd
        ? 'Y'
        : 'N';
      //Db Issue
      //objBhIndex.stgMsIndexe.townshipNorthSouthInd = "E";
      //objBhIndex.stgMsIndexe.rangeEastWestInd = "N";
      objBhIndex.stgMsIndexe.townshipNorthSouthInd =
        data.locationTab.townshipNorthSouthInd;
      objBhIndex.stgMsIndexe.rangeEastWestInd =
        data.locationTab.rangeEastWestInd;
      objBhIndex.stgMsIndexe.sectionNbr = data.locationTab.sectionNbr;
      objBhIndex.stgMsIndexe.quarterCode = quartCode;
      objBhIndex.stgMsIndexe.documentElevationInFtNbr =
        data.locationTab.documentElevationInFtNbr;
      (objBhIndex.stgMsIndexe.locationVerifiedDate = data.locationTab
        .locationVerifiedDate
        ? Util.DateFormatFromUI(data.locationTab.locationVerifiedDate)
        : null),
        (objBhIndex.stgMsIndexe.locationVerifiedByName =
          data.locationTab.locationVerifiedByName);
      objBhIndex.stgMsIndexe.locationCommentText =
        data.locationTab.locationCommentText;
      objBhIndex.stgMsIndexe.townshipNbr = data.locationTab.townshipNbr;
      objBhIndex.stgMsIndexe.rangeNbr = data.locationTab.rangeNbr;
      if (
        data.locationTab.countryKey != '0' &&
        data.locationTab.countryKey != ''
      ) {
        objBhIndex.stgMsIndexe.countryCode = {
          countryKey: data.locationTab.countryKey,
        };
      }
      if (
        data.locationTab.apiStateKey != '0' &&
        data.locationTab.apiStateKey != ''
      ) {
        objBhIndex.stgMsIndexe.apiStateCode = {
          apiStateKey: data.locationTab.apiStateKey,
        };
      }
      if (
        data.locationTab.apiCountyKey != '0' &&
        data.locationTab.apiCountyKey != ''
      ) {
        objBhIndex.stgMsIndexe.apiCountyCode = {
          apiCountyKey: data.locationTab.apiCountyKey,
        };
      }
      //Db Issue
      //objBhIndex.stgMsIndexe.quadrangleMapCode = { "quadrangleMapKey": 2 };
      if (
        data.locationTab.quadrangleMapCodeKey != '0' &&
        data.locationTab.quadrangleMapCodeKey != ''
      ) {
        objBhIndex.stgMsIndexe.quadrangleMapCode = {
          quadrangleMapKey: data.locationTab.quadrangleMapCodeKey,
        };
      }
      if (
        data.locationTab.horizontalDatum != '0' &&
        data.locationTab.horizontalDatum != ''
      ) {
        objBhIndex.stgMsIndexe.fgsDatumCodeHor = {
          fgsDatumKey: data.locationTab.horizontalDatum,
        };
      }
      //Db Issue
      //objBhIndex.stgMsIndexe.fgsDatumCodeVer = { "fgsDatumKey": 2 };
      if (
        data.locationTab.verticalDatum != '0' &&
        data.locationTab.verticalDatum != ''
      ) {
        objBhIndex.stgMsIndexe.fgsDatumCodeVert = {
          fgsDatumKey: data.locationTab.verticalDatum,
        };
      }

      //Db Issue
      //objBhIndex.stgMsIndexe.acqMethodCodeHoriz = { "acqMethodKey": 1 };
      if (
        data.locationTab.fgsDatumCodeKeyHoriz != '0' &&
        data.locationTab.fgsDatumCodeKeyHoriz != ''
      ) {
        objBhIndex.stgMsIndexe.acqMethodCodeHoriz = {
          acqMethodKey: data.locationTab.fgsDatumCodeKeyHoriz,
        };
      }

      //objBhIndex.stgMsIndexe.acqMethodCodeVert = { "acqMethodKey": 2 };
      if (
        data.locationTab.fgsDatumCodeKeyVert != '0' &&
        data.locationTab.fgsDatumCodeKeyVert != ''
      ) {
        objBhIndex.stgMsIndexe.acqMethodCodeVert = {
          acqMethodKey: data.locationTab.fgsDatumCodeKeyVert,
        };
      }

      //Db Issue
      //objBhIndex.stgMsIndexe.formationCodeMap = { "formationKey": 1 };

      objBhIndex.stgMsIndexe.lithologyText = data.analysisTab.lithologyText;
      objBhIndex.stgMsIndexe.lithologyVerifiedByName =
        data.analysisTab.lithologyVerifiedByName;
      (objBhIndex.stgMsIndexe.lithologyVerifiedDate = data.analysisTab
        .lithologyVerifiedDate
        ? Util.DateFormatFromUI(data.analysisTab.lithologyVerifiedDate)
        : null),
        (objBhIndex.stgMsIndexe.geochemAnalysisInd = data.analysisTab
          .geochemAnalysisInd
          ? 'Y'
          : 'N');
      objBhIndex.stgMsIndexe.grainSizeAnalysisInd = data.analysisTab
        .grainSizeAnalysisInd
        ? 'Y'
        : 'N';
      objBhIndex.stgMsIndexe.bedTopDepthNbr = data.analysisTab.bedTopDepthNbr;
      objBhIndex.stgMsIndexe.bedBottomDepthNbr =
        data.analysisTab.bedBottomDepthNbr;
      objBhIndex.stgMsIndexe.bedDepthReferencePointText =
        data.analysisTab.bedDepthReferencePointText;
      objBhIndex.stgMsIndexe.mapLabelText = data.analysisTab.mapLabelText;

      if (
        data.analysisTab.formationKey != '0' &&
        data.analysisTab.formationKey != ''
      ) {
        objBhIndex.stgMsIndexe.formationCodeForm = {
          formationKey: data.analysisTab.formationKey,
        };
      }
      return objBhIndex;
    }
  }
}
