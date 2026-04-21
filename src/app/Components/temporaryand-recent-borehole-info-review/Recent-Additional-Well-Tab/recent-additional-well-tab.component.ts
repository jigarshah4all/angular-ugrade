import { Component, OnInit } from '@angular/core';
import { Util } from '@util/app.util';
import { Constants } from '@constant/app.constants';
import { ToastrService } from 'ngx-toastr';
import { TempRecentBoreholeInfoReviewService } from '@components/temporaryand-recent-borehole-info-review/temp-recent-borehole-info-review.service';

@Component({
    selector: 'app-recent-additional-well-tab',
    templateUrl: './recent-additional-well-tab.component.html',
    styleUrls: [],
    standalone: false
})
export class RecentAdditionalWellTabComponent implements OnInit {
  srchText = '';
  page = Constants.initialPageNumber;
  orderByItem = 'delivery';
  orderBy = 'desc';
  totalItems = '';
  appConstant = new Constants();
  recentAddwellList: any[];
  stgBhIndexKey: any;
  constructor(
    public service: TempRecentBoreholeInfoReviewService,
    public toastrService: ToastrService
  ) {}

  ngOnInit() {
    this.recentAddwellList = [];
    this.getRecentAdditionalWellList();
  }

  parseInt(param) {
    return parseInt(param);
  }
  clearFilter() {
    this.srchText = '';
    this.getRecentAdditionalWellList();
  }
  getRecentAdditionalWellList(ispageChanged: boolean = false): void {
    if (!ispageChanged && this.srchText) {
      this.page = Constants.initialPageNumber;
    }
    this.service
      .getRecentAdditionalWellList(
        Util.getBlankIfIsNull(this.srchText),
        this.page,
        this.orderByItem,
        this.orderBy,
        this.appConstant.recordsPerPage
      )
      .then((response) => {
        this.recentAddwellList = response.contents;
        this.totalItems = response.totalItems;
      });
  }

  // assignInventoryWellNumber(stgBhIndexKey) {
  //   this.stgBhIndexKey = stgBhIndexKey;
  // }

  // saveInventoryWell() {
  //   this.service.assignInventoryWellnumber(this.stgBhIndexKey,
  //     localStorage.getItem('userID')).then(response => {
  //       if (response) {
  //         this.getNonDesignatedInventoryWell();
  //         this.toastrService.success(this.appConstant.wellNumberAssignedSuccess);
  //         this.stgBhIndexKey = 0;
  //       }
  //     });
  // }
  loadInViewOrEdit(flag){
    localStorage.setItem('loadInViewOrEditRAW',flag);
  }
}
