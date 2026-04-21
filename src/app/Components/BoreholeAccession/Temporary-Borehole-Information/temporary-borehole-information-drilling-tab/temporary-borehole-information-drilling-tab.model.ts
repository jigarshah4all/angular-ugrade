import {Util} from '@util/app.util';

export class TemproryBoreholeInformationDrillingTabModel {
  drillDate: any;
  drillDisplayDate: string;
  drillYearNbr: string;
  totalDepthDrilledNbr: string;
  permitNbr: string;
  drillerName: string;
  stickUpHeightInFeetNbr: string;
  verticalRefCodeStkupKey: string;
  staticWaterLevelFeetNbr: string;
  verticalRefCodeWatlKey: string;
  wellYieldCnt: string;
  fgsDrillOpsInd: boolean;
  drillCompanyCodeKey: string;
  headQuarters: string;
  drillCompanyCode: string;
  companyName: string;
  waterQualityDataInd: boolean;
  waterLevelDataInd: boolean;

  constructor(data?) {
    this.drillYearNbr = data
      ? data.drillYearNbr
        ? data.drillYearNbr
        : ''
      : '';
    this.drillDate = data
      ? data.drillDate
        ? {date: Util.StringToDatePickerMoment(data.drillDate)}
        : ''
      : '';
    this.drillDisplayDate = data
      ? data.drillDate
        ? data.drillDate
        : ''
      : '';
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
    this.waterQualityDataInd = data
      ? data.waterQualityDataInd
        ? data.waterQualityDataInd == 'Y'
          ? true
          : false
        : false
      : false;
    this.waterLevelDataInd = data
      ? data.waterLevelDataInd
        ? data.waterLevelDataInd == 'Y'
          ? true
          : false
        : false
      : false;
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
    // this.drillCompanyCodeKey = data
    //   ? data.drillCompanyCodeKey
    //     ? data.drillCompanyCodeKey
    //     : ""
    //   : "";
    this.headQuarters = data
      ? data.headQuarters
        ? data.headQuarters
        : ''
      : '';
    this.drillCompanyCode = data
      ? data.drillCompanyCodeKey
        ? data.drillCompanyCodeKey
        : ''
      : '';
    this.companyName = data
      ? data.drillCompanyCode
        ? data.drillCompanyCode
        : ''
      : '';
  }
}
