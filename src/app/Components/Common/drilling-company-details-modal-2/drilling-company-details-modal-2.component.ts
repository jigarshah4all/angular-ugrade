import {
  Component,
  OnInit,
  Output,
  ViewChild,
  EventEmitter,
  ElementRef,
  Input,
} from '@angular/core';
import { CommonService } from '@components/Common/common.service';
import { Constants } from '@constant/app.constants';
import { PageChangedEvent } from 'ngx-bootstrap/pagination';
@Component({
    selector: 'app-drilling-company-details-modal-2',
    templateUrl: './drilling-company-details-modal-2.component.html',
    styles: [],
    standalone: false
})
export class DrillingCompanyDetailsModalComponent2 implements OnInit {
  //# Region Properties
  @Output() drillCompanyDetail = new EventEmitter<any>();
  @ViewChild('closeAddExpenseModal', { static: false }) closeModal: ElementRef;
  @Input() ID;

  public srchText = '';
  public totalItems = '';
  public page = Constants.initialPageNumber;
  public orderByItem = 'companyName';
  public orderBy = Constants.orderByAsc;
  currentPage;
  public drillCompaniesList = [];
  public appConstant = new Constants();

  //End Region
  constructor(public service: CommonService) {}

  ngOnInit() {
    this.fetchDrillCompanyDetailsList();
  }

  fetchDrillCompanyDetailsList() {
    this.service
      .getDrillCompanyDetailsList(
        this.srchText,
        this.page,
        this.orderByItem,
        this.orderBy,
        this.appConstant.recordsPerPage
      )
      .then((response) => {
        this.drillCompaniesList = response.contents;
        this.totalItems = response.totalItems;
      });
  }
  selectDrillCompany(index) {
    this.drillCompanyDetail.emit(this.drillCompaniesList[index]);
    this.closeModal.nativeElement.click();
  }
  pageChanged(event: any) {
    this.page = event.page;

    this.fetchDrillCompanyDetailsList();
  }
}
