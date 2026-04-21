import { Util } from '@util/app.util';

export class GeologicExosureVerificationNewModal {
  latitudeDegreesNbr: string;
  strlatitudeDegrees: string;
  latitudeMinutesNbr: string;
  latitudeSecondsNbr: string;
  latitudeDirectionText: string;
  longitudeDegreesNbr: string;
  strlongitudeDegrees: string;
  longitudeMinutesNbr: string;
  longitudeSecondsNbr: string;
  longitudeDirectionText: any;
  geologicExposIndexKey: string;
  locAccuracyKey: string;
  coordinateMethodId: any;
  locationVerifiedBy: string;
  locationVerifiedNote: string;
  locationVerifiedDate: any;
  isLocationMoved: boolean;
  fgsDatumKey: string;
  fgsDatumCode: string;
  locVerMethodKey: string;

  offshoreInd: boolean;
  countryCodeKey: string;
  apiStateCodeKey: string;
  apiCountyCodeKey: string;
  quadrangleMapCodeKey: string;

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
    this.geologicExposIndexKey = data
      ? data.geologicExposIndexKey
        ? data.geologicExposIndexKey
        : ''
      : '';
    this.locAccuracyKey = data
      ? data.locAccuracyKey
        ? data.locAccuracyKey
        : ''
      : '';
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
    this.isLocationMoved = data
      ? data.isLocationMoved
        ? data.isLocationMoved
        : false
      : false;
    this.locationVerifiedDate = data
      ? data.locationVerifiedDate
        ? {
            date: Util.StringToDatePickerMoment(data.waterMgmtDistrictCodeKey),
          }
        : null
      : null;
    this.coordinateMethodId = data
      ? data.coordinateMethodId
        ? data.coordinateMethodId
        : ''
      : '';
    this.fgsDatumKey = data ? (data.fgsDatumKey ? data.fgsDatumKey : '') : '';
    this.fgsDatumCode = data
      ? data.fgsDatumCode
        ? data.fgsDatumCode
        : ''
      : '';

    this.locVerMethodKey = data
      ? data.locVerMethodKey
        ? data.locVerMethodKey
        : ''
      : '';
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

  public getVerificationSaveData(data: any) {
    let object: any = {};
    object = {
      geologicExposIndexe: {
        geologicExposIndexKey: data.geologicExposIndexKey,
      },
      locAccuracyCode: { locAccuracyKey: data.locAccuracyKey },
      locVerMethodCode: { locVerMethodKey: data.locVerMethodKey },
      fgsDatumCode: { fgsDatumKey: data.fgsDatumKey },
      latitudeDegreesNbr: data.latitudeDegreesNbr,
      latitudeDirectionText: data.latitudeDirectionText,
      latitudeMinutesNbr: data.latitudeMinutesNbr,
      latitudeSecondsNbr: data.latitudeSecondsNbr,
      longitudeDegreesNbr: data.longitudeDegreesNbr,
      longitudeDirectionText: data.longitudeDirectionText,
      longitudeMinutesNbr: data.longitudeMinutesNbr,
      longitudeSecondsNbr: data.longitudeSecondsNbr,
      locationVerifiedNote: data.locationVerifiedNote,
      locationVerifiedBy: data.locationVerifiedBy,
      locationVerifiedDate: Util.globalDateFormatString(
        data.locationVerifiedDate
      ),
      createUserName: localStorage.getItem('userID'),
      countryKey: data.countryCodeKey,
      apiStateKey: data.apiStateCodeKey,
      apiCountyKey: data.apiCountyCodeKey,
      quadrangleMapKey: data.quadrangleMapCodeKey,
    };
    if (!data.fgsDatumKey) delete object.fgsDatumCode;
    if (data.locAccuracyKey == '') delete object.locAccuracyCode;
    if (data.locVerMethodKey == '') delete object.locVerMethodCode;
    return object;
  }
}
