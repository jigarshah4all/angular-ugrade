import {
  Component,
  OnInit,
  Output,
  EventEmitter,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { CommonService } from '@components/Common/common.service';
import { Constants } from '@constant/app.constants';

@Component({
    selector: 'app-color-index-chart-modal',
    templateUrl: './color-index-chart-modal.component.html',
    standalone: false
})
export class ColorIndexChartModalComponent implements OnInit {
  @Output() colorCodeData = new EventEmitter<any>();
  @ViewChild('closeAddExpenseModal', { static: false }) closeModal: ElementRef;
  colorCodeList: any = {};
  public selectedColorData: any = {};
  appConstant = new Constants();
  public totalItems: number;
  public searchtext = '';
  public pageNumber = Constants.initialPageNumber;
  public orderByItem = '';
  public orderBy = Constants.orderByDesc;

  public currentPage: any;

  constructor(public service: CommonService) {}

  getColorCode() {
    this.service
      .getColorCodeData(
        this.searchtext,
        this.pageNumber,
        this.orderByItem,
        this.orderBy,
        this.appConstant.recordsPerPage
      )
      .then((response) => {
        if (response) {
          this.colorCodeList = response.contents;
          this.totalItems = response.totalItems;
        }
      });
  }

  ngOnInit() {
    this.getColorCode();
  }
  getSelectedColor(index) {
    this.selectedColorData = this.colorCodeList[index];
    this.colorCodeData.emit(this.selectedColorData);
    this.closeModal.nativeElement.click();
  }

  pageChanged(event: any) {
    this.pageNumber = event.page;
    this.getColorCode();
  }

  refreshColorCode() {
    this.searchtext = '';
    this.pageNumber = Constants.initialPageNumber;
    this.orderByItem = '';
    this.orderBy = Constants.orderByDesc;
    this.getColorCode();
  }

  clearSearch() {
    this.searchtext = '';
    this.pageNumber = Constants.initialPageNumber;
    this.getColorCode();
  }
}
