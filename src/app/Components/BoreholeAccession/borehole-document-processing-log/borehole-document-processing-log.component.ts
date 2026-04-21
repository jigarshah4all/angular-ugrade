import { Component, OnInit, ViewChild, ElementRef } from "@angular/core";

@Component({
    selector: "app-borehole-document-processing-log",
    templateUrl: "./borehole-document-processing-log.component.html",
    styleUrls: ["./borehole-document-processing-log.component.css"],
    standalone: false
})
export class BoreholeDocumentProcessingLogComponent implements OnInit {
  public activetab:string;
  public activemenu:string;
  public activepage:string;
  constructor() {}

  ngOnInit() {
    if(!localStorage.getItem('activetab') || localStorage.getItem('activemenu') != 'boreholed') {
      this.activetab = 'Designated-Additional-Well-tab';
      this.activemenu = 'boreholed';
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
