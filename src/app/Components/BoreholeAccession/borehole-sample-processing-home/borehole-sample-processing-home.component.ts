import { Component, OnInit } from '@angular/core';

@Component({
    selector: 'app-borehole-sample-processing-home',
    templateUrl: './borehole-sample-processing-home.component.html',
    styles: [],
    standalone: false
})
export class BoreholeSampleProcessingHomeComponent implements OnInit {
  public activetab:string;
  public activemenu:string;
  public activepage:string;
  constructor() {}

  ngOnInit() {
    if(!localStorage.getItem('activetab') || localStorage.getItem('activemenu') != 'boreholes') {
      this.activetab = 'Designated-Inventory-Well-tab';
      this.activemenu = 'boreholes';
      this.activepage = '1';
      localStorage.setItem('activetab',this.activetab);
      localStorage.setItem('activemenu',this.activemenu);
      localStorage.setItem('activepage',this.activepage);
    } else {
      this.activetab = localStorage.getItem('activetab');
    }
  }

  parseInt(param) {
    return parseInt(param);
  }

  setActiveTab(activetab,activemenu){
    localStorage.setItem('activetab',activetab);
    localStorage.setItem('activemenu',activemenu);
    localStorage.setItem('activepage','1');
  }
}
