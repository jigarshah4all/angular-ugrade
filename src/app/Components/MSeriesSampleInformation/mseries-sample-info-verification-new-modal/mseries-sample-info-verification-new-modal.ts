import {Util} from '@util/app.util';

export class MseriesSampleInfoVerificationNewModal {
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
  fgsDatumCodeKey: string;
  verifiedMsIndexKey: string;
  locAccuracyKey: string;
  coordinateMethodId: any;
  locationVerifiedBy: string;
  locationVerifiedNote: string;
  locationVerifiedDate: any;
  isLocationMoved: boolean;
  fgsDatumKey: string;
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
    this.fgsDatumCodeKey = data
      ? data.fgsDatumCodeKey
        ? data.fgsDatumCodeKey
        : ''
      : '';
    this.verifiedMsIndexKey = data
      ? data.verifiedMsIndexKey
        ? data.verifiedMsIndexKey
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
        : localStorage.getItem('userID')
      : localStorage.getItem('userID');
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
          date: Util.StringToDatePickerMoment(data.locationVerifiedDate),
        }
        : null
      : null;
    this.coordinateMethodId = data
      ? data.coordinateMethodId
        ? data.coordinateMethodId
        : ''
      : '';
    this.fgsDatumKey = data ? (data.fgsDatumKey ? data.fgsDatumKey : '') : '';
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
      verifiedMsIndexe: {
        verifiedMsIndexKey: data.verifiedMsIndexKey,
      },

      //fgsDatumCode: {fgsDatumKey: data.fgsDatumKey},
      latitudeDegreesNbr: data.latitudeDegreesNbr,
      latitudeDirectionText: data.latitudeDirectionText,
      latitudeMinutesNbr: data.latitudeMinutesNbr,
      latitudeSecondsNbr: data.latitudeSecondsNbr,
      longitudeDegreesNbr: data.longitudeDegreesNbr,
      longitudeDirectionText: data.longitudeDirectionText,
      longitudeMinutesNbr: data.longitudeMinutesNbr,
      longitudeSecondsNbr: data.longitudeSecondsNbr,
      colmthdCoordinateMethodKey: data.coordinateMethodId,
      locationVerifiedNote: data.locationVerifiedNote,
      locationVerifiedBy: data.locationVerifiedBy,
      offshoreInd: data.offshoreInd ? 'Y' : 'N',
      countryKey: data.countryCodeKey,
      apiStateKey: data.apiStateCodeKey,
      apiCountyKey: data.apiCountyCodeKey,
      quadrangleMapKey: data.quadrangleMapCodeKey,

      createUserName: localStorage.getItem('userID'),
      //this.coordinateMethodId
    };

    if (data.fgsDatumKey != '') {
      object.fgsDatumCode = {fgsDatumKey: data.fgsDatumKey};
    }

    if (data.locAccuracyKey != '') {
      object.locAccuracyCode = {locAccuracyKey: data.locAccuracyKey};
    }
    if (data.locVerMethodKey != '') {
      object.locVerMethodCode = {locVerMethodKey: data.locVerMethodKey};
    }
    if (!data.quadrangleMapCodeKey || data.quadrangleMapCodeKey == '') {
      delete object.quadrangleMapKey;
    }
    if (!data.apiCountyCodeKey || data.apiCountyCodeKey == '') {
      delete object.apiCountyKey;
    }
    if (!data.apiStateCodeKey || data.apiStateCodeKey == '') {
      delete object.apiStateKey;
    }
    if (!data.coordinateMethodId || data.coordinateMethodId == '') {
      delete object.colmthdCoordinateMethodKey;
    }
    if (!data.locationVerifiedNote || data.locationVerifiedNote == '') {
      delete object.locationVerifiedNote;
    }

    if (data.locationVerifiedDate && data.locationVerifiedDate.date) {
      object['locationVerifiedDate'] =
        data.locationVerifiedDate.date.month +
        '/' +
        data.locationVerifiedDate.date.day +
        '/' +
        data.locationVerifiedDate.date.year;
    }
    if (data.coordinateMethodId) {
      object['coordinateMethodCodes'] = {
        coordinateMethodId: data.coordinateMethodId,
      };
    }
    return object;
  }
}
