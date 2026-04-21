export class LocationTabModel {
  apiCountyCodeKey: string;
  latitudeDegreesNbr: string;
  latitudeMinutesNbr: string;
  latitudeSecondsNbr: string;
  latitudeDirectionText: string;
  longitudeDegreesNbr: string;
  longitudeMinutesNbr: string;
  longitudeSecondsNbr: string;
  longitudeDirectionText: string;
  fgsDatumCodeHorKey: string;
  offshoreInd: boolean;
  townshipNbr: string;
  rangeNbr: string;
  sectionNbr: string;
  quarterCodes: string;
  quart1: string;
  quart2: string;
  quart3: string;
  quart4: string;
  rangeEastWestInd: string;
  documentElevationInFtNbr: string;
  fgsDatumCodeVerKey: string;
  elevationRefCodeKey: string;
  digitalElevationInFtNbr: string;
  demReferenceSourceText: string;
  parcelAddressLocationDsc: string;
  acqMethodCodeHorizKey: string;
  acqMethodCodeVertKey: string;
  locationSourceText: string;
  townshipNorthSouthInd: string;
  quadrangleMapCodeKey: string;
  apiStateCodeKey: string;
  latitude: string;
  longitude: string;
  fgsDatumCodeHor: string;
  longitudeDecimalDegreesNbr: string;
  latitudeDecimalDegreesNbr: string;
  countryCodeKey: string;

  constructor(data?) {
    this.latitudeDegreesNbr = data
      ? data.latitudeDegreesNbr != null
        ? data.latitudeDegreesNbr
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
    this.latitudeDirectionText = data
      ? data.latitudeDirectionText
        ? data.latitudeDirectionText
        : ''
      : '';
    this.latitudeMinutesNbr = data
      ? data.latitudeMinutesNbr != null
        ? data.latitudeMinutesNbr
        : ''
      : '';
    this.latitudeSecondsNbr = data
      ? data.latitudeSecondsNbr != null
        ? data.latitudeSecondsNbr
        : ''
      : '';
    this.longitudeDegreesNbr = data
      ? data.longitudeDegreesNbr != null
        ? data.longitudeDegreesNbr
        : ''
      : '';
    this.longitudeDirectionText = data
      ? data.longitudeDirectionText
        ? data.longitudeDirectionText
        : ''
      : '';
    this.longitudeMinutesNbr = data
      ? data.longitudeMinutesNbr != null
        ? data.longitudeMinutesNbr
        : ''
      : '';
    this.longitudeSecondsNbr = data
      ? data.longitudeSecondsNbr != null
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
    this.quarterCodes = data
      ? data.quarterCodes
        ? data.quarterCodes
        : ''
      : '';
    this.sectionNbr = data ? (data.sectionNbr ? data.sectionNbr : '') : '';
    this.documentElevationInFtNbr = data
      ? data.documentElevationInFtNbr
        ? data.documentElevationInFtNbr
        : ''
      : '';
    this.elevationRefCodeKey = data
      ? data.elevationRefCodeKey
        ? data.elevationRefCodeKey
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
    this.parcelAddressLocationDsc = data
      ? data.parcelAddressLocationDsc
        ? data.parcelAddressLocationDsc
        : ''
      : '';
    this.acqMethodCodeHorizKey = data
      ? data.acqMethodCodeHorizKey
        ? data.acqMethodCodeHorizKey
        : ''
      : '';
    this.acqMethodCodeVertKey = data
      ? data.acqMethodCodeVertKey
        ? data.acqMethodCodeVertKey
        : ''
      : '';
    this.apiCountyCodeKey = data
      ? data.apiCountyCodeKey
        ? data.apiCountyCodeKey
        : ''
      : '';
    this.quadrangleMapCodeKey = data
      ? data.quadrangleMapCodeKey
        ? data.quadrangleMapCodeKey
        : ''
      : '';
    this.fgsDatumCodeHorKey = data
      ? data.fgsDatumCodeHorKey
        ? data.fgsDatumCodeHorKey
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
    this.apiStateCodeKey = data
      ? data.apiStateCodeKey
        ? data.apiStateCodeKey
        : ''
      : '';
    this.quart1 = data
      ? data.quarterCodes
        ? data.quarterCodes.split(',')[0]
          ? data.quarterCodes.split(',')[0]
          : ''
        : ''
      : '';
    this.quart2 = data
      ? data.quarterCodes
        ? data.quarterCodes.split(',')[1]
          ? data.quarterCodes.split(',')[1]
          : ''
        : ''
      : '';
    this.quart3 = data
      ? data.quarterCodes
        ? data.quarterCodes.split(',')[2]
          ? data.quarterCodes.split(',')[2]
          : ''
        : ''
      : '';
    this.quart4 = data
      ? data.quarterCodes
        ? data.quarterCodes.split(',')[3]
          ? data.quarterCodes.split(',')[3]
          : ''
        : ''
      : '';
    // this.quart1 = data ? (data.quart1 ? data.quart1 : '') : '';
    // this.quart2 = data ? (data.quart2 ? data.quart2 : '') : '';
    // this.quart3 = data ? (data.quart3 ? data.quart3 : '') : '';
    // this.quart4 = data ? (data.quart4 ? data.quart4 : '') : '';
    this.latitude = data ? (data.latitude ? data.latitude : '') : '';
    this.longitude = data ? (data.longitude ? data.longitude : '') : '';
    this.fgsDatumCodeHor = data
      ? data.fgsDatumCodeHor
        ? data.fgsDatumCodeHor
        : ''
      : '';
    if (data && data.countryKey) {
      this.countryCodeKey = data.countryKey;
    } else {
      this.countryCodeKey = '';
    }
  }
}
