import { Component, OnInit } from '@angular/core';
import { ReportDetailsModel } from '@components/reports/reports.model';
import { ReportsService } from '@components/reports/reports.service';
import { Util } from '@util/app.util';
import { Constants } from '@constant/app.constants';
import { Router } from '../../../../node_modules/@angular/router';
import { ActivatedRoute } from '@angular/router';
import { PlatformLocation } from '@angular/common';
import { IMyOptions, IMyDateModel } from 'mydatepicker';
import { screenviewService } from '@components/reports/ScreenView/screenview.services';
import { retry } from 'rxjs/operators';
import moment from 'moment';
//import { window } from 'rxjs/operator/window';
//import { Window } from 'selenium-webdriver';
@Component({
    selector: 'app-reports',
    templateUrl: './reports.component.html',
    standalone: false
})
export class ReportsComponent implements OnInit {
  appConstant = new Constants();
  iReportDetailsModel = {} as ReportDetailsModel;
  public SelectedReport;
  public SelectedRadio;
  hasexport: boolean = false;
  selectedCounty;
  selectedAccession = '-1';
  selectedComparison = '-1';
  selectedSortLevel1 = 0;
  selectedSortLevel2 = 0;
  verified = '';
  comparisonVerified = '';
  showAccession;
  showAccessionNoM;
  showAccessionM;
  comparisonDropdown;
  searchText;
  orderByItem = 'delivery';
  orderBy = Constants.orderByAsc;
  descCheck1;
  descCheck2;
  pageNumber = Constants.initialPageNumber;
  date: Date;
  verifiedBhIndexKey = 1;
  wellName;
  startDate: any;
  endDate: any;
  startDateModel: any;
  endDateModel: any;
  county = -1;
  currentMonth: boolean = false;
  previousMonth: boolean = false;
  verifiedMsIndexKey = 1;
  geologicExposIndexKey = 1;
  verifiedBhDescripKey = 1;
  public showcounty: boolean = false;
  public showcountysingle: boolean = false;
  public IsBoreHoleConflictReport: boolean = false;
  public CountyList: any;
  public origin: string;
  countyKey: any;
  FromDt: any;
  ToDt: any;
  selectedItems = [];
  public formSubmitStatus = false;
  dropdownSettings = {};
  requiredDateRange: boolean = false;
  newRequiredDateRange: boolean = false;
  requiredAccession: boolean = false;
  requiredComparison: boolean = false;
  rangeValidate: boolean = false;
  CountyValidate: boolean = false;

  public County250Config = this.appConstant.County250Config;
  public stateInput;
  public countyInput;

  constructor(
    public service: ReportsService,
    public router: Router,
    public platformLocation: PlatformLocation,
    public route: ActivatedRoute,
    public screenviewService: screenviewService
  ) {}

  ngOnInit() {
    this.origin = (this.platformLocation as any).location.origin;
    this.iReportDetailsModel.ReportChoose = '-1';
    this.iReportDetailsModel.ReportForRadio = '2';
    this.getCountyDetails();
    this.requiredDateRange = false;
    this.newRequiredDateRange = false;
    this.requiredAccession = false;
    this.requiredComparison = false;
    this.comparisonDropdown = false;
    this.dropdownSettings = {
      singleSelection: false,
      idField: 'id',
      textField: 'displayName',
      selectAllText: 'Select All',
      unSelectAllText: 'UnSelect All',
      itemsShowLimit: 3,
      allowSearchFilter: true,
    };
  }

  handleCountyChange(event) {
    this.countyInput = event;
  }

  handleStateChange(event) {
    this.stateInput = event;
    this.fetchCounty(event);
  }

  changeAccession(type) {}
  fetchCounty(data) {
    if (data != '' && data != '0') {
      this.County250Config.optionalParameterFlag = false;
      this.County250Config = Object.assign({}, this.County250Config, {
        optionalParameter: {
          apiStateKey: data,
        },
      });
    }
  }

