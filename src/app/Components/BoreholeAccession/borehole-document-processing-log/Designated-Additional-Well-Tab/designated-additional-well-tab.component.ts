import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { boreholeAccessonService } from '@components/BoreholeAccession/borehole-accession.service';
import { PageChangedEvent } from 'ngx-bootstrap/pagination';
import { Constants } from '@constant/app.constants';
import { Util } from '@util/app.util';
//import { IMyOptions, IMyDateModel } from 'mydatepicker';

import { HttpClient, HttpHeaders, HttpResponse, HttpParams } from '@angular/common/http';
import{ NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { environment } from '../../../../../environments/environment';

@Component({
    selector: 'app-designated-additional-well-tab',
    templateUrl: './designated-additional-well-tab.component.html',
    styleUrls: [],
    standalone: false
})
export class DesignatedAdditionalWellComponent implements OnInit {
  documentlist: any;
  wellName;
  wellNameText;
  appConstant = new Constants();
  selectedSortLevel1 = 0;
  selectedSortLevel2 = 0;
  pageNumber: number = Constants.initialPageNumber;
  orderByItem = 'delivery';
  orderBy = Constants.orderByDesc;
  totalItems;
  selectedCounty = '-1';
  hasexport: boolean = false;
  hasApplyFilter: boolean = false;
  sortList: any[];
  selectSortList1: any[];
  selectSortList2: any[];
  currentPage: any;
  downloadURL: string;
  filName: string;
  date: Date;
  startDate: any;
  endDate: any;
  countyOptions;

  selectedDocType = '';
  startDateModel: any;
  endDateModel: any;
  role =  localStorage.getItem('role');
  canAdd = (this.role && ['Business Administrator', 'Data Entry', 'Business User'].indexOf(this.role) < 0);

  @ViewChild('btnSampleProcessing', { static: false }) btnSampleProcessing: ElementRef;

  constructor(
    public service: boreholeAccessonService,
    public http: HttpClient,
    public toastrService: ToastrService,
    public spinnerService: NgxSpinnerService
  ) {}

  ngOnInit() {
    if (
      (!localStorage.getItem('activetab') ||
        localStorage.getItem('activemenu') == 'boreholed') &&
      localStorage.getItem('activetab') == 'Designated-Additional-Well-tab'
    ) {
      this.pageNumber = localStorage.getItem('activepage')
        ? parseInt(localStorage.getItem('activepage'))
        : 1;
    }
    this.getSortLevelDropDown();
    this.getdocumentprocessinglog();
    this.getCountyDropdown();
  }

  getCountyDropdown() {
    this.service.getCounty().then((res) => {
      this.countyOptions = res;
    });
  }

  getdocumentprocessinglog() {
    const data = this.getfilerData();
    this.service.DocumnentProcessingLog(data).then((response) => {
      if (response) {
        this.documentlist = response;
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
      wellName: Util.getBlankIfIsNull(this.wellNameText),
      county: Util.getMinusOneIfIsZero(
        this.selectedCounty == '-1' ? '' : this.selectedCounty
      ),
      deliveryDateFrom: Util.getBlankIfIsZero(this.startDate),
      deliveryDateTo: Util.getBlankIfIsZero(this.endDate),
      pageNumber: this.hasexport ? -1 : this.pageNumber,
      orderByItem: Util.getBlankIfIsNull(this.orderByItem),
      orderBy: Util.getBlankIfIsNull(this.orderBy),
      recordPerPage: this.hasexport ? -1 : this.appConstant.recordsPerPage,
      docTypeKey: Util.getBlankIfIsNull(
        this.selectedDocType != '-1' ? this.selectedDocType : ''
      ),
      // add new search field here
    };
    return data;
  }

  getPDF() {
    this.hasexport = true;
    this.date = new Date();
    const data = this.getfilerData();
    this.service.exportTopdfBoreholeDocLog(data).then((response) => {
      if (response) {
        let url = Util.getExportFileURLWithIESupport(
          response,
          'application/octet-stream'
        );
        if (url) {
          Util.downloadExportToPdf('BoreholeDocumentProcessingLog', url);
        }
      }
    });
    this.hasexport = false;
  }

  getExcel() {
    this.hasexport = true;
    const data = this.getfilerData();
    // this.service.exporttoExcelBoreholeDocPro(data).then((response) => {
    //   if (response) {
    //     let url = Util.getExportFileURLWithIESupport(
    //       response,
    //       'application/octet-stream'
    //     );
    //     if (url) {
    //       Util.downloadExportToExcel('BoreholeDocumentProcessingLog', url);
    //     }
    //   }
    // });

    let httpOptions = {
      headers: new HttpHeaders(),
      responseType: 'blob' as 'text',
    };

    this.http
      .get(
        environment.apiUrl +
          'DocAccession/exportExcelOfBoreholeDocumentProcessingLogDetails?wellName=' +
          data.wellName +
          '&county=' +
          data.county +
          '&deliveryDateFrom=' +
          data.deliveryDateFrom +
          '&deliveryDateTo=' +
          data.deliveryDateTo +
          '&pageNumber=-1&orderByItem=' +
          data.orderByItem +
          '&orderBy=' +
          data.orderBy +
          '&recordPerPage=-1',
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
            a.download = 'BoreholeDocumentProcessingLogDetail.xlsx';
            document.body.appendChild(a);
            a.click();
          }
        },
        (error) => {
          this.toastrService.error('Failed to create excel file');
        }
      );

    // this.http
    //   .post(environment.apiUrl + 'DocAccession/exportExcelOfBoreholeDocumentProcessingLogDetails', data, httpOptions)
    //   .toPromise()
    //   .then(
    //     (response: any) => {
    //       this.spinnerService.hide();
    //       if (response) {
    //         this.toastrService.success(
    //           'Created excel file'
    //         );
    //         let blob = new Blob([response]);
    //         var a = document.createElement('a');
    //         a.href = URL.createObjectURL(blob);

    //         a.download = response.fileName;
    //         document.body.appendChild(a);
    //         a.click();
    //       }
    //     },
    //     (error) => {
    //       this.toastrService.error('Failed to create excel file');
    //     }
    //   );

    this.hasexport = false;
  }

  pageChanged(event: any) {
    localStorage.setItem('activepage', event.page);
    this.pageNumber = parseInt(event.page);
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

  getSortLevelDropDown() {
    this.service.getSortLevelDropDown().then((response) => {
      if (response) {
        this.sortList = response;
        this.selectSortList1 = this.sortList;
        this.selectSortList2 = this.sortList;
      }
    });
  }

  searchSampleProcessinglog(value: string) {
    this.wellName = value;
    this.hasApplyFilter = true;
    this.getdocumentprocessinglog();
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
  // DateFormatFromUI(paramObject) {
  //   if (paramObject != null) {
  //     paramObject = paramObject.date;
  //     return paramObject.month + '/' + paramObject.day + '/' + paramObject.year;
  //   } else {
  //     return null;
  //   }
  // }

  onStartDate(date: Date) {
    this.startDate = date ? Util.DateFormatForDBWithSlash(date) : '';
  }

  onEndDate(date: Date) {
    this.endDate = date ? Util.DateFormatForDBWithSlash(date) : '';
  }
  
  clearFilter() {
    this.selectedCounty = '-1';
    this.selectedSortLevel1 = 0;
    this.selectedSortLevel2 = 0;
    this.wellNameText = '';
    this.startDateModel = '';
    this.selectedDocType = '';
    this.startDate = '';
    this.endDateModel = '';
    this.endDate = '';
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
  loadInViewOrEdit(flag){
    localStorage.setItem('loadInViewOrEditAW',flag);
  }
}
