import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { boreholeAccessonService } from '@components/BoreholeAccession/borehole-accession.service';
import { PageChangedEvent } from 'ngx-bootstrap/pagination';
import { Constants } from '@constant/app.constants';
import { Util } from '@util/app.util';
import { BoreholeInformationService } from '../../BoreholeInformation/borehole-information.service';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute, Router } from '@angular/router';
@Component({
    selector: 'app-GeoPhysical-Log-Index',
    templateUrl: './GeoPhysical-Log-Index.component.html',
    styleUrls: [],
    standalone: false
})
export class GeoPhysicalIndexLogComponent implements OnInit {
  geophysicalloglist: any;
  wellName;
  appConstant = new Constants();
  selectedSortLevel1 = 0;
  selectedSortLevel2 = 0;
  pageNumber = Constants.initialPageNumber;
  orderByItem = 'wellDesignation';
  orderBy = '';

  totalItems;
  selectedCounty = '';
  gpId;
  gpIdText;
  hasexport: boolean = false;
  hasApplyFilter: boolean = false;
  sortList: any[];
  selectSortList1: any[];
  selectSortList2: any[];
  currentPage: any;
  downloadURL: string;
  filName: string;
  date: Date;
  countyOptions;
  record;
  recordIndex;
  reassign = {
    gplNumber: 0,
    userName: '',
    verifiedBhIndexKey: 0,
    verifiedBhQueueKey: 0,
  };
  wellDesignation: any = 'W';
  reassignmentDesignation: any;
  reassignmentModalSubmit: boolean;
  @ViewChild('CancelReassignmentModal', { static: false }) CancelReassignmentModal: ElementRef;

  constructor(
    public service: boreholeAccessonService,
    public bhInfoService: BoreholeInformationService,
    public toastrService: ToastrService,
    public router: Router
  ) {}

  ngOnInit() {
    this.getgophysicallogIndex();
    this.getCountyDropdown();
  }

  getCountyDropdown() {
    this.service.getCounty().then((res) => {
      this.countyOptions = res;
    });
  }

  getgophysicallogIndex() {
    const data = this.getfilerData();
    this.service.GeoPhysicalLogIndex(data).then((response) => {
      if (response) {
        this.geophysicalloglist = response;
        this.totalItems = response.totalItems;
      }
    });
  }

  changeMissingIndicator() {
    this.record = JSON.parse(localStorage.getItem('MissingSetObj'));
    this.recordIndex = localStorage.getItem('MissingSetObjIndex');
    this.bhInfoService
      .updateMissingInd({
        geophysicalLogIndexe: {
          geophysicalLogIndexKey: this.record.geophysicalLogIndexeKey,
          missingSetInd: this.record.missing == 'N' ? 'Y' : 'N',
        },
      })
      .then((response) => {
        if (response && response.Status && response.Status == 'Success') {
          this.toastrService.success('Record Updated');
          this.geophysicalloglist.contents[this.recordIndex].missing =
            this.geophysicalloglist.contents[this.recordIndex].missing == 'N'
              ? 'Y'
              : 'N';
        } else {
          this.toastrService.error('Error Updating Record');
        }
      });
  }

  getfilerData() {
    if (this.hasApplyFilter) {
      this.pageNumber = Constants.initialPageNumber;
      this.currentPage = Constants.initialPageNumber;
    }
    const data = {
      gpId: this.gpIdText || '',
      county: Util.getMinusOneIfIsZero(this.selectedCounty),
      pageNumber: this.hasexport ? -1 : this.pageNumber,
      orderByItem: Util.getBlankIfIsNull(this.orderByItem),
      orderBy: Util.getBlankIfIsNull(this.orderBy),
      recordPerPage: this.hasexport ? -1 : this.appConstant.recordsPerPage,
    };
    return data;
  }

  getPDF() {
    this.hasexport = true;
    this.date = new Date();
    const data = this.getfilerData();
    this.service.exportTopdfGPLIndex(data).then((response) => {
      if (response) {
        let url = Util.getExportFileURLWithIESupport(
          response,
          'application/octet-stream'
        );
        if (url) {
          Util.downloadExportToPdf('GeoPhysicalLogIndex', url);
        }
      }
    });
  }

  getExcel() {
    this.hasexport = true;
    const data = this.getfilerData();
    this.service.exporttoExcelGPLIndex(data).then((response) => {
      if (response) {
        let url = Util.getExportFileURLWithIESupport(
          response,
          'application/octet-stream'
        );
        if (url) {
          Util.downloadExportToExcel('GeoPhysicalLogIndex', url);
          //this.downloadURL = url;
          //this.filName = 'GeoPhysicalLogIndex';
          //Util.downloadExportToExcel('GeoPhysicalLogIndex', url);
        }
      }
    });
  }

