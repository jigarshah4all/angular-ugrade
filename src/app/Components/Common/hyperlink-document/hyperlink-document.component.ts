import { Component, OnInit, Input } from "@angular/core";

@Component({
    selector: "app-hyperlink-document",
    templateUrl: "./hyperlink-document.component.html",
    styles: [],
    standalone: false
})
export class HyperlinkDocumentComponent implements OnInit {
  @Input() sourceDocumentHyperlinkText;

  public archiveDetails: any;

  constructor() {}

  ngOnInit() {}
}
