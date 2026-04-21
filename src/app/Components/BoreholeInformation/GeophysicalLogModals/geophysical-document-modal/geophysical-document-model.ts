import { GeophysicalLogModel } from './geophysical-log-model';
import { Util } from '@util/app.util';

export class GeophysicalDocumentModel {
  verifiedBhQueueKey: string;
  verifiedBhIndexKey: string;
  documentDate: string;
  scanTs: any;
  description: string;
  modifyTs: string;
  geophysicalLogMediaCodeKey: string;
  createUserName: string;
  abbreviatedDsc: string;
  commentText: string;
  shortDsc: string;
  imageQualityCodeKey: string;
  subfolderPathText: string;
  modifyUserName: string;
  scanResolutionNbr: string;
  geophysicalDocumentKey: number;
  totalLogsCnt: string;
  createTs: string;
  documentSourceText: string;
  documentScanInReverseInd: boolean;
  scannedBy: string;
  fileStorePathCodeKey: string;
  geophysicalLogIndexeKey: string;
  bottomDepthNbr: string;
  topDepthNbr: string;
  conditionCodeKey: string;
  scanFileName: string;
  gplNumber: string;
  geoPhysicalLogs: GeophysicalLogModel[];

  public drillCompanyCode;
  public drillCompanyCodeKey;

  constructor(data?) {
    this.verifiedBhQueueKey = data
      ? data.verifiedBhQueueKey
        ? data.verifiedBhQueueKey
        : ''
      : '';
    this.verifiedBhIndexKey = data
      ? data.verifiedBhIndexKey
        ? data.verifiedBhIndexKey
        : ''
      : '';
    this.documentDate = data
      ? data.documentDate
        ? data.documentDate
        : ''
      : '';
    this.scanTs = data
      ? data.scanTs
        ? { date: Util.StringToDatePickerMoment(data.scanTs) }
        : null
      : null;
    this.description = data ? (data.description ? data.description : '') : '';
    this.modifyTs = data
      ? data.modifyTs
        ? data.modifyTs
        : Util.getSysCreateTs()
      : Util.getSysCreateTs();
    this.geophysicalLogMediaCodeKey = data
      ? data.geophysicalLogMediaCodeKey
        ? data.geophysicalLogMediaCodeKey
        : ''
      : '';
    this.createUserName = data
      ? data.createUserName
        ? data.createUserName
        : localStorage.getItem('userID')
      : localStorage.getItem('userID');
    this.abbreviatedDsc = data
      ? data.abbreviatedDsc
        ? data.abbreviatedDsc
        : ''
      : '';
    this.commentText = data ? (data.commentText ? data.commentText : '') : '';
    this.shortDsc = data ? (data.shortDsc ? data.shortDsc : '') : '';
    this.imageQualityCodeKey = data
      ? data.imageQualityCodeKey
        ? data.imageQualityCodeKey
        : ''
      : '';
    this.subfolderPathText = data
      ? data.subfolderPathText
        ? data.subfolderPathText
        : ''
      : '';
    this.modifyUserName = data
      ? data.modifyUserName
        ? data.modifyUserName
        : localStorage.getItem('userID')
      : localStorage.getItem('userID');
    this.scanResolutionNbr = data
      ? data.scanResolutionNbr
        ? data.scanResolutionNbr
        : ''
      : '';
    if (data && data.geophysicalDocumentKey) {
      this.geophysicalDocumentKey = data.geophysicalDocumentKey;
    }

    this.totalLogsCnt = data
      ? data.totalLogsCnt
        ? data.totalLogsCnt
        : ''
      : '';
    this.createTs = data
      ? data.createTs
        ? data.createTs
        : Util.getSysCreateTs()
      : Util.getSysCreateTs();
    this.documentSourceText = data
      ? data.documentSourceText
        ? data.documentSourceText
        : ''
      : '';
    this.documentScanInReverseInd = data
      ? data.documentScanInReverseInd
        ? data.documentScanInReverseInd == 'Y' ||
          data.documentScanInReverseInd == true
        : true
      : false;
    this.scannedBy = data ? (data.scannedBy ? data.scannedBy : '') : '';
    this.fileStorePathCodeKey = data
      ? data.fileStorePathCodeKey
        ? data.fileStorePathCodeKey
        : ''
      : '';
    this.geophysicalLogIndexeKey = data
      ? data.geophysicalLogIndexeKey
        ? data.geophysicalLogIndexeKey
        : ''
      : '';
    this.bottomDepthNbr = data
      ? data.bottomDepthNbr
        ? data.bottomDepthNbr
        : ''
      : '';
    this.topDepthNbr = data ? (data.topDepthNbr ? data.topDepthNbr : '') : '';
    this.conditionCodeKey = data
      ? data.conditionCodeKey
        ? data.conditionCodeKey
        : ''
      : '';
    this.scanFileName = data
      ? data.scanFileName
        ? data.scanFileName
        : ''
      : '';
    this.gplNumber = data ? (data.gplNumber ? data.gplNumber : '') : '';
    if (data && data.geoPhysicalLogs && data.geoPhysicalLogs.length > 0)
      this.geoPhysicalLogs = data.geoPhysicalLogs;
    else this.geoPhysicalLogs = [];

    this.drillCompanyCode = data
      ? data.drillCompanyCode
        ? data.drillCompanyCode
        : ''
      : '';
    this.drillCompanyCodeKey = data
      ? data.drillCompanyCodeKey
        ? data.drillCompanyCodeKey
        : ''
      : '';
  }
  public addLogDetails(geoLog: GeophysicalLogModel) {
    this.geoPhysicalLogs.push(geoLog);
  }

