import {Component, OnInit, ViewChild, ElementRef} from '@angular/core';
import {TempRecentBoreholeInfoReviewService} from '@components/temporaryand-recent-borehole-info-review/temp-recent-borehole-info-review.service';
import {Util} from '@util/app.util';
import {Constants} from '@constant/app.constants';
import {ToastrService} from 'ngx-toastr';
import {Router} from '@angular/router';
import {IMyOptions, IMyDateModel} from 'mydatepicker';
import{ NgxSpinnerService } from 'ngx-spinner';
import { ApiFetchService } from '@app/Modules/api-fetch.service';
import { boreholeAccessonService } from '@components/BoreholeAccession/borehole-accession.service';

declare var $: any;

@Component({
    selector: 'app-non-designated-inventory-well-tab',
    templateUrl: './non-designated-inventory-well-tab.component.html',
    styleUrls: [],
    standalone: false
})
export class NonDesignatedInventoryWellTabComponent implements OnInit {
  srchText = '';
  page = Constants.initialPageNumber;
  orderByItem = 'delivery';
  orderBy = 'desc';
  totalItems = '';
  appConstant = new Constants();
  inventoryWellList: any[];
  stgBhIndexKey: any;
  comparisonWellNumber;
  comparisonType = 'w';

  selectedCounty = '-1';
  startDate: string;
  endDate: string;
  hasApplyFilter = false;
  startDateModel: any;
  hasexport = false;
  endDateModel: any;
  countyOptions;
  wellDesignation: any = 'W';
  reassignmentDesignation: any;
  reassignmentModalSubmit: boolean;

  wellExists = true;
  selectedComparisonWell;
  reassign = {
    userName: '',
    verifiedBhIndexKey: 0,
    stgBhIndexKey: 0,
  };
  @ViewChild('CancelReassignmentModal', { static: false }) CancelReassignmentModal: ElementRef;

  public tempInvWellDelRecord: any;
  public errorMessage: string;

  role = localStorage.getItem('role');
  canAdd =
    this.role &&
    ['Business Administrator'].indexOf(this.role) < 0 &&
    ['Business User'].indexOf(this.role) < 0;

  constructor(
    public service: TempRecentBoreholeInfoReviewService,
    public serviceBh: boreholeAccessonService,
    public toastrService: ToastrService,
    public router: Router,
    public spinnerService: NgxSpinnerService,
    public apiService: ApiFetchService
  ) {
  }

  ngOnInit() {
    if (
      (!localStorage.getItem('activetab') ||
        localStorage.getItem('activemenu') == 'boreholes') &&
      localStorage.getItem('activetab') == 'Non-Designated-Inventory-Well-tab'
    ) {
      this.page = localStorage.getItem('activepage')
        ? +localStorage.getItem('activepage')
        : 1;
    }
    this.inventoryWellList = [];
    this.getNonDesignatedInventoryWell();
    this.getCountyDropdown();
  }

  getCountyDropdown() {
    this.service.getCounty().then((res) => {
      this.countyOptions = res;
    });
  }

  setComparisonType(type) {
    this.comparisonType = type;
  }

