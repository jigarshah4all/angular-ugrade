import {
  Component,
  OnInit,
  Output,
  EventEmitter,
  ViewChild,
  ElementRef
} from "@angular/core";
import { CommonService } from "@components/Common/common.service";
import { Constants } from "@constant/app.constants";
import { PageChangedEvent } from "ngx-bootstrap/pagination";
@Component({
    selector: "app-formation-list-modal",
    templateUrl: "./formation-list-modal.component.html",
    styles: [],
    standalone: false
})
export class FormationListModalComponent implements OnInit {
  @Output() FormationCodeData = new EventEmitter<any>();
  @ViewChild("closeAddExpenseModal", { static: false }) closeModal: ElementRef;
  FormationCodeList: any = {};
  public selectedIndexFormationCodeData: any = {};
  appConstant = new Constants();
  public totalItems: number;
  public searchtext = "";
  public pageNumber = Constants.initialPageNumber;
  public orderByItem = "";
  public orderBy = Constants.orderByDesc;

  constructor(public service: CommonService) {}

  getFormationCode() {
    this.service
      .getFormationCodeData(
        this.searchtext,
        this.pageNumber,
        this.orderByItem,
        this.orderBy,
        this.appConstant.recordsPerPage
      )
      .then(response => {
        if (response) {
          this.FormationCodeList = response.contents;
          this.totalItems = response.totalItems;
        }
      });
  }

  ngOnInit() {
    this.getFormationCode();
  }
  applyfilter() {}
  getSelectedFormation(index) {
    this.selectedIndexFormationCodeData = this.FormationCodeList[index];
    this.FormationCodeData.emit(this.selectedIndexFormationCodeData);
    this.closeModal.nativeElement.click();
  }

  pageChanged(event: any) {
    this.pageNumber = event.page;
    this.getFormationCode();
  }
}
