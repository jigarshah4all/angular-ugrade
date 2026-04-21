export class SampleRecovery {
  /* bh Sample */
  verifiedBhIndexKey: string;
  verifiedBhQueueKey: string;
  sampleTopInFeetNbr: string;
  bottomFootageNbr: string;
  recoveryTypeCode: string;
  sampleReceivedDate: string;
  warehouseVerifiedInd: string;
  samplePhotosInd: string;
  sampleCnt: string;
  averageIntervalNbr: string;
  sampleCommentText: string;
  /* bhInvetory */
  boxNbr: string;
  topDepthStartNbr: string;
  bottomDepthEndNbr: string;
  boxTypeKey: string;
  trackingNbr: string;
  conditionCodeBox: string;
  conditionCodeSample: string;
  fgsRoomLocCode: string;
  warehouseShelfRowNbr: string;
  warehouseShelfColumnNbr: string;
  warehouseShelfNbr: string;
  photoFileText: string;
  reboxDate: string;
  multiSampleBoxInd: string;
  boxSharedInd: string;

  /* Common */
  createUserName: string;

  constructor(data?) {
    this.verifiedBhIndexKey = data
      ? data.verifiedBhIndexKey
        ? data.verifiedBhIndexKey
        : ''
      : '';
    this.verifiedBhQueueKey = data
      ? data.verifiedBhQueueKey
        ? data.verifiedBhQueueKey
        : ''
      : '';
    this.sampleTopInFeetNbr = data
      ? data.sampleTopInFeetNbr
        ? data.sampleTopInFeetNbr
        : ''
      : '';
    this.bottomFootageNbr = data
      ? data.bottomFootageNbr
        ? data.bottomFootageNbr
        : ''
      : '';
    this.recoveryTypeCode = data
      ? data.recoveryTypeCode
        ? data.recoveryTypeCode
        : ''
      : '';
    this.sampleReceivedDate = data
      ? data.sampleReceivedDate
        ? data.sampleReceivedDate
        : ''
      : '';
    this.warehouseVerifiedInd = data
      ? data.warehouseVerifiedInd
        ? data.warehouseVerifiedInd
        : ''
      : '';
    this.samplePhotosInd = data
      ? data.samplePhotosInd
        ? data.samplePhotosInd
        : ''
      : '';
    this.sampleCnt = data ? (data.sampleCnt ? data.sampleCnt : '') : '';
    this.averageIntervalNbr = data
      ? data.averageIntervalNbr
        ? data.averageIntervalNbr
        : ''
      : '';
    this.sampleCommentText = data
      ? data.sampleCommentText
        ? data.sampleCommentText
        : ''
      : '';
    this.boxNbr = data ? (data.boxNbr ? data.boxNbr : '') : '';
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
    this.boxTypeKey = data ? (data.boxTypeKey ? data.boxTypeKey : '') : '';
    this.trackingNbr = data ? (data.trackingNbr ? data.trackingNbr : '') : '';
    this.conditionCodeBox = data
      ? data.conditionCodeBox
        ? data.conditionCodeBox
        : ''
      : '';
    this.conditionCodeSample = data
      ? data.conditionCodeSample
        ? data.conditionCodeSample
        : ''
      : '';
    this.fgsRoomLocCode = data
      ? data.fgsRoomLocCode
        ? data.fgsRoomLocCode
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
    this.reboxDate = data ? (data.reboxDate ? data.reboxDate : '') : '';
    this.multiSampleBoxInd = data
      ? data.multiSampleBoxInd
        ? data.multiSampleBoxInd
        : ''
      : '';
    this.boxSharedInd = data
      ? data.boxSharedInd
        ? data.boxSharedInd
        : ''
      : '';
    this.createUserName = data
      ? data.createUserName
        ? data.createUserName
        : localStorage.getItem('userID')
      : localStorage.getItem('userID');
  }
}
