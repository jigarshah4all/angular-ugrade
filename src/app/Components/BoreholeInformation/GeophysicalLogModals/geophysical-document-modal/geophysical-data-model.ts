import { Util } from '@util/app.util';

export class GeophysicalDataModel {
  bottomDepthNbr: any;
  commentText: any;
  companyName: any;
  conditionCodeKey: any;
  createTs: any;
  createUserName: any;
  description: any;
  documentDate: any;
  documentScanInReverseInd: boolean;
  documentSourceText: any;
  drillCompanyKey: any;
  fileStorePathCodeKey: any;
  geoPhysicalLogs = [];
  geophysicalDocumentKey: any;
  geophysicalLogIndexeKey: any;
  geophysicalLogMediaCodeKey: any;
  gplNbr: any;
  gplNumber: any;
  imageQualityCodeKey: any;
  modifyTs: any;
  modifyUserName: any;
  scanFileName: any;
  scanResolutionNbr: any;
  scanTs: any;
  scannedBy: any;
  shortDsc: any;
  subfolderPathText: any;
  topDepthNbr: any;
  totalLogsCnt: any;
  constructor(data?) {
    this.bottomDepthNbr = data
      ? data.bottomDepthNbr
        ? data.bottomDepthNbr
        : ''
      : '';
    this.commentText = data ? (data.commentText ? data.commentText : '') : '';
    this.companyName = data ? (data.companyName ? data.companyName : '') : '';
    this.conditionCodeKey = data
      ? data.conditionCodeKey
        ? data.conditionCodeKey
        : ''
      : '';
    this.createTs = data ? (data.createTs ? data.createTs : '') : '';
    this.createUserName = data
      ? data.createUserName
        ? data.createUserName
        : ''
      : '';
    this.description = data ? (data.description ? data.description : '') : '';
    this.documentDate = data
      ? data.documentDate
        ? data.documentDate
        : ''
      : '';
    this.documentScanInReverseInd = data
      ? data.documentScanInReverseInd
        ? data.documentScanInReverseInd == 'N'
          ? false
          : true
        : false
      : false;
    this.documentSourceText = data
      ? data.documentSourceText
        ? data.documentSourceText
        : ''
      : '';
    this.drillCompanyKey = data
      ? data.drillCompanyKey
        ? data.drillCompanyKey
        : ''
      : '';

    this.fileStorePathCodeKey = data
      ? data.fileStorePathCodeKey
        ? data.fileStorePathCodeKey
        : ''
      : '';
    this.geoPhysicalLogs = data
      ? data.geoPhysicalLogs
        ? data.geoPhysicalLogs
        : ''
      : '';
    this.geophysicalDocumentKey = data
      ? data.geophysicalDocumentKey
        ? data.geophysicalDocumentKey
        : ''
      : '';
    this.geophysicalLogIndexeKey = data
      ? data.geophysicalLogIndexeKey
        ? data.geophysicalLogIndexeKey
        : ''
      : '';
    this.geophysicalLogMediaCodeKey = data
      ? data.geophysicalLogMediaCodeKey
        ? data.geophysicalLogMediaCodeKey
        : ''
      : '';
    this.gplNbr = data ? (data.gplNbr ? data.gplNbr : '') : '';
    this.gplNumber = data ? (data.gplNumber ? data.gplNumber : '') : '';
    this.imageQualityCodeKey = data
      ? data.imageQualityCodeKey
        ? data.imageQualityCodeKey
        : ''
      : '';
    this.modifyTs = data ? (data.modifyTs ? data.modifyTs : '') : '';
    this.modifyUserName = data
      ? data.modifyUserName
        ? data.modifyUserName
        : ''
      : '';
    this.scanFileName = data
      ? data.scanFileName
        ? data.scanFileName
        : ''
      : '';
    this.scanResolutionNbr = data
      ? data.scanResolutionNbr
        ? data.scanResolutionNbr
        : ''
      : '';
     if(data.scanTs){
       const scanningDate = new Date(data.scanTs);

        this.scanTs = {
          date: {
            year: scanningDate.getFullYear(),
            month: scanningDate.getMonth() + 1,
            day: scanningDate.getDate()
          }
        };
      }else{
        this.scanTs = '';
      }
    this.scannedBy = data ? (data.scannedBy ? data.scannedBy : '') : '';
    this.shortDsc = data ? (data.shortDsc ? data.shortDsc : '') : '';
    this.subfolderPathText = data
      ? data.subfolderPathText
        ? data.subfolderPathText
        : ''
      : '';
    this.topDepthNbr = data ? (data.topDepthNbr ? data.topDepthNbr : '') : '';
    this.totalLogsCnt = data
      ? data.totalLogsCnt
        ? data.totalLogsCnt
        : ''
      : '';
  }
}