  public editUpdateDetails(geoLog: GeophysicalLogModel, index: number) {
    if (this.geoPhysicalLogs.length >= index) {
      this.geoPhysicalLogs[index] = geoLog;
    }
  }

  public deleteLogDetails(index) {
    if (index >= 0 && this.geoPhysicalLogs.length >= index) {
      this.geoPhysicalLogs.splice(index, 1);
    }
  }
  getDataForSave(gplNumber, geoPhysicalDocumentData, geoPhysicalLogs) {
    const object: any = {};
    let arr = new Array();
    for (var g in geoPhysicalLogs) {
      let r = JSON.stringify(geoPhysicalLogs[g]);
      let obj = {};
      arr.push(JSON.parse(r));
    }
    for (var i = 0; i < arr.length; i++) {
      if (arr[i].comments) {
        arr[i].commentText = arr[i].comments;
      } else if (arr[i].commentText) {
        arr[i].commentText = arr[i].commentText;
      }
      delete arr[i].comments;

      if (arr[i].depthTo) {
        arr[i].topDepthNbr = arr[i].depthTo;
      } else if (arr[i].topDepthNbr) {
        arr[i].topDepthNbr = arr[i].topDepthNbr;
      }
      delete arr[i].depthTo;

      if (arr[i].depthFrom) {
        arr[i].bottomDepthNbr = arr[i].depthFrom;
      } else if (arr[i].bottomDepthNbr) {
        arr[i].bottomDepthNbr = arr[i].bottomDepthNbr;
      }
      delete arr[i].depthFrom;

      if (arr[i].bht) {
        arr[i].bottomHoleTemperatureNbr = arr[i].bht;
      } else if (arr[i].bottomHoleTemperatureNbr) {
        arr[i].bottomHoleTemperatureNbr = arr[i].bottomHoleTemperatureNbr;
      }
      delete arr[i].bht;

      if (arr[i].fc) {
        arr[i].bhtTemperatureUnitText = arr[i].fc;
      } else if (arr[i].bhtTemperatureUnitText) {
        arr[i].bhtTemperatureUnitText = arr[i].bhtTemperatureUnitText;
      }
      delete arr[i].fc;

      if (arr[i].geophysicalTypeKey && arr[i].geophysicalTypeKey != '') {
        arr[i].geophysicalTypeCode = {
          geophysicalTypeKey: arr[i].geophysicalTypeKey,
        };
      }
      if (geoPhysicalDocumentData.geophysicalLogIndexKey !== '') {
        arr[i].modifyTs = Util.getSysCreateTs();
        arr[i].modifyUserName = localStorage.getItem('userID');
        arr[i].createTs = Util.getSysCreateTs();
        arr[i].createUserName = localStorage.getItem('userID');
      }
      delete arr[i].geophysicalTypeKey;

      // arr[i].geophysicalTypeKey = arr[i].type;
      delete arr[i].type;

      //arr[i].logRunDate = arr[i].date;

      if (arr[i].date) {
        arr[i].logRunDate = arr[i].date;
      } else if (arr[i].logRunDate) {
        arr[i].logRunDate = arr[i].logRunDate;
      }
      delete arr[i].date;
      delete arr[i].formSubmit;
    }

    for (i = 0; i < arr.length; i++) {
      for (let key in arr[i]) {
        if (arr[i][key] == null) {
          delete arr[i][key];
        }
      }
    }

    object.geophysicalLogIndexe = {
      geophysicalLogIndexKey: geoPhysicalDocumentData.geophysicalLogIndexeKey,
      gplNbr: gplNumber,
      createUserName: geoPhysicalDocumentData.createUserName,
      createTs: geoPhysicalDocumentData.createTs,
      modifyUserName: geoPhysicalDocumentData.modifyUserName,
      modifyTs: geoPhysicalDocumentData.modifyTs,
    };

    // if (
    //   geoPhysicalDocumentData.geophysicalLogIndexeKey &&
    //   geoPhysicalDocumentData.geophysicalLogIndexeKey != '' &&
    //   geoPhysicalDocumentData.geophysicalLogIndexeKey != '0'
    // ) {
    //   object.geophysicalLogIndexe.geophysicalLogIndexeKey =
    //     geoPhysicalDocumentData.geophysicalLogIndexeKey;
    // }
    // if (
    //   geoPhysicalDocumentData.verifiedBhQueueKey &&
    //   geoPhysicalDocumentData.verifiedBhQueueKey != ''
    // ) {
    //   object.geophysicalLogIndexe.verifiedBhQueue = {
    //     verifiedBhQueueKey: geoPhysicalDocumentData.verifiedBhQueueKey,
    //   };
    // }
    // if (
    //   geoPhysicalDocumentData.verifiedBhIndexKey &&
    //   geoPhysicalDocumentData.verifiedBhIndexKey != ''
    // ) {
    //   object.geophysicalLogIndexe.verifiedBhIndexe = {
    //     verifiedBhIndexKey: geoPhysicalDocumentData.verifiedBhIndexKey,
    //   };
    // }
    object.geophysicalDocuments = [
      {
        geophysicalDocument: {
          abbreviatedDsc: geoPhysicalDocumentData.description,
          geophysicalDocumentKey:
            geoPhysicalDocumentData.geophysicalDocumentKey,
          subfolderPathText: geoPhysicalDocumentData.subfolderPathText,
          scanFileName: geoPhysicalDocumentData.scanFileName,
          scanResolutionNbr: geoPhysicalDocumentData.scanResolutionNbr,
          scanTs: geoPhysicalDocumentData.scanTs
            ? Util.DateFormatForDBWithSlash(geoPhysicalDocumentData.scanTs.date)
            : null,
          scannedBy: geoPhysicalDocumentData.scannedBy,
          commentText: geoPhysicalDocumentData.commentText,
          createUserName: geoPhysicalDocumentData.createUserName,
          createTs: geoPhysicalDocumentData.createTs,
          modifyUserName: geoPhysicalDocumentData.modifyUserName,
          modifyTs: geoPhysicalDocumentData.modifyTs,
          geophysicalLogMediaCode: {
            geophysicalLogMediaKey:
              geoPhysicalDocumentData.geophysicalLogMediaCodeKey,
          },
          fileStorePathCode: {
            fileStorePathKey: geoPhysicalDocumentData.fileStorePathCodeKey,
          },
          conditionCode: {
            conditionKey: geoPhysicalDocumentData.conditionCodeKey,
          },
          imageQualityCode: {
            imageQualityKey: geoPhysicalDocumentData.imageQualityCodeKey,
          },
        },
        geophysicalLogs: arr,
      },
    ];

    if (this.drillCompanyCodeKey) {
      object.geophysicalDocuments[0]['geophysicalDocument'][
        'drillCompanyCode'
      ] = {
        drillCompanyKey: this.drillCompanyCodeKey,
      };
    }

    // if (
    //   geoPhysicalDocumentData.geophysicalLogMediaCodeKey &&
    //   geoPhysicalDocumentData.geophysicalLogMediaCodeKey != ''
    // ) {
    //   object.geophysicalDocuments[0].geophysicalDocument.geophysicalLogMediaCode = {
    //     geophysicalLogMediaKey:
    //       geoPhysicalDocumentData.geophysicalLogMediaCodeKey,
    //   };
    // }
    // if (
    //   geoPhysicalDocumentData.fileStorePathCodeKey &&
    //   geoPhysicalDocumentData.fileStorePathCodeKey != ''
    // ) {
    //   object.geophysicalDocuments[0].geophysicalDocument.fileStorePathCode = {
    //     fileStorePathKey: geoPhysicalDocumentData.fileStorePathCodeKey,
    //   };
    // }
    // if (
    //   geoPhysicalDocumentData.conditionCodeKey &&
    //   geoPhysicalDocumentData.conditionCodeKey != ''
    // ) {
    //   object.geophysicalDocuments[0].geophysicalDocument.conditionCode = {
    //     conditionKey: geoPhysicalDocumentData.conditionCodeKey,
    //   };
    // }
    // if (
    //   geoPhysicalDocumentData.imageQualityCodeKey &&
    //   geoPhysicalDocumentData.imageQualityCodeKey != ''
    // ) {
    //   object.geophysicalDocuments[0].geophysicalDocument.imageQualityCode = {
    //     imageQualityKey: geoPhysicalDocumentData.imageQualityCodeKey,
    //   };
    // }
    return object;
  }
}
