import { Util } from '@util/app.util';

export class GeologicExposureLocationTabModel {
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
  fgsDatumCodeKeyHoriz: string;
  documentElevationInFtNbr: string;
  verticalDatum: string;
  locationVerifiedByName: string;
  locationVerifiedDate: any;
  locationCommentText: string;
  townshipNbr: string;
  townshipNorthSouthInd: string;
  rangeNbr: string;
  sectionNbr: string;
  rangeEastWestInd: string;
  apiStateCodeKey: string;
  countryKey: string;
  quadrangleMapKey: string;
  latitudeDecimalDegreesNbr: string;
  longitudeDecimalDegreesNbr: string;
  quarterCode: string;
  quarts = [];
  quart1: string;
  quart2: string;
  quart3: string;
  quart4: string;

  constructor(data?) {
    console.log('*****' + data);
    this.latitudeDegreesNbr = data
      ? (data.latitudeDegreesNbr >= 0)
        ? data.latitudeDegreesNbr
        : ''
      : '';
    this.latitudeDirectionText = data
      ? data.latitudeDirectionText
        ? data.latitudeDirectionText
        : ''
      : '';
    this.latitudeMinutesNbr = data
      ? (data.latitudeMinutesNbr >= 0)
        ? data.latitudeMinutesNbr
        : ''
      : '';
    this.latitudeSecondsNbr = data
      ? (data.latitudeSecondsNbr >= 0)
        ? data.latitudeSecondsNbr
        : ''
      : '';
    this.longitudeDegreesNbr = data
      ? (data.longitudeDegreesNbr >= 0)
        ? data.longitudeDegreesNbr
        : ''
      : '';
    this.longitudeDirectionText = data
      ? data.longitudeDirectionText
        ? data.longitudeDirectionText
        : ''
      : '';
    this.longitudeMinutesNbr = data
      ? (data.longitudeMinutesNbr >= 0)
        ? data.longitudeMinutesNbr
        : ''
      : '';
    this.longitudeSecondsNbr = data
      ? (data.longitudeSecondsNbr >= 0)
        ? data.longitudeSecondsNbr
        : ''
      : '';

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
    this.locationCommentText = data
      ? data.locationCommentText
        ? data.locationCommentText
        : ''
      : '';
    this.fgsDatumCodeKeyHoriz = data
      ? data.fgsDatumCodeKeyHoriz
        ? data.fgsDatumCodeKeyHoriz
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
      ? data.verticalDatum
        ? data.verticalDatum
        : ''
      : '';
    this.stateName = data ? (data.stateName ? data.stateName : '') : '';
    this.countryName = data ? (data.countryName ? data.countryName : '') : '';
    this.apiStateCodeKey = data
      ? data.apiStateCodeKey
        ? data.apiStateCodeKey
        : ''
      : '';
    this.apiCountyKey = data
      ? data.apiCountyKey
        ? data.apiCountyKey
        : '-1'
      : '-1';
    this.countryKey = data
      ? data.countryKey
        ? data.countryKey
        : 'USA'
      : 'USA';
    this.quadrangleMapKey = data
      ? data.quadrangleMapKey
        ? data.quadrangleMapKey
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
    this.quarts = data
      ? data.quarterCode
        ? data.quarterCode.split(',', 4)
        : ''
      : '';
    this.quart1 = data ? (this.quarts[0] ? this.quarts[0] : '') : '';
    this.quart2 = data ? (this.quarts[1] ? this.quarts[1] : '') : '';
    this.quart3 = data ? (this.quarts[2] ? this.quarts[2] : '') : '';
    this.quart4 = data ? (this.quarts[3] ? this.quarts[3] : '') : '';
  }
}
