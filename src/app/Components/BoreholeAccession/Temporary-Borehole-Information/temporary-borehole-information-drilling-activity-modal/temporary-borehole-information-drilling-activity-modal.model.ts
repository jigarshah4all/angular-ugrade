import { Util } from '@util/app.util';
export class TemporaryBoreholeInformationDrillingActivityModel {
  verifiedBhIndexKey: string;
  verifiedBhQueueKey: string;
  drillingActivityName: string;
  drillingActivityId: number;
  startDepthNbr: string;
  drillDetailKey: number;
  endDepthNbr: string;
  drillDiameterNbr: string;
  drillMaterialName: string;
  drillMaterialId: number;
  drillMethodKey: string;
  completionDate: any;
  drillEquipmentKey: string;
  commentText: string;
  createTs: string;
  createUserName: string;
  constructionOpenHoleInd: string;
  editIndex: number;
  openHole: string;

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
    this.drillingActivityName = data
      ? data.drillingActivityName
        ? data.drillingActivityName
        : ''
      : '';
    this.drillingActivityId = data
      ? data.drillingActivityId
        ? data.drillingActivityId
        : null
      : null;
    this.startDepthNbr = data
      ? data.startDepthNbr
        ? data.startDepthNbr
        : ''
      : '';
    this.endDepthNbr = data ? (data.endDepthNbr ? data.endDepthNbr : '') : '';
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
    this.drillMaterialName = data
      ? data.drillMaterialName
        ? data.drillMaterialName
        : ''
      : '';
    this.drillMaterialId = data
      ? data.drillMaterialId
        ? data.drillMaterialId
        : null
      : null;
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
        ? data.constructionOpenHoleInd
        : ''
      : '';
    this.openHole = data ? (data.openHole ? data.openHole : '') : '';
    this.editIndex = 0;
  }
  public getDataForSave() {
    const object: any = {
      verifiedBhIndexe: {
        verifiedBhIndexKey: this.verifiedBhIndexKey,
      },
      verifiedBhQueue: {
        verifiedBhQueueKey: this.verifiedBhQueueKey,
      },
      drillingActivityName: this.drillingActivityName,
      startDepthNbr: this.startDepthNbr,
      endDepthNbr: this.endDepthNbr,
      drillMaterialName: this.drillMaterialName,
      drillDiameterNbr: this.drillDiameterNbr,
      completionDate: this.completionDate,
      commentText: this.commentText,
      createTs: this.createTs,
      createUserName: this.createUserName,
    };

    if (this.drillMethodKey != '') {
      object.drillMethodCode = {
        drillMethodKey: this.drillMethodKey,
      };
    }

    // if (this.drillEquipmentKey != "") {
    //   object.drillEquipmentCode = {
    //     drillEquipmentKey: this.drillEquipmentKey
    //   };
    // }
    return object;
  }
}
