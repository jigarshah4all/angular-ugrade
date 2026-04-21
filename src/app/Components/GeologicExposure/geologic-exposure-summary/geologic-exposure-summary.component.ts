import { Component, OnInit, OnChanges } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Constants } from '@constant/app.constants';
import { Util } from '@util/app.util';
import { GeologicExposureService } from '@components/GeologicExposure/geologic-exposure.service';
import { UserRoleEnum } from '@constant/userRoleEnum';
import { HomeService } from '../../home/home.service';

@Component({
    selector: 'app-geologic-exposure-summary',
    templateUrl: './geologic-exposure-summary.component.html',
    styles: [],
    standalone: false
})
export class GeologicExposureSummaryComponent implements OnInit, OnChanges {
  public appliedFilter = null;
  geologicExposureId: number;
  GeologicExposureSummaryInformation: any;
  verifiedGeDescripKey = 0;
  verifiedGePickKey = 0;
  public page = Constants.initialPageNumber;
  public orderByItem = 'mSeriesName';
  public orderBy = Constants.orderByAsc;
  public totalItems = 0;
  public mSeriesSampleList = [];
  public appConstant = new Constants();
  UserRoleEnum = UserRoleEnum;
  public exposureNumber;
  public geologicExposIndexKey;
  role = localStorage.getItem('role');

  constructor(
    public activatedRoute: ActivatedRoute,
    public router: Router,
    public service: GeologicExposureService,
    public location: Location,
    public homeService: HomeService
  ) {}

  ngOnInit() {
    this.activatedRoute.params.subscribe((params) => {
      if (params.id) {
        this.geologicExposureId = params.id;
        this.exposureNumber = params.id;
        if (this.homeService.exposureID)
          this.exposureNumber = this.homeService.exposureID;

        this.getGsummaryInfo();
      }
    });
  }

  ngOnChanges(newData: any) {
    if (
      JSON.stringify(newData.appliedFilter.previousValue) !==
      JSON.stringify(newData.appliedFilter.currentValue)
    ) {
      this.appliedFilter = newData.appliedFilter.currentValue;
      this.fetchMSeriesSampleByGeologicExpos();
    }
  }

  getReport() {
    let data = {
      expoCode: ('' + this.geologicExposureId).replace('ES-', ''),
    };
    this.service.getExposurePdf(data).then((response) => {
      if (response) {
        let url = Util.getExportFileURLWithIESupport(
          response,
          'application/octet-stream'
        );
        if (url) {
          Util.downloadExportToPdf('ExposuresLog', url);
        }
      }
    });
  }

  getGsummaryInfo() {
    if (!this.exposureNumber) {
      return;
    }
    const data = this.getfilerforData();

    let data2 = {
      //exposureNbr: data.geologicExposureId,
      exposureNbr: this.exposureNumber,
    };
    this.service.getGeologicExposureSummary2(data2).then((response) => {
      if (response) {
        this.geologicExposIndexKey = response.geologicExposIndexKey;
        this.GeologicExposureSummaryInformation = response;
        this.fetchMSeriesSampleByGeologicExpos();
      }
    });
  }

  initEdit() {
    this.router.navigate([
      '/GeologicExposureInformation/' + this.geologicExposIndexKey,
    ]);
  }

  getfilerforData() {
    const data = {
      geologicExposureId: Util.getBlankIfIsNull(this.geologicExposureId),
    };
    return data;
  }

  fetchMSeriesSampleByGeologicExpos() {
    this.service
      .getMSeriesSampleByGeologicExpos(
        this.geologicExposIndexKey,
        this.page,
        this.orderByItem,
        this.orderBy,
        this.appConstant.minRecordsPerPage
      )
      .then((response) => {
        this.mSeriesSampleList = response.contents;
        this.totalItems = response.totalItems;
      });
  }
}
