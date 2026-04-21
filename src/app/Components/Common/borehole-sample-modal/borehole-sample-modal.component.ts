import {
  Component,
  OnInit,
  Output,
  ViewChild,
  EventEmitter,
  ElementRef,
} from '@angular/core';
import { CommonService } from '@components/Common/common.service';
import { Constants } from '@constant/app.constants';
import { PageChangedEvent } from 'ngx-bootstrap/pagination';
import { Util } from '@util/app.util';
@Component({
    selector: 'app-boresample-list-modal',
    templateUrl: './borehole-sample-modal.component.html',
    standalone: false
})
export class BoresampleListModalComponent implements OnInit {
  public srchText = '';
  public page = Constants.initialPageNumber;
  public orderByItem = 'delivery';
  public orderBy = Constants.orderByAsc;
  public BoreList = [];
  public totalItems = 0;
  public appConstant = new Constants();
  @Output() boresampleDetail = new EventEmitter<any>();
  @ViewChild('closeAddExpenseModal', { static: false }) closeModal: ElementRef;

  public currentPage: any;

  constructor(public service: CommonService) {}

  ngOnInit() {
    this.fetchInternalBoreList();
  }

  fetchInternalBoreList() {
    const data = this.getfilerData();
    this.service.getBoresampleList(data).then((response) => {
      this.BoreList = response.contents;
      this.totalItems = response.totalItems;
    });
  }
  getfilerData() {
    const data = {
      wellName: Util.getBlankIfIsNull(this.srchText),
      wellID: '',
      county: -1,
      deliveryDateFrom: '',
      deliveryDateTo: '',
      pageNumber: 1,
      orderByItem: Util.getBlankIfIsNull(this.orderByItem),
      orderBy: Util.getBlankIfIsNull(this.orderBy),
      recordPerPage: this.appConstant.recordsPerPage,
    };
    return data;
  }
  selectProject(index) {
    this.boresampleDetail.emit(this.BoreList[index]);
    this.closeModal.nativeElement.click();
  }

  ResetInternalBoreList() {
    this.srchText = '';
    this.page = Constants.initialPageNumber;
    this.orderByItem = 'Year';
    this.orderBy = Constants.orderByAsc;
    this.fetchInternalBoreList();
  }
  ClearInternalBoreList() {
    this.boresampleDetail.emit('');
    this.closeModal.nativeElement.click();
  }
  pageChanged(event: any) {
    this.page = event.page;

    this.fetchInternalBoreList();
  }
}
