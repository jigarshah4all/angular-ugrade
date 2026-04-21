import { Util } from '@util/app.util';
import moment from 'moment';
export class ConflictDetailsModel {
  conflictFoundDate: any;
  resolvedBy: string;
  modifyTs: string;
  remarkText: string;
  createUserName: string;
  inventoryQaKey: number;
  foundBy: string;

  verifiedBhQueueKey: string;
  verifiedBhQueueKey2: string;

  verifiedBhIndexeKey: string;
  verifiedBhIndexeKey2: string;

  modifyUserName: string;
  inventoryQaTypeCodeKey: string;
  createTs: string;
  dualConflictAltIdNbr: string;
  resolutionText: string;
  resolvedDate: any;
  inventoryQaTypeName: string;

  constructor(data?) {
    this.conflictFoundDate = data
      ? data.conflictFoundDate
        ? { date: Util.StringToDatePickerMoment(data.conflictFoundDate) }
        : null
      : { date: Util.StringToDatePickerMoment(moment()) };

    // this.resolvedBy = data
    //   ? data.resolvedBy
    //     ? data.resolvedBy
    //     : localStorage.getItem('userID')
    //   : localStorage.getItem('userID') /*localStorage.getItem("userID") **/;
    this.resolvedBy = data ? (data.resolvedBy ? data.resolvedBy : '') : '';
    this.modifyTs = data
      ? data.modifyTs
        ? data.modifyTs
        : Util.getSysCreateTs()
      : Util.getSysCreateTs();
    this.remarkText = data ? (data.remarkText ? data.remarkText : '') : '';
    this.createUserName = data
      ? data.createUserName
        ? data.createUserName
        : localStorage.getItem('userID')
      : localStorage.getItem('userID');
    this.inventoryQaKey = data
      ? data.inventoryQaKey
        ? data.inventoryQaKey
        : 0
      : 0;
    this.foundBy = data
      ? data.foundBy
        ? data.foundBy
        : localStorage.getItem('userID')
      : localStorage.getItem('userID') /* **/;
    this.verifiedBhQueueKey = data
      ? data.verifiedBhQueueKey
        ? data.verifiedBhQueueKey
        : ''
      : '';
    this.modifyUserName = data
      ? data.modifyUserName
        ? data.modifyUserName
        : localStorage.getItem('userID')
      : localStorage.getItem('userID');
    this.inventoryQaTypeCodeKey = data
      ? data.inventoryQaTypeCodeKey
        ? data.inventoryQaTypeCodeKey
        : ''
      : '';
    this.verifiedBhIndexeKey = data
      ? data.verifiedBhIndexeKey
        ? data.verifiedBhIndexeKey
        : ''
      : '';
    this.createTs = data
      ? data.createTs
        ? data.createTs
        : Util.getSysCreateTs()
      : Util.getSysCreateTs();
    this.dualConflictAltIdNbr = data
      ? data.dualConflictAltIdNbr
        ? data.dualConflictAltIdNbr
        : ''
      : '';
    this.resolutionText = data
      ? data.resolutionText
        ? data.resolutionText
        : ''
      : '';
    this.inventoryQaTypeName = data
      ? data.inventoryQaTypeName
        ? data.inventoryQaTypeName
        : ''
      : '';
    this.resolvedDate = data
      ? data.resolvedDate
        ? { date: Util.StringToDatePickerMoment(data.resolvedDate) }
        : null
      : null;
  }
  public getDataForSave(screenName) {
    let object: any = {
      remarkText: this.remarkText,
      resolutionText: this.resolutionText,
      foundBy: this.foundBy,
      resolvedBy: this.resolvedBy,
      createUserName: this.createUserName,
      createTs: this.createTs,
    };
    if (this.conflictFoundDate) {
      object.conflictFoundDate = Util.DateFormatForDBWithSlash(
        this.conflictFoundDate.date
      );
    }
    if (this.resolvedDate) {
      object.resolvedDate = Util.DateFormatForDBWithSlash(
        this.resolvedDate.date
      );
    }
    if (this.dualConflictAltIdNbr != '')
      object.dualConflictAltIdNbr = this.dualConflictAltIdNbr;
    if (this.verifiedBhQueueKey && this.verifiedBhQueueKey != '') {
      object.verifiedBhQueue = {
        verifiedBhQueueKey: this.verifiedBhQueueKey,
      };
    }
    if (screenName == 'AdditionalWell') {
      if (this.verifiedBhQueueKey && this.verifiedBhQueueKey != '') {
        object.verifiedBhQueue = {
          verifiedBhQueueKey: this.verifiedBhQueueKey,
        };
      }
      if (this.verifiedBhQueueKey2 && this.verifiedBhQueueKey2 != '') {
        object.verifiedBhQueue2 = {
          verifiedBhQueueKey: this.verifiedBhQueueKey2,
        };
      }
    } else {
      if (this.verifiedBhIndexeKey && this.verifiedBhIndexeKey != '') {
        object.verifiedBhIndexe = {
          verifiedBhIndexKey: this.verifiedBhIndexeKey,
        };
      }
      if (this.verifiedBhIndexeKey2 && this.verifiedBhIndexeKey2 != '') {
        object.verifiedBhIndexe2 = {
          verifiedBhIndexKey: this.verifiedBhIndexeKey2,
        };
      }
    }

    if (this.inventoryQaTypeCodeKey != '') {
      object.inventoryQaTypeCode = {
        inventoryQaTypeKey: this.inventoryQaTypeCodeKey,
      };
    }
    return object;
  }
}
