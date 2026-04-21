import { Component, OnInit, Input } from "@angular/core";
import { MseriesSampleInformationService } from "@components/MSeriesSampleInformation/mseries-sample-information.service";
import { Constants } from "@constant/app.constants";
import { Util } from "@util/app.util";

@Component({
    selector: "app-mseries-sample-list",
    templateUrl: "./mseries-sample-list.component.html",
    styles: [],
    standalone: false
})
export class MseriesSampleListComponent implements OnInit {
  @Input() public appliedFilter = null;
  public srchText = "";
  public page = Constants.initialPageNumber;
  public orderByItem = "desgination";
  public orderBy = Constants.orderByAsc;
  public totalItems = 0;
  public mSeriesSampleList = [];
  public appConstant = new Constants();

  public sampleId: any;

  constructor(public service: MseriesSampleInformationService) {}

  ngOnInit() {
    this.fetchMSeriesSample();
  }

  ngOnChanges(newData: any) {
    if (
      JSON.stringify(newData.appliedFilter.previousValue) !==
      JSON.stringify(newData.appliedFilter.currentValue)
    ) {
      this.appliedFilter = newData.appliedFilter.currentValue;
      this.fetchMSeriesSample();
    }
  }

  fetchMSeriesSample() {
    this.service
      .getMSeriesSample(
        Util.getBlankIfIsNull(this.srchText),
        "-1",
        "",
        "",
        "",
        "",
        this.page,
        this.orderByItem,
        this.orderBy,
        this.appConstant.recordsPerPage
      )
      .then(response => {
        this.mSeriesSampleList = response.contents;
        this.totalItems = response.totalItems;
      });
  }

  openReportSummary(index) {
    // this.AdditionalWellList[index];
  }
}
