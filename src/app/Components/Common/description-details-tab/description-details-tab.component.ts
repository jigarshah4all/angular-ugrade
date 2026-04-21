import { Component, OnInit } from "@angular/core";

@Component({
    selector: "app-description-details-tab",
    templateUrl: "./description-details-tab.component.html",
    styles: [],
    standalone: false
})
export class DescriptionDetailsTabComponent implements OnInit {
  public selectedSizeRangeTo: any;
  public selectedSizeRangeFrom: any;
  public selectedSizeMode: any;
  public selectedCrystallinity: any;
  public selectedAlteration: any;
  public selectedGrains: any;
  public UserList: any;
  public selectedRoundnessTo: any;
  public selectedRoundnessFrom: any;
  public selectedSphericity: any;
  public emailList: any;

  constructor() {}

  ngOnInit() {}
}
