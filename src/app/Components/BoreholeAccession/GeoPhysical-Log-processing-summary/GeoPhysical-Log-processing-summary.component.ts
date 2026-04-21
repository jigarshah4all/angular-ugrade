import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Constants } from '@constant/app.constants';
import { PageChangedEvent } from 'ngx-bootstrap/pagination';
import { boreholeAccessonService } from '@components/BoreholeAccession/borehole-accession.service';
@Component({
    selector: 'app-GeoPhysical-Log-processing-summary',
    templateUrl: './GeoPhysical-Log-processing-summary.component.html',
    styles: [],
    standalone: false
})
export class GeoPhysicalLogSummaryComponent implements OnInit {
  wellNumber: string;
  GPLProcessingLogSummary: boreholeSampleProcessingSummaryModal[];
  totalItems: number;
  wellDesignation: string;
  wellId: string;
  boreHoleInformation: boreHoleInfroamtionModal;
  pageNumber = Constants.initialPageNumber;
  appConstant = new Constants();
  public logsDetailData: any;
  docAccessionKeyData = -1;
  addoperation;
  GpId;
  enableEditModal: boolean = false;
  GeoIndexkey;
  gpLIndexkey;
  wellName;
  wellInfo;
  wellLog = {};
  currentPage = 1;
  public gplInfo: any;
  public verifiedBhIndexKey: any;
  public verifiedBhQueueKey: any;
  public refreshData: boolean = true;
  orderByItem = '';
  orderBy = 'asc';

  constructor(
    public activatedRoute: ActivatedRoute,
    public router: Router,
    public service: boreholeAccessonService,
    public location: Location
  ) {}

  ngOnInit() {
    this.activatedRoute.params.subscribe((params) => {
      if (params.wellNumber) {
        this.wellDesignation = params.wellNumber;
        this.wellNumber = this.wellDesignation;
        this.wellId = params.wellId;
        this.addoperation = params.geophysicalLogIndexeKey;
        this.gpLIndexkey = params.geophysicalLogIndexeKey;
        this.GpId = params.gplNumber;
      }
    });
    this.getGPLInformation();
  }

  Updaterow(docAccessionKey, GeoIndexkey, GpID, add) {
    this.enableEditModal = true;
    if (add == 0) {
      this.docAccessionKeyData = docAccessionKey;
      this.GpId = this.GpId;
      //this.addoperation = this.GeoIndexkey;
    } else {
      this.docAccessionKeyData = docAccessionKey;
      this.GpId = GpID;
      this.addoperation = GeoIndexkey;
    }
    if (this.refreshData) {
      this.refreshData = false;
    } else {
      this.refreshData = true;
    }
  }
  updateWellInfo(boreholeNbr) {
    if (
      this.wellNumber
        .toUpperCase()
        .includes(Constants.additinalWellNumberPrefix)
    ) {
      this.wellInfo = {
        key: this.verifiedBhQueueKey,
        screenName: 'AdditionalWell',
        boreholeNbr,
      };
    } else if (
      this.wellNumber.toUpperCase().includes(Constants.wellNumberPrefix)
    ) {
      this.wellInfo = {
        key: this.verifiedBhIndexKey,
        screenName: 'InventoryWell',
        boreholeNbr,
      };
    }
  }
  checkStatus(index?) {
    this.enableEditModal = false;
    this.logsDetailData = {
      geophysicalDocumentKey: 0,
      verifiedBhIndexKey:
        this.wellInfo.screenName == 'InventoryWell' ? this.wellInfo.key : 0,
      verifiedBhQueueKey:
        this.wellInfo.screenName == 'AdditionalWell' ? this.wellInfo.key : 0,
      stgBhQueueKey:
        this.wellInfo.screenName == 'documentProcessing'
          ? this.wellInfo.key
          : 0,
    };
    if (this.refreshData) {
      this.refreshData = false;
    } else {
      this.refreshData = true;
    }
    //this.openModal.click();
  }
  receiveMessage(event) {
    if (this.refreshData) {
      this.refreshData = false;
    } else {
      this.refreshData = true;
    }
  }
  getGPLProcessingSummary() {
    // w
    if (this.wellDesignation.includes('W-')) {
      this.service
        .getGeophysicalLogsTabs(
          'InventoryWell',
          this.verifiedBhIndexKey,
          this.currentPage,
          this.orderByItem,
          this.orderBy,
          15
        )
        .then((res) => {
          this.GPLProcessingLogSummary = res.contents;
          this.totalItems = res.totalItems;
        });
    }
    // wgi
    else if (this.wellDesignation.includes('wgi-')) {
      this.service
        .getGeophysicalLogsTabs(
          'AdditionalWell',
          this.verifiedBhQueueKey,
          this.currentPage,
          this.orderByItem,
          this.orderBy,
          15
        )
        .then((res) => {
          this.GPLProcessingLogSummary = res.contents;
          this.totalItems = res.totalItems;
        });
    }
    // stg
    else {
      this.service
        .getGeophysicalLogsTabs(
          'documentProcessing',
          this.verifiedBhQueueKey,
          this.currentPage,
          this.orderByItem,
          this.orderBy,
          15
        )
        .then((res) => {
          this.GPLProcessingLogSummary = res.contents;
          this.totalItems = res.totalItems;
        });
    }

    // if (this.service.verifiedBhIndexKey) {
    //   this.service
    //     .getGeophysicalLogSummarydetail2(
    //       this.wellDesignation,
    //       '' + this.service.verifiedBhIndexKey,
    //       this.pageNumber,
    //       this.appConstant.recordsPerPage
    //     )
    //     .then((response) => {
    //       if (response) {
    //         this.GPLProcessingLogSummary = response.contents;
    //         this.totalItems = response.totalItems;
    //         //this.GeoIndexkey = response.contents[0].geophysicalLogIndexKey;
    //       }
    //     });
    // } else {
    //   this.service
    //     .getGeophysicalLogSummarydetail(
    //       this.wellDesignation,
    //       this.gpLIndexkey,
    //       this.pageNumber,
    //       this.appConstant.recordsPerPage
    //     )
    //     .then((response) => {
    //       if (response) {
    //         this.GPLProcessingLogSummary = response.contents;
    //         this.totalItems = response.totalItems;
    //         //this.GeoIndexkey = response.contents[0].geophysicalLogIndexKey;
    //       }
    //     });
    // }
  }

