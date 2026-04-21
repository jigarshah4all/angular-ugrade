import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Constants } from '@constant/app.constants';
import { boreholeAccessonService } from '@components/BoreholeAccession/borehole-accession.service';
import { Util } from '@util/app.util';
import { ToastrService } from 'ngx-toastr';
import { ApiFetchService } from '@app/Modules/api-fetch.service';
import{ NgxSpinnerService } from 'ngx-spinner';
@Component({
    selector: 'app-borehole-sample-processing-summary',
    templateUrl: './borehole-sample-processing-summary.component.html',
    styles: [],
    standalone: false
})
export class BoreholeSampleProcessingSummaryComponent implements OnInit {
  wellNumber: string;
  boreholeNumber: number;
  boreHoleSampleProcessingSummary: boreholeSampleProcessingSummaryModal[];
  totalItems: number = 0;
  wellDesignation: string = '0';
  stgOrVerifiedApi: string;
  bhIndexKeyApi: string;
  boreHoleInformation;
  legalDescription = '';
  pageNumber = Constants.initialPageNumber;
  appConstant = new Constants();
  bhAccessionKey: number;
  deleteSample = true;
  @ViewChild('btnSampleProcessing', { static: false }) btnSampleProcessing: ElementRef;

  public cancelDeleteRow: any;

  associatedWgiList;
  docAccessionKeyData;
  documentRefresh = true;
  additionalwell;
  addtionalWellNumber;
  wellName;
  displayCounter;
  bhIndexKey;
  role = localStorage.getItem('role');
  canAdd =
    this.role &&
    ['Business Administrator', 'Data Entry', 'Business User'].indexOf(
      this.role
    ) < 0;

  constructor(
    public activatedRoute: ActivatedRoute,
    public service: boreholeAccessonService,
    public location: Location,
    public router: Router,
    public route: ActivatedRoute,
    public toastrService: ToastrService,
    public apiService: ApiFetchService,
    private spinnerService: NgxSpinnerService
  ) {}

  ngOnInit() {
    this.additionalwell = 'well';
    this.activatedRoute.params.subscribe((params) => {
      if (params.stgOrVerified && params.bhIndexKey) {
        if (params.stgOrVerified == 'wellNo') {
          this.stgOrVerifiedApi = params.stgOrVerified;
          this.wellNumber = params.bhIndexKey;
          this.getBhInformationByWellNo();
          this.getBhSampleProcessingSummaryByWellNo();
        } else {
          this.stgOrVerifiedApi = params.stgOrVerified;
          this.bhIndexKeyApi = params.bhIndexKey;
          this.getBhSampleProcessingSummaryByIndex();
          this.getBhInformationByIndex();
          if (this.stgOrVerifiedApi != 'verifiedBh') {
            this.wellNumber = 'Not Assigned';
          } else {
            this.wellNumber = params.bhIndexKey;
          }
        }
      }
      this.bhIndexKey = params.bhIndexKey;
      this.service
        .getLinkedWgis(params.bhIndexKey, 1, 'asc', '')
        .then((res) => {
          this.associatedWgiList = res['contents'];
        });
    });
  }
  deletedocAccessionKey(docAccessionKey) {
    this.service.docAccessionKey = docAccessionKey;
    this.deleteSample = false;
    this.refreshAssociatedGrid();
  }
  refreshAssociatedGrid() {
    this.service.getLinkedWgis(this.bhIndexKey, 1, 'asc', '').then((res) => {
      this.associatedWgiList = res['contents'];
    });
    // this.route.params.subscribe((params) => {
    //   if (params.wellNumber) {
    //     this.wellDesignation = params.wellNumber;
    //     this.wellNumber = params.wellNumber;
    //     this.wNumber = this.wellNumber
    //       .toUpperCase()
    //       .replace(Constants.wellNumberPrefix, '');
    //   }
    // });
    // if (this.wellNumber.toUpperCase().includes(Constants.wellNumberPrefix)) {
    //   this.checkwellnumber = 'well';
    //   this.wellNumber = this.wellNumber.substring(2, this.wellNumber.length);
    //   this.wellNum = this.wellNumber;
    //   this.getdocumentProcessingSummaryLogWellNumber();
    //   this.getdocumentInformationLogWellNumber();
    // } else if (
    //   this.wellNumber
    //     .toUpperCase()
    //     .includes(Constants.additinalWellNumberPrefix)
    // ) {
    //   this.wellNumber = this.wellNumber.substring(4, this.wellNumber.length);
    //   this.checkwellnumber = 'additionalwell';
    //   this.addtionalWellNumber = this.wellNumber;
    //   this.getdocumentProcessingSummaryLogAdditionalWellNumber();
    //   this.getdocumentInformationLogAdditionalWellNumber();
    // }
  }

