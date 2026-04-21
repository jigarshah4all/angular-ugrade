import { Component, OnInit, ElementRef, ViewChild, Input } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { BoreholeInformationService } from '@components/BoreholeInformation/borehole-information.service';
import { Constants } from '@constant/app.constants';
import { UserRoleEnum } from '@constant/userRoleEnum';
import { Util } from '@util/app.util';
import { ApiFetchService } from '@app/Modules/api-fetch.service';
import { ToastrService } from 'ngx-toastr';
import{ NgxSpinnerService } from 'ngx-spinner';
import { HttpClient, HttpHeaders, HttpResponse, HttpParams } from '@angular/common/http';

@Component({
    selector: 'app-borehole-summary',
    templateUrl: './borehole-summary.component.html',
    styles: [],
    standalone: false
})
export class BoreholeSummaryComponent implements OnInit {
  UserRoleEnum = UserRoleEnum;
  public boreholeSummary;
  public screenName;
  public legalDescription = '';
  public conflictsStatus = false;
  public conflictsPageNumber = Constants.initialPageNumber;
  public conflictsOrderByItem = 'date';
  public conflictsOrderBy = Constants.orderByAsc;
  public conflictsTotalItems = 0;

  public initialSampleRecoveryStatus = false;
  public initialSamplePageNumber = Constants.initialPageNumber;
  public initialSampleOrderByItem = 'depth';
  public initialSampleOrderBy = Constants.orderByAsc;
  public initialSampleTotalItems = 0;

  public secondarySampleRecoveryStatus = false;
  public secondarySamplePageNumber = Constants.initialPageNumber;
  public secondarySampleOrderByItem = 'depth';
  public secondarySampleOrderBy = Constants.orderByAsc;
  public secondarySampleTotalItems = 0;

  public geophysicalLogsStatus = false;
  public geophysicalLogsPageNumber = Constants.initialPageNumber;
  public geophysicalLogsOrderByItem = 'gplNumber';
  public geophysicalLogsOrderBy = Constants.orderByAsc;
  public geophysicalLogsTotalItems = 0;

  public lithologicDescriptionStatus = false;
  public lithologicDescriptionPageNumber = Constants.initialPageNumber;
  public lithologicDescriptionOrderByItem = 'year';
  public lithologicDescriptionOrderBy = Constants.orderByAsc;
  public lithologicDescriptionTotalItems = 0;
  public WellInfo: any;
  public wellTypeId = 0;
  public boreholeNbr;
  public appConstant = new Constants();
  deletebhDirectoryKey: number = 0;
  @ViewChild('downloadModal', { static: false }) downloadModal: ElementRef;
  @Input() visible: boolean;
  show = false;
  display = 'none';
  //downloadKey: number;
  loggedInStatus = localStorage.getItem('userID') != null;
  public networkFilePath: any;
  public webPathFilePath: any;

  role = localStorage.getItem('role');
  canEdit =
    this.role &&
    ['Business Administrator', 'Business User'].indexOf(
      this.role
    ) < 0;

  constructor(
    public location: Location,
    public activatedRoute: ActivatedRoute,
    public service: BoreholeInformationService,
    public toastrService: ToastrService,
    public http: HttpClient,
    public apiService: ApiFetchService,
    public spinnerService: NgxSpinnerService
  ) {}

  ngOnInit() {
    this.activatedRoute.params.subscribe((param) => {
      this.wellTypeId = param.id;
      this.screenName = param.name;
    });
    this.visible = false;
    this.fetchBoreholeSummary();
  }

