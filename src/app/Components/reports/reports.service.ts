//import { Injectable, keyframes } from '@angular/core';

import { Injectable } from '@angular/core';
import { keyframes } from '@angular/animations';

import { ApiFetchService } from '@app/Modules/api-fetch.service';
import { Constants } from '@constant/app.constants';
import { Util } from '@util/app.util';

@Injectable()
export class ReportsService {
  constructor(public apiService: ApiFetchService) {}

  exportToPDF(data: any, ReportNumber: number) {
    if (ReportNumber == 1) {
      return this.apiService.fetchData(
        'countyMiaReport/exportPdfVerificationReport',
        'GET',
        data
      );
    }
    if (ReportNumber == 13) {
      return this.apiService.fetchData(
        'countyMiaReport/exportLithologicPdf',
        'GET',
        data
      );
    }
    if (ReportNumber == 14) {
      if (data.verifiedBhIndexKey) {
        return this.apiService.fetchData(
          'VerifiedBhIndexe/exportPdfComparisonOfBoreholesSample',
          'GET',
          data
        );
      } else {
        return this.apiService.fetchData(
          'VerifiedBhQueue/exportPdfComparisonOfBoreholesDocument',
          'GET',
          data
        );
      }
    }
    if (ReportNumber == 2) {
      return this.apiService.fetchData(
        'countyMiaReport/exportPdfInventoryReport',
        'GET',
        data
      );
    }
    if (ReportNumber == 3) {
      return this.apiService.fetchData(
        'CountyGPLogReport/exportPdf',
        'GET',
        data
      );
    }
    if (ReportNumber == 4) {
      return this.apiService.fetchData(
        'countyWellReport/exportPdf',
        'GET',
        data
      );
    }
    if (ReportNumber == 5) {
      return this.apiService.fetchData(
        'VerifiedBhIndexe/exportPdfOfBoreholesSummaryDetailsByVerifiedBhIndexKey',
        'GET',
        data
      );
    }
    if (ReportNumber == 6) {
      return this.apiService.fetchData(
        'bhAccession/exportPdfOfBoreholeProcessingLogDetails',
        'GET',
        data
      );
    }
    if (ReportNumber == 7) {
      return this.apiService.fetchData(
        'wellConflictReport/exportPdfOfWellConflictReport',
        'GET',
        data
      );
    }
    if (ReportNumber == 8) {
      return this.apiService.fetchData(
        'VerifiedMsIndexe/exportPdfOfMSeriesSampleSumary',
        'GET',
        data
      );
    }
    if (ReportNumber == 9) {
      return this.apiService.fetchData('exposureReport/exportPdf', 'GET', data);
    }
    if (ReportNumber == 12) {
      return this.apiService.fetchData(
        'countyMiaReport/exportPdfOfAccessionReports',
        'GET',
        data
      );
    }
    if (ReportNumber == 10) {
      return this.apiService.fetchData(
        'DocAccession/exportPdfOfBoreholeDocumentProcessingLogDetails',
        'GET',
        data
      );
    }
    if (ReportNumber == 11) {
      return this.apiService.fetchData(
        'BoreholeDescriptionReport/exportPdfOfBoreholeDescriptionReport',
        'GET',
        data
      );
    }
    if (ReportNumber == 15) {
      return this.apiService.fetchData(
        'countyMiaReport/exportPdfInventoryBoxReport',
        'GET',
        data
      );
    }
    if (ReportNumber == 16) {
      return this.apiService.fetchData(
        'countyMiaReport/exportPdfInventoryFootageReport',
        'GET',
        data
      );
    }
  }