  parseInt(param) {
    return parseInt(param);
  }
  onStartDate(event: IMyDateModel) {
    this.previousMonth = false;
    this.currentMonth = false;
    this.startDate = '';
    if (event.formatted) {
      this.startDate = this.DateFormatFromUI(event);
    } else {
      this.startDate = '';
    }
  }
  onEndDate(event: IMyDateModel) {
    this.previousMonth = false;
    this.currentMonth = false;
    this.endDate = '';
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
  changeCurrent(event) {
    this.previousMonth = false;
    this.endDateModel = '';
    this.startDateModel = '';
    this.startDate = '';
    this.endDate = '';
    const presentDate = new Date();

    if (event) {
      this.startDate =
        presentDate.getMonth() + 1 + '/' + 1 + '/' + presentDate.getFullYear();
      this.endDate =
        presentDate.getMonth() +
        1 +
        '/' +
        presentDate.getDate() +
        '/' +
        presentDate.getFullYear();
    }
  }
  changePrevious(event) {
    this.currentMonth = false;
    this.endDateModel = '';
    this.startDateModel = '';
    this.startDate = '';
    this.endDate = '';
    if (event) {
      this.startDate = moment()
        .subtract(1, 'months')
        .startOf('month')
        .format('MM/DD/YYYY');
      this.endDate = moment()
        .subtract(1, 'months')
        .endOf('month')
        .format('MM/DD/YYYY');
    }
  }
  validateData(): boolean {
    // if (!this.FromDt || !this.ToDt) {
    //   this.requiredDateRange = true;
    //   return false;
    // }
    if (this.startDate && this.endDate) {
      return this.validateDateRange(this.startDate, this.endDate);
    } else return true;
    // return this.validateDateRange(this.FromDt, this.ToDt);
  }
  GenerateReportDetail() {
    this.newRequiredDateRange = false;
    this.requiredAccession = false;
    this.requiredComparison = false;
    this.CountyValidate = false;
    this.SelectedReport = this.iReportDetailsModel.ReportChoose;
    if (this.SelectedReport == '-1') {
      this.formSubmitStatus = true;
    }
    if (this.SelectedReport == '14') {
      if (this.verified == '' || this.comparisonVerified == '') {
        this.requiredComparison = true;
        return;
      }
    }
    if (this.SelectedReport == '7') {
      if (!this.validateData()) {
        return;
      }
    }
    if (this.showAccession) {
      if (this.startDate == '' || this.endDate == '') {
        this.newRequiredDateRange = true;
        return;
      }
    }
    if (this.showcounty) {
      if (
        this.iReportDetailsModel.CountyMulti == null ||
        this.iReportDetailsModel.CountyMulti.length == 0
      ) {
        this.CountyValidate = true;
        return;
      }
    }
    if (this.showAccessionNoM || this.showAccessionM) {
      if (this.selectedAccession == '-1') {
        this.requiredAccession = true;
        return;
      }
    }
    this.SelectedRadio = this.iReportDetailsModel.ReportForRadio;
    switch (this.SelectedRadio) {
      case '1': {
        this.redirectToScreen(this.SelectedReport);
        break;
      }
      case '2': {
        this.getReportExporttoExcel();
        break;
      }
      case '3': {
        this.getReportPDF();
        break;
      }
      default: {
        break;
      }
    }
  }

  redirectToScreen(SelectedRadio) {
    if (this.iReportDetailsModel.CountyMulti != null) {
      let countyKeystr = '';
      for (let i = 0; i < this.iReportDetailsModel.CountyMulti.length; i++) {
        countyKeystr += this.iReportDetailsModel.CountyMulti[i].id + ',';
      }
      if (countyKeystr && countyKeystr.length > 0) {
        countyKeystr = countyKeystr.substring(0, countyKeystr.length - 1);
      }
      this.countyKey = countyKeystr;
    } else {
      if (this.iReportDetailsModel.ReportChoose != '4') {
        this.CountyValidate = true;
        return false;
      }

      this.countyKey = -1;
    }
    if (this.iReportDetailsModel.ReportChoose == '4') {
      if (this.selectedCounty) {
        this.countyKey = this.selectedCounty;
      } else {
        this.countyKey = -1;
      }
    }
    this.screenviewService.setCountyValue(this.countyKey);
    localStorage.setItem('CountyKeyValue', this.countyKey);
    if (SelectedRadio == 7) {
      if (this.startDate) {
        localStorage.setItem('FromDt', this.startDate);
      }
      if (this.endDate) {
        localStorage.setItem('ToDt', this.endDate);
      }
    }
    switch (SelectedRadio) {
      case '1': {
        window.open(this.origin + '/LocationVerificationSummary', '_blank');
        break;
      }
      case '2': {
        window.open(this.origin + '/InventoryVerificationReport', '_blank');
        break;
      }
      case '3': {
        window.open(this.origin + '/CountyGeophysicalLog', '_blank');
        break;
      }
      case '4': {
        window.open(this.origin + '/CountyBoreholeReport', '_blank');
        break;
      }
      case '5': {
        break;
      }

      case '6': {
        this.router.navigate(['/BoreholeSampleProcessingHomePage']);
        break;
      }
      case '7': {
        window.open(this.origin + '/BoreholeConflictReport', '_blank');
        break;
      }
      case '8': {
        this.router.navigate(['/MSeriesSampleSummary/231/44']);
        break;
      }
      case '9': {
        this.router.navigate(['/GeologicExposureSummary/2']);
        break;
      }
      case '10': {
        this.router.navigate(['/BoreholeSampleProcessingHomePage']);
        break;
      }
      default: {
        break;
      }
    }
  }

  getReportPDF() {
    this.hasexport = true;
    const data = this.getfilerData();
    this.date = new Date();
    this.service.exportToPDF(data, this.SelectedReport).then((response) => {
      if (response) {
        const url = Util.getExportFileURLWithIESupport(
          response,
          'application/octet-stream'
        );
        if (url) {
          if (this.SelectedReport == 1) {
            Util.downloadExportToPdf(
              'LocationVerificationSummarybyCountyReport',
              url
            );
          } else if (this.SelectedReport == 2) {
            Util.downloadExportToPdf(
              'InventoryVerificationSummarybyCountyReport',
              url
            );
          } else if (this.SelectedReport == 3) {
            Util.downloadExportToPdf('CountyGeophysicalLogReport', url);
          } else if (this.SelectedReport == 4) {
            Util.downloadExportToPdf('CountyBoreholeReport', url);
          } else if (this.SelectedReport == 5) {
            Util.downloadExportToPdf('BoreholeSummaryReport', url);
          } else if (this.SelectedReport == 6) {
            Util.downloadExportToPdf('BoreholeProcessingReport', url);
          } else if (this.SelectedReport == 7) {
            Util.downloadExportToPdf('BoreholeConflictReport', url);
          } else if (this.SelectedReport == 8) {
            Util.downloadExportToPdf('MSeriesSampleSummaryReport', url);
          } else if (this.SelectedReport == 9) {
            Util.downloadExportToPdf('ExposureReport', url);
          } else if (this.SelectedReport == 10) {
            Util.downloadExportToPdf('DocumentprocessingReport', url);
          } else if (this.SelectedReport == 11) {
            Util.downloadExportToPdf('BoreholeDescriptionReport', url);
          } else if (this.SelectedReport == 12) {
            Util.downloadExportToPdf('AccessionReport', url);
          } else if (this.SelectedReport == 13) {
            Util.downloadExportToPdf('LithologicEntryReport', url);
          } else if (this.SelectedReport == 14) {
            Util.downloadExportToPdf('ComparisonReport', url);
          } else if (this.SelectedReport == 15) {
            Util.downloadExportToPdf('InventoryBoxReport', url);
          } else if (this.SelectedReport == 16) {
            Util.downloadExportToPdf('InventoryFootageReport', url);
          }
        }
      }
    });
  }

  getfilerData() {
    if (this.SelectedReport == 2 || this.SelectedReport == 3) {
      let countyValue;
      if (this.iReportDetailsModel.CountyMulti != null) {
        //countyValue = this.iReportDetailsModel.CountyMulti.toString();
        for (var i = 0; i < this.iReportDetailsModel.CountyMulti.length; i++) {
          if (i == 0) {
            countyValue = this.iReportDetailsModel.CountyMulti[i].id;
          } else {
            countyValue += ',' + this.iReportDetailsModel.CountyMulti[i].id;
          }
        }
      } else {
        countyValue = -1;
      }
      const data = {
        dateFrom: this.startDate,
        dateTo: this.endDate,
        // apiStateKey: this.verifiedBhIndexKey,
        pageNumber: this.hasexport ? -1 : this.pageNumber,
        recordPerPage: this.hasexport ? -1 : this.appConstant.recordsPerPage,
        apiCountyKey: countyValue,
      };
      return data;
    }
    if (this.SelectedReport == 12 || this.SelectedReport == 13) {
      let countyValue;
      if (this.iReportDetailsModel.CountyMulti != null) {
        //countyValue = this.iReportDetailsModel.CountyMulti.toString();
        for (var i = 0; i < this.iReportDetailsModel.CountyMulti.length; i++) {
          if (i == 0) {
            countyValue = this.iReportDetailsModel.CountyMulti[i].id;
          } else {
            countyValue += ',' + this.iReportDetailsModel.CountyMulti[i].id;
          }
        }
      } else {
        countyValue = -1;
      }
      const data = {
        dateFrom: this.startDate,
        dateTo: this.endDate,
        pageNumber: this.hasexport ? -1 : this.pageNumber,
        recordPerPage: this.hasexport ? -1 : this.appConstant.recordsPerPage,
        wellMseriesType: parseInt(this.selectedAccession),
        apiCountyKey: countyValue,
      };
      return data;
    }
    if (this.SelectedReport == 1) {
      let countyValue;
      if (this.iReportDetailsModel.CountyMulti != null) {
        //countyValue = this.iReportDetailsModel.CountyMulti.toString();
        for (var i = 0; i < this.iReportDetailsModel.CountyMulti.length; i++) {
          if (i == 0) {
            countyValue = this.iReportDetailsModel.CountyMulti[i].id;
          } else {
            countyValue += ',' + this.iReportDetailsModel.CountyMulti[i].id;
          }
        }
      } else {
        countyValue = -1;
      }
      const data = {
        dateFrom: this.startDate,
        dateTo: this.endDate,
        pageNumber: this.hasexport ? -1 : this.pageNumber,
        recordPerPage: this.hasexport ? -1 : this.appConstant.recordsPerPage,
        apiCountyKey: countyValue,
        wellMseriesType: parseInt(this.selectedAccession),
      };
      return data;
    }
    if (this.SelectedReport == 4) {
      const data = {
        dateFrom: this.startDate,
        dateTo: this.endDate,
        apiCountyKey: this.selectedCounty != null ? this.selectedCounty : -1,
        pageNumber: this.hasexport ? -1 : this.pageNumber,
        recordPerPage: this.hasexport ? -1 : this.appConstant.recordsPerPage,
      };
      return data;
    }
    if (this.SelectedReport == 7) {
      let countyValue;
      if (this.iReportDetailsModel.CountyMulti != null) {
        for (var i = 0; i < this.iReportDetailsModel.CountyMulti.length; i++) {
          if (i == 0) {
            countyValue = this.iReportDetailsModel.CountyMulti[i].id;
          } else {
            countyValue += ',' + this.iReportDetailsModel.CountyMulti[i].id;
          }
        }
      } else {
        countyValue = -1;
      }
      const data = {
        apiCountyKey: countyValue,
        pageNumber: this.hasexport ? -1 : this.pageNumber,
        recordPerPage: this.hasexport ? -1 : this.appConstant.recordsPerPage,
        conflictFoundDateFrom: this.startDate,
        conflictFoundDateTo: this.endDate,
      };
      return data;
    } else if (this.SelectedReport == 5) {
      const data = {
        dateFrom: this.startDate,
        dateTo: this.endDate,
        geologicExposIndexKey: this.geologicExposIndexKey,
        pageNumber: this.hasexport ? -1 : this.pageNumber,
        orderByItem: Util.getBlankIfIsNull(this.orderByItem),
        orderBy: Util.getBlankIfIsNull(this.orderBy),
        recordPerPage: this.hasexport ? -1 : this.appConstant.recordsPerPage,
        verifiedBhQueueKey: 1,
      };
      return data;
    }
    if (this.SelectedReport == 11) {
      const data = {
        dateFrom: this.startDate,
        dateTo: this.endDate,
        verifiedBhDescripKey: this.verifiedBhDescripKey,
        pageNumber: this.hasexport ? -1 : this.pageNumber,
        recordPerPage: this.hasexport ? -1 : this.appConstant.recordsPerPage,
      };
      return data;
    }
    if (this.SelectedReport == 6 || this.SelectedReport == 10) {
      const data = {
        wellName: Util.getBlankIfIsNull(this.wellName),
        county: this.county,
        selectLevel1: this.selectedSortLevel1,
        selectLevel2: this.selectedSortLevel2,
        dateFrom: this.startDate,
        dateTo: this.endDate,
        pageNumber: this.hasexport ? -1 : this.pageNumber,
        orderByItem: Util.getBlankIfIsNull(this.orderByItem),
        orderBy: Util.getBlankIfIsNull(this.orderBy),
        recordPerPage: this.hasexport ? -1 : this.appConstant.recordsPerPage,
      };
      return data;
    } else if (this.SelectedReport == 8) {
      const data = {
        verifiedMsIndexKey: this.verifiedMsIndexKey,
        pageNumber: this.hasexport ? -1 : this.pageNumber,
        dateFrom: this.startDate,
        dateTo: this.endDate,
        orderByItem: Util.getBlankIfIsNull(this.orderByItem),
        orderBy: Util.getBlankIfIsNull(this.orderBy),
        recordPerPage: this.hasexport ? -1 : this.appConstant.recordsPerPage,
      };
      return data;
    } else if (this.SelectedReport == 9) {
      const data = {
        geologicExposIndexKey: this.geologicExposIndexKey,
        pageNumber: this.hasexport ? -1 : this.pageNumber,
        dateFrom: this.startDate,
        dateTo: this.endDate,
        orderByItem: Util.getBlankIfIsNull(this.orderByItem),
        orderBy: Util.getBlankIfIsNull(this.orderBy),
        recordPerPage: this.hasexport ? -1 : this.appConstant.recordsPerPage,
      };
      return data;
    } else if (this.SelectedReport == 14) {
      if (this.selectedComparison == '1') {
        const data = {
          verifiedBhIndexKey: this.verified,
          comparisonVerifiedBhIndexKey: this.comparisonVerified,
          pageNumber: this.hasexport ? -1 : this.pageNumber,
          orderByItem: Util.getBlankIfIsNull(this.orderByItem),
          orderBy: Util.getBlankIfIsNull(this.orderBy),
          recordPerPage: this.hasexport ? -1 : this.appConstant.recordsPerPage,
        };
        return data;
      } else {
        const data = {
          verifiedBhQueueKey: this.verified,
          comparisonVerifiedBhQueueKey: this.comparisonVerified,
          pageNumber: this.hasexport ? -1 : this.pageNumber,
          orderByItem: Util.getBlankIfIsNull(this.orderByItem),
          orderBy: Util.getBlankIfIsNull(this.orderBy),
          recordPerPage: this.hasexport ? -1 : this.appConstant.recordsPerPage,
        };
        return data;
      }
    } else if (this.SelectedReport == 15) {
      let countyValue;
      if (this.iReportDetailsModel.CountyMulti != null) {
        //countyValue = this.iReportDetailsModel.CountyMulti.toString();
        for (var i = 0; i < this.iReportDetailsModel.CountyMulti.length; i++) {
          if (i == 0) {
            countyValue = this.iReportDetailsModel.CountyMulti[i].id;
          } else {
            countyValue += ',' + this.iReportDetailsModel.CountyMulti[i].id;
          }
        }
      } else {
        countyValue = -1;
      }
      const data = {
        dateFrom: this.startDate,
        dateTo: this.endDate,
        pageNumber: this.hasexport ? -1 : this.pageNumber,
        recordPerPage: this.hasexport ? -1 : this.appConstant.recordsPerPage,
        wellMseriesType: parseInt(this.selectedAccession),
        apiCountyKey: countyValue,
      };
      return data;
    } else if (this.SelectedReport == 16) {
      let countyValue;
      if (this.iReportDetailsModel.CountyMulti != null) {
        //countyValue = this.iReportDetailsModel.CountyMulti.toString();
        for (var i = 0; i < this.iReportDetailsModel.CountyMulti.length; i++) {
          if (i == 0) {
            countyValue = this.iReportDetailsModel.CountyMulti[i].id;
          } else {
            countyValue += ',' + this.iReportDetailsModel.CountyMulti[i].id;
          }
        }
      } else {
        countyValue = -1;
      }
      const data = {
        dateFrom: this.startDate,
        dateTo: this.endDate,
        pageNumber: this.hasexport ? -1 : this.pageNumber,
        recordPerPage: this.hasexport ? -1 : this.appConstant.recordsPerPage,
        wellMseriesType: parseInt(this.selectedAccession),
        apiCountyKey: countyValue,
      };
      return data;
    } else {
      const data = {
        verifiedBhIndexKey: this.verifiedBhIndexKey,
        pageNumber: this.hasexport ? -1 : this.pageNumber,
        orderByItem: Util.getBlankIfIsNull(this.orderByItem),
        orderBy: Util.getBlankIfIsNull(this.orderBy),
        recordPerPage: this.hasexport ? -1 : this.appConstant.recordsPerPage,
      };
      return data;
    }
  }

  getReportExporttoExcel() {
    this.hasexport = true;
    const data = this.getfilerData();

    this.date = new Date();
    this.service.exportToExcel(data, this.SelectedReport).then((response) => {
      if (response) {
        //a.download = response.fileName;
        var a = document.createElement('a');
        a.href = URL.createObjectURL(response);

        if (this.SelectedReport == 1) {
          a.download = 'LocationVerificationSummarybyCountyReport.xlsx';
        } else if (this.SelectedReport == 2) {
          a.download = 'InventoryVerificationSummarybyCountyReport.xlsx';
        } else if (this.SelectedReport == 3) {
          a.download = 'CountyGeophysicalLogReport.xlsx';
        } else if (this.SelectedReport == 4) {
          a.download = 'CountyBoreholeReport.xlsx';
        } else if (this.SelectedReport == 5) {
          a.download = 'BoreholeSummaryReport.xlsx';
        } else if (this.SelectedReport == 6) {
          a.download = 'BoreholeProcessingReport.xlsx';
        } else if (this.SelectedReport == 7) {
          a.download = 'BoreholeConflictReport.xlsx';
        } else if (this.SelectedReport == 8) {
          a.download = 'MSeriesSampleSummaryReport.xlsx';
        } else if (this.SelectedReport == 9) {
          a.download = 'LocationVerificationSummarybyCountyReport.xlsx';
        } else if (this.SelectedReport == 10) {
          a.download = 'DocumentprocessingReport.xlsx';
        } else if (this.SelectedReport == 11) {
          a.download = 'BoreholeDescriptionReport.xlsx';
        } else if (this.SelectedReport == 12) {
          a.download = 'AccessionReport.xlsx';
        } else if (this.SelectedReport == 13) {
          a.download = 'LithologicEntryReport.xlsx';
        } else if (this.SelectedReport == 15) {
          a.download = 'InventoryBoxReport.xlsx';
        } else if (this.SelectedReport == 16) {
          a.download = 'InventoryFootageReport.xlsx';
        }
        document.body.appendChild(a);
        a.click();
      }
    });
  }

  ReportChanges(value): void {
    this.requiredDateRange = false;
    this.newRequiredDateRange = false;
    this.rangeValidate = false;
    this.CountyValidate = false;
    this.showAccession = false;
    this.showAccessionNoM = false;
    this.showAccessionM = false;
    this.selectedAccession = '-1';
    this.startDate = '';
    this.endDate = '';
    this.startDateModel = '';
    this.endDateModel = '';
    this.currentMonth = false;
    this.previousMonth = false;
    this.iReportDetailsModel.CountyMulti = [];
    this.comparisonDropdown = false;
    this.iReportDetailsModel.ReportForRadio = '2';
    /*Note :
     *
     * value For then Sigle Selected County

    */
    if (value) {
      if (value == 1 || value == 12) {
        this.showcounty = true;
        this.showAccessionM = true;
        this.showcountysingle = false;
        this.IsBoreHoleConflictReport = false;
      } else if (value == 3 || value == 2) {
        this.showcounty = true;
        this.showcountysingle = false;
        this.IsBoreHoleConflictReport = false;
      } else if (value == 7) {
        this.showcounty = true;
        this.IsBoreHoleConflictReport = false;
        this.showcountysingle = false;
      } else if (value == 4) {
        this.showcounty = false;
        this.showcountysingle = true;
        this.IsBoreHoleConflictReport = false;
      } else if (value == 13) {
        this.showcounty = true;
        this.showAccession = true;
        this.showAccessionNoM = true;
        this.showcountysingle = false;
        this.IsBoreHoleConflictReport = false;
      } else if (value == 14) {
        this.comparisonDropdown = true;
        this.showcounty = false;
        this.showcountysingle = false;
        this.IsBoreHoleConflictReport = false;
        this.iReportDetailsModel.ReportForRadio = '3';
      } else if (value == 15) {
        this.showcounty = true;
        this.showcountysingle = false;
        this.IsBoreHoleConflictReport = false;
      } else if (value == 16) {
        this.showcounty = true;
        this.showcountysingle = false;
        this.IsBoreHoleConflictReport = false;
      } else {
        this.showcounty = false;
        this.showcountysingle = false;
        this.IsBoreHoleConflictReport = false;
      }
      if (value != -1 && value != 14) this.showAccession = true;
    }
  }

  getCountyDetails() {
    this.service.getCounty().then((response) => {
      if (response) {
        this.CountyList = response;
      }
    });
  }
  onItemSelect(item: any) {}
  onSelectAll(items: any) {}
  validateDateRange(from, to): boolean {
    this.rangeValidate = false;
    if (from.formatted && to.formatted) {
      if (
        moment(from.formatted, 'MM/DD/YYYY').valueOf() >
        moment(to.formatted, 'MM/DD/YYYY').valueOf()
      ) {
        this.rangeValidate = true;
        return false;
      }
    } else if (from && to) {
      if (
        moment(from, 'MM/DD/YYYY').valueOf() >
        moment(to, 'MM/DD/YYYY').valueOf()
      ) {
        this.rangeValidate = true;
        return false;
      }
    }
    return true;
  }
}
