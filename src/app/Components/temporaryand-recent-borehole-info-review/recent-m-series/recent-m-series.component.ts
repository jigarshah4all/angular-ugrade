import { Component, OnInit } from '@angular/core';
import { Constants } from '@constant/app.constants';
import { TempRecentBoreholeInfoReviewService } from '@components/temporaryand-recent-borehole-info-review/temp-recent-borehole-info-review.service';
import { Util } from '@util/app.util';

@Component({
    selector: 'app-recent-m-series',
    templateUrl: './recent-m-series.component.html',
    styleUrls: [],
    standalone: false
})
export class RecentMSeriesComponent implements OnInit {
  srchText = '';
  page = Constants.initialPageNumber;
  orderByItem = 'delivery';
  orderBy = 'desc';
  totalItems = '';
  appConstant = new Constants();
  recentMSeriesList: any[];

  constructor(public service: TempRecentBoreholeInfoReviewService) {}

  ngOnInit() {
    this.recentMSeriesList = [];
    this.getRecentMSeries();
  }

  parseInt(param) {
    return parseInt(param);
  }

  getRecentMSeries(ispageChanged: boolean = false): void {
    if (!ispageChanged && this.srchText) {
      this.page = Constants.initialPageNumber;
    }
    this.service
      .getRecentMSeries(
        Util.getBlankIfIsNull(this.srchText),
        this.page,
        this.orderByItem,
        this.orderBy,
        this.appConstant.recordsPerPage
      )
      .then((response) => {
        this.recentMSeriesList = response.contents;
        this.totalItems = response.totalItems;
      });
  }
}