  getBhInformationByWellNo() {
    this.service
      .getBoreInfromation(this.wellNumber, 'sampleProcessing')
      .then((response) => {
        if (response) {
          this.boreHoleInformation = response;
          if (response.quarterCodes) {
            var splitLegal = response.quarterCodes.split(',');
            splitLegal.map((item) => {
              if (Util.getFalseIfNot(item))
                this.legalDescription += item + '¼ ';
            });
          }
          this.service.verifiedBhIndexKey = this.boreHoleInformation.verifiedBhIndexKey;
          this.service.wellName = this.boreHoleInformation.wellName;
          this.boreholeNumber = this.boreHoleInformation.boreholeNbr;
          this.service.keyRedirection = response.verifiedBhIndexKey;
        }
      });
  }
  updaterow(docAccessionKey) {
    this.service.docAccessionKey = docAccessionKey;
    this.docAccessionKeyData = docAccessionKey;
    if (this.documentRefresh) {
      this.documentRefresh = false;
    } else {
      this.documentRefresh = true;
    }
  }
  getBhInformationByIndex() {
    //if (this.wellDesignation != "0") {
    //  this.service.getBoreInfromation(this.wellDesignation).then(response => {
    //    if (response) {
    //      this.boreHoleInformation = response;
    //      this.service.verifiedBhIndexKey = this.boreHoleInformation.verifiedBhIndexKey;
    //      this.service.wellName = this.boreHoleInformation.wellName;
    //      if (this.wellDesignation.toUpperCase().includes(Constants.wellNumberPrefix)) {
    //        this.service.keyRedirection = response.verifiedBhIndexKey;
    //      } else {
    //        this.service.keyRedirection = response.verifiedBhQueueKey;
    //      }
    //    }
    //  });
    //}

    const apisToCall = [
      this.service.getBhInfromationByStgOrVerfiedIndexKey(
        this.stgOrVerifiedApi,
        this.bhIndexKeyApi
      ),
      this.apiService.fetchData(
        'BhPublicationAssoc/getByVerBhIndexKey',
        'GET',
        { verBhIndexKey: this.bhIndexKeyApi }
      ),
    ];

    Promise.all(apisToCall)
      .then(([result1, result2]) => {
        result1.publications = result2.contents
          .map(
            (publication) =>
              `${publication.internalPublicationKey} - ${publication.titleText}`
          )
          .join(', ');
        return result1;
      })
      .then((response) => {
        if (response) {
          this.boreHoleInformation = response;
          if (response.quarterCodes) {
            var splitLegal = response.quarterCodes.split(',');
            splitLegal.map((item) => {
              if (Util.getFalseIfNot(item))
                this.legalDescription += item + '¼ ';
            });
          }
          this.boreholeNumber = this.boreHoleInformation.boreholeNbr;
          this.service.wellName = this.boreHoleInformation.wellName;
          if (this.stgOrVerifiedApi == 'verifiedBh') {
            this.service.keyRedirection = response.verifiedBhIndexKey;
            this.service.verifiedBhIndexKey = response.verifiedBhIndexKey;
          } else {
            this.service.keyRedirection = response.stgBhIndexKey;
            this.service.stgBhIndexKey = response.stgBhIndexKey;
          }
        }
      });

    // this.service
    //   .getBhInfromationByStgOrVerfiedIndexKey(
    //     this.stgOrVerifiedApi,
    //     this.bhIndexKeyApi
    //   )
    //   .then((response) => {
    //     if (response) {
    //       this.boreHoleInformation = response;
    //       this.boreholeNumber = this.boreHoleInformation.boreholeNbr;
    //       this.service.wellName = this.boreHoleInformation.wellName;
    //       if (this.stgOrVerifiedApi == 'verifiedBh') {
    //         this.service.keyRedirection = response.verifiedBhIndexKey;
    //         this.service.verifiedBhIndexKey = response.verifiedBhIndexKey;
    //       } else {
    //         this.service.keyRedirection = response.stgBhIndexKey;
    //         this.service.stgBhIndexKey = response.stgBhIndexKey;
    //       }
    //     }
    //   });
  }

