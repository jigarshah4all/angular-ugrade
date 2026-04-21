import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { OtherMenuItemsService } from '@components/OtherMenuItems/othermenuitems.service';
import { PageChangedEvent } from 'ngx-bootstrap/pagination';
import { Constants } from '@constant/app.constants';
import { Util } from '@util/app.util';
import { UserRoleEnum } from '@constant/userRoleEnum';
import { ToastrService } from 'ngx-toastr';

@Component({
    selector: 'app-publication-information',
    templateUrl: './publication-information.component.html',
    styleUrls: [],
    standalone: false
})
export class PublicationInformationComponent implements OnInit {
  UserRoleEnum = UserRoleEnum;
  intPubTypeKey: any = '';
  geophysicalloglist: any;
  wellName;
  publicationText;
  appConstant = new Constants();
  selectedSortLevel1 = 0;
  selectedSortLevel2 = 0;
  pageNumber = Constants.initialPageNumber;
  orderByItem = 'year';
  orderBy = 'desc';
  publicationId;
  totalItems;
  selectedCounty;
  gpId;
  hasexport: boolean = false;
  hasApplyFilter: boolean = false;
  sortList: any[];
  selectSortList1: any[];
  selectSortList2: any[];
  currentPage: any;
  downloadURL: string;
  filName: string;
  searchText = '';
  date: Date;
  tempIndex: any;
  scrollTop = Math.random();
  hasEditAccess:boolean = false;
  hasDeleteAccess:boolean = false;
  hasAddAccess:boolean = false;
  role = localStorage.getItem('role');
  //@ViewChild('btnSampleProcessing') btnSampleProcessing: ElementRef;
  constructor(
    public service: OtherMenuItemsService,
    public toastrService: ToastrService
  ) {}

  ngOnInit() {
    if(this.role && this.appConstant.edit_FGS_Publication_Role.indexOf(this.role.toUpperCase()) !== -1 ){
      this.hasEditAccess = true;
    }
    if(this.role && this.appConstant.delete_FGS_Publication_Role.indexOf(this.role.toUpperCase()) !== -1 ){
      this.hasDeleteAccess = true;
    }
    if(this.role && this.appConstant.add_FGS_Publication_Role.indexOf(this.role.toUpperCase()) !== -1 ){
      this.hasAddAccess = true;
    }
    this.intPubTypeKey = '';
    this.getgophysicallogIndex();
  }

  getgophysicallogIndex() {
    const data = this.getfilerData();
    this.service.getFGSPublicationList(data).then((response) => {
      if (response) {
        this.geophysicalloglist = response;
        this.totalItems = response.totalItems;
      }
    });
  }
  getfilerData() {
    if (this.hasApplyFilter) {
      this.pageNumber = Constants.initialPageNumber;
      this.currentPage = Constants.initialPageNumber;
    }
    const data = {
      searchText: this.publicationText || '',
      intPubTypeKey: Util.getBlankIfIsZero(this.intPubTypeKey)
        ? `'${Util.getBlankIfIsZero(this.intPubTypeKey)}'`
        : '',
      pageNumber: this.hasexport ? -1 : this.pageNumber,
      orderByItem: Util.getBlankIfIsNull(this.orderByItem),
      orderBy: Util.getBlankIfIsNull(this.orderBy),
      recordPerPage: this.hasexport ? -1 : this.appConstant.recordsPerPage,
    };
    return data;
  }

  getExcel() {
    this.hasexport = true;
    this.hasApplyFilter = false;
    const data = this.getfilerData();
    this.service.exporttoExcelPublicationList(data).then(
      (response) => {
        if (response) {
          this.toastrService.success(
            'Publication information downloaded. Check PublicationInformation.xlsx for details'
          );
          let blob = new Blob([response]);
          var a = document.createElement('a');
          a.href = URL.createObjectURL(blob);

          a.download = 'PublicationInformation.xlsx';
          document.body.appendChild(a);
          a.click();
          // this.clear();
        }
        this.hasexport = false;
      },
      (error) => {
        this.toastrService.error('Data failed to download');
        this.hasexport = false;
      }
    );
  }

  setpublicationkey(data: any,flag) {
    localStorage.setItem('loadInViewOrEditFGSP',flag);
    // this.publicationId = 0;
    this.scrollTop = Math.random();
    this.publicationId = data;
  }

  pageChanged(event: any) {
    this.pageNumber = event.page;
    this.hasApplyFilter = false;
    this.getgophysicallogIndex();
  }

  clearFilter() {
    this.intPubTypeKey = '';
    this.searchText = '';
    this.publicationText = '';
    this.getgophysicallogIndex();
  }

  searchSamplePublicationlog(value: string) {
    this.searchText = value;
    this.hasApplyFilter = true;
    this.getgophysicallogIndex();
  }
  applyFilter() {
    this.hasApplyFilter = true;
    this.getgophysicallogIndex();
  }
  displayCounter(data: any) {
    this.publicationId = -1;
    this.intPubTypeKey = '';
    this.getgophysicallogIndex();
  }

  deletePublicationInformation() {
    this.service.deletePublicationInfo(this.tempIndex).then(
      (response) => {
        if (response) {
          this.toastrService.success(this.appConstant.DataDeletedSucessMsg);
        }
        this.getgophysicallogIndex();
      },
      (error) => {
        this.toastrService.error(this.appConstant.DataDeleteFailureMsg);
      }
    );
  }

  confirmDeleteModal(index) {
    this.tempIndex = index;
  }
}
