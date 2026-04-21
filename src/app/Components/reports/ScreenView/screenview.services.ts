import { Injectable } from '@angular/core';
import { ApiFetchService } from '@app/Modules/api-fetch.service';
import { Constants } from '@constant/app.constants';

@Injectable()
export class screenviewService {
  public docAccessionKey;
  public verifiedBhIndexKey: number;
  public stgBhIndexKey: number;
  public keyRedirection: number;
  public wellName: String;
  public bhAccessionKey: number;
  appConstant = new Constants();
  public county;

  constructor(private apiService: ApiFetchService) { }

  public setCountyValue(value) {
    this.county = value;
    localStorage.setItem('CountyKeyValue', value);
  }

  public getCountyValue() {
    return this.county;
  }

  getLocationVerificationSummary(stateKey, countyKey, records, page) {
    const data = {
      apiStateKey: stateKey,
      apiCountyKey: countyKey,
      recordPerPage: records,
      pageNumber: page
    };
    return this.apiService.fetchData('countyMiaReport/get', 'GET', data).then((response: any) => response);
  }

  exportToExcel(data: any) {
    return this.apiService.fetchData('countyMiaReport/exportExcel', "GET", data);
  }

  exportToPDF(data: any) {
    return this.apiService.fetchData('countyMiaReport/exportPdf', "GET", data);
  }


  getInventoryVerificationSummary(data: any) {
    return this.apiService.fetchData('inventoryVerificationReport/get', 'GET', data).then((response: any) => response);
  }

  exportToExcelInventoryVerificationSummary(data: any) {
    return this.apiService.fetchData('inventoryVerificationReport/exportExcel', "GET", data);
  }

  exportToPDFInventoryVerificationSummary(data: any) {
    return this.apiService.fetchData('inventoryVerificationReport/exportPdf', "GET", data);
  }

  getCountyGeophysicalLogReport(data: any) {
    return this.apiService.fetchData('CountyGPLogReport/get', 'GET', data).then((response: any) => response);
  }

  exportToExcelCountyGeophysicalLogReport(data: any) {
    return this.apiService.fetchData('CountyGPLogReport/exportExcel', "GET", data);
  }

  exportToPDFCountyGeophysicalLogReport(data: any) {
    return this.apiService.fetchData('CountyGPLogReport/exportPdf', "GET", data);
  }

  getCountyBoreholeReport(data: any) {
    return this.apiService.fetchData('countyWellReport/get', 'GET', data).then((response: any) => response);
  } 

  exportToPDFCountyBoreholeReport(data: any) {
    return this.apiService.fetchData('countyWellReport/exportPdf', "GET", data);
  }

  exportToExcelCountyBoreholeReport(data: any) {
    return this.apiService.fetchData('countyWellReport/exportExcel', "GET", data);
  }
  getCountyNamefromId() {
    return this.apiService.fetchData('apiCountyCode/getIdName', 'GET').then((response: any) => response);
  }

  getBoreholeConflictReport(data: any) {
    return this.apiService.fetchData('wellConflictReport/get', 'GET', data).then((response: any) => response);
  }

  exportToPDFBoreholeConflictReport(data: any) {
    return this.apiService.fetchData('wellConflictReport/exportPdf', "GET", data);
  }

  exportToExcelBoreholeConflictReport(data: any) {
    return this.apiService.fetchData('wellConflictReport/exportExcel', "GET", data);
  }
}