  generateComparison() {
    if (this.comparisonType == 'w') {
      this.service
        .getBoreInfromation(this.comparisonWellNumber, 'sampleProcessing')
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
              .getComparison({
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
              .getComparison({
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

  resetModalData() {
    this.wellExists = true;
    this.comparisonType = 'w';
    this.comparisonWellNumber = null;
  }

  chooseComparison(well) {
    this.selectedComparisonWell = well;
  }

  deleteInvWellInfo(well) {
    this.tempInvWellDelRecord = well;
    $('#deleteInvWellModal').modal({backdrop: 'static', keyboard: false});
    $('#deleteInvWellModal').modal('show');
  }

  deleteInvWellInfoRecord() {
    let invRecToDelete = this.tempInvWellDelRecord;
    this.errorMessage = '';
    $('#deleteInvWellModal').modal('hide');
    const tmpRecord = JSON.stringify(invRecToDelete);
    const deleteIndex = this.inventoryWellList.indexOf(invRecToDelete);

    let objBhIndex: any = {};
    objBhIndex.stgBhIndexe = {};

    objBhIndex.stgBhIndexe.stgBhIndexKey = invRecToDelete.stgBhIndexKey;
    const response = this.service
      .deleteNonDesigInvWellRecord(objBhIndex)
      .then((res) => {
        if (res['Status'] === 'Error') {
          this.toastrService.error(res['Message']);
        } else {
          if (res['Status'] === 'Success') {
            this.inventoryWellList.splice(deleteIndex, 1);
          } else {
            invRecToDelete = JSON.parse(tmpRecord);
            this.inventoryWellList[deleteIndex] = invRecToDelete;
          }
          this.toastrService.success('Record Deleted');
        }
      })
      .catch((err) => {
        this.toastrService.error(
          'Could not delete record'
        );
        this.inventoryWellList[deleteIndex] = invRecToDelete;
        this.spinnerService.hide();
        return;
      });
  }

  stopDelInvWellInfoRecord() {
    $('#deleteInvWellModal').modal('hide');
    this.tempInvWellDelRecord = {};
  }

  getPDF() {
  }

  parseInt(param) {
    return parseInt(param);
  }

  clearFilter() {
    this.srchText = '';
    this.startDateModel = '';
    this.endDateModel = '';
    this.startDate = '';
    this.endDate = '';
    this.selectedCounty = '-1';
    this.hasApplyFilter = false;
    this.getNonDesignatedInventoryWell();
  }

  getNonDesignatedInventoryWell(ispageChanged: boolean = false): void {
    if (!ispageChanged && this.srchText) {
      this.page = Constants.initialPageNumber;
    }
    if (ispageChanged) {
      localStorage.setItem('activepage', this.page.toString());
    }
    this.service
      .getNonDesignatedInventoryWell(
        Util.getBlankIfIsNull(this.srchText),
        this.selectedCounty,
        this.startDate,
        this.endDate,
        this.page,
        this.orderByItem,
        this.orderBy,
        this.appConstant.recordsPerPage
      )
      .then((response) => {
        this.inventoryWellList = response.contents;
        this.totalItems = response.totalItems;
      });
  }

  getExcel() {
    this.hasexport = true;
    const data = this.getfilerData();
    this.service.exportToExcel(data).then((response) => {
      if (response) {
        const url = Util.getExportFileURLWithIESupport(
          response,
          'application/octet-stream'
        );
        if (url) {
          Util.downloadExportToExcel('BoreholeProcessingLog', url);
        }
      }
    });
  }

  getfilerData() {
    if (this.hasApplyFilter) {
      this.page = Constants.initialPageNumber;
    }

    const data = {
      wellName: Util.getBlankIfIsNull(this.srchText),
      county: Util.getMinusOneIfIsZero(this.selectedCounty),
      deliveryDateFrom: Util.getBlankIfIsZero(this.startDate),
      deliveryDateTo: Util.getBlankIfIsZero(this.endDate),
      pageNumber: this.page,
      orderBy: Util.getBlankIfIsNull(this.orderBy),
      orderByItem: Util.getBlankIfIsNull(this.orderByItem),
      recordPerPage: this.appConstant.recordsPerPage,
    };
    return data;
  }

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

  assignInventoryWellNumber(stgBhIndexKey) {
    this.stgBhIndexKey = stgBhIndexKey;
  }

  saveInventoryWell() {
    this.service
      .assignInventoryWellnumber(
        this.stgBhIndexKey,
        localStorage.getItem('userID')
      )
      .then((response) => {
        if (response.Value) {
          this.getNonDesignatedInventoryWell();
          this.toastrService.success(
            this.appConstant.wellNumberAssignedSuccess
          );
          this.stgBhIndexKey = 0;
          this.router.navigate([
            '/BoreholeSummary/InventoryWell',
            response.Value,
          ]);
        }
      });
  }
  getNonDesignatedInventoryDetail(): void {
    const data = this.getfilerData();
    this.service.getNonDesignatedInventoryWellDetails(data).then((response) => {
      this.inventoryWellList = response.contents;
        this.totalItems = response.totalItems;
    });
  }
  reassignNumber() {
    this.reassignmentModalSubmit = true;
    this.reassign.userName = localStorage.getItem('userID');
    if (
      this.reassignmentDesignation == null ||
      this.reassignmentDesignation == ''
    ) {
      return;
    }
    if (this.wellDesignation === 'W') {
      this.serviceBh
        .getInventoryWellInformation(
          this.wellDesignation + '-' + this.reassignmentDesignation
        )
        .then((res) => {
          if (res) {
            this.reassign.verifiedBhIndexKey = res.verifiedBhIndexKey;
            this.reassign.stgBhIndexKey = this.stgBhIndexKey;
            this.serviceBh
              .assignDeliveryToDesignation(this.reassign)
              .then(
                (response) => {
                  if (response) {
                    this.toastrService.success(
                      this.appConstant.DataSaveSucessMsg
                    );
                    this.reassignmentModalSubmit = false;
                    this.CancelReassignmentModal.nativeElement.click();
                    this.reassignmentDesignation = '';
                    this.wellDesignation = 'W';
                    this.getNonDesignatedInventoryDetail();
                  }
                },
                (error) => {
                  this.toastrService.error(this.appConstant.DataSaveFailureMsg);
                }
              );
          } else {
            this.toastrService.error('Well No Invalid');
          }
        });
    } else {
      return;
    }
  }

  loadInViewOrEdit(flag) {
    localStorage.setItem('loadInViewOrEditIW', flag);
  }
}
