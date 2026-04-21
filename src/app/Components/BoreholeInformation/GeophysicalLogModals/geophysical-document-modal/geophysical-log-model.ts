import { Util } from '@util/app.util';

export class GeophysicalLogModel {
  logRunDate: any;
  date: any;
  geophysicalLogKey: number;
  modifyTs: string;
  createUserName: string;
  commentText: string;
  bottomDepthNbr: string;
  topDepthNbr: string;
  comments: string;
  depthTo: string;
  depthFrom: string;
  modifyUserName: string;
  geophysicalTypeKey: string;
  bottomHoleTemperatureNbr: string;
  bht: string;
  geophysicalDocumentKey: string;
  bhtTemperatureUnitText: string;
  fc: string;
  createTs: string;
  bhtInd: boolean;
  missingDataInd: boolean;
  type: string;

  constructor(data?) {
    this.logRunDate = data
      ? data.logRunDate
        ? { date: Util.StringToDatePickerMoment(data.logRunDate) }
        : null
      : null;
    this.date = data
      ? data.date
        ? { date: Util.StringToDatePickerMoment(data.date) }
        : null
      : null;
    // this.geophysicalLogKey = data ? data.geophysicalLogKey ? data.geophysicalLogKey : 0 : 0;
    if (data && data.geophysicalLogKey) {
      this.geophysicalLogKey = data.geophysicalLogKey;
    }
    this.modifyTs = data
      ? data.modifyTs
        ? data.modifyTs
        : Util.getSysCreateTs()
      : Util.getSysCreateTs();
    this.createUserName = data
      ? data.createUserName
        ? data.createUserName
        : localStorage.getItem('userID')
      : localStorage.getItem('userID');
    this.commentText = data ? (data.commentText ? data.commentText : '') : '';
    this.bottomDepthNbr = data
      ? data.bottomDepthNbr
        ? data.bottomDepthNbr
        : ''
      : '';
    this.topDepthNbr = data ? (data.topDepthNbr ? data.topDepthNbr : '') : '';
    this.comments = data ? (data.comments ? data.comments : '') : '';
    this.depthTo = data
      ? data.depthTo || data.depthTo === 0
        ? data.depthTo
        : ''
      : '';
    this.depthFrom = data
      ? data.depthFrom || data.depthFrom === 0
        ? data.depthFrom
        : ''
      : '';
    this.modifyUserName = data
      ? data.modifyUserName
        ? data.modifyUserName
        : localStorage.getItem('userID')
      : localStorage.getItem('userID');
    this.geophysicalTypeKey = data
      ? data.geophysicalTypeKey
        ? data.geophysicalTypeKey
        : ''
      : '';
    this.bottomHoleTemperatureNbr = data
      ? data.bottomHoleTemperatureNbr
        ? data.bottomHoleTemperatureNbr
        : ''
      : '';
    this.bht = data ? (data.bht ? data.bht : '') : '';
    //  this.geophysicalDocumentKey = data ? data.geophysicalDocumentKey ? data.geophysicalDocumentKey : "" : "";
    this.bhtTemperatureUnitText = data
      ? data.bhtTemperatureUnitText
        ? data.bhtTemperatureUnitText
        : ''
      : '';
    this.fc = data ? (data.fc ? data.fc : '') : '';
    this.createTs = data
      ? data.createTs
        ? data.createTs
        : Util.getSysCreateTs()
      : Util.getSysCreateTs();
    this.type = data ? (data.type ? data.type : '') : '';
    //   this.bhtInd = data ? data.bhtInd ? data.bhtInd == "Y" || data.bhtInd == true : true : false;
    // this.missingDataInd = data ? data.missingDataInd ? data.missingDataInd == "Y" || data.missingDataInd == true : true : false;
  }
}
