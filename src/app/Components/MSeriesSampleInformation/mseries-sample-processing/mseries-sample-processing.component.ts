import { Component, OnInit } from '@angular/core';

@Component({
    selector: 'app-mseries-sample-processing',
    templateUrl: './mseries-sample-processing.component.html',
    styleUrls: [],
    standalone: false
})
export class MseriesSampleProcessingComponent implements OnInit {
  public activetab: string;
  public activemenu: string;
  public activepage: string;
  constructor() {}

  ngOnInit() {
    if (
      !localStorage.getItem('activetab') ||
      localStorage.getItem('activemenu') != 'Mseries'
    ) {
      this.activetab = 'Designated-Mseries-Sample-Processing-tab';
      this.activemenu = 'Mseries';
      this.activepage = '1';
      localStorage.setItem('activetab', this.activetab);
      localStorage.setItem('activemenu', this.activemenu);
      localStorage.setItem('activepage', this.activepage);
    } else {
      this.activetab = localStorage.getItem('activetab');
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
