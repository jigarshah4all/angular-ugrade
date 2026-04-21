import {
  Component,
  OnInit,
  Input,
  OnChanges,
  SimpleChange
} from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { screenviewService } from "@components/reports/ScreenView/screenview.services";
import { Constants } from "@constant/app.constants";
import { Util } from "@util/app.util";

@Component({
    selector: "countyboreholereport",
    templateUrl: "./county-borehole-report.component.html",
    standalone: false
})
export class CountyBoreholeReportComponent implements OnInit {
  countyKey: string;
  apiStateKey = 1;
  page = 1;
  totalItems = "";
  appConstant = new Constants();
  apiData: any[];
  reportDetails: any = [];
  countyName: string;
  constructor(
    public route: ActivatedRoute,
    public service: screenviewService
  ) {}
  ngOnInit() {
    this.countyKey = this.service.getCountyValue();
    if (!this.countyKey) {
      this.countyKey = localStorage.getItem("CountyKeyValue");
    }
    this.getCountyBoreholeReport();
  }

  parseInt(param) {
    return parseInt(param);
  }

  getCountyBoreholeReport(): void {
    const data = {
      apiStateKey: this.apiStateKey,
      pageNumber: this.page,
      recordPerPage: this.appConstant.recordsPerPage,
      apiCountyKey: this.countyKey
    };

    this.service.getCountyBoreholeReport(data).then(response => {
      if (response) {
        this.apiData = response.wellListCountyWise;
        if (this.apiData.length > 0) {
          this.countyName = this.apiData[0].county;
        }
        //this.countyName = response.wellListCountyWise[0][0].county;
        //this.reportDetails = response.wellListCountyWise[0];
        this.totalItems = response.totalItems;
      }
    });
  }

  GenerateReportPdf(): void {
    const data = {
      apiStateKey: this.apiStateKey,
      pageNumber: -1,
      recordPerPage: -1,
      apiCountyKey: this.countyKey
    };
    this.service.exportToPDFCountyBoreholeReport(data).then(response => {
      if (response) {
        const url = Util.getExportFileURLWithIESupport(
          response,
          "application/octet-stream"
        );
        if (url) {
          Util.downloadExportToPdf("CountyBoreholeReport", url);
        }
      }
    });
  }

  GenerateReportExcel(): void {
    const data = {
      apiStateKey: this.apiStateKey,
      pageNumber: -1,
      recordPerPage: -1,
      apiCountyKey: this.countyKey
    };
    this.service.exportToExcelCountyBoreholeReport(data).then(response => {
      if (response) {
        const url = Util.getExportFileURLWithIESupport(
          response,
          "application/octet-stream"
        );
        if (url) {
          Util.downloadExportToExcel("CountyBoreholeReport", url);
        }
      }
    });
  }
}
