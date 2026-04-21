import { Util } from '@util/app.util';

export class GeologicExposureGeneralTabModel {
  exposureNbr: string;
  oldexposureNbr: string;
  localitySiteName: string;
  alternateIdName: string;
  geologicExposTypeKey: string;
  usgsLocalityText: string;
  geologicExposStatusKey: string;
  waterMgmtDistrictKey: string;
  bhPublicationAssocKey: string;
  internalPublicationKey: string;
  publicationType: string;
  publicationArray: any[];
  commentText: string;
  locAccuracyKey: string;
  coordinateMethodId: string;
  shortName: string;
  showExposureIderror: boolean = false;

  constructor(data?) {
    this.publicationArray = [];
    this.exposureNbr = data ? (data.exposureNbr ? data.exposureNbr : '') : '';
    this.oldexposureNbr = data
      ? data.exposureNbr
        ? data.exposureNbr
        : ''
      : '';
    this.localitySiteName = data
      ? data.localitySiteName
        ? data.localitySiteName
        : ''
      : '';
    this.alternateIdName = data
      ? data.alternateIdName
        ? data.alternateIdName
        : ''
      : '';
    this.geologicExposTypeKey = data
      ? data.geologicExposTypeKey
        ? data.geologicExposTypeKey
        : ''
      : '';
    this.usgsLocalityText = data
      ? data.usgsLocalityText
        ? data.usgsLocalityText
        : ''
      : '';
    this.geologicExposStatusKey = data
      ? data.geologicExposStatusKey
        ? data.geologicExposStatusKey
        : ''
      : '';
    this.waterMgmtDistrictKey = data
      ? data.waterMgmtDistrictKey
        ? data.waterMgmtDistrictKey
        : ''
      : '';
    this.bhPublicationAssocKey = data
      ? data.bhPublicationAssocKey
        ? data.bhPublicationAssocKey
        : ''
      : '';
    this.internalPublicationKey = data
      ? data.internalPublicationKey
        ? data.internalPublicationKey
        : ''
      : '';
    this.publicationType = data
      ? data.internalPublicationKey
        ? data.internalPublicationKey
        : ''
      : '';
    this.commentText = data ? (data.commentText ? data.commentText : '') : '';
    this.locAccuracyKey = data
      ? data.locAccuracyKey
        ? data.locAccuracyKey
        : ''
      : '';
    this.coordinateMethodId = data
      ? data.coordinateMethodId
        ? data.coordinateMethodId
        : ''
      : '';
    this.shortName = data ? (data.shortName ? data.shortName : '') : '';
    this.showExposureIderror = data
      ? data.showExposureIderror
        ? data.showExposureIderror
        : false
      : false;
  }
}