  exportToExcel(data: any, ReportNumber: number) {
    if (ReportNumber == 1) {
      return this.apiService.fetchExcel(
        'countyMiaReport/exportExcelVerification',
        'GET',
        data
      );
    }
    if (ReportNumber == 12) {
      return this.apiService.fetchExcel(
        'countyMiaReport/exportExcelOfAccessionReports',
        'GET',
        data
      );
    }
    if (ReportNumber == 13) {
      return this.apiService.fetchExcel(
        'countyMiaReport/exportLithologicExcel',
        'GET',
        data
      );
    }
    if (ReportNumber == 2) {
      return this.apiService.fetchExcel(
        'inventoryVerificationReport/exportExcel',
        'GET',
        data
      );
    }
    if (ReportNumber == 3) {
      return this.apiService.fetchExcel(
        'CountyGPLogReport/exportExcel',
        'GET',
        data
      );
    }
    if (ReportNumber == 4) {
      return this.apiService.fetchExcel(
        'countyWellReport/exportExcel',
        'GET',
        data
      );
    }
    if (ReportNumber == 5) {
      return this.apiService.fetchExcel(
        'VerifiedBhQueue/exportExcelOfBoreholesSummaryDetails',
        'GET',
        data
      );
    }
    if (ReportNumber == 6) {
      return this.apiService.fetchExcel(
        'bhAccession/exportExcelOfBoreholeProcessingLogDetails',
        'GET',
        data
      );
    }
    if (ReportNumber == 7) {
      return this.apiService.fetchExcel(
        'wellConflictReport//exportExcelOfWellConflictReport',
        'GET',
        data
      );
    }
    if (ReportNumber == 8) {
      return this.apiService.fetchExcel(
        'VerifiedMsIndexe/exportExcel',
        'GET',
        data
      );
    }
    if (ReportNumber == 9) {
      return this.apiService.fetchExcel(
        'exposureReport/exportExcel',
        'GET',
        data
      );
    }
    if (ReportNumber == 10) {
      return this.apiService.fetchExcel(
        'DocAccession/exportExcelOfBoreholeDocumentProcessingLogDetails',
        'GET',
        data
      );
    }
    if (ReportNumber == 11) {
      return this.apiService.fetchExcel(
        'BoreholeDescriptionReport/exportPdfOfBoreholeDescriptionReport',
        'GET',
        data
      );
    }
    if (ReportNumber == 15) {
      return this.apiService.fetchExcel(
        'countyMiaReport/exportExcelOfInventoryBoxReportCounty',
        'GET',
        data
      );
    }
    if (ReportNumber == 16) {
      return this.apiService.fetchExcel(
        'countyMiaReport/exportExcelInventoryFootageReport',
        'GET',
        data
      );
    }
  }
  getExcel(data) {
    return this.apiService
      .fetchExcel('advanceWellQuery/exportToExcelFilteredData', 'POST', data)
      .then((response: any) => response);
  }
  getCounty() {
    //return this.apiService.fetchData('apiCountyCode/getIdName', "GET");
    return this.apiService.fetchData(
      'apiCountyCode/getIdNameByFloridaCountiesForFilter',
      'GET'
    );
  }
  getCountyByWaterManagement(key) {
    if (!Util.getFalseIfNot(key)) {
      return this.apiService.fetchData(
        'apiCountyCode/getIdNameByFloridaCountiesForFilter',
        'GET'
      );
    } else {
      return this.apiService.fetchData(
        'apiCountyCode/getIdNameByWaterMgmtDistrictCode?waterMgmtDistrictCode=' +
          key,
        'GET'
      );
    }
  }

  getBoreholeProcessingLogreport(data: any) {
    return this.apiService
      .fetchData('bhAccession/getBoreholeProcessingLogDetails', 'POST', data)
      .then((response: any) => response);
  }
  getBoreholeSummaryreport(data: any) {
    return this.apiService
      .fetchData(
        'VerifiedBhIndexe/getBoreholesSummaryDetailsForScreenView',
        'GET',
        data
      )
      .then((response: any) => response);
  }
  getUsgs100kQuadDropdown(data: any) {
    return this.apiService
      .fetchData(
        'quadrangleMapCode/getId100KNameByApiCountKey?apiCountyKey=' + data,
        'GET'
      )
      .then((response: any) => response);
  }
  getAdvanceWellQuery(data: any) {
    return this.apiService
      .fetchData('advanceWellQuery/getFilteredData', 'POST', data)
      .then((response: any) => response);
  }
  getFileForAdvanceWellQuery(data: any, FileType) {
    if (FileType == 'PDF') {
      return this.apiService.fetchData(
        'VerifiedBhIndexe/exportPdfOfBoreholesSummaryDetailsByVerifiedBhIndexKey',
        'GET',
        data
      );
    } else if (FileType == 'EXCEL') {
      return this.apiService.fetchData(
        'VerifiedBhIndexe/exportExcelOfBoreholesSummaryDetails',
        'GET',
        data
      );
    }
  }
}
