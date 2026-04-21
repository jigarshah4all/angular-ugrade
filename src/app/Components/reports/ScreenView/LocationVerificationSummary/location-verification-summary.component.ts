import { Component, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { screenviewService } from "@components/reports/ScreenView/screenview.services";
import { Constants } from "@constant/app.constants";
import { Util } from "@util/app.util";

@Component({
    selector: "locationverificationsummary",
    templateUrl: "./location-verification-summary.component.html",
    standalone: false
})
export class LocationVerificationSummaryComponent implements OnInit {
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
    this.getLocationVerificationReport();
  }

  parseInt(param) {
    return parseInt(param);
  }

  getLocationVerificationReport() {
    this.service
      .getLocationVerificationSummary(
        this.apiStateKey,
        this.countyKey,
        this.appConstant.recordsPerPage,
        this.page
      )
      .then(response => {
        if (response) {
          this.reportDetails.TotalIndexedWell = response["Total Indexed Well"];
          this.reportDetails.TotalVerifiedWell =
            response["Total Verified Well"];
          this.reportDetails.TotWgiWell = response["Total wgi Well"];
          this.reportDetails.TotVeriWgiWell =
            response["Total Verified wgi Well"];
          this.reportDetails.OutofStateWell = response["Out Of State Wells"];
          this.reportDetails.TotIndWell =
            response["Total Indexed Well Without Well Name"];
          this.reportDetails.TotIndLoc =
            response["Total Indexed Well Without Location"];
          this.apiData = response.contents;
          this.totalItems = response.totalItems;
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
    this.service.exportToExcel(data).then(response => {
      if (response) {
        const url = Util.getExportFileURLWithIESupport(
          response,
          "application/octet-stream"
        );
        if (url) {
          Util.downloadExportToExcel(
            "LocationVerificationSummarybyCountyReport",
            url
          );
        }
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
    this.service.exportToPDF(data).then(response => {
      if (response) {
        const url = Util.getExportFileURLWithIESupport(
          response,
          "application/octet-stream"
        );
        if (url) {
          Util.downloadExportToPdf(
            "LocationVerificationSummarybyCountyReport",
            url
          );
        }
      }
    });
  }
}
