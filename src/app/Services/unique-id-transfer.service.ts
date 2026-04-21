import { Injectable } from '@angular/core';

@Injectable()
export class UniqueIdTransferService {
  public uniqueKey;
  public data;
 

  constructor() { }

  setData(uniqueKey){
    this.uniqueKey = uniqueKey
  }

  getData(){
    return this.uniqueKey;
  }

  setAdditionalParameter(object)
  { this.data=object;

  }
  getAdditionalParameter()
  {
    return this.data;
  }
}
