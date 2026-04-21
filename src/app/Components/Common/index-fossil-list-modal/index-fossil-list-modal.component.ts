import {
  Component,
  OnInit,
  Output,
  Input,
  EventEmitter,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { CommonService } from '@components/Common/common.service';
import { PageChangedEvent } from 'ngx-bootstrap/pagination';
import { Constants } from '@constant/app.constants';
import { Util } from '@util/app.util';
@Component({
    selector: 'app-index-fossil-list-modal',
    templateUrl: './index-fossil-list-modal.component.html',
    standalone: false
})
export class IndexFossilListModalComponent implements OnInit {
  @Output() IndexFossilData = new EventEmitter<any>();
  @ViewChild('closeAddExpenseModal2', { static: false }) closeModal: ElementRef;
  @Input() selectionData;
  //@Output() FossilDetail = new EventEmitter<any>();
  public selectedFossilObjects = [];
  IndexFossilList = [];
  public totalIndexFossilList = [];
  public fossilList = [];
  public selectedFossilIds = [];

  public selectedFossilIds2 = [];
  public selectedFossils = [];
  //@Output() fossilDetail = new EventEmitter<any>();

  searchtext = '';
  totalItems;
  currentPage;
  pageNumber = Constants.initialPageNumber;
  appConstant = new Constants();
  public selectedIndexFossilData: any = {};
  constructor(public service: CommonService) {}

  getGeneralFossils() {
    this.service
      .getIndexFossilsData(
        this.searchtext,
        this.pageNumber,
        this.appConstant.recordsPerPage
      )
      .then((response) => {
        if (response) {
          this.IndexFossilList = response.contents;
          this.totalItems = response.totalItems;
        }
      });
  }
  getTotalFossils() {
    this.service.getIndexFossilsData('', 1, 1000).then((response) => {
      if (response) {
        this.totalIndexFossilList = response.contents;
      }
    });
  }
  ClearIndexFossilList() {
    this.IndexFossilData.emit('');
    this.closeModal.nativeElement.click();
  }
  applysearch() {
    this.getGeneralFossils();
  }
  pageChanged(event: any) {
    this.pageNumber = event.page;

    this.getGeneralFossils();
  }
  ngOnInit() {
    this.getGeneralFossils();
    this.getTotalFossils();
  }

  ngOnChanges() {
    if (this.selectionData && this.selectionData.length == 0) {
      this.selectedFossilIds2 = this.selectionData.concat([]);
      this.selectedFossils = [];
    }
    if (this.IndexFossilList.length == 0) {
      this.service
        .getIndexFossilsData(
          this.searchtext,
          this.pageNumber,
          this.appConstant.recordsPerPage
        )
        .then((response) => {
          if (response) {
            this.IndexFossilList = response.contents;
            this.totalItems = response.totalItems;

            if (this.selectionData && this.selectionData.length) {
              this.selectedFossilIds2 = this.selectionData.concat([]);
              this.selectedFossils = [];
              for (var i = 0; i < this.selectedFossilIds2.length; i++) {
                for (var j = 0; j < this.totalIndexFossilList.length; j++) {
                  if (
                    this.selectedFossilIds2[i] ==
                    this.totalIndexFossilList[j].indexFossilKey
                  ) {
                    this.selectedFossils.push({
                      indexFossilKey: this.totalIndexFossilList[j]
                        .indexFossilKey,
                      rockUnitText: this.totalIndexFossilList[j].speciesName,
                    });
                  }
                }
              }
            }
          }
        });
    }
    if (this.selectionData && this.selectionData.length) {
      this.selectedFossilIds2 = this.selectionData.concat([]);
      this.selectedFossils = [];
      for (var i = 0; i < this.selectedFossilIds2.length; i++) {
        for (var j = 0; j < this.totalIndexFossilList.length; j++) {
          if (
            this.selectedFossilIds2[i] ==
            this.totalIndexFossilList[j].indexFossilKey
          ) {
            this.selectedFossils.push({
              indexFossilKey: this.totalIndexFossilList[j].indexFossilKey,
              rockUnitText: this.totalIndexFossilList[j].speciesName,
            });
          }
        }
      }
    }
  }

  reset() {
    this.selectedFossilIds2 = this.selectionData.concat([]);
    this.selectedFossils = [];
    for (var i = 0; i < this.selectedFossilIds2.length; i++) {
      for (var j = 0; j < this.totalIndexFossilList.length; j++) {
        if (
          this.selectedFossilIds2[i] ==
          this.totalIndexFossilList[j].indexFossilKey
        ) {
          this.selectedFossils.push({
            indexFossilKey: this.totalIndexFossilList[j].indexFossilKey,
            rockUnitText: this.totalIndexFossilList[j].speciesName,
          });
        }
      }
    }
  }

  clearSearch() {
    this.searchtext = '';
    this.pageNumber = Constants.initialPageNumber;
    this.getGeneralFossils();
  }
  toggleSelectFossil(record) {
    if (this.selectedFossilIds2.indexOf(record.indexFossilKey) == -1) {
      this.selectedFossilIds2.push(record.indexFossilKey);
      this.selectedFossils.push({
        indexFossilKey: record.indexFossilKey,
        rockUnitText: record.speciesName,
      });
    } else {
      this.selectedFossilIds2.splice(
        this.selectedFossilIds2.indexOf(record.indexFossilKey),
        1
      );
      for (var i = 0; i < this.selectedFossils.length; i++) {
        if (this.selectedFossils[i].indexFossilKey == record.indexFossilKey) {
          this.selectedFossils.splice(i, 1);
        }
      }
    }
  }
  saveSelectedFossils() {
    this.IndexFossilData.emit(this.selectedFossils);
    this.closeModal.nativeElement.click();
  }
}
