import { Component, OnInit, Input } from "@angular/core";
import { BoreholeInformationService } from "@components/BoreholeInformation/borehole-information.service";
import { Constants } from "@constant/app.constants";

@Component({
    selector: "app-geophysical-document-download-modal",
    templateUrl: "./geophysical-document-download-modal.component.html",
    styles: [],
    standalone: false
})
export class GeophysicalDocumentDownloadModalComponent implements OnInit {
  datafileList: any[];
  //@Input() geophysicalLogIndexKey = 0;
  @Input() webPathFilePath = '';
  @Input() networkFilePath = '';
  appConstant = new Constants();
  page = Constants.initialPageNumber;
  constructor(public service: BoreholeInformationService) {}

  public geophysicalLogsTotalItems: any;

  ngOnInit() {}
  ngOnChanges(newData) {
    /*if (this.geophysicalLogIndexKey > 0) {
      this.GetFileList();
    }*/
  }
  downloadFile(url, fileName): void {
    const a: any = document.createElement("a");
    document.body.appendChild(a);
    a.style = "display: none";
    a.href = url;
    a.download = fileName;
    a.click();
    window.URL.revokeObjectURL(url);
  }
  /*GetFileList(): void {
    this.service
      .getFileList(
        this.geophysicalLogIndexKey,
        this.page,
        this.appConstant.recordsPerPage
      )
      .then(response => {
        if (response) {
          this.datafileList = [];
          for (let i = 0; i < response.contents.length; i++) {
            const objData = {
              filePath: response.contents[i].filePath,
              fileName: response.contents[i].filePath.substring(
                response.contents[i].filePath.lastIndexOf("/") + 1
              )
            };
            this.datafileList.push(objData);
          }
        }
      });
  }*/
}
