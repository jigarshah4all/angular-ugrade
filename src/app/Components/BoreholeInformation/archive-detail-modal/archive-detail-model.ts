import { Util } from '@util/app.util';

export class ArchiveDetailModel {
  verifiedBhIndexeKey: string;
  verifiedBhQueueKey: string;
  rangeNbr: string;
  sectionNbr: string;
  latitudeDegreesNbr: string;
  latitudeDirectionText: string;
  latitudeMinutesNbr: string;
  latitudeSecondsNbr: string;
  longitudeDegreesNbr: string;
  longitudeDirectionText: string;
  longitudeMinutesNbr: string;
  longitudeSecondsNbr: string;
  HorzfgsDatumKey: string;
  documentedElevationNbr: string;
  fgsDatumCodeVertKey: string;
  altCoordSysCodeKey: string;
  yCoordinateNbr: string;
  xCoordinateNbr: string;
  fgsDatumKey: string;
  sourceLocationText: string;
  sourceDocumentHyperlinkText: string;
  commentText: string;
  createUserName: string;
  bhAltLocationKey: number;
  createTs: string;
  sourceFileName: string;
  subfolderPathText: string;
  fgsDatumCodeKey: string;
  drillDate: any;
  rangeEastWestInd: string;
  townshipNorthSouthInd: string;
  fileStorePathCodeKey: string;
  drillDateAccuracyNbr: string;
  totalDepthArchiveSourceNbr: string;
  townshipNbr: string;
  quarterCodeKey: string;
  fgsDatumCodeHorizKey: string;
  quart1: string;
  quart2: string;
  quart3: string;
  quart4: string;