  getBhSampleProcessingSummaryByWellNo() {
    this.service
      .getBhSampleProcessingSummaryByWellAndAddWell(
        this.wellNumber,
        this.pageNumber
      )
      .then((response) => {
        if (response) {
          this.boreHoleSampleProcessingSummary = response.contents;
          this.totalItems = response.totalItems;
        }
      });
  }

  getBhSampleProcessingSummaryByIndex() {
    this.service
      .getBhSamplePrcessingSummaryByStgOrVerfiedIndex(
        this.stgOrVerifiedApi,
        this.bhIndexKeyApi,
        this.pageNumber
      )
      .then((response) => {
        if (response) {
          this.boreHoleSampleProcessingSummary = response.contents;
          this.totalItems = response.totalItems;
        }
      });
  }

  pageChanged(event: any) {
    this.pageNumber = event.page;
    if (this.stgOrVerifiedApi == 'wellNo') {
      this.getBhSampleProcessingSummaryByWellNo();
    } else {
      this.getBhSampleProcessingSummaryByIndex();
    }
  }

  updatebhAccessionKey(bhAccessionKey: number) {
    this.service.bhAccessionKey = bhAccessionKey;
    this.btnSampleProcessing.nativeElement.click();
  }

  deletebhAccessionKey(bhAccessionKey: number) {
    this.service.bhAccessionKey = bhAccessionKey;
    this.deleteSample = true;
  }

  updateGridData() {
    if (this.stgOrVerifiedApi == 'wellNo') {
      this.getBhSampleProcessingSummaryByWellNo();
    } else {
      this.getBhSampleProcessingSummaryByIndex();
    }
  }

  deleterow() {
    const data = this.getfilerDatafordelete();
    if (this.deleteSample) {
      this.service.deleteboreholesamplesummary(data).then(
        (response) => {
          if (response) {
            this.toastrService.success(this.appConstant.DataDeletedSucessMsg);
          }
          if (this.stgOrVerifiedApi == 'wellNo') {
            this.getBhSampleProcessingSummaryByWellNo();
            this.service.bhAccessionKey = 0;
          } else {
            this.getBhSampleProcessingSummaryByIndex();
            this.service.bhAccessionKey = 0;
          }
        },
        (error) => {
          this.toastrService.error(this.appConstant.DataDeleteFailureMsg);
          this.spinnerService.hide();
        }
      );
    } else {
      this.service.deleteboreholedocumentsummary(data).then(
        (response) => {
          if (response) {
            this.toastrService.success(this.appConstant.DataDeletedSucessMsg);
          }
          this.refreshAssociatedGrid();
          this.service.docAccessionKey = 0;
        },
        (error) => {
          this.toastrService.error(this.appConstant.DataDeleteFailureMsg);
          this.spinnerService.hide();
        }
      );
    }
  }

  getfilerDatafordelete() {
    if (this.deleteSample) {
      const data = {
        bhAccessionKey: Util.getBlankIfIsZero(this.service.bhAccessionKey),
        modifyUserName: localStorage.getItem('userID'),
      };
      return data;
    } else {
      const data = {
        docAccessionKey: Util.getBlankIfIsZero(this.service.docAccessionKey),
        modifyUserName: localStorage.getItem('userID'),
      };
      return data;
    }
  }

  navigateBhInfo() {
    this.router.navigate([
      'BoreholeInformation',
      'InventoryWell',
      this.service.keyRedirection,
    ]);
  }
}
