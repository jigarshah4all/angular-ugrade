import { Component, OnInit, ViewChild, ElementRef, Input } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Constants } from '@constant/app.constants';
import { MseriesSampleInformationService } from '@components/MSeriesSampleInformation/mseries-sample-information.service';
import { Util } from '@util/app.util';
//import { debug } from 'util';

@Component({
    selector: 'app-mseries-sample-processing-summary',
    templateUrl: './mseries-sample-processing-summary.component.html',
    styles: [],
    standalone: false
})
export class MSeriesSampleProcessingSummaryComponent implements OnInit {
  verifiedMsIndexKey: number;
  public appliedFilter = null;
  MseriesSampleInformation = {};
  verifiedGeDescripKey = 0;
  verifiedGePickKey = 0;
  refetch = true;
  @ViewChild('btnSampleProcessing', { static: false }) btnSampleProcessing: ElementRef;
  role = localStorage.getItem('role');
  canAdd =
    this.role &&
    ['Business Administrator', 'Data Entry', 'Business User'].indexOf(
      this.role
    ) < 0;

  public page = Constants.initialPageNumber;
  public orderByItem = 'mSeriesName';
  public orderBy = Constants.orderByAsc;
  public totalItems = 0;
  public mSeriesSampleList = [];
  public appConstant = new Constants();

  constructor(
    public activatedRoute: ActivatedRoute,
    public router: Router,
    public service: MseriesSampleInformationService,
    public location: Location
  ) {}

  ngOnInit() {
    this.activatedRoute.params.subscribe((params) => {
      if (params.id) {
        this.verifiedMsIndexKey = params.id;
        this.service.verifiedMsIndexKey = params.id;
      }
    });

    this.getGsummaryInfo();
    this.fetchMSeriesSampleByVerifiedMsIndexKey();
  }

  getGsummaryInfo() {
    const data = this.getfilerforData();
    this.service.getMseriessamplesummary(data).then((response) => {
      if (response) {
        this.MseriesSampleInformation = response;
        this.MseriesSampleInformation['indexFossilDisplay'] = '';
        for (var i = 0; i < response.indexFossils.length; i++) {
          this.MseriesSampleInformation['indexFossilDisplay'] +=
            response.indexFossils[i].speciesText + ', ';
        }
      }
    });
  }

  getfilerforData() {
    const data = {
      verifiedMsIndexKey: Util.getBlankIfIsNull(this.verifiedMsIndexKey),
    };
    return data;
  }

  fetchMSeriesSampleByVerifiedMsIndexKey() {
    this.service
      .getMSeriesSampleByVerifiedMsIndexKey(
        this.verifiedMsIndexKey,
        this.page,
        this.appConstant.recordsPerPage
      )
      .then((response) => {
        this.mSeriesSampleList = response.contents;
        this.totalItems = response.totalItems;
        if (this.mSeriesSampleList.length > 0) {
          let delivery = this.mSeriesSampleList[0];
          this.MseriesSampleInformation['comments'] = delivery.comments;
          this.MseriesSampleInformation['county'] = delivery.county;
          //this.MseriesSampleInformation.deliveryType = delivery.deliveryType;
          this.MseriesSampleInformation['processedBy'] = delivery.processedBy;
          this.MseriesSampleInformation['processingStartingOn'] =
            delivery.processBeginDate;
          this.MseriesSampleInformation['processFinishingOn'] =
            delivery.processEndDate;
          this.MseriesSampleInformation['storageLocation'] =
            delivery.preProcessingLocationText;
          this.MseriesSampleInformation['sampleComments'] =
            delivery.sampleCommentText;
        }
      });
  }
  Update(MseriesAccessionKey) {
    this.service.msAccessionKey = MseriesAccessionKey;
    if (this.refetch) {
      this.refetch = false;
    } else {
      this.refetch = true;
    }
    //this.btnSampleProcessing.nativeElement.click();
  }

  loadInViewOrEdit(flag) {
    localStorage.setItem('loadInViewOrEditMS', flag);
  }
}
