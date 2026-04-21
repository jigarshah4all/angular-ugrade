import { Injectable } from '@angular/core';

@Injectable()
export class DataTransferServiceService {
 private agencyKey;
 private siteKey;
 private interval;
 private  year;
 private month;
 private parameter;
  constructor() { 
    // this.saveData(this.agencyKey,this.siteKey,this.interval,this.year,this.month,this.parameter);
  }
  setData(agencyKey:any,siteKey:any,interval:any,year:any,month:any,parameter:any)
  {
    this.agencyKey=agencyKey;
    this.siteKey=siteKey;
    this.interval=interval;
    this.year=year;
    this.month=month;
    this.parameter=parameter;
  }

  getData(){
    return {
      agencyKey : this.agencyKey,
      siteKey : this.siteKey,
      interval : this.interval,
      year : this.year,
      month : this.month,
      parameter : this.parameter
    }
  }
}
