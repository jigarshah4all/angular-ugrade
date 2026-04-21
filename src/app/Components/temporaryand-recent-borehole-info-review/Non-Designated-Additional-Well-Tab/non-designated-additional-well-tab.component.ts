import { Component, OnInit } from '@angular/core';
import { TempRecentBoreholeInfoReviewService } from '@components/temporaryand-recent-borehole-info-review/temp-recent-borehole-info-review.service';
import { Constants } from '@constant/app.constants';
import { Util } from '@util/app.util';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';
import { IMyOptions, IMyDateModel } from 'mydatepicker';

@Component({
    selector: 'app-non-designated-additional-well-tab',
    templateUrl: './non-designated-additional-well-tab.component.html',
    styleUrls: [],
    standalone: false
})
export class NonDesignatedAdditionalWellTabComponent implements OnInit {
  srchText = '';
  page = Constants.initialPageNumber;
  orderByItem = 'delivery';
  orderBy = 'desc';
  totalItems = '';
  appConstant = new Constants();
  additionalWellList: any[];
  stgBhQueueKey: any;
  startDate: string;
  endDate: string;
  comparisonWellNumber;
  comparisonType = 'w';
  countyOptions;
  startDateModel: any;
  endDateModel: any;
  selectedCounty = '-1';
  selectedDocType;
  wellExists = true;
  selectedComparisonWell;
  role = localStorage.getItem('role');
  canAdd =
    this.role &&
    ['Business Administrator'].indexOf(this.role) < 0 &&
    ['Business User'].indexOf(this.role) < 0;
  constructor(
    public service: TempRecentBoreholeInfoReviewService,
    public toastrService: ToastrService,
    public router: Router
  ) {}

  ngOnInit() {
    if (
      (!localStorage.getItem('activetab') ||
        localStorage.getItem('activemenu') == 'boreholed') &&
      localStorage.getItem('activetab') == 'Non-Designated-Additional-Well-tab'
    ) {
      this.page = localStorage.getItem('activepage')
        ? +localStorage.getItem('activepage')
        : 1;
    }
    this.additionalWellList = [];
    this.getNonDesignatedAdditionalWell();
    this.getCountyDropdown();
  }

  setComparisonType(type) {
    this.comparisonType = type;
  }
  resetModalData() {
    this.wellExists = true;
    this.comparisonType = 'w';
    this.comparisonWellNumber = null;
  }
  generateComparison() {
    if (this.comparisonType == 'w') {
      this.service
        .getBoreInfromation(this.comparisonWellNumber, 'sampleProcessing')
        .then((res) => {
          let selectedCompareWellID = this.selectedComparisonWell.stgBhQueueKey
            ? this.selectedComparisonWell.stgBhQueueKey
            : this.selectedComparisonWell.stgBhIndexKey
            ? this.selectedComparisonWell.stgBhIndexKey
            : 0;
          if (res) {
            // do comparison call here
            this.wellExists = true;
            this.service
              .getAdditionalComparison({
                verifiedBhIndexKey: res.verifiedBhIndexKey,
                comparisonVerifiedBhIndexKey: selectedCompareWellID,
              })
              .then((response) => {
                const url = Util.getExportFileURLWithIESupport(
                  response,
                  'application/octet-stream'
                );
                if (url) {
                  Util.downloadExportToPdf('BoreholeSummaryReport', url);
                }
              });
          } else {
            this.wellExists = false;
          }
        });
    } else if (this.comparisonType == 'wgi') {
      this.service
        .getBoreInfromation(this.comparisonWellNumber, 'documentProcessing')
        .then((res) => {
          let selectedCompareWellID = this.selectedComparisonWell.stgBhIndexKey
            ? this.selectedComparisonWell.stgBhIndexKey
            : this.selectedComparisonWell.stgBhQueueKey
            ? this.selectedComparisonWell.stgBhQueueKey
            : 0;
          if (res) {
            // do comparison call here
            this.wellExists = true;
            this.service
              .getAdditionalComparison({
                verifiedBhQueueKey: res.verifiedBhQueueKey,
                comparisonVerifiedBhIndexKey: selectedCompareWellID,
              })
              .then((response) => {
                const url = Util.getExportFileURLWithIESupport(
                  response,
                  'application/octet-stream'
                );
                if (url) {
                  Util.downloadExportToPdf('BoreholeSummaryReport', url);
                }
              });
          } else {
            this.wellExists = false;
          }
        });
    }
  }

  chooseComparison(well) {
    this.selectedComparisonWell = well;
  }

  parseInt(param) {
    return parseInt(param);
  }

  getCountyDropdown() {
    this.service.getCounty().then((res) => {
      this.countyOptions = res;
    });
  }
  clearFilter() {
    this.srchText = '';
    this.startDateModel = '';
    this.startDate = '';
    this.endDateModel = '';
    this.endDate = '';
    this.selectedCounty = '-1';
    this.getNonDesignatedAdditionalWell();
    this.selectedDocType = '';
  }
  getExcel() {}
  getPDF() {}
  onStartDate(event: IMyDateModel) {
    if (event.formatted) {
      this.startDate = this.DateFormatFromUI(event);
    } else {
      this.startDate = '';
    }
  }
  onEndDate(event: IMyDateModel) {
    if (event.formatted) {
      this.endDate = this.DateFormatFromUI(event);
    } else {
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
  getNonDesignatedAdditionalWell(ispageChanged: boolean = false): void {
    if (!ispageChanged && this.srchText) {
      this.page = Constants.initialPageNumber;
    }
    if (ispageChanged) {
      localStorage.setItem('activepage', this.page.toString());
    }
    this.service
      .getNonDesignatedAdditionalWell(
        Util.getBlankIfIsNull(this.srchText),
        this.page,
        Util.getMinusOneIfIsZero(this.selectedCounty),
        Util.getBlankIfIsZero(this.startDate),
        Util.getBlankIfIsZero(this.endDate),
        this.orderByItem,
        this.orderBy,
        this.appConstant.recordsPerPage,
        Util.getBlankIfIsNull(
          this.selectedDocType != '-1' ? this.selectedDocType : ''
        )
      )
      .then((response) => {
        this.additionalWellList = response.contents;
        this.totalItems = response.totalItems;
      });
  }

  assignAdditionalWellNumber(stgBhQueueKey) {
    this.stgBhQueueKey = stgBhQueueKey;
  }

  saveAdditionalWell() {
    this.service
      .assignAdditinalWellnumber(
        this.stgBhQueueKey,
        localStorage.getItem('userID')
      )
      .then((response) => {
        if (response.Value) {
          this.getNonDesignatedAdditionalWell();
          this.toastrService.success(
            this.appConstant.wellNumberAssignedSuccess
          );
          this.stgBhQueueKey = 0;
          this.router.navigate([
            '/BoreholeSummary/AdditionalWell',
            response.Value,
          ]);
        }
      });
  }
  loadInViewOrEdit(flag) {
    localStorage.setItem('loadInViewOrEditAW', flag);
  }
}
