import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { HomeService } from '@components/home/home.service';
import { Constants } from '@constant/app.constants';
import { Util } from '@util/app.util';
import { UserRoleEnum } from '@constant/userRoleEnum';
import { environment } from '../../../../environments/environment';
import{ NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';

import { HttpClient, HttpHeaders, HttpResponse, HttpParams } from '@angular/common/http';

@Component({
    selector: 'app-mseries-sample',
    templateUrl: './mseries-sample.component.html',
    styles: [],
    standalone: false
})
export class MseriesSampleComponent implements OnInit {
  UserRoleEnum = UserRoleEnum;
  @Input() public appliedFilter = null;
  public srchText = '';
  public page = Constants.initialPageNumber;
  @Output() public TabData3 = new EventEmitter();
  public orderByItem = 'designation';
  public orderBy = Constants.orderByDesc;
  public totalItems = 0;
  public expoCode = '';
  public mNumber = '';
  public wellID = '';
  public wNumber = '';
  public userId = '';
  public authToken = '';
  public goTo = false;
  public mSeriesSampleList = [];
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

  public sampleId: any;
  loggedInStatus = localStorage.getItem('userID') != null;

  constructor(
    public service: HomeService,
    public http: HttpClient,
    public spinnerService: NgxSpinnerService,
    public toastrService: ToastrService
  ) {}

  ngOnInit() {
    // this.fetchMSeriesSample();
  }

  ngOnChanges(newData: any) {
    if (
      JSON.stringify(newData.appliedFilter.previousValue) !==
      JSON.stringify(newData.appliedFilter.currentValue)
    ) {
      this.appliedFilter = newData.appliedFilter.currentValue;
      this.fetchMSeriesSample();
    }
  }

  openSummaryReport(record) {
    this.service
      .exportPdfOfMSeriesSummaryDetails(record.verifiedMsIndexKey)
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

    // this.service
    //   .exportPdfOfMSeriesSummaryDetails(record.verifiedMsIndexKey)
    //   .then((response) => {
    //     if (response) {
    //       let fileURL = Util.getExportFileURL(
    //         response.content,
    //         'application/pdf'
    //       );
    //       window.open(fileURL);
    //     }
    //   });

    // let httpOptions = {
    //   headers: new HttpHeaders(),
    //   responseType: 'blob' as 'text',
    // };

    // this.http
    //   .post(
    //     environment.apiUrl +
    //       'VerifiedMsIndexe/exportPdfOfMSeriesSampleSummary?verifiedMsIndexKey=' +
    //       record.verifiedMsIndexKey +
    //       '&pageNumber=-1&orderByItem=boreholeNbr&orderBy=ASC&recordPerPage=-1',
    //     httpOptions
    //   )
    //   .toPromise()
    //   .then(
    //     (response: any) => {
    //       this.spinnerService.hide();
    //       if (response) {
    //         this.toastrService.success(
    //           'Data imported. Check LithoResults.xlsx for details.'
    //         );
    //         let blob = new Blob([response]);
    //         var a = document.createElement('a');
    //         a.href = URL.createObjectURL(blob);
    //         a.download = 'file';

    //         document.body.appendChild(a);
    //         a.click();
    //       }
    //     },
    //     (error) => {
    //       this.toastrService.error('Data failed to upload');
    //     }
    //   );
  }

  searchMSeriesSample() {
    this.page = 1;
    this.currentPage = Constants.initialPageNumber;
    this.goTo = false;
    this.fetchMSeriesSample();
  }

  btnGoTo() {
    this.page = 1;
    this.currentPage = Constants.initialPageNumber;
    this.goTo = true;
    this.fetchMSeriesSample();
  }

  fetchMSeriesSample(pressEnter: boolean = false) {
    const currentPage = pressEnter ? 1 : this.page;
    this.exportData = JSON.parse(JSON.stringify(this.appliedFilter));
    this.exportData.serchKey = this.srchText;
    this.exportData.pageNo = this.page;
    this.exportData.orderByItem = this.orderByItem;
    this.exportData.orderBy = this.orderBy;
    this.exportData.recordPerPage = this.appConstant.recordsPerPage;
    this.exportData.goTo = this.goTo;
    this.TabData3.emit(this.exportData);

    this.userId = localStorage.getItem('userID');
    this.authToken = localStorage.getItem('jwt');
    this.service
      .getMSeriesSample(
        this.wNumber,
        this.expoCode,
        Util.getBlankIfIsNull(this.srchText),
        this.wellID,
        this.sampleId,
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
        //this.service.getMSeriesSample(Util.getBlankIfIsNull(this.srchText), this.appliedFilter.County, this.appliedFilter.Quadrangle, this.appliedFilter.DrillFrom, this.appliedFilter.DrillTo, this.appliedFilter.Formation, currentPage, this.orderByItem, this.orderBy, this.appConstant.recordsPerPage).then(response => {
        this.mSeriesSampleList = response.contents;
        this.totalItems = response.totalItems;
      });
  }

  openReportSummary(index) {
    // this.AdditionalWellList[index];
  }

  clearSearchText() {
    this.srchText = '';
    this.sampleId = '';
    this.searchMSeriesSample();
  }
}
