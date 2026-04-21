export class LogsTabModel {
  drillersLogInd: boolean;
  hydrogeologistLogInd: boolean;
  fieldLithoLogInd: boolean;
  paleoLogInd: boolean;

  constructor(data?) {
    this.drillersLogInd = data
      ? data.drillersLogInd
        ? data.drillersLogInd == 'Y' || data.drillersLogInd == true
        : true
      : false;
    this.hydrogeologistLogInd = data
      ? data.hydrogeologistLogInd
        ? data.hydrogeologistLogInd == 'Y' || data.hydrogeologistLogInd == true
        : true
      : false;
    this.fieldLithoLogInd = data
      ? data.fieldLithoLogInd
        ? data.fieldLithoLogInd == 'Y' || data.fieldLithoLogInd == true
        : true
      : false;
    this.paleoLogInd = data
      ? data.paleoLogInd
        ? data.paleoLogInd == 'Y' || data.paleoLogInd == true
        : true
      : false;
  }
}
