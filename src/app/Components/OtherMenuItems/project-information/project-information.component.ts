import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { Constants } from '@constant/app.constants';
import { OtherMenuItemsService } from '@components/OtherMenuItems/othermenuitems.service';
import { Util } from '@util/app.util';
import { UserRoleEnum } from '@constant/userRoleEnum';
import { ToastrService } from 'ngx-toastr';

@Component({
    selector: 'app-project-information',
    templateUrl: './project-information.component.html',
    standalone: false
})
export class ProjectInformationComponent implements OnInit {
  UserRoleEnum = UserRoleEnum;
  fgsProjectList: any;
  totalItems: string;
  totalPages: string;
  searchText: string;
  projectNameText;
  type: string = '';
  year: string = '';
  pageNumber = Constants.initialPageNumber;
  currentPage: number;
  orderByItem = 'years';
  orderBy = Constants.orderByDesc;
  recordPerPage: string;
  hasexport: boolean = false;
  hasApplyFilter: boolean = false;
  downloadURL: string;
  filName: string;
  internalProjectKey: any;
  typeval: string;
  yearval: string;
  appConstant = new Constants();
  tempIndex: any;
  scrollTop: any;
  role = localStorage.getItem('role');
  canEdit =
    this.role &&
    ['Quality Analyst', 'Data Entry', 'Business User'].indexOf(this.role) < 0;
  canDelete = this.role && ['DB Administrator'].indexOf(this.role) > -1;
  FgsProgramConfig = this.appConstant.FgsProgramConfig;
  //@ViewChild('btnSampleProcessing') btnSampleProcessing: ElementRef;
  constructor(
    public service: OtherMenuItemsService,
    public toastrService: ToastrService
  ) {}

  ngOnInit() {
    this.FgsProgramConfig.isRequired = false;
    this.getFGSProjectList();
  }

  getFGSProjectList() {
    const data = this.getfilerData();
    this.service.getFGSProjectList(data).then((response) => {
      if (response) {
        this.fgsProjectList = response.contents;
        this.totalItems = response.totalItems;
        this.totalPages = response.totalPages;
      }
    });
  }

  getfilerData() {
    if (this.hasApplyFilter) {
      this.pageNumber = Constants.initialPageNumber;
      this.currentPage = Constants.initialPageNumber;
    }
    if (this.type == '') {
      this.typeval = '-1';
    } else {
      this.typeval = this.type;
    }
    if (this.year == '') {
      this.yearval = '-1';
    } else {
      this.yearval = this.year;
    }

    const data = {
      searchText: this.projectNameText || '',

      type: Util.getMinusOneIfIsZero(this.typeval),
      year: Util.getMinusOneIfIsZero(this.yearval),
      pageNumber: this.hasexport ? -1 : this.pageNumber,
      orderByItem: Util.getBlankIfIsNull(this.orderByItem),
      orderBy: Util.getBlankIfIsNull(this.orderBy),
      recordPerPage: this.hasexport ? -1 : this.appConstant.recordsPerPage,
    };
    return data;
  }

  pageChanged(event: any) {
    this.hasApplyFilter = false;
    this.pageNumber = event.page;
    this.getFGSProjectList();
  }

  applyFilter() {
    this.hasApplyFilter = true;
    if (this.year.length < 4 && this.year.length > 0) {
    } else {
      this.getFGSProjectList();
    }
  }

  clearFilter() {
    this.type = '';
    this.year = '';
    this.projectNameText = '';
    this.getFGSProjectList();
  }
  searchFGSProjectList(value: string) {
    this.searchText = value;
    this.hasApplyFilter = true;
    if (this.year && this.year.length < 4) {
    } else {
      this.getFGSProjectList();
    }
  }
  setinternalProjectKey(data: any, flag) {
    this.scrollTop = Math.random();
    localStorage.setItem('loadInViewOrEditFGS', flag);
    if (this.internalProjectKey == data && data != -1) {
      this.internalProjectKey = -2;
    } else this.internalProjectKey = data;
  }

  getExcel() {
    this.hasexport = true;
    const data = this.getfilerData();
    this.service.exportToExcelFGSProjectList(data).then((response) => {
      this.toastrService.success(
        'Project information downloaded. Check ProjectInformation.xlsx for details'
      );
      let blob = new Blob([response]);
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);

      a.download = 'ProjectInformation.xlsx';
      document.body.appendChild(a);
      a.click();
    });
  }

  displayCounter(data: any) {
    this.type = '';
    this.year = '';
    this.getFGSProjectList();
  }

  deleteProjectInformation() {
    this.service.deleteProjectInfo(this.tempIndex).then(
      (response) => {
        if (response) {
          this.toastrService.success(this.appConstant.DataDeletedSucessMsg);
        }
        this.getFGSProjectList();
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