  fetchBoreholeSummary() {
    this.legalDescription = '';
    if (this.screenName == 'InventoryWell') {
      const apisToCall = [
        this.service.getBoreholeSummaryOfInventoryWell({
          verifiedBhIndexKey: this.wellTypeId,
        }),
        this.apiService.fetchData(
          'BhPublicationAssoc/getByVerBhIndexKey',
          'GET',
          { verBhIndexKey: this.wellTypeId }
        ),
      ];
      Promise.all(apisToCall)
        .then(([result1, result2]) => {
          result1.publications = result2.contents
            .map(
              (publication) =>
                `${publication.internalPublicationKey} - ${
                  publication.titleText
                }`
            )
            .join(', ');
          return result1;
        })
        .then((response) => {
          this.boreholeNbr = response.boreholeNbr;
          this.boreholeSummary = { boreholeSummary: response };
          if (response.quarterCodes) {
            var splitLegal = response.quarterCodes.split(',');
            splitLegal.map((item) => {
              if (Util.getFalseIfNot(item))
                this.legalDescription += item + '¼ ';
            });
          }
          this.fetchConflicts();
          this.fetchInitialSampleRecovery();
          this.fetchSecondarySampleRecovery();
          this.fetchGeophysicalLogs();
          this.fetchLithologicDescription();
        });
    } else if (this.screenName == 'AdditionalWell') {
      const apisToCall = [
        this.service.getBoreholeSummaryOfAdditionalWell({
          verifiedBhQueueKey: this.wellTypeId,
        }),
        this.apiService.fetchData(
          'BhPublicationAssoc/getByVerBhQueueKey',
          'GET',
          { verBhQueueKey: this.wellTypeId }
        ),
      ];
      Promise.all(apisToCall)
        .then(([result1, result2]) => {
          result1.publications = result2.contents
            .map(
              (publication) =>
                `${publication.internalPublicationKey} - ${
                  publication.titleText
                }`
            )
            .join(', ');
          return result1;
        })
        .then((response) => {
          this.boreholeNbr = response.boreholeNbr;
          this.boreholeSummary = { boreholeSummary: response };
          if (response.quarterCodes) {
            var splitLegal = response.quarterCodes.split(',');
            splitLegal.map((item) => {
              if (Util.getFalseIfNot(item))
                this.legalDescription += item + '¼ ';
            });
          }
          this.fetchConflicts();
          this.fetchInitialSampleRecovery();
          this.fetchSecondarySampleRecovery();
          this.fetchGeophysicalLogs();
          this.fetchLithologicDescription();
        });
    }
  }

  fetchConflicts() {
    let data: any = {
      // wellNumber:this.wellNumber,
    };
    if (this.screenName == 'InventoryWell') {
      data.verifiedBhIndexKey = this.wellTypeId;
      data.verifiedBhIndexKey2 = this.wellTypeId;
      data.pageNumber = this.conflictsPageNumber;
      data.orderByItem = this.conflictsOrderByItem;
      data.orderBy = this.conflictsOrderBy;
      data.recordPerPage = this.appConstant.minRecordsPerPage;
      this.service.getConflicts(data).then((response) => {
        this.boreholeSummary.conflicts = response.contents;
        this.conflictsTotalItems = response.totalItems;
      });
    } else if (this.screenName == 'AdditionalWell') {
      data.verifiedBhQueueKey = this.wellTypeId;
      data.verifiedBhQueueKey2 = this.wellTypeId;
      data.pageNumber = this.conflictsPageNumber;
      data.orderByItem = this.conflictsOrderByItem;
      data.orderBy = this.conflictsOrderBy;
      data.recordPerPage = this.appConstant.minRecordsPerPage;
      this.service.getConflictsAdditionals(data).then((response) => {
        this.boreholeSummary.conflicts = response.contents;
        this.conflictsTotalItems = response.totalItems;
      });
    }
  }

  fetchInitialSampleRecovery() {
    let data: any = {};
    if (this.screenName == 'InventoryWell') {
      data.verifiedBhIndexKey = this.wellTypeId;
      data.pageNumber = this.initialSamplePageNumber;
      data.orderByItem = this.initialSampleOrderByItem;
      data.orderBy = this.initialSampleOrderBy;
      data.recordPerPage = this.appConstant.minRecordsPerPage;
      this.service.getInitialSampleRecovery(data).then((response) => {
        this.boreholeSummary.initialSampleRecovery = response.contents;
        this.initialSampleTotalItems = response.totalItems;
      });
    } else if (this.screenName == 'AdditionalWell') {
      // data.verifiedBhQueueKey = this.wellTypeId;
      // data.pageNumber = this.initialSamplePageNumber;
      // data.orderByItem = this.initialSampleOrderByItem;
      // data.orderBy = this.initialSampleOrderBy;
      // data.recordPerPage = this.appConstant.minRecordsPerPage;
      // this.service
      //   .getInitialSampleRecoveryAdditionals(data)
      //   .then((response) => {
      //     this.boreholeSummary.initialSampleRecovery = response.contents;
      //     this.initialSampleTotalItems = response.totalItems;
      //   });
    }
  }

