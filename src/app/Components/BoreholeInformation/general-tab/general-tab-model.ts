import { Util } from '@util/app.util';

export class GeneralTabModel {
  wellName: string;
  ownerName: string;
  waterMgmtDistrictCodeKey: string;
  bhTypeCodeKey: string;
  bhUsageCodeKey: string;
  bhStatusCodeKey: string;
  statusDate: any;
  fgsProgramAreaCodeKey: string;
  wmdSiteId: string;
  commentText: string;
  alternateDesignationText: string;
  wacsFacilityId: string;
  injectionWellId: string;
  monitorWellTestsite: string;
  fluwidId: string;
  usgsSiteNbr: string;
  oilAndGasApiNbr: string;
  // bhPublicationAssocKey: string;
  bhPublicationAssocKey: Array<any> = [];
  bhProjectAssocKey: string;
  // publicationType: string;
  publicationType: Array<any> = [];
  publicationTypeDisplayString: string = '';
  internalProjectKey: string;
  internalProject: string;
  // internalPublicationKey: string;
  internalPublicationKey: Array<any> = [];
  boreholeSampleName: string;
  boreholeSampleNumber: string;
  bhverifiedIndexkey: string;
  verifiedBhIndexKey;
  wBoreholeNbr;

  constructor(data?) {
    this.wBoreholeNbr = data
      ? data.wBoreholeNbr
        ? 'W-' + data.wBoreholeNbr
        : ''
      : '';
    this.verifiedBhIndexKey = data
      ? data.verifiedBhIndexKey
        ? data.verifiedBhIndexKey
        : ''
      : '';
    this.bhverifiedIndexkey = data
      ? data.bhverifiedIndexkey
        ? data.bhverifiedIndexkey
        : ''
      : '';
    this.wellName = data ? (data.wellName ? data.wellName : '') : '';
    this.ownerName = data ? (data.ownerName ? data.ownerName : '') : '';
    this.waterMgmtDistrictCodeKey = data
      ? data.waterMgmtDistrictCodeKey
        ? data.waterMgmtDistrictCodeKey
        : ''
      : '';
    //this.statusDate = data ? data.statusDate ? { date: Util.StringToDatePickerMoment(data.waterMgmtDistrictCodeKey) } : null : null;
    this.statusDate = data
      ? data.statusDate
        ? { date: Util.StringToDatePickerMoment(data.statusDate) }
        : ''
      : '';
    this.bhTypeCodeKey = data
      ? data.bhTypeCodeKey
        ? data.bhTypeCodeKey
        : ''
      : '';
    this.bhUsageCodeKey = data
      ? data.bhUsageCodeKey
        ? data.bhUsageCodeKey
        : ''
      : '';
    this.bhStatusCodeKey = data
      ? data.bhStatusCodeKey
        ? data.bhStatusCodeKey
        : ''
      : '';
    this.fgsProgramAreaCodeKey = data
      ? data.fgsProgramAreaCodeKey
        ? data.fgsProgramAreaCodeKey
        : ''
      : '';
    this.wmdSiteId = data ? (data.wmdSiteId ? data.wmdSiteId : '') : '';
    this.commentText = data ? (data.commentText ? data.commentText : '') : '';
    this.alternateDesignationText = data
      ? data.alternateDesignationText
        ? data.alternateDesignationText
        : ''
      : '';
    this.wacsFacilityId = data
      ? data.wacsFacilityId
        ? data.wacsFacilityId
        : ''
      : '';
    this.injectionWellId = data
      ? data.injectionWellId
        ? data.injectionWellId
        : ''
      : '';
    this.monitorWellTestsite = data
      ? data.monitorWellTestsiteId
        ? data.monitorWellTestsiteId
        : ''
      : '';
    this.fluwidId = data ? (data.fluwidId ? data.fluwidId : '') : '';
    this.usgsSiteNbr = data ? (data.usgsSiteNbr ? data.usgsSiteNbr : '') : '';
    this.oilAndGasApiNbr = data
      ? data.oilAndGasApiNbr
        ? data.oilAndGasApiNbr
        : ''
      : '';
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
    this.bhPublicationAssocKey = data
      ? data.bhPublicationAssocKey
        ? this.bhPublicationAssocKey.concat(data.bhPublicationAssocKey)
        : this.bhPublicationAssocKey
      : [];
    // this.publicationType = data
    //   ? data.publicationType
    //     ? data.publicationType
    //     : ''
    //   : '';

    this.publicationType = data
      ? data.internalPublicationKey
        ? this.publicationType.concat(data.internalPublicationKey)
        : this.publicationType
      : [];
    this.internalProject = data
      ? data.internalProject
        ? data.internalProject
        : ''
      : '';
    this.internalProjectKey = data
      ? data.internalProjectKey
        ? data.internalProjectKey
        : ''
      : '';
    this.boreholeSampleNumber = data
      ? data.boreholeSampleNumber
        ? data.boreholeSampleNumber
        : ''
      : '';
    // this.internalPublicationKey = data
    //   ? data.internalPublicationKey
    //     ? data.internalPublicationKey
    //     : ''
    //   : '';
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
