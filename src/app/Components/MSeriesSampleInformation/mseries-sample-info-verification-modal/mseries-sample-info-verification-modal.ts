import { Util } from '@util/app.util';

export class MseriesSampleInfoVerificationModal {
  latitudeDegreesNbr: string;
  strlatitudeDegrees: string;
  latitudeMinutesNbr: string;
  latitudeSecondsNbr: string;
  latitudeDirectionText: string;
  longitudeDegreesNbr: string;
  strlongitudeDegrees: string;
  longitudeMinutesNbr: string;
  longitudeSecondsNbr: string;
  longitudeDirectionText: string;
  fgsDatumCode: string;
  fgsDatumCodeKey: string;
  verifiedMsIndexKey: string;
  locAccuracyCodeKey: string;
  locationVerifiedBy: string;
  locationVerifiedNote: string;
  locationVerifiedDate: any;
  msVerificationId: any;
  locVerMethodCodeKey: string;
  latitude: string;
  longitude: string;

  offshoreInd: boolean;
  countryCodeKey: string;
  apiStateCodeKey: string;
  apiCountyCodeKey: string;
  quadrangleMapCodeKey: string;

  constructor(data?) {
    this.latitude = data ? (data.latitude ? data.latitude : '') : '';
    this.longitude = data ? (data.longitude ? data.longitude : '') : '';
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
    this.fgsDatumCode = data
      ? data.fgsDatumCode
        ? data.fgsDatumCode
        : ''
      : '';
    this.fgsDatumCodeKey = data
      ? data.fgsDatumCodeKey
        ? data.fgsDatumCodeKey
        : ''
      : '0';
    this.verifiedMsIndexKey = data
      ? data.verifiedMsIndexKey
        ? data.verifiedMsIndexKey
        : ''
      : '0';
    this.locAccuracyCodeKey = data
      ? data.locAccuracyCodeKey
        ? data.locAccuracyCodeKey
        : ''
      : '0';
    this.locationVerifiedBy = data
      ? data.locationVerifiedBy
        ? data.locationVerifiedBy
        : ''
      : '';
    this.locationVerifiedNote = data
      ? data.locationVerifiedNote
        ? data.locationVerifiedNote
        : ''
      : '';
    this.locationVerifiedDate = data
      ? data.LithologyVerifiedon
        ? {
            date: Util.StringToDatePickerMoment(data.waterMgmtDistrictCodeKey),
          }
        : null
      : null;
    this.msVerificationId = data
      ? data.msVerificationId
        ? data.msVerificationId
        : '0'
      : '0';
    this.locVerMethodCodeKey = data
      ? data.locVerMethodCodeKey
        ? data.locVerMethodCodeKey
        : ''
      : '0';
    this.strlatitudeDegrees = data
      ? data.strlatitudeDegrees
        ? data.strlatitudeDegrees
        : ''
      : '';
    this.strlongitudeDegrees = data
      ? data.strlongitudeDegrees
        ? data.strlongitudeDegrees
        : ''
      : '';
    this.offshoreInd = data
      ? data.offshoreInd
        ? data.offshoreInd == 'Y' || data.offshoreInd == true
        : false
      : false;
    this.countryCodeKey = data ? (data.countryKey ? data.countryKey : '') : '';
    this.apiStateCodeKey = data
      ? data.apiStateKey
        ? data.apiStateKey
        : ''
      : '';
    this.apiCountyCodeKey = data
      ? data.apiCountyKey
        ? data.apiCountyKey
        : ''
      : '';
    this.quadrangleMapCodeKey = data
      ? data.quadrangleMapKey
        ? data.quadrangleMapKey
        : ''
      : '';
  }

  public getVerificationUpdateData(data: any) {
    let object: any = {};
    let strlatitude: any, strlongitude: any;
    strlatitude = data.latitude
      .replace("'", '')
      .replace("''", '')
      .replace('°', '')
      .split(' ');
    strlongitude = data.longitude
      .replace("'", '')
      .replace("''", '')
      .replace('°', '')
      .split(' ');
    object = {
      msVerificationId: data.msVerificationId,
      createTs: Util.getSysCreateTs(),
      modifyUserName: localStorage.getItem('userID'),
      verifiedMsIndexe: { verifiedMsIndexKey: data.verifiedMsIndexKey },
      locAccuracyCode: { locAccuracyKey: data.locAccuracyCodeKey },
      locVerMethodCode: { locVerMethodKey: data.locVerMethodCodeKey },
      fgsDatumCode: { fgsDatumKey: data.fgsDatumCodeKey },
      latitudeDegreesNbr: strlatitude[0],
      latitudeDirectionText: strlatitude[3],
      latitudeMinutesNbr: strlatitude[1],
      latitudeSecondsNbr: strlatitude[2],
      longitudeDegreesNbr: strlongitude[0],
      longitudeDirectionText: strlongitude[3],
      longitudeMinutesNbr: strlongitude[1],
      longitudeSecondsNbr: strlongitude[2],
      locationVerifiedNote: data.locationVerifiedNote,
      locationVerifiedBy: data.locationVerifiedBy,
      locationVerifiedDate: Util.globalDateFormatString(
        data.locationVerifiedDate
      ),
      createUserName: localStorage.getItem('userID'),
    };

    return object;
  }
}
