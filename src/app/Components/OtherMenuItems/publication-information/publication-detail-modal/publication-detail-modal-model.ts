import { Util } from '@util/app.util';
export class PublicationDetailModel {
  internalPublicationKey: number;
  publicationId: String;
  publicationIsbnNbr: String;
  intPubTypeKey: String;
  pubAssignNbr: string;
  publicationDate: any;
  publicationYearNbr: number;
  titleText: String;
  sizeScaleText: String;
  errataText: String;
  publicationNoteText: String;
  publicationsrevisionYearNbr: String;
  publicationCostAmt: number;
  pageCnt: number;
  plateCnt: number;
  figureCnt: number;
  tableCnt: number;
  mapCnt: number;
  downloadUrlText: String;
  alternateUrlText: String;
  viewerUrlText: String;
  fileStorePathKey: String;
  publishedInd: Boolean;
  outOfPrintInd: Boolean;
  digitalPubInd: Boolean;
  createTs: any;
  createUserName: String;
  inclusion1: String;
  inclusion2: String;
  inclusion3: String;
  inclusion4: String;
  inclusion5: String;
  inclusion6: String;
  authorName: String;
  publicationinclusion: any[];
  publicationAuthor: any;
  publicationAuthorKey: String;
  pubDesignationAssignDate: any;
  digitalObjectIdentifier;
  pubAssignText;

  constructor(data?) {
    this.publicationAuthor = {
      authorName: '',
    };
    this.publicationId = data
      ? data.publicationId
        ? data.publicationId
        : ''
      : '';
    this.titleText = data ? (data.titleText ? data.titleText : '') : '';
    this.publicationIsbnNbr = data
      ? data.publicationIsbnNbr
        ? data.publicationIsbnNbr
        : ''
      : '';
    this.intPubTypeKey = data
      ? data.intPubTypeKey
        ? data.intPubTypeKey
        : ''
      : '';
    this.pubAssignNbr = data
      ? data.pubAssignNbr
        ? data.pubAssignNbr
        : ''
      : '';
    this.pubDesignationAssignDate = data
      ? data.pubDesignationAssignDate
        ? {
            date: Util.StringToDatePickerMoment(data.pubDesignationAssignDate),
          }
        : null
      : null;
    this.publicationDate = data
      ? data.publicationDate
        ? { date: Util.StringToDatePickerMoment(data.publicationDate) }
        : null
      : null;
    this.publicationYearNbr = data
      ? data.publicationYearNbr
        ? data.publicationYearNbr
        : ''
      : '';
    this.publicationCostAmt = data
      ? data.publicationCostAmt
        ? data.publicationCostAmt
        : ''
      : '';
    //  this.offshoreInd = data ? data.offshoreInd ? data.offshoreInd == "Y" || data.offshoreInd == true : false : false;
    this.pageCnt = data ? (data.pageCnt ? data.pageCnt : '') : '';
    this.plateCnt = data ? (data.plateCnt ? data.plateCnt : '') : '';
    this.figureCnt = data ? (data.figureCnt ? data.figureCnt : '') : '';
    this.tableCnt = data ? (data.tableCnt ? data.tableCnt : '') : '';
    this.mapCnt = data ? (data.mapCnt ? data.mapCnt : '') : '';
    this.downloadUrlText = data
      ? data.downloadUrlText
        ? data.downloadUrlText
        : ''
      : '';
    this.alternateUrlText = data
      ? data.alternateUrlText
        ? data.alternateUrlText
        : ''
      : '';
    this.viewerUrlText = data
      ? data.viewerUrlText
        ? data.viewerUrlText
        : ''
      : '';
    this.fileStorePathKey = data
      ? data.fileStorePathKey
        ? data.fileStorePathKey
        : ''
      : '';
    this.publishedInd = data
      ? data.publishedInd
        ? data.publishedInd == '1' || data.publishedInd == true
        : false
      : false;
    this.outOfPrintInd = data
      ? data.outOfPrintInd
        ? data.outOfPrintInd == 'Y' || data.outOfPrintInd == true
        : false
      : false;
    this.digitalPubInd = data
      ? data.digitalPubInd
        ? data.digitalPubInd == 'Y' || data.digitalPubInd == true
        : false
      : false;
    this.createTs = data
      ? data.createTs
        ? data.createTs
        : Util.getSysCreateTs()
      : Util.getSysCreateTs();
    this.createUserName = data
      ? data.createUserName
        ? data.createUserName
        : localStorage.getItem('userID')
      : localStorage.getItem('userID');

    this.pubAssignText = data
      ? data.pubAssignText
        ? data.pubAssignText
        : ''
      : '';
    // this.inclusion1 = data ? data.inclusion1 ? data.inclusion1 : "" : "";
    // this.inclusion2 = data ? data.inclusion2 ? data.inclusion2 : "" : "";
    //// this.locationVerifiedDate = data ? data.locationVerifiedDate ? { date: Util.StringToDatePickerMoment(data.locationVerifiedDate) } : null : null;
    // this.inclusion3 = data ? data.inclusion3 ? data.inclusion3 : "" : "";
    // this.inclusion4 = data ? data.inclusion4 ? data.inclusion4 : "" : "";
    this.authorName = data ? (data.authorName ? data.authorName : '') : '';
    var now = new Date();
    var datetime =
      now.getMonth() + 1 + '/' + (now.getDate() + 1) + '/' + now.getFullYear();
    datetime +=
      ' ' + now.getHours() + ':' + now.getMinutes() + ':' + now.getSeconds();

    this.digitalObjectIdentifier = data
      ? data.digitalObjectIdentifier
        ? data.digitalObjectIdentifier
        : ''
      : '';
    this.publicationinclusion = [];
    while (this.publicationinclusion.length < 6) {
      this.publicationinclusion.push({
        createTs: datetime,
        modifyTs: datetime,
        inclusionOrderNbr: '1',
        inclusionText: '',
        createUserName: localStorage.getItem('userID'),
        modifyUserName: localStorage.getItem('userID'),
      });
    }
  }
}
