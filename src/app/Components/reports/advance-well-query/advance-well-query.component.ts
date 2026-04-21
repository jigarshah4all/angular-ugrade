import {
  Component,
  OnInit,
  Input,
  OnChanges,
  ViewChild,
  Output,
  ElementRef,
  EventEmitter,
} from '@angular/core';
import { Util } from '@util/app.util';
import { Router, ActivatedRoute } from '@angular/router';
import { Constants } from '@constant/app.constants';
import { ReportsService } from '@components/reports/reports.service';
// import { IMyDpOptions, IMyDateModel } from 'mydatepicker';
import { AdvancewellqueryModel } from '@components/reports/advance-well-query/advance-well-query-model';
import { PublicationsListModalComponent } from '@components/Common/publications-list-modal/publications-list-modal.component';

@Component({
    selector: 'app-advance-well-query',
    templateUrl: './advance-well-query.component.html',
    standalone: false
})
export class AdvanceWellQueryComponent implements OnInit {
  @ViewChild(PublicationsListModalComponent, { static: false })
  public publicationsModal: PublicationsListModalComponent;
  appConstant = new Constants();
  objadvancewellquery = new AdvancewellqueryModel();
  public filters = {
    County: '',
    Quadrangle: '',
    DrillFrom: '',
    DrillTo: '',
    Formation: '',
  };
  documentlist: any;
  hasexport: boolean = false;
  pageNumber = Constants.initialPageNumber;
  orderByItem = 'delivery';
  orderBy = Constants.orderByAsc;
  wellDepth = '';
  wellDepthOperator;
  wellDepthValue = '';
  options;
  wellType = '';
  wellUse = '';
  programArea = '';
  publication;
  public publicationDisplayText: string;
  project;
  projectName;
  countyOptions;
  usgs100KOptions = [];
  // drillFrom;
  // drillTo;
  drillFrom: Date | null = null;
  drillTo: Date | null = null;
  totalItems;
  currentPage: any;
  inventoryWellData: boolean = false;
  depthdata: boolean = false;
  programdata: boolean = false;
  publicationdata: boolean = false;
  purposeprojectdata: boolean = false;
  WellUseConfig = this.appConstant.WellUseConfig;
  Quad24KConfig = this.appConstant.Quad24KConfig;
  CountybyWmdconfig = this.appConstant.CountybyWmdconfig;
  today = new Date();
  rbExtendedSrch: string;
  WellTypeConfig = this.appConstant.WellTypeConfig;
  FgsProgramConfig = this.appConstant.FgsProgramConfig;
  Quad100KConfig = this.appConstant.Quad100KConfig;
  Quad100KConfigAll = this.appConstant.Quad100KConfigAll;
  publicUser: boolean = true;
  //public fromDatePickerOptions: MyDatePickerModule = this.appConstant.GobalDatePickerConfig;
  //public ToDatePickerOptions: MyDatePickerModule = this.appConstant.GobalDatePickerConfig;
  // public DatePickerOptionsStartedOn = {
  //   disableSince: {
  //     year: this.today.getFullYear(),
  //     month: this.today.getMonth() + 1,
  //     day: this.today.getDate() + 1,
  //   },
  //   disableUntil: {
  //     year: 1799,
  //     month: 12,
  //     day: 31,
  //   },
  // };
  // public DatePickerOptionsFinishedOn: IMyDpOptions = {
  //   disableSince: {
  //     year: this.today.getFullYear(),
  //     month: this.today.getMonth() + 1,
  //     day: this.today.getDate() + 1,
  //   },
  //   disableUntil: {
  //     year: 1799,
  //     month: 12,
  //     day: 31,
  //   },
  // };
  constructor(public service: ReportsService) {}

  ngOnInit() {
    this.WellTypeConfig.controlLabel = 'Well Type';
    this.WellUseConfig.controlLabel = 'Well Use';
    this.FgsProgramConfig.isRequired = false;
    this.clearfilter();
    this.getCountyDropdown('');
    if (localStorage.getItem('jwt') && localStorage.getItem('jwt') != '') {
      this.publicUser = false;
    } else {
      this.publicUser = true;
    }
  }
  toDateValidate() {
    //this.ToDatePickerOptions = {
    //  disableUntil: { year: this.drillFrom.date.year, month: this.drillFrom.date.month, day: this.drillFrom.date.day }
    //}
  }

  fetchCounty(datakey) {
    if (datakey != '' && datakey != '0') {
      this.CountybyWmdconfig.optionalParameterFlag = false;
      this.CountybyWmdconfig = Object.assign({}, this.CountybyWmdconfig, {
        optionalParameter: {
          // waterMgmtDistrictKey: datakey
          waterMgmtDistrictCode: datakey,
        },
      });
    }
  }

