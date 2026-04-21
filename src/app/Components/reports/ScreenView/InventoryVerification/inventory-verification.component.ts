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
    selector: "inventoryverification",
    templateUrl: "./inventory-verification.component.html",
    standalone: false
})
export class InventoryVerificationComponent implements OnInit, OnChanges {
  countyKey: string;
  reportDetails: any = {};
  apiStateKey = 1;
  page = 1;
  totalItems = "";
  appConstant = new Constants();
  apiData: any[];
  @Input() countyKeyValue: string;
  constructor(
    public route: ActivatedRoute,
    public service: screenviewService
  ) {}

  ngOnInit() {
    this.countyKey = this.service.getCountyValue();
    if (!this.countyKey) {
      this.countyKey = localStorage.getItem("CountyKeyValue");
    }
    this.getInventoryVerificationReport();
  }
  parseInt(param) {
    return parseInt(param);
  }
  ngOnChanges(changes: { [propKey: string]: SimpleChange }) {}
  getInventoryVerificationReport(): void {
    const data = {
      apiStateKey: this.apiStateKey,
      pageNumber: this.page,
      recordPerPage: this.appConstant.recordsPerPage,
      apiCountyKey: this.countyKey
    };
    this.service.getInventoryVerificationSummary(data).then(response => {
      if (response) {
        this.reportDetails.TotalRecords = response["Total Records"];
        this.reportDetails.TotRecordsVerified =
          response["Total Records Verified "];
        this.reportDetails.TotConfirmedDeleted =
          response["Total Confirmed Deleted"];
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
    this.service
      .exportToPDFInventoryVerificationSummary(data)
      .then(response => {
        if (response) {
          const url = Util.getExportFileURLWithIESupport(
            response,
            "application/octet-stream"
          );
          if (url) {
            Util.downloadExportToPdf(
              "InventoryVerificationSummarybyCountyReport",
              url
            );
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
      .exportToExcelInventoryVerificationSummary(data)
      .then(response => {
        if (response) {
          const url = Util.getExportFileURLWithIESupport(
            response,
            "application/octet-stream"
          );
          if (url) {
            Util.downloadExportToExcel(
              "InventoryVerificationSummarybyCountyReport",
              url
            );
          }
        }
      });
  }
}
