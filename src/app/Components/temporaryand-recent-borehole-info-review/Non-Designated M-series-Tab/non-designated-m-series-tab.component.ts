import { Component, OnInit } from '@angular/core';
import { Constants } from '@constant/app.constants';
import { Util } from '@util/app.util';
import { TempRecentBoreholeInfoReviewService } from '@components/temporaryand-recent-borehole-info-review/temp-recent-borehole-info-review.service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { IMyOptions, IMyDateModel } from 'mydatepicker';
@Component({
    selector: 'app-non-designated-m-series-tab',
    templateUrl: './non-designated-m-series-tab.component.html',
    styleUrls: [],
    standalone: false
})
export class NonDesignatedMSeriesTabComponent implements OnInit {
  srchText = '';
  page = Constants.initialPageNumber;
  orderByItem = 'delivery';
  orderBy = 'desc';
  totalItems = '';
  hasApplyFilter = false;
  appConstant = new Constants();
  mseriesList: any[];
  stgMsIndexKey: any;
  selectedCounty = '-1';
  countyOptions;
  endDateModel: any;
  startDateModel: any;
  startDate: string;
  endDate: string;
  role = localStorage.getItem('role');
  canAdd =
    this.role &&
    ['Business Administrator', 'Business User'].indexOf(
      this.role
    ) < 0;
  constructor(
    public service: TempRecentBoreholeInfoReviewService,
    public toastrService: ToastrService,
    public router: Router
  ) {}

  ngOnInit() {
    if (
      (!localStorage.getItem('activetab') ||
        localStorage.getItem('activemenu') == 'Mseries') &&
      localStorage.getItem('activetab') ==
        'Non-Designated-Mseries-Sample-Processing-tab'
    ) {
      this.page = localStorage.getItem('activepage')
        ? +localStorage.getItem('activepage')
        : 1;
    }
    this.mseriesList = [];
    this.getNonDesignatedMSeriesDetail();
    this.getCountyDropdown();
  }

  parseInt(param) {
    return parseInt(param);
  }
  onStartDate(event: IMyDateModel) {
    if (event.formatted) {
      this.startDateModel = this.DateFormatFromUI(event);
      this.startDate = this.DateFormatFromUI(event);
    } else {
      this.startDateModel = '';
      this.startDate = '';
    }
  }
  onEndDate(event: IMyDateModel) {
    if (event.formatted) {
      this.endDateModel = this.DateFormatFromUI(event);
      this.endDate = this.DateFormatFromUI(event);
    } else {
      this.endDateModel = '';
      this.endDate = '';
    }
  }
  DateFormatFromUI(paramObject) {
    if (paramObject != null) {
      paramObject = paramObject.date;
      return paramObject.month + '/' + paramObject.day + '/' + paramObject.year;
    } else {
      return null;
    }
  }
  getNonDesignatedMSeriesDetail(ispageChanged: boolean = false): void {
    const data = this.getfilerData(ispageChanged);
    this.service.getNonDesignatedMSeriesDetail(data).then((response) => {
      this.mseriesList = response.contents;
      this.totalItems = response.totalItems;
    });
  }
  handleNewDeliveryClick() {
    this.router.navigate(['TemporaryMseriesSampleInformation']);
  }

  getfilerData(ispageChanged) {
    if (!ispageChanged && this.srchText) {
      this.page = Constants.initialPageNumber;
    }
    if (ispageChanged) {
      localStorage.setItem('activepage', this.page.toString());
    }

    const data = {
      sampleId: Util.getBlankIfIsNull(this.srchText),
      county: Util.getMinusOneIfIsZero(this.selectedCounty),
      deliveryDateFrom: Util.getBlankIfIsZero(this.startDate),
      deliveryDateTo: Util.getBlankIfIsZero(this.endDate),
      pageNumber: this.page,
      orderBy: this.orderBy,
      orderByItem: this.orderByItem,
      recordPerPage: this.appConstant.recordsPerPage,
    };
    return data;
  }
  getCountyDropdown() {
    this.service.getCounty().then((res) => {
      this.countyOptions = res;
    });
  }
  assignMseriesWellNumber(mnumber) {
    this.stgMsIndexKey = mnumber;
  }
  clearFilter() {
    this.srchText = '';
    this.startDateModel = '';
    this.endDateModel = '';
    this.startDate = '';
    this.endDate = '';
    this.selectedCounty = '-1';
    this.hasApplyFilter = false;
    this.getNonDesignatedMSeriesDetail();
  }

  getPDF() {}
  saveMseriesWell() {
    this.service
      .assignMseriesNumber(this.stgMsIndexKey, localStorage.getItem('userID'))
      .then((response) => {
        if (response.Value) {
          this.getNonDesignatedMSeriesDetail();
          this.toastrService.success(this.appConstant.mNumberAssignedSuccess);
          this.stgMsIndexKey = 0;
          this.router.navigate(['/MSeriesSampleSummary', response.Value, 0]);
        }
      });
  }

  loadInViewOrEdit(flag){
    localStorage.setItem('loadInViewOrEditMS',flag);
  }
}