  constructor(data?) {
    this.bhAltLocationKey = data
      ? data.bhAltLocationKey
        ? data.bhAltLocationKey
        : 0
      : 0;
    this.verifiedBhIndexeKey = data
      ? data.verifiedBhIndexeKey
        ? data.verifiedBhIndexeKey
        : ''
      : '';
    this.verifiedBhQueueKey = data
      ? data.verifiedBhQueueKey
        ? data.verifiedBhQueueKey
        : ''
      : '';
    this.rangeNbr = data ? (data.rangeNbr ? data.rangeNbr : '') : '';
    this.sectionNbr = data ? (data.sectionNbr ? data.sectionNbr : '') : '';
    this.quarterCodeKey = data
      ? data.quarterCodeKey
        ? data.quarterCodeKey
        : ''
      : '';
    this.latitudeDegreesNbr = data
      ? data.latitudeDegreesNbr
        ? data.latitudeDegreesNbr
        : ''
      : '';
    this.latitudeDirectionText = data
      ? data.latitudeDirectionText
        ? data.latitudeDirectionText
        : ''
      : '';
    this.latitudeMinutesNbr = data
      ? data.latitudeMinutesNbr
        ? data.latitudeMinutesNbr
        : ''
      : '';
    this.latitudeSecondsNbr = data
      ? data.latitudeSecondsNbr
        ? data.latitudeSecondsNbr
        : ''
      : '';
    this.longitudeDegreesNbr = data
      ? data.longitudeDegreesNbr
        ? data.longitudeDegreesNbr
        : ''
      : '';
    this.longitudeDirectionText = data
      ? data.longitudeDirectionText
        ? data.longitudeDirectionText
        : ''
      : '';
    this.longitudeMinutesNbr = data
      ? data.longitudeMinutesNbr
        ? data.longitudeMinutesNbr
        : ''
      : '';
    this.longitudeSecondsNbr = data
      ? data.longitudeSecondsNbr
        ? data.longitudeSecondsNbr
        : ''
      : '';
    this.HorzfgsDatumKey = data
      ? data.HorzfgsDatumKey
        ? data.HorzfgsDatumKey
        : ''
      : '';
    this.documentedElevationNbr = data
      ? data.documentedElevationNbr
        ? data.documentedElevationNbr
        : ''
      : '';
    this.fgsDatumCodeVertKey = data
      ? data.fgsDatumCodeVertKey
        ? data.fgsDatumCodeVertKey
        : ''
      : '';
    this.altCoordSysCodeKey = data
      ? data.altCoordSysCodeKey
        ? data.altCoordSysCodeKey
        : ''
      : '';
    this.yCoordinateNbr = data
      ? data.yCoordinateNbr
        ? data.yCoordinateNbr
        : ''
      : '';
    this.xCoordinateNbr = data
      ? data.xCoordinateNbr
        ? data.xCoordinateNbr
        : ''
      : '';
    this.fgsDatumKey = data ? (data.fgsDatumKey ? data.fgsDatumKey : '') : '';
    this.sourceLocationText = data
      ? data.sourceLocationText
        ? data.sourceLocationText
        : ''
      : '';
    this.sourceDocumentHyperlinkText = data
      ? data.sourceDocumentHyperlinkText
        ? data.sourceDocumentHyperlinkText
        : ''
      : '';
    this.commentText = data ? (data.commentText ? data.commentText : '') : '';
    this.createUserName = data
      ? data.createUserName
        ? data.createUserName
        : localStorage.getItem('userID')
      : localStorage.getItem('userID');
    this.sourceFileName = data
      ? data.sourceFileName
        ? data.sourceFileName
        : ''
      : '';
    this.subfolderPathText = data
      ? data.subfolderPathText
        ? data.subfolderPathText
        : ''
      : '';
    this.fgsDatumCodeKey = data
      ? data.fgsDatumCodeKey
        ? data.fgsDatumCodeKey
        : ''
      : '';
    this.rangeEastWestInd = data
      ? data.rangeEastWestInd
        ? data.rangeEastWestInd
        : ''
      : '';
    this.townshipNorthSouthInd = data
      ? data.townshipNorthSouthInd
        ? data.townshipNorthSouthInd
        : ''
      : '';
    this.fileStorePathCodeKey = data
      ? data.fileStorePathCodeKey
        ? data.fileStorePathCodeKey
        : ''
      : '';
    this.drillDateAccuracyNbr = data
      ? data.drillDateAccuracyNbr
        ? data.drillDateAccuracyNbr
        : ''
      : '';
    this.totalDepthArchiveSourceNbr = data
      ? data.totalDepthArchiveSourceNbr
        ? data.totalDepthArchiveSourceNbr
        : ''
      : '';
    this.townshipNbr = data ? (data.townshipNbr ? data.townshipNbr : '') : '';
    this.quarterCodeKey = data
      ? data.quarterCodeKey
        ? data.quarterCodeKey
        : ''
      : '';
    this.fgsDatumCodeHorizKey = data
      ? data.fgsDatumCodeHorizKey
        ? data.fgsDatumCodeHorizKey
        : ''
      : '';
    this.createTs = data
      ? data.createTs
        ? data.createTs
        : Util.getSysCreateTs()
      : Util.getSysCreateTs();
    this.fileStorePathCodeKey = data
      ? data.fileStorePathCodeKey
        ? data.fileStorePathCodeKey
        : ''
      : '';
    this.quart1 = data
      ? data.quarterKey
        ? data.quarterKey.split(',')[0]
        : ''
      : '';
    this.quart2 = data
      ? data.quarterKey
        ? data.quarterKey.split(',')[1]
        : ''
      : '';
    this.quart3 = data
      ? data.quarterKey
        ? data.quarterKey.split(',')[2]
        : ''
      : '';
    this.quart4 = data
      ? data.quarterKey
        ? data.quarterKey.split(',')[3]
        : ''
      : '';
  }
  public getDataForSave() {
    let quarts = [];
    quarts.push(this.quart1);
    quarts.push(this.quart2);
    quarts.push(this.quart3);
    quarts.push(this.quart4);
    let object: any = {
      latitudeDirectionText: this.latitudeDirectionText,
      latitudeMinutesNbr: this.latitudeMinutesNbr,
      latitudeDegreesNbr: this.latitudeDegreesNbr,
      latitudeSecondsNbr: this.latitudeSecondsNbr,
      longitudeDegreesNbr: this.longitudeDegreesNbr,
      longitudeDirectionText: this.longitudeDirectionText,
      longitudeMinutesNbr: this.longitudeMinutesNbr,
      longitudeSecondsNbr: this.longitudeSecondsNbr,
      rangeEastWestInd: this.rangeEastWestInd,
      townshipNbr: this.townshipNbr,
      rangeNbr: this.rangeNbr,
      drillDate: this.drillDate
        ? Util.DateFormatForDBWithSlash(this.drillDate.date)
        : null,
      subfolderPathText: this.subfolderPathText,
      sourceFileName: this.sourceFileName,
      sectionNbr: this.sectionNbr,
      documentedElevationNbr: this.documentedElevationNbr,
      yCoordinateNbr: this.yCoordinateNbr,
      xCoordinateNbr: this.xCoordinateNbr,
      sourceLocationText: this.sourceLocationText,
      sourceDocumentHyperlinkText: this.sourceLocationText,
      commentText: this.commentText,
      createUserName: this.createUserName,
      createTs: this.createTs,
    };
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
    if (this.altCoordSysCodeKey != '') {
      object.altCoordSysCode = {
        altCoordSysKey: this.altCoordSysCodeKey,
      };
    }
    if (this.fgsDatumCodeKey != '') {
      object.fgsDatumCode = {
        fgsDatumKey: this.fgsDatumCodeKey,
      };
    }
    if (this.fileStorePathCodeKey != '') {
      object.fileStorePathCode = {
        fileStorePathKey: this.fileStorePathCodeKey,
      };
    }
    if (this.fgsDatumCodeHorizKey != '') {
      object.fgsDatumCodeHoriz = {
        fgsDatumKey: this.fgsDatumCodeHorizKey,
      };
    }
    if (this.fgsDatumCodeVertKey != '') {
      object.fgsDatumCodeVert = {
        fgsDatumKey: this.fgsDatumCodeVertKey,
      };
    }

    if (quarts) {
      object.quarterCode = quarts.join(',');
    }
    return object;
  }
}
