import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { screenviewService } from '@components/reports/ScreenView/screenview.services';
import { Constants } from '@constant/app.constants';
import { Util } from '@util/app.util';

@Component({
    selector: 'boreholeconflictreport',
    templateUrl: './borehole-conflict-report.component.html',
    standalone: false
})
export class BoreholeConflictReportComponent implements OnInit {
  countyKey: string;
  reportDetails: any = {};
  apiStateKey = 1;
  page = 1;
  totalItems = '';
  appConstant = new Constants();
  apiData: any[];
  fromDt: string;
  toDt: string;
  constructor(
    public route: ActivatedRoute,
    public service: screenviewService
  ) {}

  ngOnInit() {
    this.countyKey = this.service.getCountyValue();
    if (!this.countyKey) {
      this.countyKey = localStorage.getItem('CountyKeyValue');
    }
    this.fromDt = localStorage.getItem('FromDt');
    this.toDt = localStorage.getItem('ToDt');
    this.getBoreholeConflictDetail();
  }

  parseInt(param) {
    return parseInt(param);
  }

  getBoreholeConflictDetail(): void {
    const data = {
      apiCountyKey: this.countyKey,
      pageNumber: this.page,
      recordPerPage: this.appConstant.recordsPerPage,
      conflictFoundDateFrom: this.fromDt,
      conflictFoundDateTo: this.toDt,
    };
    this.service.getBoreholeConflictReport(data).then((response) => {
      if (response) {
        this.apiData = response.contents;
        this.totalItems = response.totalItems;
      }
    });
  }

  GenerateReportExcel(): void {
    const data = {
      apiCountyKey: this.countyKey,
      pageNumber: -1,
      recordPerPage: -1,
      conflictFoundDateFrom: this.fromDt,
      conflictFoundDateTo: this.toDt,
    };
    this.service.exportToExcelBoreholeConflictReport(data).then((response) => {
      if (response) {
        const url = Util.getExportFileURLWithIESupport(
          response,
          'application/octet-stream'
        );
        if (url) {
          Util.downloadExportToExcel('BoreholeConflictReport', url);
        }
      }
    });
  }

  GenerateReportPdf(): void {
    const data = {
      pageNumber: -1,
      recordPerPage: -1,
      apiCountyKey: this.countyKey,
      conflictFoundDateFrom: this.fromDt,
      conflictFoundDateTo: this.toDt,
    };
    this.service.exportToPDFBoreholeConflictReport(data).then((response) => {
      if (response) {
        const url = Util.getExportFileURLWithIESupport(
          response,
          'application/octet-stream'
        );
        if (url) {
          Util.downloadExportToPdf('BoreholeConflictReport', url);
        }
      }
    });
  }
}
