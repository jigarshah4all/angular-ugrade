import { Util } from '@util/app.util';
export class MseriesSampleInfoLocationTabModel {
  stateName: string;
  countryName: string;
  apiCountyKey: string;
  latitudeDegreesNbr: string;
  latitudeMinutesNbr: string;
  latitudeSecondsNbr: string;
  latitudeDirectionText: string;
  longitudeDegreesNbr: string;
  longitudeMinutesNbr: string;
  longitudeSecondsNbr: string;
  longitudeDirectionText: string;
  horizontalDatum: string;
  documentElevationInFtNbr: string;
  verticalDatum: string;
  locationVerifiedByName: string;
  locationVerifiedDate: any;
  locationCommentText: string;
  offshoreInd: boolean;
  townshipNbr: string;
  rangeNbr: string;
  sectionNbr: string;
  rangeEastWestInd: string;
  fgsDatumCodeVerKey: string;
  elevationRefKey: string;
  digitalElevationInFtNbr: string;
  demReferenceSourceText: string;
  HorizacqMethodKey: string;
  VertacqMethodKey: string;
  locationSourceText: string;
  townshipNorthSouthInd: string;
  LocationVerifiedOn: any;
  LocationVerifiedBy: string;
  apiStateKey: string;
  countryKey: string;
  fgsDatumCodeKeyHoriz: string;
  fgsDatumCodeKeyVert: string;
  quadrangleMapCodeKey: string;
  latitudeDecimalDegreesNbr: string;
  longitudeDecimalDegreesNbr: string;
  quart1: string;
  quart2: string;
  quart3: string;
  quart4: string;
  quarterCodes: string;
  validateLocation: boolean;
  fgsDatumCodeHoriz: string;
  constructor(data?) {
    this.latitudeDegreesNbr = data
      ? data.latitudeDegreesNbr
        ? data.latitudeDegreesNbr
        : ''
      : '';
    this.latitudeDirectionText = data
      ? data.latitudeDirectionText
        ? data.latitudeDirectionText
        : ''
      : '';
    this.fgsDatumCodeHoriz = data
      ? data.fgsDatumCodeHoriz
        ? data.fgsDatumCodeHoriz
        : ''
      : '';
    this.latitudeMinutesNbr = data
      ? data.latitudeMinutesNbr
        ? data.latitudeMinutesNbr
        : ''
      : '';
    this.latitudeSecondsNbr = data
      ? data.latitudeSecondsNbr
        ? data.latitudeSecondsNbr
        : ''
      : '';
    this.longitudeDegreesNbr = data
      ? data.longitudeDegreesNbr
        ? data.longitudeDegreesNbr
        : ''
      : '';
    this.longitudeDirectionText = data
      ? data.longitudeDirectionText
        ? data.longitudeDirectionText
        : ''
      : '';
    this.longitudeMinutesNbr = data
      ? data.longitudeMinutesNbr
        ? data.longitudeMinutesNbr
        : ''
      : '';
    this.longitudeSecondsNbr = data
      ? data.longitudeSecondsNbr
        ? data.longitudeSecondsNbr
        : ''
      : '';
    this.offshoreInd = data
      ? data.offshoreInd
        ? data.offshoreInd == 'Y' || data.offshoreInd == true
        : false
      : false;
    this.townshipNbr = data ? (data.townshipNbr ? data.townshipNbr : '') : '';
    this.rangeNbr = data ? (data.rangeNbr ? data.rangeNbr : '') : '';
    this.rangeEastWestInd = data
      ? data.rangeEastWestInd
        ? data.rangeEastWestInd
        : ''
      : '';
    this.sectionNbr = data ? (data.sectionNbr ? data.sectionNbr : '') : '';
    this.documentElevationInFtNbr = data
      ? data.documentElevationInFtNbr
        ? data.documentElevationInFtNbr
        : ''
      : '';
    this.elevationRefKey = data
      ? data.elevationRefKey
        ? data.elevationRefKey
        : ''
      : '';
    this.digitalElevationInFtNbr = data
      ? data.digitalElevationInFtNbr
        ? data.digitalElevationInFtNbr
        : ''
      : '';
    this.demReferenceSourceText = data
      ? data.demReferenceSourceText
        ? data.demReferenceSourceText
        : ''
      : '';
    this.locationCommentText = data
      ? data.locationCommentText
        ? data.locationCommentText
        : ''
      : '';
    this.HorizacqMethodKey = data
      ? data.HorizacqMethodKey
        ? data.HorizacqMethodKey
        : ''
      : '';
    this.VertacqMethodKey = data
      ? data.VertacqMethodKey
        ? data.VertacqMethodKey
        : ''
      : '';
    this.apiCountyKey = data
      ? data.apiCountyKey
        ? data.apiCountyKey
        : ''
      : '';
    this.horizontalDatum = data
      ? data.fgsDatumCodeKeyHoriz
        ? data.fgsDatumCodeKeyHoriz
        : ''
      : '';
    this.fgsDatumCodeVerKey = data
      ? data.fgsDatumCodeVerKey
        ? data.fgsDatumCodeVerKey
        : ''
      : '';
    this.locationSourceText = data
      ? data.locationSourceText
        ? data.locationSourceText
        : ''
      : '';
    this.townshipNorthSouthInd = data
      ? data.townshipNorthSouthInd
        ? data.townshipNorthSouthInd
        : ''
      : '';
    this.locationVerifiedDate = data
      ? data.locationVerifiedDate
        ? { date: Util.StringToDatePickerMoment(data.locationVerifiedDate) }
        : null
      : null;
    this.locationVerifiedByName = data
      ? data.locationVerifiedByName
        ? data.locationVerifiedByName
        : ''
      : '';
    this.verticalDatum = data
      ? data.fgsDatumCodeKeyVert
        ? data.fgsDatumCodeKeyVert
        : ''
      : '';
    this.stateName = data ? (data.stateName ? data.stateName : '') : '';
    this.countryName = data ? (data.countryName ? data.countryName : '') : '';
    this.apiStateKey = data ? (data.apiStateKey ? data.apiStateKey : '') : '';
    this.countryKey = data ? (data.countryKey ? data.countryKey : '') : '';
    this.fgsDatumCodeKeyHoriz = data
      ? data.acqHorizontalKey
        ? data.acqHorizontalKey
        : ''
      : '';
    this.fgsDatumCodeKeyVert = data
      ? data.acqVerticalKey
        ? data.acqVerticalKey
        : ''
      : '';
    this.quadrangleMapCodeKey = data
      ? data.quadrangleMapKey || data.quadrangleMapCodeKey
        ? data.quadrangleMapKey || data.quadrangleMapCodeKey
        : ''
      : '';
    this.latitudeDecimalDegreesNbr = data
      ? data.latitudeDecimalDegreesNbr
        ? data.latitudeDecimalDegreesNbr
        : ''
      : '';
    this.longitudeDecimalDegreesNbr = data
      ? data.longitudeDecimalDegreesNbr
        ? data.longitudeDecimalDegreesNbr
        : ''
      : '';
    this.quart1 = data ? (data.quart1 ? data.quart1 : '') : '';
    this.quart2 = data ? (data.quart2 ? data.quart2 : '') : '';
    this.quart3 = data ? (data.quart3 ? data.quart3 : '') : '';
    this.quart4 = data ? (data.quart4 ? data.quart4 : '') : '';
    this.quarterCodes = data ? (data.quarterCode ? data.quarterCode : '') : '';
    this.validateLocation = false;
  }
}
