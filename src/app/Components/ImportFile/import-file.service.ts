import { Injectable } from '@angular/core';
import { ApiFetchService } from '@app/Modules/api-fetch.service';
//import { Observable } from 'rxjs/Rx';
//import 'rxjs/add/observable/fromEvent';
import { Observable, fromEvent } from 'rxjs';
@Injectable()
export class ImportFileService {
  constructor(private apiService: ApiFetchService) {}

  importFileMseriesSampleSummaryDetails(data: any) {
    return this.apiService
      .fetchData(
        'VerifiedMsIndexe/importExcelOfMSeriesSampleSumary',
        'POST',
        data
      )
      .then((response: any) => response);
  }

  getImportTypeDropdown() {
    return this.apiService
      .fetchData('util/getImportTypeList', 'GET')
      .then((response: any) => response);
  }
}
