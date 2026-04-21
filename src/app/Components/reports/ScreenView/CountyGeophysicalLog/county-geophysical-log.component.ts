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
    selector: "countygeophysicallog",
    templateUrl: "./county-geophysical-log.component.html",
    standalone: false
})
export class CountyGeophysicalLogComponent implements OnInit {
  countyKey: string;
  reportDetails: any = {};
  apiStateKey = 1;
  page = 1;
  totalItems = "";
  appConstant = new Constants();
  apiData: any[];

  constructor(
    public route: ActivatedRoute,
    public service: screenviewService
  ) {}

  ngOnInit() {
    this.countyKey = this.service.getCountyValue();
    if (!this.countyKey) {
      this.countyKey = localStorage.getItem("CountyKeyValue");
    }
    this.getCountyGeophysicalLog();
  }

  parseInt(param) {
    return parseInt(param);
  }

  getCountyGeophysicalLog(): void {
    const data = {
      apiStateKey: this.apiStateKey,
      pageNumber: this.page,
      recordPerPage: this.appConstant.recordsPerPage,
      apiCountyKey: this.countyKey
    };
    this.service.getCountyGeophysicalLogReport(data).then(response => {
      if (response) {
        this.reportDetails.TotSets = response["Total Sets"];
        this.reportDetails.TotaDocs = response["Total Docs"];
        this.reportDetails.MissingSets = response["Total Missing Sets"];
        this.reportDetails.SacnnedDocs = response["Total Scanned Docs"];
        this.reportDetails.OrphanedSets = response["Total Orphans Sets"];
        this.apiData = response.contents;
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
    this.service.exportToPDFCountyGeophysicalLogReport(data).then(response => {
      if (response) {
        const url = Util.getExportFileURLWithIESupport(
          response,
          "application/octet-stream"
        );
        if (url) {
          Util.downloadExportToPdf("CountyGeophysicalLogReport", url);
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
    this.service
      .exportToExcelCountyGeophysicalLogReport(data)
      .then(response => {
        if (response) {
          const url = Util.getExportFileURLWithIESupport(
            response,
            "application/octet-stream"
          );
          if (url) {
            Util.downloadExportToExcel("CountyGeophysicalLogReport", url);
          }
        }
      });
  }
}
