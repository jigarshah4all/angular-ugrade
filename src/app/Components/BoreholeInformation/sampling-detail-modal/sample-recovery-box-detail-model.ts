import { Util } from '@util/app.util';
export class SampleRecoveryBoxModel {
  bhInventoryKey: number;
  boxNbr: string;
  topDepthStartNbr: string;
  bottomDepthEndNbr: string;
  boxTypeCode: string;
  boxTypeCodeKey: string;
  trackingNbr: string;
  conditionCodeBox: string;
  conditionCodeBoxKey: string;
  conditionCodeSample: string;
  conditionCodeSampleKey: string;
  fgsRoomDetails: string;
  fgsRoomLocCode: string;
  fgsRoomLocCodeKey: string;
  warehouseShelfRowNbr: string;
  warehouseShelfColumnNbr: string;
  warehouseShelfNbr: string;
  photoFileText: string;
  reboxDate: any;
  multiSampleBoxIn: boolean;
  multiSampleBoxInd: string;
  boxSharedIn: boolean;
  boxSharedInd: string;
  sharedWith: string;
  boxcomments: string;
  samplesWashedStatus: string;
  samplesWashedtxt: string;
  createUserName: string;
  unwashedSampleCnt: string;
  washedSampleCnt: string;
  constructor(data?) {
    this.bhInventoryKey = data
      ? data.bhInventoryKey
        ? data.bhInventoryKey
        : ''
      : '';
    this.boxNbr = data ? (data.boxNb ? data.boxNb : '') : '';
    this.topDepthStartNbr = data
      ? data.topDepthStartNbr
        ? data.topDepthStartNbr
        : ''
      : '';
    this.bottomDepthEndNbr = data
      ? data.bottomDepthEndNbr
        ? data.bottomDepthEndNbr
        : ''
      : '';
    this.boxTypeCode = data ? (data.boxTypeCode ? data.boxTypeCode : '') : '';
    this.boxTypeCodeKey = data
      ? data.boxTypeCodeKey
        ? data.boxTypeCodeKey
        : ''
      : '';
    this.trackingNbr = data ? (data.trackingNbr ? data.trackingNbr : '') : '';
    this.conditionCodeBox = data
      ? data.conditionCodeBox
        ? data.conditionCodeBox
        : ''
      : '';
    this.conditionCodeBoxKey = data
      ? data.conditionCodeBoxKey
        ? data.conditionCodeBoxKey
        : ''
      : '';
    this.conditionCodeSample = data
      ? data.conditionCodeSample
        ? data.conditionCodeSample
        : ''
      : '';
    this.conditionCodeSampleKey = data
      ? data.conditionCodeSampleKey
        ? data.conditionCodeSampleKey
        : ''
      : '';
    this.fgsRoomLocCode = data
      ? data.fgsRoomLocCode
        ? data.fgsRoomLocCode
        : ''
      : '';
    this.fgsRoomDetails = data
      ? data.fgsRoomDetails
        ? data.fgsRoomDetails
        : ''
      : '';
    this.fgsRoomLocCodeKey = data
      ? data.fgsRoomLocCodeKey
        ? data.fgsRoomLocCodeKey
        : ''
      : '';
    this.warehouseShelfRowNbr = data
      ? data.warehouseShelfRowNbr
        ? data.warehouseShelfRowNbr
        : ''
      : '';
    this.warehouseShelfColumnNbr = data
      ? data.warehouseShelfColumnNbr
        ? data.warehouseShelfColumnNbr
        : ''
      : '';
    this.warehouseShelfNbr = data
      ? data.warehouseShelfNbr
        ? data.warehouseShelfNbr
        : ''
      : '';
    this.photoFileText = data
      ? data.photoFileText
        ? data.photoFileText
        : ''
      : '';
    this.unwashedSampleCnt = data
      ? data.unwashedSampleCnt
        ? data.unwashedSampleCnt
        : ''
      : '';
    this.washedSampleCnt = data
      ? data.washedSampleCnt
        ? data.washedSampleCnt
        : ''
      : '';
    this.reboxDate = data
      ? data.reboxDate
        ? Util.StringToDatePickerMoment(data.reboxDate)
        : ''
      : '';
    this.multiSampleBoxIn = data
      ? data.multiSampleBoxIn
        ? data.multiSampleBoxIn
        : ''
      : '';
    this.boxSharedIn = data ? (data.boxSharedIn ? data.boxSharedIn : '') : '';
    this.sharedWith = data ? (data.sharedWith ? data.sharedWith : '') : '';
    this.boxcomments = data ? (data.boxcomments ? data.boxcomments : '') : '';
    this.samplesWashedStatus = data
      ? data.samplesWashedStatus
        ? data.samplesWashedStatus
        : ''
      : '';
    this.samplesWashedtxt = data
      ? data.samplesWashedtxt
        ? data.samplesWashedtxt
        : ''
      : '';
    this.createUserName = data
      ? data.createUserName
        ? data.createUserName
        : localStorage.getItem('userID')
      : localStorage.getItem('userID');
  }
}