  fetchSecondarySampleRecovery() {
    let data: any = {
      // wellNumber: this.wellNumber,
    };
    if (this.screenName == 'InventoryWell') {
      data.verifiedBhIndexKey = this.wellTypeId;
      data.pageNumber = this.secondarySamplePageNumber;
      data.orderByItem = this.secondarySampleOrderByItem;
      data.orderBy = this.secondarySampleOrderBy;
      data.recordPerPage = this.appConstant.minRecordsPerPage;
      this.service.getSecondarySampleRecovery(data).then((response) => {
        this.boreholeSummary.secondarySampleRecovery = response.contents;
        this.secondarySampleTotalItems = response.totalItems;
      });
    } else if (this.screenName == 'AdditionalWell') {
      // data.verifiedBhQueueKey = this.wellTypeId;
      // data.pageNumber = this.secondarySamplePageNumber;
      // data.orderByItem = this.secondarySampleOrderByItem;
      // data.orderBy = this.secondarySampleOrderBy;
      // data.recordPerPage = this.appConstant.minRecordsPerPage;
      // this.service
      //   .getSecondarySampleRecoveryAdditionals(data)
      //   .then((response) => {
      //     this.boreholeSummary.secondarySampleRecovery = response.contents;
      //     this.secondarySampleTotalItems = response.totalItems;
      //   });
    }
  }

  fetchGeophysicalLogs() {
    let data: any = {};
    if (this.screenName == 'InventoryWell') {
      data.verifiedBhIndexKey = this.wellTypeId;
      data.pageNumber = this.geophysicalLogsPageNumber;
      data.orderByItem = this.geophysicalLogsOrderByItem;
      data.orderBy = this.geophysicalLogsOrderBy;
      data.recordPerPage = this.appConstant.minRecordsPerPage;
      this.service.getGeophysicalLogs(data).then((response) => {
        this.boreholeSummary.geophysicalLogs = response.contents;
        this.geophysicalLogsTotalItems = response.totalItems;
      });
    } else if (this.screenName == 'AdditionalWell') {
      data.verifiedBhQueueKey = this.wellTypeId;
      data.pageNumber = this.geophysicalLogsPageNumber;
      data.orderByItem = this.geophysicalLogsOrderByItem;
      data.orderBy = this.geophysicalLogsOrderBy;
      data.recordPerPage = this.appConstant.minRecordsPerPage;
      this.service.getGeophysicalLogsAdditionals(data).then((response) => {
        this.boreholeSummary.geophysicalLogs = response.contents;
        this.geophysicalLogsTotalItems = response.totalItems;
      });
    }
  }

  fetchLithologicDescription() {
    let data: any = {};
    if (this.screenName == 'InventoryWell') {
      data.verifiedBhIndexKey = this.wellTypeId;
      data.pageNumber = this.lithologicDescriptionPageNumber;
      data.orderByItem = this.lithologicDescriptionOrderByItem;
      data.orderBy = this.lithologicDescriptionOrderBy;
      data.recordPerPage = this.appConstant.minRecordsPerPage;
      this.service.getLithologicDescription(data).then((response) => {
        this.boreholeSummary.lithologicDescription = response.contents;
        this.lithologicDescriptionTotalItems = response.totalItem;
      });
    } else if (this.screenName == 'AdditionalWell') {
      data.verifiedBhQueueKey = this.wellTypeId;
      data.pageNumber = this.lithologicDescriptionPageNumber;
      data.orderByItem = this.lithologicDescriptionOrderByItem;
      data.orderBy = this.lithologicDescriptionOrderBy;
      data.recordPerPage = this.appConstant.minRecordsPerPage;
      this.service
        .getLithologicDescriptionAdditionals(data)
        .then((response) => {
          this.boreholeSummary.lithologicDescription = response.contents;
          this.lithologicDescriptionTotalItems = response.totalItem;
        });
    }
  }
  setKeyToDelete(key): void {
    this.deletebhDirectoryKey = key;
  }
  deletelithologicalentries(): void {
    const data = {
      bhDirectoryKey: this.deletebhDirectoryKey,
      modifyUserName: localStorage.getItem('userID'),
    };
    this.service.deleteLithologicalentries(data).then(
      (response) => {
        if (response && response.Status === 'Success') {
          this.fetchLithologicDescription();
          this.toastrService.success(this.appConstant.DataDeletedSucessMsg);
        } else {
          this.toastrService.error(this.appConstant.DataDeleteFailureMsg);
        }
      },
      (error) => {
        this.toastrService.error(this.appConstant.DataDeleteFailureMsg);
      }
    );
  }
  navigateToReport() {
    alert('TODO!!!!');
  }

