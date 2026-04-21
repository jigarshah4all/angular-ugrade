import { Util } from '@util/app.util';

export class MseriesSampleInfoGeneralTabModel {
  subsampleId: string;
  sampleId: string;
  // bhPublicationAssocKey: string;
  bhPublicationAssocKey: Array<any> = [];
  internalProjectKey: string;
  bhProjectAssocKey: string;
  sampleCollectedDate: any;
  sampleCollectedYearNbr: string;
  sampleCollectedByName: string;
  landOwnerName: string;
  exposureId: string;
  MiscCode: string;
  mSeriesCardMissingInd: boolean;
  fieldBookUrlText: string;
  commentText: string;
  fgsProgramAreaKey: string;
  specimenTypeKey: string;
  waterMgmtDistrictKey: string;
  alternateIdName: string;
  internalProject: string;
  verifiedMsIndexKey: any;
  localityShortName: string;
  // publicationType: string;
  publicationType: Array<any> = [];
  publicationTypeDisplayString: string = '';
  // internalPublicationKey: string;
  internalPublicationKey: Array<any> = [];

  exposureDisplayString = '';
  geologicExposIndexKey;

  constructor(data?) {
    if (data && data.geologicExposIndexKey) {
    }
    this.geologicExposIndexKey = data
      ? data.geologicExposIndexKey
        ? data.geologicExposIndexKey
        : ''
      : '';
    this.subsampleId = data ? (data.subsampleId ? data.subsampleId : '') : '';
    this.sampleId = data ? (data.sampleId ? data.sampleId : '') : '';
    this.commentText = data ? (data.commentText ? data.commentText : '') : '';
    this.bhProjectAssocKey = data
      ? data.bhProjectAssocKey
        ? data.bhProjectAssocKey
        : ''
      : '';
    // this.bhPublicationAssocKey = data
    //   ? data.bhPublicationAssocKey
    //     ? data.bhPublicationAssocKey
    //     : ''
    //   : '';
    this.verifiedMsIndexKey = data
      ? data.verifiedMsIndexKey
        ? data.verifiedMsIndexKey
        : ''
      : '';
    this.bhPublicationAssocKey = data
      ? data.bhPublicationAssocKey
        ? this.bhPublicationAssocKey.concat(data.bhPublicationAssocKey)
        : this.bhPublicationAssocKey
      : [];
    this.sampleCollectedByName = data
      ? data.sampleCollectedByName
        ? data.sampleCollectedByName
        : ''
      : '';
    this.landOwnerName = data
      ? data.landOwnerName
        ? data.landOwnerName
        : ''
      : '';
    this.exposureId = data ? (data.exposureId ? data.exposureId : '') : '';
    this.MiscCode = data
      ? data.miscCodeUnknownOriginText
        ? data.miscCodeUnknownOriginText
        : ''
      : '';
    this.alternateIdName = data
      ? data.alternateIdName
        ? data.alternateIdName
        : ''
      : '';
    this.sampleCollectedDate = data
      ? data.sampleCollectedDate
        ? { date: Util.StringToDatePickerMoment(data.sampleCollectedDate) }
        : null
      : null;
    this.sampleCollectedYearNbr = data
      ? data.sampleCollectedYearNbr
        ? data.sampleCollectedYearNbr
        : null
      : null;
    this.fgsProgramAreaKey = data
      ? data.fgsProgramAreaKey
        ? data.fgsProgramAreaKey
        : ''
      : '';
    this.specimenTypeKey = data
      ? data.specimenTypeKey
        ? data.specimenTypeKey
        : '0'
      : '0';
    this.waterMgmtDistrictKey = data
      ? data.waterMgmtDistrictKey
        ? data.waterMgmtDistrictKey
        : ''
      : '';
    this.internalProjectKey = data
      ? data.internalProjectKey
        ? data.internalProjectKey
        : ''
      : '';
    this.internalProject = data
      ? data.internalProject
        ? data.internalProject
        : ''
      : '';
    this.exposureDisplayString = data
      ? data.exposureDisplayString
        ? data.exposureDisplayString
        : ''
      : '';
    // this.publicationType = data
    //   ? data.internalPublicationKey
    //     ? data.internalPublicationKey
    //     : ''
    //   : '';

    this.publicationType = data
      ? data.internalPublicationKey
        ? this.publicationType.concat(data.internalPublicationKey)
        : this.publicationType
      : [];
    this.mSeriesCardMissingInd = data
      ? data.mSeriesCardMissingInd == 'Y'
        ? true
        : false
      : false;
    this.fieldBookUrlText = data
      ? data.fieldBookUrlText
        ? data.fieldBookUrlText
        : ''
      : '';
    this.localityShortName = data
      ? data.localityShortName
        ? data.localityShortName
        : ''
      : '';
    // this.internalPublicationKey = data
    //   ? data.internalPublicationKey
    //     ? data.internalPublicationKey
    //     : ''
    //   : '';
    if (data && data.internalPublicationKey)
      this.internalPublicationKey = data
        ? data.internalPublicationKey
          ? this.internalPublicationKey.concat(data.internalPublicationKey)
          : this.internalPublicationKey
        : [];

    this.publicationTypeDisplayString =
      `${this.publicationType.length} record(s): ` +
      this.publicationType
        .map(
          (publication) =>
            `${publication.internalPublicationKey} - ${publication.titleText}`
        )
        .join(', ');
  }
}
