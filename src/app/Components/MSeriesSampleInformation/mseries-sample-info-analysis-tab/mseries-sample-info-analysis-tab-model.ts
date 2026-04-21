import { Util } from '@util/app.util';
import { BoreholeDocumentProcessingLogComponent } from '@components/BoreholeAccession/borehole-document-processing-log/borehole-document-processing-log.component';

export class MseriesSampleInfoAnalysisTabModel {
  SampleID: string;
  lithologyText: string;
  indexFossil: string;
  Formation: string;
  code: string;
  mapCode: string;
  LithologyVerifiedBy: string;
  LithologyVerifiedon: any;
  TopDepth: string;
  BottomDepth: string;
  ReferencePoint: string;
  lithologyVerifiedDate: any;
  ownerName: string;
  fossilTypeDisplayString: any;
  fossilType: Array<any> = [];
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
  ProjectSampleID: string;
  CollectionBy: string;
  LandOwner: string;
  GeolExposureID: string;
  MiscCode: string;
  AlternateID: string;
  lithologyVerifiedByName: string;
  geochemAnalysisInd: boolean;
  grainSizeAnalysisInd: boolean;
  bedTopDepthNbr: string;
  bedBottomDepthNbr: string;
  formationKey: string;
  formationUnitCode: string;
  mapLabelText: string;
  indexFossilYypeName: string;
  bedDepthReferencePointText: string;
  indexFossilKey: string;
  unitFoundIn: string;
  constructor(data?) {
    this.SampleID = data ? (data.SampleID ? data.SampleID : '') : '';
    this.ownerName = data ? (data.ownerName ? data.ownerName : '') : '';
    this.waterMgmtDistrictCodeKey = data
      ? data.waterMgmtDistrictCodeKey
        ? data.waterMgmtDistrictCodeKey
        : ''
      : '';
    this.statusDate = data
      ? data.statusDate
        ? {
            date: Util.StringToDatePickerMoment(data.waterMgmtDistrictCodeKey),
          }
        : null
      : null;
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
      ? data.monitorWellTestsite
        ? data.monitorWellTestsite
        : ''
      : '';
    this.fluwidId = data ? (data.fluwidId ? data.fluwidId : '') : '';
    this.usgsSiteNbr = data ? (data.usgsSiteNbr ? data.usgsSiteNbr : '') : '';
    this.oilAndGasApiNbr = data
      ? data.oilAndGasApiNbr
        ? data.oilAndGasApiNbr
        : ''
      : '';
    //this.lithologyVerifiedDate = data ? data.lithologyVerifiedDate ? data.lithologyVerifiedDate : "" : "";
    this.lithologyVerifiedDate = data
      ? data.lithologyVerifiedDate
        ? { date: Util.StringToDatePickerMoment(data.lithologyVerifiedDate) }
        : null
      : null;

    this.ProjectSampleID = data
      ? data.ProjectSampleID
        ? data.ProjectSampleID
        : ''
      : '';
    this.CollectionBy = data
      ? data.CollectionBy
        ? data.CollectionBy
        : ''
      : '';
    this.LandOwner = data ? (data.LandOwner ? data.LandOwner : '') : '';
    this.GeolExposureID = data
      ? data.GeolExposureID
        ? data.GeolExposureID
        : ''
      : '';
    this.MiscCode = data ? (data.MiscCode ? data.MiscCode : '') : '';
    this.AlternateID = data ? (data.AlternateID ? data.AlternateID : '') : '';
    this.indexFossil = data
      ? data.indexFossilTypeName
        ? data.indexFossilTypeName
        : ''
      : '';
    this.lithologyText = data
      ? data.lithologyText
        ? data.lithologyText
        : ''
      : '';
    // this.indexFossilKey = data
    //   ? data.indexFossilKey
    //     ? data.indexFossilKey
    //     : ''
    //   : '';
    this.Formation = data ? (data.Formation ? data.Formation : '') : '';
    this.code = data ? (data.code ? data.code : '') : '';
    this.mapCode = data ? (data.mapCode ? data.mapCode : '') : '';
    this.LithologyVerifiedBy = data
      ? data.LithologyVerifiedBy
        ? data.LithologyVerifiedBy
        : ''
      : '';
    this.LithologyVerifiedon = data
      ? data.LithologyVerifiedon
        ? {
            date: Util.StringToDatePickerMoment(data.waterMgmtDistrictCodeKey),
          }
        : null
      : null;
    this.TopDepth = data ? (data.TopDepth ? data.TopDepth : '') : '';
    this.BottomDepth = data ? (data.BottomDepth ? data.BottomDepth : '') : '';
    this.ReferencePoint = data
      ? data.ReferencePoint
        ? data.ReferencePoint
        : ''
      : '';
    this.lithologyVerifiedByName = data
      ? data.lithologyVerifiedByName
        ? data.lithologyVerifiedByName
        : ''
      : '';
    this.formationKey = data
      ? data.formationKey
        ? data.formationKey
        : ''
      : '';
    this.geochemAnalysisInd = data
      ? data.geochemAnalysisInd == 'Y'
        ? true
        : false
      : false;
    this.grainSizeAnalysisInd = data
      ? data.grainSizeAnalysisInd == 'Y'
        ? true
        : false
      : false;
    this.fossilType = data
      ? data.fossilTypeDisplayString
        ? this.fossilType.concat(data.fossilTypeDisplayString)
        : this.fossilType
      : [];

    this.fossilTypeDisplayString =
      `${this.fossilType.length} record(s): ` +
      this.fossilType
        .map((fossil) => `${fossil.indexFossilKey} - ${fossil.speciesText}`)
        .join(', ');

    this.indexFossilKey = data
      ? data.fossilTypeDisplayString
        ? data.fossilTypeDisplayString.map((item) => {
            // const fossil = {
            //   indexFossilKey: ,
            // };
            return item.indexFossilKey;
          })
        : []
      : [];
    //if (data.geochemAnalysisInd == "Y") {
    //  this.geochemAnalysisInd = true;
    //}
    //else {
    //  this.geochemAnalysisInd = false;
    //}
    //if (data.grainSizeAnalysisInd == "Y") {
    //  this.grainSizeAnalysisInd = true;
    //}
    //else {
    //  this.grainSizeAnalysisInd = false;
    //}
    this.bedTopDepthNbr = data
      ? data.bedTopDepthNbr
        ? data.bedTopDepthNbr
        : ''
      : '';
    this.bedBottomDepthNbr = data
      ? data.bedBottomDepthNbr
        ? data.bedBottomDepthNbr
        : ''
      : '';
    this.bedDepthReferencePointText = data
      ? data.bedDepthReferencePointText
        ? data.bedDepthReferencePointText
        : ''
      : '';
    this.formationUnitCode = data
      ? data.formationUnitCode
        ? data.formationUnitCode
        : ''
      : '';
    this.mapLabelText = data
      ? data.mapLabelText
        ? data.mapLabelText
        : ''
      : '';
    this.indexFossilYypeName = data
      ? data.indexFossilYypeName
        ? data.indexFossilYypeName
        : ''
      : '';
  }
}
