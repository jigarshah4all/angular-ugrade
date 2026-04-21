import { Util } from '@util/app.util';

export class SampleAnalysisModel {
  bhAnalysisKey: number;
  verifiedBhIndexKey: string;
  verifiedBhQueueKey: string;
  sampleTopInFeetNbr: string;
  sampleBottomDepthNbr: string;
  sampleTypeCodeKey: string;
  analysisDate: any;
  analysisTypeCodeKey: string;
  fileStorePathCodeKey: string;
  subfolderPathText: string;
  analysisFileName: string;
  commentText: string;
  sampleDate: any;
  createUserName: string;
  analysisCategoryCodeKey: string;
  createTs: string;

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
    this.sampleBottomDepthNbr = data
      ? data.sampleBottomDepthNbr
        ? data.sampleBottomDepthNbr
        : ''
      : '';
    this.sampleTypeCodeKey = data
      ? data.sampleTypeCode
        ? data.sampleTypeCode
        : ''
      : '';
    this.analysisDate = data
      ? data.analysisDate
        ? data.analysisDate
        : ''
      : '';
    this.analysisDate = data
      ? data.analysisDate
        ? { bhSample: Util.StringToDatePickerMoment(data.analysisDate) }
        : null
      : null;
    this.analysisTypeCodeKey = data
      ? data.analysisTypeCode
        ? data.analysisTypeCode
        : ''
      : '';
    this.fileStorePathCodeKey = data
      ? data.fileStorePathCode
        ? data.fileStorePathCode
        : ''
      : '';
    this.subfolderPathText = data
      ? data.subfolderPathText
        ? data.subfolderPathText
        : ''
      : '';
    this.analysisFileName = data
      ? data.analysisFileName
        ? data.analysisFileName
        : ''
      : '';
    this.commentText = data ? (data.commentText ? data.commentText : '') : '';
    this.createUserName = data
      ? data.createUserName
        ? data.createUserName
        : localStorage.getItem('userID')
      : localStorage.getItem('userID');
    this.sampleDate = data
      ? data.sampleDate
        ? { bhSample: Util.StringToDatePickerMoment(data.sampleDate) }
        : null
      : null;
    this.analysisCategoryCodeKey = data
      ? data.analysisCategoryCodeKey
        ? data.analysisCategoryCodeKey
        : '0'
      : '0';
    this.createTs = data ? data.createTs : Util.getSysCreateTs();
  }

  public getDataForSave() {
    const object: any = {};
    object.verifiedBhIndexe = {
      verifiedBhIndexKey: this.verifiedBhIndexKey,
    };
    object.verifiedBhQueue = {
      verifiedBhQueueKey: this.verifiedBhQueueKey,
    };
    object.sampleTopInFeetNbr = this.sampleTopInFeetNbr;
    object.sampleBottomDepthNbr = this.sampleBottomDepthNbr;
    object.analysisDate = this.analysisDate;
    object.subfolderPathText = this.subfolderPathText;
    object.analysisFileName = this.analysisFileName;
    object.commentText = this.commentText;
    object.createUserName = this.createUserName;

    if (this.sampleTypeCodeKey !== '') {
      object.sampleTypeCode = {
        sampleTypeKey: this.sampleTypeCodeKey,
      };
    }

    if (this.analysisTypeCodeKey !== '') {
      object.analysisTypeCode = {
        analysisTypeKey: this.analysisTypeCodeKey,
      };
    }

    if (this.fileStorePathCodeKey !== '') {
      object.fileStorePathCode = {
        fileStorePathKey: this.fileStorePathCodeKey,
      };
    }

    if (this.analysisCategoryCodeKey != '') {
      object.analysisCategoryCode = {
        analysisCategoryCode: this.analysisCategoryCodeKey,
      };
    }

    return object;
  }

  /*    verifiedBhIndexKey: string;
        verifiedBhQueueKey: string;
        sampleTopInFeetNbr: string ;
        bottomFootageNbr: string ;
        recoveryTypeKey: string ;
        sampleReceivedDate: string ;
        warehouseVerifiedInd: string ;
        samplePhotosInd: string ;
        sampleCnt: string ;
        averageIntervalNbr: string ;
        sampleCommentText: string ;
        createUserName: string ;
    
    
        constructor(data?) {
    
        this.verifiedBhIndexKey = data ? data.verifiedBhIndexKey ? data.verifiedBhIndexKey : '' : '';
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
        this.createUserName = data ? data.createUserName ? data.createUserName : '' : '';
    
        }
        public getDataForSave() {
    
            const object: any = {};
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
    
            return object;
        }
    
    */
}