  getLithoPDF(record) {
    if (this.screenName == 'AdditionalWell') {
      this.service
        .getLithoReportPDF(record.bhDirectoryKey, 0, this.wellTypeId)
        .then((res) => {
          if (res) {
            let url = Util.getExportFileURLWithIESupport(
              res,
              'application/octet-stream'
            );
            if (url) {
              Util.downloadExportToPdf('BoreholeDescriptionSummary', url);
            }
          }
        });
    }else{
      this.service
        .getLithoReportPDF(record.bhDirectoryKey, this.wellTypeId, 0 )
        .then((res) => {
          if (res) {
            let url = Util.getExportFileURLWithIESupport(
              res,
              'application/octet-stream'
            );
            if (url) {
              Util.downloadExportToPdf('BoreholeDescriptionSummary', url);
            }
          }
        });
    }
  }

  downloadReport(networkFilePath, webPathFilePath) {
    this.visible = true;
    this.networkFilePath = networkFilePath;
    this.webPathFilePath = webPathFilePath;
    //this.downloadKey = id;
    //this.display = 'block';
    //this.show = true;
  }

  openSummaryReport() {
    if (this.screenName == 'AdditionalWell') {
      this.service
        .exportPdfOfAdditionalWllBoreholesSummaryDetails(this.wellTypeId)
        .then((res) => {
          if (res) {
            let url = Util.getExportFileURLWithIESupport(
              res,
              'application/octet-stream'
            );
            if (url) {
              Util.downloadExportToPdf('BoreholeSummary', url);
            }
          }
        });
    } else {
      this.service
        .exportPdfOfInventoryBoreholesSummaryDetails(this.wellTypeId)
        .then((res) => {
          if (res) {
            let url = Util.getExportFileURLWithIESupport(
              res,
              'application/octet-stream'
            );
            if (url) {
              Util.downloadExportToPdf('BoreholeSummary', url);
            }
          }
        });
      // this.spinnerService.show();
      // let httpOptions = {
      //   headers: new HttpHeaders(),
      //   responseType: 'blob' as 'text',
      // };
      // this.http
      //   .get(
      //     environment.apiUrl +
      //       'exportPdfOfBoreholesSummaryDetailsByVerifiedBhIndexKey&verifiedBhIndexKey=' +
      //       this.boreholeNbr,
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
      //         a.download = 'file.pdf';
      //         document.body.appendChild(a);
      //         a.click();
      //       }
      //     },
      //     (error) => {
      //       this.toastrService.error('Data failed to upload');
      //     }
      //   );
    }
  }

  //downLoadReport() {
  //  this.service.downloadGeoPhysicalDocumentreportPDF(this.screenName, this.wellTypeId).then(response => {
  //    if (response){
  //      let fileURL = Util.getExportFileURL(response.content, 'application/pdf');
  //      window.open(fileURL);
  //    }
  //  });

  //  this.service.downloadGeoPhysicalDocumentreportExel(this.screenName, this.wellTypeId).then(response => {
  //    if (response) {
  //      let fileURL = Util.getExportFileURL(response.content, 'application/vnd.ms-excel');
  //      window.open(fileURL);
  //    }
  //  });
  //}
}
