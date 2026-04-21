import { Util } from '@util/app.util';
export class BoreholeInformationDrillingActivityModel {
  verifiedBhIndexKey: string;
  verifiedBhQueueKey: string;
  stgBhQueueKey: string;
  stgBhIndexKey: string;
  drillActivityName: string;
  drillActivityKey: any;
  depthFrom: string;
  drillDetailKey: number;
  depthTo: string;
  diameter: string;
  drillMaterialName: string;
  drillMaterialKey: any;
  drillMethodKey: string;
  completionDate: any;
  drillEquipmentKey: string;
  comments: string;
  createTs: string;
  createUserName: string;
  constructionOpenHoleInd: string;
  editIndex: number;
  openHole: string;
  unit: string;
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
    this.stgBhQueueKey = data
      ? data.stgBhQueueKey
        ? data.stgBhQueueKey
        : ''
      : '';
    this.stgBhIndexKey = data
      ? data.stgBhIndexKey
        ? data.stgBhIndexKey
        : ''
      : '';
    this.drillActivityName = data
      ? data.drillActivityName
        ? data.drillActivityName
        : ''
      : '';
    this.drillActivityKey = data
      ? data.drillActivityKey
        ? data.drillActivityKey
        : data.activityType
        ? data.activityType
        : ''
      : '';
    this.depthFrom = data
      ? data.depthFrom !== '' && data.depthFrom !== null
        ? data.depthFrom
        : ''
      : '';
    this.depthTo = data ? (data.depthTo ? data.depthTo : '') : '';
    this.drillDetailKey = data
      ? data.drillDetailKey
        ? data.drillDetailKey
        : 0
      : 0;
    this.diameter = data ? (data.diameter ? data.diameter : '') : '';
    this.drillMaterialName = data
      ? data.drillMaterialName
        ? data.drillMaterialName
        : ''
      : '';
    this.drillMaterialKey = data
      ? data.drillMaterialKey
        ? data.drillMaterialKey
        : ''
      : '';
    this.drillMethodKey = data
      ? data.drillMethodKey
        ? data.drillMethodKey
        : ''
      : '';
    this.unit = data ? (data.unit ? data.unit : '') : '';
    this.completionDate = data
      ? data.completionDate
        ? data.completionDate.date
          ? Util.DatePickerMomentToString(data.completionDate.date)
          : { date: Util.StringToDatePickerMoment(data.completionDate) }
        : null
      : null;
    this.drillEquipmentKey = data
      ? data.drillEquipmentKey
        ? data.drillEquipmentKey
        : ''
      : '';
    this.comments = data ? (data.comments ? data.comments : '') : '';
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
    this.editIndex = data ? (data.editIndex ? data.editIndex : 0) : 0;
  }
  public getDataForSave() {
    const object: any = {
      verifiedBhIndexe: {
        verifiedBhIndexKey: this.verifiedBhIndexKey,
      },
      verifiedBhQueue: {
        verifiedBhQueueKey: this.verifiedBhQueueKey,
      },
      drillActivityName: this.drillActivityName,
      depthFrom: this.depthFrom,
      depthTo: this.depthTo,
      drillMaterialName: this.drillMaterialName,
      diameter: this.diameter,
      completionDate: this.completionDate,
      comments: this.comments,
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
