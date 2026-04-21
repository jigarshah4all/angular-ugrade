import { Util } from '@util/app.util';
export class DrillingActivityDetailModel {
  verifiedBhIndexKey: string;
  verifiedBhQueueKey: string;
  drillingActivityName: string;
  startDepthNbr: string;
  drillDetailKey: number;
  endDepthNbr: string;
  drillDiameterNbr: string;
  drillMaterialName: string;
  drillMaterialKey: any;
  drillMethodKey: string;
  completionDate: any;
  drillEquipmentKey: string;
  commentText: string;
  createTs: string;
  createUserName: string;
  constructionOpenHoleInd: boolean;
  fgsDrillOpsInd: boolean;
  unitName: string;
  drillActivityKey: any;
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
    this.drillActivityKey = data
      ? data.drillActivityKey
        ? data.drillActivityKey
        : data.activityType
        ? data.activityType
        : ''
      : '';
    this.drillingActivityName = data
      ? data.drillingActivityName
        ? data.drillingActivityName
        : ''
      : '';
    this.startDepthNbr = data
      ? data.startDepthNbr !== ''
        ? data.startDepthNbr
        : ''
      : '';
    this.endDepthNbr = data
      ? data.endDepthNbr !== ''
        ? data.endDepthNbr
        : ''
      : '';
    this.drillDetailKey = data
      ? data.drillDetailKey
        ? data.drillDetailKey
        : 0
      : 0;
    this.drillDiameterNbr = data
      ? data.drillDiameterNbr
        ? data.drillDiameterNbr
        : ''
      : '';
    this.drillMaterialKey = data
      ? data.drillMaterialKey
        ? data.drillMaterialKey
        : ''
      : '';
    this.drillMaterialName = data
      ? data.drillMaterialName
        ? data.drillMaterialName
        : ''
      : '';
    this.drillMethodKey = data
      ? data.drillMethodKey
        ? data.drillMethodKey
        : ''
      : '';
    this.completionDate = data
      ? data.completionDate
        ? { date: Util.StringToDatePickerMoment(data.completionDate) }
        : null
      : null;
    this.drillEquipmentKey = data
      ? data.drillEquipmentKey
        ? data.drillEquipmentKey
        : ''
      : '';
    this.commentText = data ? (data.commentText ? data.commentText : '') : '';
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
    this.constructionOpenHoleInd = data
      ? data.constructionOpenHoleInd
        ? data.constructionOpenHoleInd == 'Y' ||
          data.constructionOpenHoleInd == true
        : false
      : false;
    this.fgsDrillOpsInd = data
      ? data.fgsDrillOpsInd
        ? data.fgsDrillOpsInd == 'Y' || data.fgsDrillOpsInd == true
        : false
      : false;
    this.unitName = data ? (data.unitName ? data.unitName : '') : '';
  }
  public getDataForSave() {
    const object: any = {
      drillingActivityName: this.drillingActivityName,
      drillActivityKey: this.drillActivityKey,
      startDepthNbr: this.startDepthNbr,
      endDepthNbr: this.endDepthNbr,
      drillMaterialName: this.drillMaterialName,
      drillMaterialKey: this.drillMaterialKey,
      drillDiameterNbr: this.drillDiameterNbr,
      completionDate: this.completionDate
        ? this.completionDate.date
          ? Util.DateFormatForDBWithSlash(this.completionDate.date)
          : ''
        : '',
      commentText: this.commentText,
      createTs: this.createTs,
      createUserName: this.createUserName,
      unitName: this.unitName,
      constructionOpenHoleInd: this.constructionOpenHoleInd ? 'Y' : 'N',
    };
    if (this.verifiedBhQueueKey && this.verifiedBhQueueKey != '') {
      object.verifiedBhQueue = {
        verifiedBhQueueKey: this.verifiedBhQueueKey,
      };
    }
    if (this.verifiedBhIndexKey && this.verifiedBhIndexKey != '') {
      object.verifiedBhIndexe = {
        verifiedBhIndexKey: this.verifiedBhIndexKey,
      };
    }

    if (this.drillMethodKey != '' && this.drillMethodKey != '0') {
      object.drillMethodCode = {
        drillMethodKey: this.drillMethodKey,
      };
    }
    if (this.drillEquipmentKey != '' && this.drillEquipmentKey != '0') {
      object.drillEquipmentCode = {
        drillEquipmentKey: this.drillEquipmentKey,
      };
    }
    return object;
  }
}
