import { Component, OnInit } from '@angular/core';
import { Util } from '@util/app.util';
import { TempRecentBoreholeInfoReviewService } from '@components/temporaryand-recent-borehole-info-review/temp-recent-borehole-info-review.service';
import { Constants } from '@constant/app.constants';

@Component({
    selector: 'app-recent-inventory-well',
    templateUrl: './recent-inventory-well.component.html',
    styleUrls: [],
    standalone: false
})
export class RecentInventoryWellComponent implements OnInit {
  srchText = '';
  page = Constants.initialPageNumber;
  orderByItem = 'delivery';
  orderBy = 'desc';
  totalItems = '';
  appConstant = new Constants();
  recentInventoryWellList: any[];

  constructor(public service: TempRecentBoreholeInfoReviewService) {}

  ngOnInit() {
    this.recentInventoryWellList = [];
    this.getRecentInventoryWells();
  }

  clearFilter() {
    this.srchText = '';
    this.getRecentInventoryWells();
  }
  parseInt(param) {
    return parseInt(param);
  }

  getRecentInventoryWells(ispageChanged: boolean = false): void {
    if (!ispageChanged && this.srchText) {
      this.page = Constants.initialPageNumber;
    }
    this.service
      .getRecentInventoryWells(
        Util.getBlankIfIsNull(this.srchText),
        this.page,
        this.orderByItem,
        this.orderBy,
        this.appConstant.recordsPerPage
      )
      .then((response) => {
        this.recentInventoryWellList = response.contents;
        this.totalItems = response.totalItems;
      });
  }
}
