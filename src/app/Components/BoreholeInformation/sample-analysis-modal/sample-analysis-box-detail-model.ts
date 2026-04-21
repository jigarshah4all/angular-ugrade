export class SampleAnalysisBoxModel {
  boxNbr: string;
  topDepthStartNbr: string;
  bottomDepthEndNbr: string;
  boxTypeCode: string;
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
  createUserName: string;

  constructor(data?) {
    /* this.verifiedBhIndexKey = data ? data.verifiedBhIndexKey ? data.verifiedBhIndexKey : '' : '';
    this.verifiedBhQueueKey = data ? data.verifiedBhQueueKey ? data.verifiedBhQueueKey : '' : '';
    this.sampleTopInFeetNbr = data ? data.sampleTopInFeetNbr ? data.sampleTopInFeetNbr : '' : '';
    this.bottomFootageNbr = data ? data.bottomFootageNbr ? data.bottomFootageNbr : '' : '';
    this.recoveryTypeKey = data ? data.recoveryTypeKey ? data.recoveryTypeKey : '' : '';
    this.sampleReceivedDate = data ? data.sampleReceivedDate ? data.sampleReceivedDate : '' : '';
    this.warehouseVerifiedInd = data ? data.warehouseVerifiedInd ? data.warehouseVerifiedInd : '' : '';
    this.samplePhotosInd = data ? data.samplePhotosInd ? data.samplePhotosInd : '' : '';
    this.sampleCnt = data ? data.sampleCnt ? data.sampleCnt : '' : '';
    this.averageIntervalNbr = data ? data.averageIntervalNbr ? data.averageIntervalNbr : '' : '';
    this.sampleCommentText = data ? data.sampleCommentText ? data.sampleCommentText : '' : '';
    this.createUserName = data ? data.createUserName ? data.createUserName : '' : ''; */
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
