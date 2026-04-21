export class SampleTabModel {
    waterLevelDataInd: boolean;
    waterQualityDataInd: boolean;
    
    constructor(data?){
        this.waterQualityDataInd =  data ? data.waterQualityDataInd ? data.waterQualityDataInd == "Y" || data.waterQualityDataInd == true : false : false;
        this.waterLevelDataInd =  data ? data.waterLevelDataInd ? data.waterLevelDataInd == "Y" || data.waterLevelDataInd == true : false : false;
    }
}


