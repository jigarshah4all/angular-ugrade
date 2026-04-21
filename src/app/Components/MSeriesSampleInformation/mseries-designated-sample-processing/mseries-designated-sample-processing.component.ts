import { Component, OnInit } from '@angular/core';
import { MseriesSampleInformationService } from '@components/MSeriesSampleInformation/mseries-sample-information.service';
import { PageChangedEvent } from 'ngx-bootstrap/pagination';
import { Constants } from '@constant/app.constants';
import { Util } from '@util/app.util';
import { HttpClient, HttpHeaders, HttpResponse, HttpParams } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { IMyOptions, IMyDateModel } from 'mydatepicker';
import{ NgxSpinnerService } from 'ngx-spinner';
import { environment } from '../../../../environments/environment';
@Component({
    selector: 'app-designated-mseries-sample-processing',
    templateUrl: './mseries-designated-sample-processing.component.html',
    styles: [],
    standalone: false
})
export class DesignatedMseriesSampleProcessingComponent implements OnInit {
  documentlist: any;
  MSeriesSampleID;
  appConstant = new Constants();
  selectedSortLevel1 = 0;
  selectedSortLevel2 = 0;
  pageNumber = Constants.initialPageNumber;
  searchText;
  orderByItem = 'delivery';
  orderBy = Constants.orderByAsc;
  totalItems;
  selectedCounty = '-1';
  descCheck1;
  SpecimenTypelist: any[];
  descCheck2;
  hasexport: boolean = false;
  hasApplyFilter: boolean = false;
  sortList: any[];
  selectSortList1: any[];
  selectSortList2: any[];
  currentPage: any;
  downloadURL: string;
  filName: string;
  date: Date;
  startDateModel;
  endDateModel;
  startDate;
  endDate;
  specimenTypeSelect = '';
  role = localStorage.getItem('role');
  canAdd =
    this.role &&
    ['Business Administrator', 'Business User'].indexOf(
      this.role
    ) < 0;

  constructor(
    public service: MseriesSampleInformationService,
    public route: ActivatedRoute,
    public router: Router,
    public toastrService: ToastrService,
    public http: HttpClient,
    private spinnerService: NgxSpinnerService
  ) {}
  countyOptions;
  ngOnInit() {
    this.getspecimenTypeDropdown();
    if (
      (!localStorage.getItem('activetab') ||
        localStorage.getItem('activemenu') == 'Mseries') &&
      localStorage.getItem('activetab') ==
        'Designated-Mseries-Sample-Processing-tab'
    ) {
      this.currentPage = this.pageNumber = localStorage.getItem('activepage')
        ? +localStorage.getItem('activepage')
        : 1;
    }
    this.getSortLevelDropDown();
    this.getdocumentprocessinglog();
    this.getCountyDropdown();
  }

  handleNewDeliveryClick() {
    this.router.navigate(['TemporaryMseriesSampleInformation']);
  }

  getCountyDropdown() {
    this.service.getCounty().then((res) => {
      this.countyOptions = res;
    });
  }

  getdocumentprocessinglog() {
    const data = this.getfilerData();
    this.service.getMSeriesProcessingLog(data).then((response) => {
      if (response) {
        this.documentlist = response;
        this.totalItems = response.totalItems;
      }
    });
  }
  getspecimenTypeDropdown() {
    this.service.getSpecimenTypeDropdown().then((response) => {
      if (response) {
        this.SpecimenTypelist = response;
      }
    });
  }
  getfilerData() {
    if (this.hasApplyFilter) {
      this.pageNumber = Constants.initialPageNumber;
      this.currentPage = Constants.initialPageNumber;
    }

    const data = {
      mNumber: Util.getBlankIfIsNull(this.searchText),
      county: Util.getMinusOneIfIsZero(this.selectedCounty),
      deliveryDateFrom: Util.getBlankIfIsZero(this.startDate),
      deliveryDateTo: Util.getBlankIfIsZero(this.endDate),
      specimenTypeKey: this.specimenTypeSelect || '',
      orderByItem: Util.getBlankIfIsNull(this.orderByItem),
      orderBy: Util.getBlankIfIsNull(this.orderBy),
      recordPerPage: this.hasexport ? -1 : this.appConstant.recordsPerPage,
      pageNumber: this.hasexport ? 1 : this.pageNumber,
    };
    return data;
  }

  getPDF() {
    this.hasexport = true;
    const data = this.getfilerData();
    this.date = new Date();
    this.service.exportToPDF(data).then((response) => {
      if (response) {
        const url = Util.getExportFileURLWithIESupport(
          response,
          'application/octet-stream'
        );
        if (url) {
          Util.downloadExportToPdf('MSeriesSampleProcessingLog', url);
        }
      }
    });
    this.hasexport = false;
  }
  getExcel() {
    this.hasexport = true;
    const data = this.getfilerData();
    let httpOptions = {
      headers: new HttpHeaders(),
      responseType: 'blob' as 'text',
    };

    this.spinnerService.show();
    this.http
      .post(
        environment.apiUrl + 'MsAccession/exportExcelOfMSeriesProcessingLog',
        data,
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
            a.download = 'MSeriesSampleProcessingLog.xlsx';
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
    //       Util.downloadExportToExcel('MSeriesSampleProcessingLog', url);
    //     }
    //   }
    // });
    this.hasexport = false;
  }
  ClearFilter() {
    this.selectedSortLevel1 = 0;
    this.selectedSortLevel2 = 0;
    this.selectedCounty = '-1';
    this.searchText = '';
    this.startDate = '';
    this.endDate = '';
    this.startDateModel = '';
    this.endDateModel = '';
    this.specimenTypeSelect = '';
    this.getdocumentprocessinglog();
  }
  pageChanged(event: any) {
    localStorage.setItem('activepage', event.page);
    this.pageNumber = event.page;
    this.hasApplyFilter = false;
    this.getdocumentprocessinglog();
  }

  selectSortLevel1() {
    let tempSortList = new Array();
    for (let slist of this.sortList) {
      if (slist.id !== this.selectedSortLevel1) {
        tempSortList.push(slist);
      }
    }
    this.selectSortList2 = tempSortList;
  }

  onStartDate(event) {
    this.startDate = this.DateFormatFromUI(event);
  }
  onEndDate(event) {
    this.endDate = this.DateFormatFromUI(event);
  }
  DateFormatFromUI(paramObject) {
    if (paramObject != null) {
      paramObject = paramObject.date;
      return paramObject.month + '/' + paramObject.day + '/' + paramObject.year;
    } else {
      return null;
    }
  }

  getSortLevelDropDown() {
    this.service.getSortLevelMSeriesDropDown().then((response) => {
      if (response) {
        this.sortList = response;
        this.selectSortList1 = this.sortList;
        this.selectSortList2 = this.sortList;
      }
    });
  }

  searchSampleProcessinglog() {
    this.MSeriesSampleID = this.searchText;
    this.hasApplyFilter = true;
    this.getdocumentprocessinglog();
  }

  applyFilter() {
    this.hasApplyFilter = true;
    this.getdocumentprocessinglog();
  }

  selectSortLevel2() {
    let tempSortList = new Array();
    for (let slist of this.sortList) {
      if (slist.id !== this.selectedSortLevel2) {
        tempSortList.push(slist);
      }
    }
    this.selectSortList1 = tempSortList;
  }
}
