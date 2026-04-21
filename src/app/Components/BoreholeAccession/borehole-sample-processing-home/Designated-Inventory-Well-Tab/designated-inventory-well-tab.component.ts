import { Component, OnInit, Input } from '@angular/core';
import { boreholeAccessonService } from '@components/BoreholeAccession/borehole-accession.service';
import { Constants } from '@constant/app.constants';
import { Util } from '@util/app.util';
// tslint:disable-next-line:max-line-length
import { boreholeSampleProcessingLogModel } from '@components/BoreholeAccession/borehole-sample-processing-home/borehole-sample-processing-home.model';
import { CustomValidator } from '@components/Common/Validator/CustomValidator';
import { Router } from '@angular/router';
// import { IMyOptions, IMyDateModel } from 'mydatepicker';

import { HttpClient, HttpHeaders, HttpResponse, HttpParams } from '@angular/common/http';
import{ NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { environment } from '../../../../../environments/environment';

@Component({
    selector: 'app-designated-inventory-well-tab',
    templateUrl: './designated-inventory-well-tab.component.html',
    styles: [],
    standalone: false
})
export class DesignatedInventoryWellComponent implements OnInit {
  appConstant = new Constants();
  selectedCounty = '-1';
  wellName;
  wellId;
  wellNameText;
  selectedSortLevel1 = 0;
  selectedSortLevel2 = 0;
  pageNumber: number = Constants.initialPageNumber;
  orderByItem = 'delivery';
  orderBy = Constants.orderByDesc;
  totalItems;
  designation: string;
  sortList: any[];
  selectSortList1: any[];
  selectSortList2: any[];
  downloadURL: string;
  hasexport = false;
  hasApplyFilter = false;
  currentPage: any;
  date: Date;
  filName: string;
  sampleProcessingLogDetails: boreholeSampleProcessingLogModel[];
  wellNumber: string = '0';
  // startDate: any;
  // endDate: any;
  // startDateModel: any;
  // endDateModel: any;
  startDateModel: Date | null;
  endDateModel: Date | null;
  startDate: string;
  endDate: string;
  countyOptions;
  recoveryTypeModel: any = '';

  role = localStorage.getItem('role');
  canAdd =
    this.role &&
    ['Business Administrator', 'Business User'].indexOf(this.role) < 0;

  constructor(
    public service: boreholeAccessonService,
    public router: Router,
    public http: HttpClient,
    public toastrService: ToastrService,
    public spinnerService: NgxSpinnerService
  ) {}

  ngOnInit() {
    if (
      (!localStorage.getItem('activetab') ||
        localStorage.getItem('activemenu') == 'boreholes') &&
      localStorage.getItem('activetab') == 'Designated-Inventory-Well-tab'
    ) {
      this.pageNumber = localStorage.getItem('activepage')
        ? parseInt(localStorage.getItem('activepage'))
        : 1;
    }
    this.getBoreholeSampleProcessinglog();
    this.getSortLevelDropDown();
    this.getCountyDropdown();
  }

  getCountyDropdown() {
    this.service.getCounty().then((res) => {
      this.countyOptions = res;
    });
  }

  // #region Events
  getBoreholeSampleProcessinglog() {
    const data = this.getfilerData();
    this.service.getBoreholeProcessingLog(data).then((response) => {
      if (response) {
        this.sampleProcessingLogDetails = response.contents;
        this.totalItems = response.totalItems;
      }
    });
  }

  pageChanged(event: any) {
    localStorage.setItem('activepage', event.page);
    this.pageNumber = parseInt(event.page);
    this.hasApplyFilter = false;
    this.getBoreholeSampleProcessinglog();
  }

  searchSampleProcessinglog(value: string) {
    this.wellName = value;
    this.hasApplyFilter = true;
    this.getBoreholeSampleProcessinglog();
  }

  getSortLevelDropDown() {
    this.service.getSortLevelDropDown().then((response) => {
      if (response) {
        this.sortList = response;
        this.selectSortList1 = this.sortList;
        this.selectSortList2 = this.sortList;
      }
    });
  }

  selectSortLevel1() {
    const tempSortList = new Array();
    for (const slist of this.sortList) {
      if (slist.id !== this.selectedSortLevel1) {
        tempSortList.push(slist);
      }
    }
    this.selectSortList2 = tempSortList;
  }

  selectSortLevel2() {
    const tempSortList = new Array();
    for (const slist of this.sortList) {
      if (slist.id !== this.selectedSortLevel2) {
        tempSortList.push(slist);
      }
    }
    this.selectSortList1 = tempSortList;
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
          Util.downloadExportToPdf('BoreholeProcessingLog', url);
        }
      }
    });
    this.hasexport = false;
  }

  getExcel() {
    this.hasexport = true;
    const data = this.getfilerData();
    // this.service.exportToExcel(data).then((response) => {
    //   if (response) {
    //     const url = Util.getExportFileURLWithIESupport(
    //       response,
    //       'application/octet-stream'
    //     );
    //     if (url) {
    //       Util.downloadExportToExcel('BoreholeProcessingLog', url);
    //     }
    //   }
    // });

    let httpOptions = {
      headers: new HttpHeaders(),
      responseType: 'blob' as 'text',
    };

    // this.http
    //   .get(
    //     environment.apiUrl +
    //       'bhAccession/exportExcelOfBoreholeProcessingLogDetails?wellName=' +
    //       data.wellName +
    //       '&county=' +
    //       data.county +
    //       '&selectLevel1=' +
    //       data.selectLevel1 +
    //       '&selectLevel2=' +
    //       data.selectLevel2 +
    //       '&deliveryDateFrom=' +
    //       data.deliveryDateFrom +
    //       '&deliveryDateTo=' +
    //       data.deliveryDateTo +
    //       '&rockTypeKey=' +
    //       data.rockTypeKey +
    //       '&pageNumber=-1' +
    //       '&orderByItem=' +
    //       data.orderByItem +
    //       '&orderBy=' +
    //       data.orderBy +
    //       '&recordPerPage=-1',
    //     httpOptions
    //   )
    //   .toPromise()
    //   .then(
    //     (response: any) => {
    //       this.spinnerService.hide();
    //       if (response) {
    //         this.toastrService.success('Created excel file');
    //         let blob = new Blob([response]);
    //         var a = document.createElement('a');
    //         a.href = URL.createObjectURL(blob);

    //         //a.download = response.fileName;
    //         a.download = 'BoreholeProcessingLogDetail.xlsx';
    //         document.body.appendChild(a);
    //         a.click();
    //       }
    //     },
    //     (error) => {
    //       this.toastrService.error('Failed to create excel file');
    //     }
    //   );
    this.spinnerService.show();
    this.http
      .post(
        environment.apiUrl +
          'bhAccession/exportExcelOfBoreholeProcessingLogDetails',
        data,
        httpOptions
      )
      .toPromise()
      .then(
        (response: any) => {
          this.spinnerService.hide();
          if (response) {
            this.toastrService.success('Created excel file');
            let blob = new Blob([response]);
            var a = document.createElement('a');
            a.href = URL.createObjectURL(blob);

            //a.download = response.fileName;
            a.download = 'InventoryWells.xlsx';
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

    this.hasexport = false;
  }
  // onStartDate(event: IMyDateModel) {
  //   if (event.formatted) {
  //     this.startDate = this.DateFormatFromUI(event);
  //   } else {
  //     this.startDate = '';
  //   }
  // }
  // onEndDate(event: IMyDateModel) {
  //   if (event.formatted) {
  //     this.endDate = this.DateFormatFromUI(event);
  //   } else {
  //     this.endDate = '';
  //   }
  // }

  onStartDate(date: Date) {
    if (date) {
      this.startDateModel = date;
      this.startDate = this.formatDate(date);
    } else {
      this.startDateModel = null;
      this.startDate = '';
    }
  }

  onEndDate(date: Date) {
    if (date) {
      this.endDateModel = date;
      this.endDate = this.formatDate(date);
    } else {
      this.endDateModel = null;
      this.endDate = '';
    }
  }

  formatDate(date: Date): string {
    const mm = (date.getMonth() + 1).toString().padStart(2, '0');
    const dd = date.getDate().toString().padStart(2, '0');
    const yyyy = date.getFullYear();

    return `${mm}/${dd}/${yyyy}`;
  }
  
   datePickerConfig = {
    dateInputFormat: 'MM/DD/YYYY',
    showWeekNumbers: false,
    adaptivePosition: true
  }; 
  // DateFormatFromUI(paramObject) {
  //   if (paramObject != null) {
  //     paramObject = paramObject.date;
  //     return paramObject.month + '/' + paramObject.day + '/' + paramObject.year;
  //   } else {
  //     return null;
  //   }
  // }

  // getfilerData() {
  //   if (this.hasApplyFilter) {
  //     this.pageNumber = Constants.initialPageNumber;
  //     this.currentPage = Constants.initialPageNumber;
  //   }

  //   const data = {
  //     //wellName: Util.getBlankIfIsNull(this.wellName),
  //     wellName: this.wellNameText || '',
  //     county: Util.getMinusOneIfIsZero(this.selectedCounty),
  //     selectLevel1: Util.getBlankIfIsZero(this.selectedSortLevel1),
  //     selectLevel2: Util.getBlankIfIsZero(this.selectedSortLevel2),
  //     deliveryDateFrom: Util.getBlankIfIsZero(this.startDate),
  //     deliveryDateTo: Util.getBlankIfIsZero(this.endDate),
  //     rockTypeKey: this.recoveryTypeModel || '',
  //     pageNumber: this.hasexport ? -1 : this.pageNumber,
  //     orderByItem: Util.getBlankIfIsNull(this.orderByItem),
  //     orderBy: Util.getBlankIfIsNull(this.orderBy),
  //     recordPerPage: this.hasexport ? -1 : this.appConstant.recordsPerPage,
  //   };
  //   return data;
  // }
  getfilerData() {
    if (this.hasApplyFilter) {
      this.pageNumber = Constants.initialPageNumber;
      this.currentPage = Constants.initialPageNumber;
    }

    const data = {
      //wellName: Util.getBlankIfIsNull(this.wellName),
      wellName: this.wellNameText || '',
      wellID: this.wellId || '',
      county: Util.getMinusOneIfIsZero(this.selectedCounty),
      deliveryDateFrom: Util.getBlankIfIsZero(this.startDate),
      deliveryDateTo: Util.getBlankIfIsZero(this.endDate),
      rockTypeKey: this.recoveryTypeModel || '',
      pageNumber: this.hasexport ? -1 : this.pageNumber,
      orderByItem: Util.getBlankIfIsNull(this.orderByItem),
      orderBy: Util.getBlankIfIsNull(this.orderBy),
      recordPerPage: this.hasexport ? -1 : this.appConstant.recordsPerPage,
    };
    return data;
  }
  applyFilter() {
    this.hasApplyFilter = true;
    this.getBoreholeSampleProcessinglog();
  }

  clearFilter() {
    this.selectedCounty = '-1';
    this.selectedSortLevel1 = 0;
    this.selectedSortLevel2 = 0;
    this.wellNameText = '';
    //this.startDateModel = '';
    this.startDate = '';
    //this.endDateModel = '';
    this.startDateModel = null;
    this.endDateModel = null;
    this.endDate = '';
    this.wellId = '';
    this.recoveryTypeModel = '';
    this.getBoreholeSampleProcessinglog();
  }

  navigateToBhSampleProcessingSummary(
    verifiedBhIndexKey: string,
    stgBhIndexKey: string,
    wellDesignation: string
  ) {
    if (verifiedBhIndexKey != '0') {
      this.wellNumber = wellDesignation
        .toUpperCase()
        .replace(Constants.wellNumberPrefix, '');
      this.router.navigate([
        '/BoreholeSampleProcessingSummary',
        'verifiedBh',
        verifiedBhIndexKey,
      ]);
    } else {
      this.router.navigate([
        '/BoreholeSampleProcessingSummary',
        'stgBh',
        stgBhIndexKey,
      ]);
    }
  }
  //#endregion
  loadInViewOrEdit(flag) {
    localStorage.setItem('loadInViewOrEditIW', flag);
  }
}