  navigateTemporaryBhInfo() {
    if (
      this.wellDesignation.toUpperCase().includes(Constants.wellNumberPrefix)
    ) {
      const well = this.wellDesignation
        .toUpperCase()
        .replace(Constants.wellNumberPrefix, '');
      this.router.navigate([
        'BoreholeInformation',
        'InventoryWell',
        this.verifiedBhIndexKey,
      ]);
    } else {
      const additionalwell = this.wellDesignation
        .toUpperCase()
        .replace(Constants.additinalWellNumberPrefix, '');
      this.router.navigate([
        'BoreholeInformation',
        'AdditionalWell',
        this.verifiedBhQueueKey,
      ]);
    }
  }

  getGPLInformation() {
    this.service
      .getGplSummaryInfromationNew(this.wellDesignation, this.wellId)
      .then((response) => {
        if (response) {
          this.boreHoleInformation = response;
          this.wellName = this.boreHoleInformation.wellName;
          this.wellLog = {
            apiCountyKey: response.apiCountyKey,
            apiStateKey: response.apiStateKey,
            countryKey: response.countryKey,
          };
          this.gplInfo = {
            altWelltext: '',
            stgBhQueueKey: response.stgBhQueueKey ? response.stgBhQueueKey : 0,
            verifiedBhIndexKey: response.verifiedBhIndexKey
              ? response.verifiedBhIndexKey
              : 0,
            verifiedBhQueueKey: response.verifiedBhQueueKey
              ? response.verifiedBhQueueKey
              : 0,
            wellNo: response.boreholeNbr,
          };
          this.verifiedBhIndexKey = response.verifiedBhIndexKey;
          this.verifiedBhQueueKey = response.verifiedBhQueueKey;
          this.updateWellInfo(response.boreholeNbr);
          this.getGPLProcessingSummary();
        }
      });
  }

  pageChanged(event: any) {
    this.activatedRoute.params.subscribe((params) => {
      if (params.wellNumber) {
        this.wellDesignation = params.wellNumber;
        this.wellNumber = this.wellDesignation
          .toUpperCase()
          .replace(Constants.wellNumberPrefix, '');
        this.addoperation = params.geophysicalLogIndexeKey;
        this.gpLIndexkey = params.geophysicalLogIndexeKey;
        this.GpId = params.gplNumber;
      }
    });
    this.pageNumber = event.page;
    this.currentPage = event.page;
    this.getGPLProcessingSummary();
  }
  displayCounter(count) {
    this.activatedRoute.params.subscribe((params) => {
      if (params.wellNumber) {
        this.wellDesignation = params.wellNumber;
        this.wellNumber = this.wellDesignation
          .toUpperCase()
          .replace(Constants.wellNumberPrefix, '');
        this.addoperation = params.geophysicalLogIndexeKey;
        this.gpLIndexkey = params.geophysicalLogIndexeKey;
        this.GpId = params.gplNumber;
      }
    });
    this.getGPLProcessingSummary();
  }
}
