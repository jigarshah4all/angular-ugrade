import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { HomeService } from '@components/home/home.service';
import { Constants } from '@constant/app.constants';
import { Util } from '@util/app.util';
import { UserRoleEnum } from '@constant/userRoleEnum';

@Component({
    selector: 'app-additional-wells',
    templateUrl: './additional-wells.component.html',
    styles: [],
    standalone: false
})
export class AdditionalWellsComponent implements OnInit {
  UserRoleEnum = UserRoleEnum;
  @Input() public appliedFilter = null;
  @Output() public TabData2 = new EventEmitter();
  public srchText = '';
  public page = Constants.initialPageNumber;
  public orderByItem = 'wellNumber';
  public expoCode = '';
  public mNumber = '';
  public wNumber = '';
  public userId = '';
  public wellName = '';
  public authToken = '';
  public wellID = '';
  public goTo = false;
  public orderBy = Constants.orderByDesc;
  public totalItems = 0;
  public AdditionalWellList = [];
  public appConstant = new Constants();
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
  currentPage: any;

  loggedInStatus = localStorage.getItem('userID') != null;

  constructor(public service: HomeService) {}

  ngOnInit() {
    // this.fetchAdditionalWell();
  }

  ngOnChanges(newData: any) {
    if (
      JSON.stringify(newData.appliedFilter.previousValue) !==
      JSON.stringify(newData.appliedFilter.currentValue)
    ) {
      this.appliedFilter = newData.appliedFilter.currentValue;
      this.fetchAdditionalWell();
    }
  }

  searchAdditionalWell() {
    this.page = 1;
    this.currentPage = Constants.initialPageNumber;
    this.goTo = false;
    this.fetchAdditionalWell();
  }

  btnGoTo() {
    this.page = 1;
    this.currentPage = Constants.initialPageNumber;
    this.goTo = true;
    this.fetchAdditionalWell();
  }

  fetchAdditionalWell(pressedenter: boolean = false) {
    const currentPage = pressedenter ? 1 : this.page;
    this.userId = localStorage.getItem('userID');
    this.authToken = localStorage.getItem('jwt');
    let searchTxt: string = this.srchText.toLowerCase();
    searchTxt = searchTxt.replace('wgi-', '');
    this.exportData = JSON.parse(JSON.stringify(this.appliedFilter));
    this.exportData.serchKey = this.srchText;
    this.exportData.pageNo = this.page;
    this.exportData.orderByItem = this.orderByItem;
    this.exportData.orderBy = this.orderBy;
    this.exportData.recordPerPage = this.appConstant.recordsPerPage;
    this.exportData.goTo = this.goTo;
    this.TabData2.emit(this.exportData);
    //this.service.getAdditionalWell(Util.getBlankIfIsNull(this.srchText), Util.getMinusOneIfIsZero(this.appliedFilter.County), this.appliedFilter.Quadrangle, this.appliedFilter.DrillFrom, this.appliedFilter.DrillTo, this.appliedFilter.Formation, currentPage, this.orderByItem, this.orderBy, this.appConstant.recordsPerPage).then(response => {
    this.service
      .getAdditionalWell(
        this.wellName,
        this.expoCode,
        this.mNumber,
        Util.getBlankIfIsNull(searchTxt),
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
        this.AdditionalWellList = response.contents;
        this.totalItems = response.totalItems;
      });
  }

  openSummaryReport(index) {
    this.service
      .exportPdfOfAdditionalBoreholesSummaryDetails(
        this.AdditionalWellList[index].verifiedBhQueueKey
      )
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

  clearSearchText() {
    this.srchText = '';
    this.wellName = '';
    this.searchAdditionalWell();
  }
}
