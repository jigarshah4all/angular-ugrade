export interface bhSampleProcessingSummaryModal {
  bhSample: bhSample;
  bhAccession: bhAccession;
}

export interface bhSample {
  verifiedBhIndexe: verifiedBhIndexKey;
  bhSampleKey: number;
  sampleTopInFeetNbr: number;
  bottomFootageNbr: number;
  recoveryTypeCode: recoveryType;
  sampleReceivedDate: string;
  warehouseVerifiedInd: string;
  samplePhotosInd: string;
  sampleDeleteInd: string;
  sampleConfirmedAbsentInd: string;
  sampleCnt: number;
  missingIntervalText: string;
  averageIntervalNbr: number;
  sampleCommentText: string;
  createUserName: string;
  missingIntervalInd: string;
  createTs: string;
  modifyTs: string;
  modifyUserName: string;
  sampleVerifiedBy: string;
  sampleVerifiedDate: string;
}

export interface bhAccession {
  bhAccessionKey: number;
  verifiedBhIndexe: verifiedBhIndexKey;
  recoveryTypeCode: recoveryType;
  fgsRoomLocCode: fgsRoomLoc;
  sampleDiscardedInd: string;
  completionReportReceiptInd: string;
  duplicateCheckInd: string;
  packerSampleReceivedInd: string;
  createUserName: string;
  processedBy: string;
  processBeginDate: string;
  processEndDate: string;
  sampleCommentText: string;
  commentText: string;
  createTs: string;
  modifyTs: string;
  modifyUserName: string;
  deliveryDate: string;
}

export interface verifiedBhIndexKey {
  verifiedBhIndexKey: number;
}

export interface recoveryType {
  recoveryTypeKey: number;
}

export interface fgsRoomLoc {
  fgsRoomLocKey: number,
  roomId: number
}
