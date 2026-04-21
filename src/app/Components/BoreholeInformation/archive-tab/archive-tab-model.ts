export class ArchiveTabModel {
    
	verifiedBhIndexKey:string;
	verifiedBhQueueKey:string;
	rangeNbr:string;
	sectionNbr:string;
	quarterKey:string;
	latitudeDegreesNbr:string;
	latitudeDirectionText:string;
	latitudeMinutesNbr:string;
	latitudeSecondsNbr:string;
	longitudeDegreesNbr:string;
	longitudeDirectionText:string;
	longitudeMinutesNbr:string;
	longitudeSecondsNbr:string;
	HorzfgsDatumKey:string;
	documentedElevationNbr:string;
	VertfgsDatumKey:string;
	altCoordSysKey:string;
	yCoordinateNbr:string;
	xCoordinateNbr:string;
	fgsDatumKey:string;
	sourceLocationText:string;
	sourceDocumentHyperlinkText:string;
	commentText:string;
    createUserName:string;
    
    constructor(data?)
    {
        this.verifiedBhIndexKey=data?data.verifiedBhIndexKey:"";
        this.verifiedBhQueueKey=data?data.verifiedBhQueueKey:"";
        this.rangeNbr=data?data.rangeNbr:"";
        this.sectionNbr=data?data.sectionNbr:"";
        this.quarterKey=data?data.quarterKey:"";
        this.latitudeDegreesNbr=data?data.latitudeDegreesNbr:"";
        this.latitudeDirectionText=data?data.latitudeDirectionText:"";
        this.latitudeMinutesNbr=data?data.latitudeMinutesNbr:"";
        this.latitudeSecondsNbr=data?data.latitudeSecondsNbr:"";
        this.longitudeDegreesNbr=data?data.longitudeDegreesNbr:"";
        this.longitudeDirectionText=data?data.longitudeDirectionText:"";
        this.longitudeMinutesNbr=data?data.longitudeMinutesNbr:"";
        this.longitudeSecondsNbr=data?data.longitudeSecondsNbr:"";
        this.HorzfgsDatumKey=data?data.HorzfgsDatumKey:"";
        this.documentedElevationNbr=data?data.documentedElevationNbr:"";
        this.VertfgsDatumKey=data?data.VertfgsDatumKey:"";
        this.altCoordSysKey=data?data.altCoordSysKey:"";
        this.yCoordinateNbr=data?data.yCoordinateNbr:"";
        this.xCoordinateNbr=data?data.xCoordinateNbr:"";
        this.fgsDatumKey=data?data.fgsDatumKey:"";
        this.sourceLocationText=data?data.sourceLocationText:"";
        this.sourceDocumentHyperlinkText=data?data.sourceDocumentHyperlinkText:"";
        this.commentText=data?data.commentText:"";
        this.createUserName = data ? data.createUserName : localStorage.getItem("userID");
       
}


}
