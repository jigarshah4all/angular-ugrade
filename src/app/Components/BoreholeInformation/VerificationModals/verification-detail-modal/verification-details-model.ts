import { Util } from '@util/app.util';
export class VerificationDetailsModel {
  locationVerifiedDate: any;
  latitudeDecimalDegreesNbr: string;
  latitudeDirectionText: string;
  latitudeMinutesNbr: string;
  latitudeSecondsNbr: string;
  latitudeDegreesNbr: string;
  longitudeSecondsNbr: string;
  longitudeMinutesNbr: string;
  longitudeDirectionText: string;
  longitudeDecimalDegreesNbr: string;
  locAccuracyCodeKey: string;
  longitudeDegreesNbr: string;
  modifyTs: string;
  createUserName: string;
  verifiedBhQueueKey: string;
  fgsDatumCodeKey: string;
  modifyUserName: string;
  colmthdCoordinateMethodKey: string;
  verifiedBhIndexeKey: string;
  locVerMethodCodeKey: string;
  locationVerifiedBy: string;
  createTs: string;
  verificationId: number;
  locationVerifiedNote: string;
  latitude: string;
  longitude: string;
  fgsDatumCode: string;

  offshoreInd: boolean;
  countryCodeKey: string;
  apiStateCodeKey: string;
  apiCountyCodeKey: string;
  quadrangleMapCodeKey: string;

