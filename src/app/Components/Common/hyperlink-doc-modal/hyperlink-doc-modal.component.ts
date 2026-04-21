import { Component, OnInit, Input, Output, EventEmitter, ViewChild, ElementRef } from '@angular/core';
import { CommonService } from '@components/Common/common.service';
import { Constants } from '../../../Constants/app.constants';
import { Util } from '@util/app.util';
@Component({
    selector: 'app-hyperlink-doc-modal',
    templateUrl: './hyperlink-doc-modal.component.html',
    styles: [],
    standalone: false
})
export class HyperlinkDocModalComponent implements OnInit {
  @Input() ID;
  @Input() archiveDetails;
  public message = "";
  public appConstant = new Constants();
  public fileLocation = "";
  public subFolder = "";
  public fileName = "";
  public fileHyperLink = "";
  @Output() fileHyperLinkPath = new EventEmitter<string>();
  @ViewChild('closeModal', { static: false }) closeModal: ElementRef;
  btnSaveClick:boolean = false;
  FileLocationConfig = this.appConstant.FileLocationConfig;
  constructor(public service: CommonService) { }

  ngOnInit() {
    this.btnSaveClick = false;
    this.FileLocationConfig.isRequired = true;
  }

  saveRecord() {
    if (!this.validateData()) {
      return;
    }
    this.viewFileExist();
    this.fileHyperLink = Util.writeHyperLink(this.fileLocation, this.subFolder, this.fileName);
    if (this.fileHyperLink == "") {
      this.message = "No hyperlink is stored in the database";
    }
    else {
      this.service.filePathExist(this.fileLocation, this.subFolder, this.fileName).then(response => {
        if (response == null) {
          this.btnSaveClick = false;
          this.message = "The hyperlink stored in the database is invalid.  Please check the path.";
        }
        else {
          this.fileHyperLinkPath.emit(response);
          this.clearField();
        }
      });
    }
  }
  viewFileExist() {
    this.fileHyperLink = Util.writeHyperLink(this.fileLocation, this.subFolder, this.fileName);
    if (this.fileHyperLink == "") {
      this.message = "No hyperlink is stored in the database";
    }
    else {
      this.service.filePathExist(this.fileLocation, this.subFolder, this.fileName).then(response => {
        if (response == null) {
          this.message = "The hyperlink stored in the database is invalid.  Please check the path.";
        }
        else {

        }
      });
    }
  }

  closeMe() {

  }

  clearField() {
    this.fileLocation = "";
    this.subFolder = "";
    this.fileName = "";
    this.message = "";
    this.closeModal.nativeElement.click();
  }

  validateData() {
    this.btnSaveClick = true;
    this.message = '';
    if (
      !this.fileLocation ||
      !this.subFolder ||
      !this.fileName
    ) {
      return false;
    }
    return true;
  }
}
