import { Component, OnInit } from "@angular/core";

@Component({
    selector: "app-temporaryand-recent-borehole-info-review",
    templateUrl: "./temporaryand-recent-borehole-info-review.component.html",
    styleUrls: [],
    standalone: false
})
export class TemporaryandRecentBoreholeInfoReviewComponent implements OnInit {
  public activetab: string;
  public activemenu: string;
  public activepage: string;
  constructor() { }

  ngOnInit() {
    if (localStorage.getItem('activetab') && (localStorage.getItem('activetab') == 'Recent-Additional-Well-tab' || localStorage.getItem('activetab') == 'Non-Designated-Additional-Well-tab' || localStorage.getItem('activetab') == 'Non-Designated-Inventory-Well-tab')) {
      this.activetab = localStorage.getItem('activetab');
      this.activepage = localStorage.getItem('activepage');
    } else {
      this.activetab = 'Non-Designated-Inventory-Well-tab';
      this.activepage = '1';
      localStorage.setItem('activetab', this.activetab);
      localStorage.setItem('activepage', this.activepage);
      this.activemenu = 'boreholes';
      localStorage.setItem('activemenu',this.activemenu);
    }
  }

  parseInt(param) {
    return parseInt(param);
  }

  setActiveTab(activetab, activemenu) {
    localStorage.setItem('activetab', activetab);
    localStorage.setItem('activemenu', activemenu);
    localStorage.setItem('activepage', '1');
  }
}
