import {
  Component,
  OnInit,
  Output,
  EventEmitter,
  ViewChild,
  ElementRef
} from "@angular/core";
import { CommonService } from "@components/Common/common.service";
//import { debug } from "util";
import { Constants } from "@constant/app.constants";

@Component({
    selector: "app-geologist-list-modal",
    templateUrl: "./geologist-list-modal.component.html",
    styles: [],
    standalone: false
})
export class GeologistListModalComponent implements OnInit {
  @Output() GeologistData = new EventEmitter<any>();
  @ViewChild("closeAddExpenseModal", { static: false }) closeModal: ElementRef;
  GeologistList: any = {};
  public selectedGeologistData: any = {};
  appConstant = new Constants();
  totalItems: number;
  searchtext = "";
  pageNumber = Constants.initialPageNumber;
  orderByItem = "";
  orderBy = Constants.orderByDesc;
  constructor(public service: CommonService) {}

  getGeologist() {
    this.service
      .getGeologistData(
        this.searchtext,
        this.pageNumber,
        this.orderByItem,
        this.orderBy,
        this.appConstant.recordsPerPage
      )
      .then(response => {
        if (response) {
          this.GeologistList = response.contents;
          this.totalItems = response.totalItems;
        }
      });
  }

  ngOnInit() {
    this.getGeologist();
  }

  getSelectedGeologist(index) {
    this.selectedGeologistData = this.GeologistList[index];
    this.GeologistData.emit(this.selectedGeologistData);
    this.closeModal.nativeElement.click();
  }
  pageChanged(event: any) {
    this.pageNumber = event.page;
    this.getGeologist();
  }
}
