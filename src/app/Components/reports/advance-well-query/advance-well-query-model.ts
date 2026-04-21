import { Util } from '@util/app.util';
export class AdvancewellqueryModel {
  waterManageDis: string;
  county: string;
  usgs24KQuad: string;
  usgs100KQuad: string;
  drillFrom: any;
  drillTo: any;
  formation: string;

  constructor(data?) {
    this.waterManageDis = data
      ? data.waterManageDis
        ? data.waterManageDis
        : ''
      : '';
    this.county = data ? (data.county ? data.county : '') : '';
    this.usgs24KQuad = data ? (data.usgs24KQuad ? data.usgs24KQuad : '') : '';
    this.usgs100KQuad = data
      ? data.usgs100KQuad
        ? data.usgs100KQuad
        : ''
      : '';
    this.drillFrom = data?.drillFrom
      ? { date: Util.StringToDatePickerMoment(data.drillFrom) }
      : null;
    this.drillTo = data?.drillTo
      ? { date: Util.StringToDatePickerMoment(data.drillTo) }
      : null;
    this.formation = data ? (data.formation ? data.formation : '') : '';
  }
}