  getCountyDropdown(datakey) {
    this.service.getCountyByWaterManagement(datakey).then((res) => {
      this.countyOptions = res;
    });
  }
  // onStartDateChanged(event: IMyDateModel) {
  //   this.objadvancewellquery.drillFrom = event;

  //   this.DatePickerOptionsFinishedOn = {
  //     disableUntil: {
  //       year: event.date.year,
  //       month: event.date.month,
  //       day: event.date.day,
  //     },
  //   };
  // }

  // onFinishedDateChanged(event: IMyDateModel) {
  //   this.objadvancewellquery.drillTo = event;

  //   this.DatePickerOptionsStartedOn = {
  //     disableSince: {
  //       year: event.date.year,
  //       month: event.date.month,
  //       day: event.date.day,
  //     },
  //     disableUntil: {
  //       year: 1799,
  //       month: 12,
  //       day: 31,
  //     },
  //   };
  // }

  getExcel() {
    const data = this.getFillerData();
    this.service.getExcel(data).then((response) => {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(response);
      a.download = 'WellQueryForm.xlsx';
      document.body.appendChild(a);
      a.click();
    });
  }
  applyFilter(e) {
    this.filters = e;
  }
  welluse(key) {
    if (key != '' && key != '0') {
      this.WellUseConfig.optionalParameterFlag = false;
      this.WellUseConfig = Object.assign({}, this.WellUseConfig, {
        optionalParameter: {
          bhTypeKey: key,
        },
      });
    }
  }
  usgs100kQuadDropdown(event) {
    this.objadvancewellquery.usgs100KQuad = '';
    this.usgs100KOptions = [];
    this.service
      .getUsgs100kQuadDropdown(event)
      .then((response) => {
        this.usgs100KOptions = response;
      })
      .catch((e) => console.log(e));
  }
  bindwelluseDropdown() {}
  setwelltype(data) {
    this.resetChkValue();
    this.inventoryWellData = true;
    this.depthdata = false;
    this.programdata = false;
    this.publicationdata = false;
    this.purposeprojectdata = false;
    this.rbExtendedSrch = 'wellTypeAndUse';
  }
  setwelldepth(data) {
    this.resetChkValue();
    this.depthdata = true;
    this.inventoryWellData = false;
    this.programdata = false;
    this.publicationdata = false;
    this.purposeprojectdata = false;
    this.rbExtendedSrch = 'wellDepth';
  }
  setprogramarea(data) {
    if (!this.publicUser) {
      this.resetChkValue();
      this.programdata = true;
      this.depthdata = false;
      this.inventoryWellData = false;
      this.publicationdata = false;
      this.purposeprojectdata = false;
      this.rbExtendedSrch = 'programArea';
    }
  }

  setpublication(data) {
    this.resetChkValue();
    this.publicationdata = true;
    this.programdata = false;
    this.depthdata = false;
    this.inventoryWellData = false;
    this.purposeprojectdata = false;
    this.rbExtendedSrch = 'publication';
  }
  setproject(data) {
    if (!this.publicUser) {
      this.resetChkValue();
      this.purposeprojectdata = true;
      this.publicationdata = false;
      this.programdata = false;
      this.depthdata = false;
      this.inventoryWellData = false;
      this.rbExtendedSrch = 'purposeAndProject';
    }
  }
  onSelectedPublicationData(data) {
    this.publication = data
      .map((publication) => publication.internalPublicationKey)
      .join(',');
    this.publicationDisplayText = data
      .map((publication) => publication.titleText)
      .join(', ');
  }
  fetch24k(countykey) {
    if (countykey != '' && countykey != '0') {
      this.Quad24KConfig.optionalParameterFlag = false;
      this.Quad24KConfig = Object.assign({}, this.Quad24KConfig, {
        optionalParameter: {
          apiCountyKey: countykey,
        },
      });
      // this.Quad100KConfig.optionalParameterFlag = false;
      // this.Quad100KConfig.method = 'getId100KNameByApiCountKey';
      // this.Quad100KConfig = Object.assign({}, this.Quad100KConfig, {
      //   optionalParameter: {
      //     apiCountyKey: countykey,
      //   },
      // });
    }
  }
  onSelectProjectData(data) {
    //this.project = data.projectName;
    this.projectName = data.projectName;
    this.project = data.internalProjectKey;
  }

