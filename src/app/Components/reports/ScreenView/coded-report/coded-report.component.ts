import { Component, OnInit } from "@angular/core";
import { BoreholeDescriptionService } from "@components/BoreholeDescription/borehole-description.service";
import { Location } from "@angular/common";
import { ActivatedRoute, Router } from "@angular/router";
import { Constants } from "@constant/app.constants";

@Component({
    selector: "app-coded-report",
    templateUrl: "./coded-report.component.html",
    styleUrls: ["./coded-report.component.css"],
    standalone: false
})
export class CodedReportComponent implements OnInit {
  reportData: any = [];
  colspan: number;
  limit: any = ["1", "2", "3", "4", "5"];
  constructor(
    public service: BoreholeDescriptionService,
    public activatedRoute: ActivatedRoute,
    public location: Location,
    public router: Router
  ) {}

  ngOnInit() {
    this.activatedRoute.params.subscribe(params => {
      if (params.bhDirectoryKey) {
        this.service.getTable(params.bhDirectoryKey).then(response => {
          if (response) {
            let res = [];

            response.contents.forEach(rc => {
              rc.sedStructureObj = rc.sedStructure.split(",");

              if (rc.sedStructureObj.length < 5) {
                let rem = 5 - rc.sedStructureObj.length;
              }

              rc.accessoryMinralObj = rc.accessoryMinral.split(",");

              rc.otherFeatureObj = rc.otherFeature.split(",");

              rc.observedMineralPctObj = rc.observedMineralPct.split(",");

              rc.fossillObj = rc.fossill.split(",");

              res.push(rc);
            });

            this.reportData = res;
          }
        });
      }
    });
  }
}
