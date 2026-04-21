import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { HomeService } from '@components/home/home.service';
import { Constants } from '@constant/app.constants';
import { Util } from '@util/app.util';
import { UserRoleEnum } from '@constant/userRoleEnum';
import { ActivatedRoute, Router } from '@angular/router';

import { environment } from '../../../../environments/environment';
import { HttpClient, HttpHeaders, HttpResponse, HttpParams } from '@angular/common/http';
import{ NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';

@Component({
    selector: 'app-exposure',
    templateUrl: './exposure.component.html',
    styles: [],
    standalone: false
})
export class ExposureComponent implements OnInit {
  @Input() public appliedFilter = null;
  @Output() public TabData = new EventEmitter();
  UserRoleEnum = UserRoleEnum;
  public srchText = '';
  public page = Constants.initialPageNumber;
  public orderByItem = '';
  public orderBy = Constants.orderByAsc;
  public totalItems = 0;
  public expoCode = '';
  public mNumber = '';
  public wNumber = '';
  public wellID = '';
  public userId = '';
  public authToken = '';
  hasexport: boolean = false;
  public goTo = false;
  public exposureDetailsList = [];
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
  };
  role =  localStorage.getItem('role');
  public hasAddAccess:boolean = true;
  public hasEditAcess:boolean = false;
  //End Region
  constructor(
    public service: HomeService,
    public router: Router,
    public http: HttpClient,
    public spinnerService: NgxSpinnerService,
    public toastrService: ToastrService
  ) {}

  ngOnInit() {
    //End Region
    this.fetchExposureDetails();
    if(this.role && this.appConstant.add_New_Exposure_Role.indexOf(this.role.toUpperCase()) !== -1 ){
      this.hasAddAccess = false;
    }
    if(this.role && this.appConstant.edit_Exposure_Role.indexOf(this.role.toUpperCase()) !== -1 ){
      this.hasEditAcess = true;
    }
  }

  ngOnChanges(newData: any) {
    if (
      JSON.stringify(newData.appliedFilter.previousValue) !==
      JSON.stringify(newData.appliedFilter.currentValue)
    ) {
      this.appliedFilter = newData.appliedFilter.currentValue;
      this.fetchExposureDetails();
    }
  }

  initEdit(exposureID) {
    this.service.exposureID = exposureID;
    this.router.navigate(['/GeologicExposureSummary/' + exposureID]);
  }

  searchExposureDetails() {
    this.page = 1;
    this.currentPage = Constants.initialPageNumber;
    this.goTo = false;
    this.fetchExposureDetails();
  }

  btnGoTo() {
    this.page = 1;
    this.currentPage = Constants.initialPageNumber;
    this.goTo = false;
    this.fetchExposureDetails();
  }

  clearFilter() {
    this.srchText = '';
    this.goTo = false;
    this.fetchExposureDetails();
  }

  getExcel() {
    // this.hasexport = true;
    // const data = this.getfilerData();
    // this.service.exporttoExcelGeoExposure(data).then((response) => {
    //   if (response) {
    //     let url = Util.getExportFileURLWithIESupport(
    //       response,
    //       'application/octet-stream'
    //     );
    //     if (url) {
    //       Util.downloadExportToExcel('GeologicExposuresLog', url);
    //     }
    //   }
    // });

    const data = {
      wellName: Util.getBlankIfIsNull(this.srchText),
      pageNumber: 1,
      orderByItem: Util.getBlankIfIsNull(this.orderByItem),
      orderBy: Util.getBlankIfIsNull(this.orderBy),
      recordPerPage: -1,
      expoCode: this.srchText,
    };

    let httpOptions = {
      headers: new HttpHeaders(),
      responseType: 'blob' as 'text',
    };

    this.http
      .post(
        environment.apiUrl + 'GeologicExposIndexe/exportExcelOfExposureDetails',
        data,
        httpOptions
      )
      .toPromise()
      .then(
        (response: any) => {
          this.spinnerService.hide();
          if (response) {
            this.toastrService.success(
              'Data imported. Check LithoResults.xlsx for details.'
            );
            let blob = new Blob([response]);
            var a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'Exposure.xlsx';
            document.body.appendChild(a);
            a.click();
          }
        },
        (error) => {
          this.toastrService.error('Data failed to upload');
        }
      );
  }
  getfilerData() {
    const data = {
      wellName: Util.getBlankIfIsNull(this.srchText),
      pageNumber: this.currentPage ? this.currentPage : this.page,
      orderByItem: Util.getBlankIfIsNull(this.orderByItem),
      orderBy: Util.getBlankIfIsNull(this.orderBy),
      recordPerPage: this.hasexport ? -1 : this.appConstant.recordsPerPage,
    };
    return data;
  }
  fetchExposureDetails(pressEnter: boolean = false) {
    if (!this.srchText) this.goTo = false;
    const currentPage = pressEnter ? 1 : this.page;
    this.exportData = JSON.parse(JSON.stringify(this.appliedFilter));
    if (this.exportData) {
      this.exportData.serchKey = this.srchText;
      this.exportData.pageNo = this.page;
      this.exportData.orderByItem = this.orderByItem;
      this.exportData.orderBy = this.orderBy;
      this.exportData.recordPerPage = this.appConstant.recordsPerPage;
      this.TabData.emit(this.exportData);
    }

    this.userId = localStorage.getItem('userID');
    this.authToken = localStorage.getItem('jwt');

    this.service
      .getExposureDetails(
        this.wNumber,
        '',
        this.mNumber,
        this.wellID,
        this.appliedFilter
          ? Util.getMinusOneIfIsZero(this.appliedFilter.County)
          : '',
        this.appliedFilter ? this.appliedFilter.Quadrangle : '',
        this.appliedFilter ? this.appliedFilter.DrillFrom : '',
        this.appliedFilter ? this.appliedFilter.DrillTo : '',
        this.appliedFilter ? this.appliedFilter.Formation : '',
        currentPage,
        this.orderByItem,
        this.orderBy,
        this.appConstant.recordsPerPage,
        this.authToken,
        this.userId,
        this.goTo,
        Util.getBlankIfIsNull(this.srchText)
      )
      .then((response) => {
        //this.service.getExposureDetails(Util.getBlankIfIsNull(this.srchText), this.appliedFilter.County, this.appliedFilter.Quadrangle, this.appliedFilter.DrillFrom, this.appliedFilter.DrillTo, this.appliedFilter.Formation, currentPage, this.orderByItem, this.orderBy, this.appConstant.recordsPerPage).then(response => {
        this.exposureDetailsList = response.contents;
        this.totalItems = response.totalItems;
      });
  }
}
