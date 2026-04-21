import { Component, OnInit, Input } from "@angular/core";
import { GeologicExposureService } from "@components/GeologicExposure/geologic-exposure.service";
import { Constants } from "@constant/app.constants";
import { Util } from "@util/app.util";

@Component({
    selector: "app-geologic-exposure-list",
    templateUrl: "./geologic-exposure-list.component.html",
    standalone: false
})
export class GeologicExposureListComponent implements OnInit {
  @Input()
  public appliedFilter = {
    County: "",
    Quadrangle: "",
    DrillFrom: "",
    DrillTo: "",
    Formation: ""
  };
  public srchText = "";
  public page = Constants.initialPageNumber;
  public orderByItem = "exposureID";
  public orderBy = Constants.orderByAsc;
  public totalItems = 0;
  public exposureDetailsList = [];
  public appConstant = new Constants();

  constructor(public service: GeologicExposureService) {}

  ngOnInit() {
    this.fetchExposureDetails();
  }

  ngOnChanges(newData: any) {
    if (
      JSON.stringify(newData.appliedFilter.previousValue) !==
      JSON.stringify(newData.appliedFilter.currentValue)
    ) {
      this.appliedFilter = newData.appliedFilter.currentValue;
      this.fetchExposureDetails();
    }
  }

  fetchExposureDetails() {
    this.service
      .getExposureDetails(
        Util.getBlankIfIsNull(this.srchText),
        Util.getMinusOneIfIsZero(this.appliedFilter.County),
        this.appliedFilter.Quadrangle,
        this.appliedFilter.DrillFrom,
        this.appliedFilter.DrillTo,
        this.appliedFilter.Formation,
        this.page,
        this.orderByItem,
        this.orderBy,
        this.appConstant.recordsPerPage
      )
      .then(response => {
        this.exposureDetailsList = response.contents;
        this.totalItems = response.totalItems;
      });
  }
}