  clearfilter() {
    this.objadvancewellquery.waterManageDis = '';
    this.objadvancewellquery.county = '-1';
    this.objadvancewellquery.usgs100KQuad = '';
    this.objadvancewellquery.usgs24KQuad = '';
    // this.objadvancewellquery.drillFrom = null;
    // this.objadvancewellquery.drillTo = null;
    this.drillFrom = null;
    this.drillTo = null;
    this.objadvancewellquery.formation = '';
    this.options = undefined;
    this.resetChkValue();
  }

  resetChkValue() {
    this.inventoryWellData = false;
    this.depthdata = false;
    this.programdata = false;
    this.publicationdata = false;
    this.purposeprojectdata = false;
    this.wellType = '';
    this.wellUse = '';
    this.programArea = '';
    this.publication = '';
    this.project = '';
    this.projectName = '';
    this.wellDepthOperator = '';
    this.wellDepthValue = '';
    this.publicationDisplayText = '';
    this.documentlist = '';
    this.totalItems = '';
  }

  viewResult() {
    this.pageNumber = 1;
    //if () {

    //}
    this.getResult();
  }

  getResult() {
    /*if (this.rbExtendedSrch) {
      this.options = this.rbExtendedSrch;
    }*/
    const data = this.getFillerData();
    //if (this.objadvancewellquery.waterManageDis != "" && this.objadvancewellquery.county != "" && this.objadvancewellquery.usgs24KQuad != "") {

    this.service.getAdvanceWellQuery(data).then((response) => {
      if (response) {
        this.documentlist = response;
        this.totalItems = response.totalItems;
      }
    });
  }
  getFillerData() {
    const data = {
      primaryFields: {
        waterManageDis: Util.getBlankIfIsNull(
          this.objadvancewellquery.waterManageDis
        ),
        county: Util.getMinusOneIfIsZero(this.objadvancewellquery.county),
        usgs24KQuad: Util.getBlankIfIsNull(
          this.objadvancewellquery.usgs24KQuad
        ),
        //"usgs24KQuad": "1",
        usgs100KQuad: Util.getBlankIfIsNull(
          this.objadvancewellquery.usgs100KQuad
        ),
        // drillFrom: this.objadvancewellquery.drillFrom
        //   ? Util.DateFormatFromUI(this.objadvancewellquery.drillFrom)
        //   : Util.getBlankIfIsNull(this.objadvancewellquery.drillFrom),
        // drillTo: this.objadvancewellquery.drillTo
        //   ? Util.DateFormatFromUI(this.objadvancewellquery.drillTo)
        //   : Util.getBlankIfIsNull(this.objadvancewellquery.drillTo),
        drillFrom: this.drillFrom
          ? this.formatDate(this.drillFrom)
          : '',

        drillTo: this.drillTo
          ? this.formatDate(this.drillTo)
          : '',
        formation: Util.getMinusOneIfIsZero(
          Util.getBlankIfIsZero(this.objadvancewellquery.formation)
        ),
        pageNumber: this.pageNumber,
        orderBy: 'ASC',
        orderByItem: 'wellNumber',
        recordPerPage: this.appConstant.recordsPerPage,
      },
      extendsFields: {
        wellType: Util.getMinusOneIfIsZero(this.wellType),
        wellUse: Util.getMinusOneIfIsZero(this.wellUse),
        wellDepth: Util.getBlankIfIsNull(this.wellDepthValue),
        programArea: Util.getMinusOneIfIsZero(this.programArea),
        publication: Util.getBlankIfIsNull(this.publication),
        purposeProject: Util.getBlankIfIsNull(this.project),
        radioButtonType: Util.getBlankIfIsNull(this.options),
        wellDepthOperator: Util.getMinusOneIfIsZero(this.wellDepthOperator),
      },
    };
    return data;
  }

  formatDate(date: Date): string {
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${month}/${day}/${year}`;
  }
  getFile(verifiedBhIndexKey, fileType) {
    const data = {
      verifiedBhIndexKey: verifiedBhIndexKey,
      pageNumber: this.hasexport ? -1 : this.pageNumber,
      orderByItem: Util.getBlankIfIsNull(this.orderByItem),
      orderBy: Util.getBlankIfIsNull(this.orderBy),
      recordPerPage: this.hasexport ? -1 : this.appConstant.recordsPerPage,
    };
    this.service.getFileForAdvanceWellQuery(data, fileType).then((response) => {
      if (response) {
        const url = Util.getExportFileURLWithIESupport(
          response,
          'application/octet-stream'
        );
        if (url) {
          if (fileType == 'PDF') {
            Util.downloadExportToPdf('BoreholeSummaryReport', url);
          } else if (fileType == 'EXCEL') {
            Util.downloadExportToExcel('BoreholeSummaryReport', url);
          }
        }
      }
    });
  }

  pageChanged(event: any) {
    this.pageNumber = event.page;
    this.getResult();
  }
}
