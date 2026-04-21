import { SampleRecoveryBoxModel } from './sample-recovery-box-detail-model';
import { Util } from '@util/app.util';

export class SampleRecoveryModel {
  verifiedBhIndexKey: number;
  sampleTopInFeetNbr: string;
  bottomFootageNbr: string;
  ecoveryTypeKey: string;
  sampleReceivedDate: any;
  sampleUnitName: string;
  warehouseVerifiedInd: boolean;
  sampleVerifiedDate: any;
  sampleVerifiedBy: string;
  samplePhotosInd: boolean;
  sampleDeleteInd: boolean;
  sampleCnt: string;
  missingIntervalInd: string;
  missingIntervalText: string;
  averageIntervalNbr: string;
  sampleCommentText: string;
  createUserName: string;
  recoveryTypeCodeKey: string;
  bhInventory: SampleRecoveryBoxModel[];
  sampleWashedStatus;
  boxcomments;
  sharedWith;

  constructor(data?) {
    let bhSample = null;
    if (data && data.bhSample) {
      bhSample = data.bhSample;

      this.verifiedBhIndexKey = bhSample
        ? bhSample.verifiedBhIndexKey
          ? bhSample.verifiedBhIndexKey
          : ''
        : '';
      this.sampleTopInFeetNbr = bhSample
        ? bhSample.sampleTopInFeetNbr
          ? bhSample.sampleTopInFeetNbr
          : ''
        : '';
      this.bottomFootageNbr = bhSample
        ? bhSample.bottomFootageNbr
          ? bhSample.bottomFootageNbr
          : ''
        : '';
      this.ecoveryTypeKey = bhSample
        ? bhSample.ecoveryTypeKey
          ? bhSample.ecoveryTypeKey
          : ''
        : '';
      this.sampleUnitName = bhSample
        ? bhSample.sampleUnitName
          ? bhSample.sampleUnitName
          : ''
        : '';
      this.sampleReceivedDate = bhSample
        ? bhSample.sampleReceivedDate
          ? {
              bhSample: Util.StringToDatePickerMoment(
                bhSample.sampleReceivedDate
              ),
            }
          : null
        : null;
      this.warehouseVerifiedInd = bhSample
        ? bhSample.warehouseVerifiedInd
          ? bhSample.warehouseVerifiedInd == 'Y' ||
            bhSample.warehouseVerifiedInd == true
          : true
        : false;


      this.sampleVerifiedDate = bhSample
        ? bhSample.sampleVerifiedDate
          ? { date: Util.StringToDatePickerMoment(bhSample.sampleVerifiedDate) }
          : ''
        : '';

      this.sampleVerifiedBy = bhSample
        ? bhSample.sampleVerifiedBy
          ? bhSample.sampleVerifiedBy
          : ''
        : '';
      this.samplePhotosInd = bhSample
        ? bhSample.samplePhotosInd
          ? bhSample.samplePhotosInd == 'Y' || bhSample.samplePhotosInd == true
          : true
        : false;
      this.sampleDeleteInd = bhSample
        ? bhSample.sampleDeleteInd
          ? bhSample.sampleDeleteInd == 'Y' || bhSample.sampleDeleteInd == true
          : true
        : false;
      this.sampleCnt = bhSample
        ? bhSample.sampleCnt
          ? bhSample.sampleCnt
          : ''
        : '';
      this.missingIntervalInd = bhSample
        ? bhSample.missingIntervalInd
          ? bhSample.missingIntervalInd
          : ''
        : '';
      this.missingIntervalText = bhSample
        ? bhSample.missingIntervalText
          ? bhSample.missingIntervalText
          : ''
        : '';
      this.averageIntervalNbr = bhSample
        ? bhSample.averageIntervalNbr
          ? bhSample.averageIntervalNbr
          : ''
        : '';
      this.sampleCommentText = bhSample
        ? bhSample.sampleCommentText
          ? bhSample.sampleCommentText
          : ''
        : '';
      this.createUserName = bhSample
        ? bhSample.createUserName
          ? bhSample.createUserName
          : localStorage.getItem('userID')
        : localStorage.getItem('userID');
      this.recoveryTypeCodeKey = bhSample
        ? bhSample.recoveryTypeCodeKey
          ? bhSample.recoveryTypeCodeKey
          : ''
        : '';
      this.sampleWashedStatus = bhSample.sampleWashedStatus;
      this.boxcomments = bhSample.boxcomments;
      this.sharedWith = bhSample.sharedWith;
      if (data.bhInvetory && data.bhInvetory.length > 0) {
        this.bhInventory = data.bhInvetory;
      } else {
        this.bhInventory = [];
      }
    }
  }

  public getDataForSave() {
    /* const object: any = {};
        object.verifiedBhIndexe = {
            'verifiedBhIndexKey': this.verifiedBhIndexKey
        };
        object.verifiedBhQueue = {
            'verifiedBhQueueKey': this.verifiedBhQueueKey
        };

        object.sampleTopInFeetNbr = this.sampleTopInFeetNbr;
        object.bottomFootageNbr = this.bottomFootageNbr;
        object.sampleReceivedDate = this.sampleReceivedDate;
        object.warehouseVerifiedInd = this.warehouseVerifiedInd;
        object.samplePhotosInd = this.samplePhotosInd;
        object.sampleCnt = this.sampleCnt;
        object.averageIntervalNbr = this.averageIntervalNbr;
        object.sampleCommentText = this.sampleCommentText;
        object.createUserName = this.createUserName;


        if (this.recoveryTypeKey !== '') {
            object.recoveryTypeCode = {
                'recoveryTypeKey' : this.recoveryTypeKey
            };
        }

        return object; */
  }
}
