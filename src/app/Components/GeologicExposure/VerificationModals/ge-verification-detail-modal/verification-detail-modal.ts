import { Util } from '@util/app.util';

export class GeologicExosureVerificationDetailModal {
  geologicVerificationId: string;
  exposureNbr: string;
  geologicExposIndexKey: string;
  datum: string;
  fgsDatumCodeKey: string;
  locAccuracyCodeKey: string;
  locationVerifiedBy: string;
  locationVerifiedNote: string;
  locationVerifiedDate: any;
  locVerMethodCodeKey: string;
  coordinateMethodId: string;
  latitude: string;
  longitude: string;
  createUserName: string;
  createTs: any;
  modifyUserName: string;
  modifyTs: any;

  offshoreInd: boolean;
  countryCodeKey: string;
  apiStateCodeKey: string;
  apiCountyCodeKey: string;
  quadrangleMapCodeKey: string;

  constructor(data?) {
    this.geologicVerificationId = data
      ? data.geologicVerificationId
        ? data.geologicVerificationId
        : ''
      : '';
    this.exposureNbr = data ? (data.exposureNbr ? data.exposureNbr : '') : '';
    this.geologicExposIndexKey = data
      ? data.geologicExposIndexKey
        ? data.geologicExposIndexKey
        : ''
      : '';
    this.latitude = data ? (data.latitude ? data.latitude : '') : '';
    this.longitude = data ? (data.longitude ? data.longitude : '') : '';
    this.datum = data ? (data.datum ? data.datum : '') : '';
    this.fgsDatumCodeKey = data
      ? data.fgsDatumCodeKey
        ? data.fgsDatumCodeKey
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
    this.locVerMethodCodeKey = data
      ? data.locVerMethodCodeKey
        ? data.locVerMethodCodeKey
        : ''
      : '0';
    this.coordinateMethodId = data
      ? data.coordinateMethodId
        ? data.coordinateMethodId
        : ''
      : '0';

    this.createUserName = data
      ? data.createUserName
        ? data.createUserName
        : ''
      : '';
    this.createTs = data ? (data.createTs ? data.createTs : '') : '';
    this.modifyUserName = data
      ? data.modifyUserName
        ? data.modifyUserName
        : ''
      : '';
    this.modifyTs = data ? (data.modifyTs ? data.modifyTs : '') : '';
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
      geologicVerificationId: data.geologicVerificationId,
      createTs: data.createTs,
      modifyUserName: localStorage.getItem('userID'),
      geologicExposIndexe: {
        geologicExposIndexKey: data.geologicExposIndexKey,
      },
      locAccuracyCode: {
        locAccuracyKey: data.locAccuracyCodeKey,
      },
      locVerMethodCode: {
        locVerMethodKey: data.locVerMethodCodeKey,
      },
      fgsDatumCode: { fgsDatumKey: data.fgsDatumCodeKey },
      latitudeDegreesNbr: strlatitude[0],
      latitudeDirectionText: data.latitudeDirectionText,
      latitudeMinutesNbr: strlatitude[1],
      latitudeSecondsNbr: strlatitude[2],
      longitudeDegreesNbr: strlongitude[0],
      longitudeDirectionText: data.longitudeDirectionText,
      longitudeMinutesNbr: strlongitude[1],
      longitudeSecondsNbr: strlongitude[2],
      locationVerifiedNote: data.locationVerifiedNote,
      locationVerifiedBy: data.locationVerifiedBy,
      locationVerifiedDate: Util.globalDateFormatString(
        data.locationVerifiedDate
      ),
      createUserName: data.createUserName,
    };
    return object;
  }
}