  editGeophysicalLog(objgeophysicalloglist) {
    const {
      area,
      associatedKey,
      geophysicalLogIndexeKey,
      gpId,
      wellDesignation,
    } = objgeophysicalloglist;
    if (area === 'VBI') {
      this.router.navigate([
        'GeoPhysicalProcessingLogSummary',
        wellDesignation,
        associatedKey,
        geophysicalLogIndexeKey,
        gpId,
      ]);
    } else if (area === 'VBQ') {
      this.router.navigate([
        'GeoPhysicalProcessingLogSummary',
        wellDesignation,
        associatedKey,
        geophysicalLogIndexeKey,
        gpId,
      ]);
    } else if (area === 'SBQ') {
      this.router.navigate([
        'TemporaryBoreholeInforamation/documentProcessing',
        associatedKey,
      ]);
    }
    // routerLink="/GeoPhysicalProcessingLogSummary/{{
    //   objgeophysicalloglist.wellDesignation
    // }}/{{
    //   objgeophysicalloglist.geophysicalLogIndexeKey
    // }}/{{ objgeophysicalloglist.gpId }}"
  }

  onKeydown(event, val) {
    this.searchSampleProcessinglog(val);
  }
  clearFilter() {
    this.hasexport = false;
    this.gpIdText = '';
    this.selectedSortLevel1 = 0;
    this.selectedSortLevel2 = 0;
    this.selectedCounty = '';
    this.getgophysicallogIndex();
  }

  pageChanged(event: any) {
    this.pageNumber = event.page;
    this.hasApplyFilter = false;
    this.getgophysicallogIndex();
  }

  searchSampleProcessinglog(value: string) {
    this.hasexport = false;
    this.gpId = value;
    this.hasApplyFilter = true;
    this.getgophysicallogIndex();
  }

  applyFilter() {
    this.hasApplyFilter = true;
    this.getgophysicallogIndex();
  }

  missingSetVerify(obj, i) {
    localStorage.setItem('MissingSetObj', JSON.stringify(obj));
    localStorage.setItem('MissingSetObjIndex', i);
  }

  setResignNumber(gpId) {
    this.reassign.gplNumber = gpId;
  }

  reassignNumber() {
    this.reassignmentModalSubmit = true;
    this.reassign.userName = localStorage.getItem('userID');
    if (
      this.reassignmentDesignation == null ||
      this.reassignmentDesignation == ''
    ) {
      return;
    }
    if (this.wellDesignation === 'W') {
      this.service
        .getInventoryWellInformation(
          this.wellDesignation + '-' + this.reassignmentDesignation
        )
        .then((res) => {
          if (res) {
            this.reassign.verifiedBhIndexKey = res.verifiedBhIndexKey;
            this.reassign.verifiedBhQueueKey = 0;
            this.service
              .reassignGeoPhysicalLogDocumentDetails(this.reassign)
              .then(
                (response) => {
                  if (response) {
                    this.toastrService.success(
                      this.appConstant.DataSaveSucessMsg
                    );
                    this.reassignmentModalSubmit = false;
                    this.CancelReassignmentModal.nativeElement.click();
                    this.reassignmentDesignation = '';
                    this.wellDesignation = 'W';
                    this.getgophysicallogIndex();
                  }
                },
                (error) => {
                  this.toastrService.error(this.appConstant.DataSaveFailureMsg);
                }
              );
          } else {
            this.toastrService.error('Well No Invalid');
          }
        });
    } else if (this.wellDesignation === 'wgi') {
      this.service
        .getAdditionalWellInformation(
          this.wellDesignation + '-' + this.reassignmentDesignation
        )
        .then((res) => {
          if (res) {
            this.reassign.verifiedBhIndexKey = 0;
            this.reassign.verifiedBhQueueKey = res.verifiedBhQueueKey;
            this.service
              .reassignGeoPhysicalLogDocumentDetails(this.reassign)
              .then(
                (response) => {
                  if (response) {
                    this.toastrService.success(
                      this.appConstant.DataSaveSucessMsg
                    );
                    this.reassignmentModalSubmit = false;
                    this.CancelReassignmentModal.nativeElement.click();
                    this.reassignmentDesignation = '';
                    this.wellDesignation = 'W';
                    this.getgophysicallogIndex();
                  }
                },
                (error) => {
                  this.toastrService.error(this.appConstant.DataSaveFailureMsg);
                }
              );
          } else {
            this.toastrService.error('Well No Invalid');
          }
        });
    } else {
      return;
    }
  }
}
