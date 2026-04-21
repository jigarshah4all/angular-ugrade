export class SampleAnalysis {
  verifiedBhIndexKey: string;
  verifiedBhQueueKey: string;
  sampleTopInFeetNbr: string;
  sampleBottomDepthNbr: string;
  sampleTypeKey: string;
  analysisDate: string;
  analysisTypeKey: string;
  fileStorePathKey: string;
  subfolderPathText: string;
  analysisFileName: string;
  commentText: string;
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
    this.sampleBottomDepthNbr = data
      ? data.sampleBottomDepthNbr
        ? data.sampleBottomDepthNbr
        : ''
      : '';
    this.sampleTypeKey = data
      ? data.sampleTypeKey
        ? data.sampleTypeKey
        : ''
      : '';
    this.analysisDate = data
      ? data.analysisDate
        ? data.analysisDate
        : ''
      : '';
    this.analysisTypeKey = data
      ? data.analysisTypeKey
        ? data.analysisTypeKey
        : ''
      : '';
    this.fileStorePathKey = data
      ? data.fileStorePathKey
        ? data.fileStorePathKey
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
  }
}
