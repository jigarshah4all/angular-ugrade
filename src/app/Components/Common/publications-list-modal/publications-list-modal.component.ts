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
    selector: 'app-publications-list-modal',
    templateUrl: './publications-list-modal.component.html',
    styles: [],
    standalone: false
})
export class PublicationsListModalComponent implements OnInit {
  public srchText = '';
  public page = Constants.initialPageNumber;
  public orderByItem = '';
  public orderBy = Constants.orderByDesc;
  public publicationList = [];
  public totalItems = '';
  public appConstant = new Constants();
  // public selectedPublicationIds = [];
  /* selectedPublicationIds is based on selectedPublicationObjects, only used
  for template binding */
  public selectedPublicationIds = [];
  public selectedPublicationObjects = [];
  @Output() publicationDetail = new EventEmitter<any>();
  @ViewChild('closeAddExpenseModal', { static: false }) closeModal: ElementRef;
  constructor(public service: CommonService) { }

  public currentPage: any;

  ngOnInit() {
    this.selectedPublicationIds = [];
    this.selectedPublicationObjects = [];
    this.fetchInternalPublicationsList();
  }

  fetchInternalPublicationsList() {
    this.service
      .getInternalPublicationsList(
        this.srchText,
        this.page,
        this.orderByItem,
        this.orderBy,
        this.appConstant.recordsPerPage
      )
      .then((response) => {
        this.publicationList = response.contents;
        this.totalItems = response.totalItems;
      });
  }

  clearPublicationsList() {
    this.srchText = '';
    this.page = Constants.initialPageNumber;
    this.fetchInternalPublicationsList();
  }
  toggleSelectPublication(index) {
    const indexInSelectedPublicationObjects = this.selectedPublicationObjects.findIndex(
      (object) => object.publication == this.publicationList[index].publication
    );
    if (indexInSelectedPublicationObjects != -1) {
      this.selectedPublicationObjects.splice(
        indexInSelectedPublicationObjects,
        1
      );
    } else {
      this.selectedPublicationObjects.push(this.publicationList[index]);
    }
    this.selectedPublicationIds = this.selectedPublicationObjects.map(
      (object) => object.publication
    );
  }

  saveSelectedPublications() {
    this.publicationDetail.emit(
      this.selectedPublicationObjects.map((object) => ({
        internalPublicationKey: object.publication,
        titleText: object.title,
      }))
    );
    this.closeModal.nativeElement.click();
  }

  // selectPublication(index) {
  //   this.publicationDetail.emit(this.publicationList[index]);
  //   this.closeModal.nativeElement.click();
  // }
  toggleSelectAllPublication() {
    if (this.selectedPublicationIds.length > 0) {
      this.selectedPublicationObjects = [];
      this.selectedPublicationIds = [];
    } else {
      this.selectedPublicationObjects = [];
      this.selectedPublicationIds = [];
      for (var i = 0; i < this.publicationList.length; i++) {
        this.selectedPublicationObjects.push(this.publicationList[i]);
      }
    }
    this.selectedPublicationIds = this.selectedPublicationObjects.map(
      (object) => object.publication
    );
  }
  /*resetSelection() {
    this.selectedPublicationObjects = [];
    this.selectedPublicationIds = [];
  }*/
  ClearInternalPublicationList() {
    this.selectedPublicationIds = [];
    this.publicationDetail.emit([]);
    this.selectedPublicationObjects;
    // this.publicationDetail.emit('');
    this.closeModal.nativeElement.click();
  }
  pageChanged(event: any) {
    this.page = event.page;

    this.fetchInternalPublicationsList();
  }
}
