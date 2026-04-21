import { Util } from '@util/app.util';
export class DrillingTabModel {
  drillDate: any;
  drillYearNbr: string;
  totalDepthDrilledNbr: string;
  permitNbr: string;
  drillerName: string;
  stickUpHeightInFeetNbr: string;
  verticalRefCodeStkupKey: string;
  staticWaterLevelFeetNbr: string;
  staticWaterLevelUnits: string;
  verticalRefCodeWatlKey: string;
  wellYieldCnt: string;
  fgsDrillOpsInd: boolean;
  drillCompanyCodeKey: string;
  headQuarters: string;
  drillCompanyCode: string;
  selectedStaticWaterLevelUnit;

  constructor(data?) {
    this.drillYearNbr = data
      ? data.drillYearNbr
        ? data.drillYearNbr
        : ''
      : '';
    this.drillDate = data
      ? data.drillDate
        ? { date: Util.StringToDatePickerMoment(data.drillDate) }
        : null
      : null;
    this.totalDepthDrilledNbr = data
      ? data.totalDepthDrilledNbr
        ? data.totalDepthDrilledNbr
        : ''
      : '';
    this.permitNbr = data ? (data.permitNbr ? data.permitNbr : '') : '';
    this.drillerName = data ? (data.drillerName ? data.drillerName : '') : '';
    this.stickUpHeightInFeetNbr = data
      ? data.stickUpHeightInFeetNbr
        ? data.stickUpHeightInFeetNbr
        : ''
      : '';
    this.verticalRefCodeWatlKey = data
      ? data.verticalRefCodeWatlKey
        ? data.verticalRefCodeWatlKey
        : ''
      : '';
    this.staticWaterLevelFeetNbr = data
      ? data.staticWaterLevelFeetNbr
        ? data.staticWaterLevelFeetNbr
        : ''
      : '';
    this.verticalRefCodeStkupKey = data
      ? data.verticalRefCodeStkupKey
        ? data.verticalRefCodeStkupKey
        : ''
      : '';
    this.wellYieldCnt = data
      ? data.wellYieldCnt
        ? data.wellYieldCnt
        : ''
      : '';
    this.fgsDrillOpsInd = data
      ? data.fgsDrillOpsInd
        ? data.fgsDrillOpsInd == 'Y' || data.fgsDrillOpsInd == true
        : false
      : false;
    this.drillCompanyCodeKey = data
      ? data.drillCompanyCodeKey
        ? data.drillCompanyCodeKey
        : ''
      : '';
    this.headQuarters = data
      ? data.headQuarters
        ? data.headQuarters
        : ''
      : '';
    this.drillCompanyCode = data
      ? data.drillCompanyCode
        ? data.drillCompanyCode
        : ''
      : '';
    this.selectedStaticWaterLevelUnit = data
      ? data.staticWaterLevelUnits
        ? data.staticWaterLevelUnits
        : ''
      : '';
  }
}