  //  "locVerMethodCode":"MAP",
  constructor(data?) {
    this.locationVerifiedDate = data
      ? data.locationVerifiedDate
        ? {
            date: Util.StringToDatePickerMoment(data.locationVerifiedDate),
          }
        : null
      : { date: Util.StringToDatePickerMoment(new Date()) };
    this.latitudeDecimalDegreesNbr = data
      ? data.latitudeDecimalDegreesNbr
        ? data.latitudeDecimalDegreesNbr
        : ''
      : '';
    this.latitudeDegreesNbr = data
      ? data.latitudeDegreesNbr
        ? data.latitudeDegreesNbr
        : ''
      : '';
    this.latitudeSecondsNbr = data
      ? data.latitudeSecondsNbr
        ? data.latitudeSecondsNbr
        : ''
      : '';
    this.longitudeSecondsNbr = data
      ? data.longitudeSecondsNbr
        ? data.longitudeSecondsNbr
        : ''
      : '';
    this.latitudeMinutesNbr = data
      ? data.latitudeMinutesNbr
        ? data.latitudeMinutesNbr
        : ''
      : '';
    this.longitudeDecimalDegreesNbr = data
      ? data.longitudeDecimalDegreesNbr
        ? data.longitudeDecimalDegreesNbr
        : ''
      : '';
    this.longitudeDirectionText = data
      ? data.longitudeDirectionText
        ? data.longitudeDirectionText
        : ''
      : '';
    this.latitudeDirectionText = data
      ? data.latitudeDirectionText
        ? data.latitudeDirectionText
        : ''
      : '';
    this.longitudeDegreesNbr = data
      ? data.longitudeDegreesNbr
        ? data.longitudeDegreesNbr
        : ''
      : '';
    this.longitudeMinutesNbr = data
      ? data.longitudeMinutesNbr
        ? data.longitudeMinutesNbr
        : ''
      : '';
    this.locAccuracyCodeKey = data
      ? data.locAccuracyCodeKey
        ? data.locAccuracyCodeKey
        : ''
      : '';
    this.modifyTs = data
      ? data.modifyTs
        ? data.modifyTs
        : Util.getSysCreateTs()
      : Util.getSysCreateTs();
    this.createUserName = data
      ? data.createUserName
        ? data.createUserName
        : localStorage.getItem('userID')
      : localStorage.getItem('userID');
    this.verifiedBhQueueKey = data
      ? data.verifiedBhQueueKey
        ? data.verifiedBhQueueKey
        : ''
      : '';
    this.fgsDatumCodeKey = data
      ? data.fgsDatumCodeKey
        ? data.fgsDatumCodeKey
        : ''
      : '';
    this.modifyUserName = data
      ? data.modifyUserName
        ? data.modifyUserName
        : localStorage.getItem('userID')
      : localStorage.getItem('userID');
    this.colmthdCoordinateMethodKey = data
      ? data.colmthdCoordinateMethodKey
        ? data.colmthdCoordinateMethodKey
        : ''
      : '';
    this.verifiedBhIndexeKey = data
      ? data.verifiedBhIndexeKey
        ? data.verifiedBhIndexeKey
        : ''
      : '';
    this.locVerMethodCodeKey = data
      ? data.locVerMethodCodeKey
        ? data.locVerMethodCodeKey
        : ''
      : '';
    this.locationVerifiedBy = data
      ? data.locationVerifiedBy
        ? data.locationVerifiedBy
        : ''
      : localStorage.getItem('userID');
    this.createTs = data
      ? data.createTs
        ? data.createTs
        : Util.getSysCreateTs()
      : Util.getSysCreateTs();
    this.verificationId = data
      ? data.verificationId
        ? data.verificationId
        : 0
      : 0;
    this.locationVerifiedNote = data
      ? data.locationVerifiedNote
        ? data.locationVerifiedNote
        : ''
      : '';
    this.latitude = data ? (data.latitude ? data.latitude : '') : '';
    this.longitude = data ? (data.longitude ? data.longitude : '') : '';
    this.fgsDatumCode = data
      ? data.fgsDatumCode
        ? data.fgsDatumCode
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
  public getDataForSave() {
    const object: any = {
      latitudeDegreesNbr: this.latitudeDegreesNbr,
      latitudeDirectionText: this.latitudeDirectionText,
      latitudeMinutesNbr: this.latitudeMinutesNbr,
      latitudeSecondsNbr: this.latitudeSecondsNbr,
      longitudeDegreesNbr: this.longitudeDegreesNbr,
      longitudeDirectionText: this.longitudeDirectionText,
      longitudeMinutesNbr: this.longitudeMinutesNbr,
      longitudeSecondsNbr: this.longitudeSecondsNbr,
      locationVerifiedNote: this.locationVerifiedNote,
      locationVerifiedBy: this.locationVerifiedBy,
      createTs: this.createTs,
      createUserName: this.createUserName,
      offshoreInd: this.offshoreInd ? 'Y' : 'N',
      countryKey: this.countryCodeKey,
      apiStateKey: this.apiStateCodeKey,
      apiCountyKey: this.apiCountyCodeKey == '-1' ? '' : this.apiCountyCodeKey,
      quadrangleMapKey: this.quadrangleMapCodeKey,
    };
    if (this.apiCountyCodeKey == '-1') {
    }
    if (!this.quadrangleMapCodeKey || this.quadrangleMapCodeKey == '')
      delete object.quadrangleMapKey;
    if (this.locationVerifiedDate && this.locationVerifiedDate.date) {
      object['locationVerifiedDate'] = Util.DateFormatForDBWithSlash(
        this.locationVerifiedDate.date
      );
    }
    if (this.verifiedBhQueueKey && this.verifiedBhQueueKey != '') {
      object.verifiedBhQueue = {
        verifiedBhQueueKey: this.verifiedBhQueueKey,
      };
    }
    if (this.verifiedBhIndexeKey && this.verifiedBhIndexeKey != '') {
      object.verifiedBhIndexe = {
        verifiedBhIndexKey: this.verifiedBhIndexeKey,
      };
    }
    if (this.locAccuracyCodeKey != '') {
      object.locAccuracyCode = {
        locAccuracyKey: this.locAccuracyCodeKey,
      };
    }
    if (this.locVerMethodCodeKey != '') {
      object.locVerMethodCode = {
        locVerMethodKey: this.locVerMethodCodeKey,
      };
    }
    if (this.fgsDatumCodeKey != '') {
      object.fgsDatumCode = {
        fgsDatumKey: this.fgsDatumCodeKey,
      };
    }
    return object;
  }
}
