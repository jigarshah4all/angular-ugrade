import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { HomeService } from '@components/home/home.service';
import { Constants } from '@constant/app.constants';
import { Util } from '@util/app.util';
import { ToastrService } from 'ngx-toastr';
import { UserRoleEnum } from '@constant/userRoleEnum';
import { HttpClient, HttpHeaders, HttpResponse, HttpParams } from '@angular/common/http';
import{ NgxSpinnerService } from 'ngx-spinner';
import { environment } from '../../../../environments/environment';
@Component({
    selector: 'app-inventory-wells',
    templateUrl: './inventory-wells.component.html',
    styles: [],
    standalone: false
})
export class InventoryWellsComponent implements OnInit {
  @Input() public appliedFilter: any = null;
  @Output() public TabData1 = new EventEmitter();
  UserRoleEnum = UserRoleEnum;
  public srchText = '';
  public page = 1;
  public orderByItem = 'wellNumber';
  public orderBy = 'desc';
  public totalItems = '';
  public inventoryWellList = [];
  public expoCode = '';
  public mNumber = '';
  public wellName = '';
  public wellID = '';
  public userId = '';
  public authToken = '';
  public goTo = false;
  public appConstant = new Constants();
  currentPage: any;
  public exportData = {
    County: '',
    Quadrangle: '',
    DrillFrom: '',
    DrillTo: '',
    Formation: '',
    TabName: '',
    serchKey: '',
    pageNo: 1,
    orderByItem: '',
    orderBy: '',
    recordPerPage: -1,
    goTo: false,
  };

  loggedInStatus = localStorage.getItem('userID') != null;

  constructor(
    public service: HomeService,
    public toastrService: ToastrService,
    public http: HttpClient,
    private spinnerService: NgxSpinnerService
  ) {}

  ngOnInit() {
    // this.fetchInventoryWell();
  }

  parseInt(param) {
    return parseInt(param);
  }

  ngOnChanges(newData: any) {
    if (
      JSON.stringify(newData.appliedFilter.previousValue) !==
      JSON.stringify(newData.appliedFilter.currentValue)
    ) {
      this.appliedFilter = newData.appliedFilter.currentValue;
      this.fetchInventoryWell();
    }
  }

  searchInventoryWell() {
    this.page = 1;
    this.currentPage = Constants.initialPageNumber;
    this.goTo = false;
    this.fetchInventoryWell();
  }

  btnGoTo() {
    this.page = 1;
    this.currentPage = Constants.initialPageNumber;
    this.goTo = true;
    this.fetchInventoryWell();
  }
  fetchInventoryWell(pressedenter: boolean = false) {
    const currentPage = pressedenter ? 1 : this.page;
    this.exportData = JSON.parse(JSON.stringify(this.appliedFilter));
    this.exportData.serchKey = this.srchText;
    this.exportData.pageNo = this.page;
    this.exportData.orderByItem = this.orderByItem;
    this.exportData.orderBy = this.orderBy;
    this.exportData.recordPerPage = this.appConstant.recordsPerPage;
    this.exportData.goTo = this.goTo;
    this.TabData1.emit(this.exportData);

    this.userId = localStorage.getItem('userID');
    this.authToken = localStorage.getItem('jwt');

    this.service
      .getBoreholeProcessingLog(
        Util.getBlankIfIsNull(this.srchText),
        this.expoCode,
        this.mNumber,
        this.wellName,
        Util.getMinusOneIfIsZero(this.appliedFilter.County),
        this.appliedFilter.Quadrangle,
        this.appliedFilter.DrillFrom,
        this.appliedFilter.DrillTo,
        this.appliedFilter.Formation,
        currentPage,
        this.orderByItem,
        this.orderBy,
        this.appConstant.recordsPerPage,
        this.authToken,
        this.userId,
        this.goTo
      )
      .then((response) => {
        this.inventoryWellList = response.contents;
        this.totalItems = response.totalItems;
      });
  }

  openSummaryReport(index) {
    this.service
      .exportPdfOfInventoryBoreholesSummaryDetails(index)
      .then((response) => {
        if (response) {
          let url = Util.getExportFileURLWithIESupport(
            response,
            'application/octet-stream'
          );
          if (url) {
            Util.downloadExportToPdf(response.fileName, url);
          }
        }
      });
  }

  getExcel(verifiedBhIndexKey) {
    const data = {
      verifiedBhIndexKey: verifiedBhIndexKey,
      pageNumber: -1,
      orderByItem: 'inventoryQaKey',
      orderBy: 'DESC',
      recordPerPage: -1,
    };
    let httpOptions = {
      headers: new HttpHeaders(),
      responseType: 'blob' as 'text',
    };
    this.spinnerService.show();
    this.http
      .get(
        environment.apiUrl +
          'VerifiedBhIndexe/exportExcelOfInventoryDetails?verifiedBhIndexKey=' +
          data.verifiedBhIndexKey +
          '&pageNumber=' +
          data.pageNumber +
          '&orderByItem=' +
          data.orderByItem +
          '&orderBy=' +
          data.orderBy +
          '&recordPerPage=' +
          data.recordPerPage,
        httpOptions
      )
      .toPromise()
      .then(
        (response: any) => {
          if (response) {
            this.toastrService.success('Created excel file');
            let blob = new Blob([response]);
            var a = document.createElement('a');
            a.href = URL.createObjectURL(blob);

            //a.download = response.fileName;
            a.download = 'BoxRecordQuery.xlsx';
            document.body.appendChild(a);
            a.click();
            this.spinnerService.hide();
          }
        },
        (error) => {
          this.toastrService.error('Failed to create excel file');
          this.spinnerService.hide();
        }
      );
    // this.service.exportToExcel(data).then((response) => {
    //   if (response) {
    //     const url = Util.getExportFileURLWithIESupport(
    //       response,
    //       'application/octet-stream'
    //     );
    //     if (url) {
    //       Util.downloadExportToExcel('InventoryWell', url);
    //     }
    //   }
    // });
  }

  clearSearchText() {
    this.srchText = '';
    this.wellName = '';
    this.searchInventoryWell();
  }
}
