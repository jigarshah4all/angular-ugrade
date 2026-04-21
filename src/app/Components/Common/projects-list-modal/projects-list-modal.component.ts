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
import { Util } from '@util/app.util';
import { PageChangedEvent } from 'ngx-bootstrap/pagination';
@Component({
    selector: 'app-projects-list-modal',
    templateUrl: './projects-list-modal.component.html',
    standalone: false
})
export class ProjectsListModalComponent implements OnInit {
  public srchText = '';
  public page = Constants.initialPageNumber;
  public orderByItem = 'Year';
  public orderBy = Constants.orderByAsc;
  public projectsList = [];
  public totalItems = 0;
  public appConstant = new Constants();
  @Output() projectDetail = new EventEmitter<any>();
  @ViewChild('closeAddExpenseModal', { static: false }) closeModal: ElementRef;

  public currentPage: any;

  constructor(public service: CommonService) {}

  ngOnInit() {
    this.fetchInternalProjectsList();
  }

  fetchInternalProjectsList() {
    const data = this.getfgsprojectfiler();
    this.service.getInternalProjectListAll(data).then((response) => {
      this.projectsList = response.contents;
      this.totalItems = response.totalItems;
    });
  }
  getfgsprojectfiler() {
    const data = {
      searchText: this.srchText || '',
      type: '-1',
      year: '-1',
      pageNumber: this.page,
      orderByItem: Util.getBlankIfIsNull(this.orderByItem),
      orderBy: Util.getBlankIfIsNull(this.orderBy),
      recordPerPage: this.appConstant.recordsPerPage,
    };
    return data;
  }
  selectProject(index) {
    this.projectDetail.emit(this.projectsList[index]);
    this.closeModal.nativeElement.click();
  }

  ResetInternalProjectsList() {
    this.srchText = '';
    this.page = Constants.initialPageNumber;
    this.orderByItem = 'Year';
    this.orderBy = Constants.orderByAsc;
    this.fetchInternalProjectsList();
  }
  ClearInternalProjectsList() {
    this.projectDetail.emit('');
    this.closeModal.nativeElement.click();
  }
  pageChanged(event: any) {
    this.page = event.page;

    this.fetchInternalProjectsList();
  }
}
