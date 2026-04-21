import { Component, OnInit, Input } from '@angular/core';
import { Location } from '@angular/common';
import { Constants } from '@constant/app.constants';
import { Util } from '@util/app.util';
import { ActivatedRoute, Router } from '@angular/router';
import { boreholeAccessonService } from '@components/BoreholeAccession/borehole-accession.service';
import { ToastrService } from 'ngx-toastr';
import { ApiFetchService } from '@app/Modules/api-fetch.service';

@Component({
    selector: 'app-borehole-document-processing-summary',
    templateUrl: './borehole-document-processing-summary.component.html',
    styles: [],
    standalone: false
})
export class BoreholedocumentProcessingSummaryComponent implements OnInit {
  documentlist: any;
  Informationlist: any;
  totalItems;
  docAccessionKeyData;
  documentRefresh = true;
  hasApplyFilter: boolean = false;
  pageNumber = Constants.initialPageNumber;
  currentPage: any;
  legalDescription = '';
  verifiedKey;
  orderByItem = 'wellNumber';
  appConstant = new Constants();
  orderBy = Constants.orderByDesc;
  wellDesignation: string;
  wNumber: string;
  checkwellnumber: string;
  addtionalWellNumber: string;
  wellNum: string;
  wellName: string;
  wellId;
  @Input() wellNumber = '';
  role = localStorage.getItem('role');
  canAdd =
    this.role &&
    ['Business Administrator', 'Data Entry', 'Business User'].indexOf(
      this.role
    ) < 0;

  public cancelDeleteRow: any;

  constructor(
    public location: Location,
    public service: boreholeAccessonService,
    public route: ActivatedRoute,
    public router: Router,
    public toastrService: ToastrService,
    public apiService: ApiFetchService
  ) {}
  sub;
  page;

  ngOnInit() {
    this.route.params.subscribe((params) => {
      if (params.wellNumber) {
        this.wellDesignation = params.wellNumber;
        this.wellNumber = params.wellNumber;
        this.wellId = params.wellId;
        this.wNumber = this.wellNumber
          .toLowerCase()
          .replace(Constants.wellNumberPrefix, '');
      }
    });

    if (this.wellNumber.toUpperCase().includes(Constants.wellNumberPrefix)) {
      this.wellNumber = this.wellNumber.substring(2, this.wellNumber.length);
      this.checkwellnumber = 'well';
      this.wellNum = this.wellNumber;
      this.getdocumentProcessingSummaryLogWellNumber();
      this.getdocumentInformationLogWellNumber();
    } else if (
      this.wellNumber
        .toUpperCase()
        .includes(Constants.additinalWellNumberPrefix)
    ) {
      this.wellNumber = this.wellNumber.substring(4, this.wellNumber.length);
      this.checkwellnumber = 'additionalwell';
      this.addtionalWellNumber = this.wellNumber;
      this.getdocumentProcessingSummaryLogAdditionalWellNumber();
      this.getdocumentInformationLogAdditionalWellNumber();
    } else {
      this.getdocumentProcessingSummaryLogWellNumber();
      this.getdocumentInformationLogWellNumber();
    }
  }

  getdocumentProcessingSummaryLogWellNumber() {
    const data = this.getfilerData();
    this.service
      .DocumnentProcessingSummaryLogWellNumber(data)
      .then((response) => {
        if (response) {
          this.documentlist = response;
          this.totalItems = response.totalItems;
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

  getdocumentProcessingSummaryLogAdditionalWellNumber() {
    const data = this.getfilerAdditionalWellnumberData();
    this.service
      .DocumnentProcessingSummaryLogAdditionalWellNumber(data)
      .then((response) => {
        if (response) {
          this.documentlist = response;
          this.totalItems = response.totalItems;
        }
      });
  }

  getdocumentInformationLogWellNumber() {
    const data = this.getfilterInformationWellNumberData();
    this.service
      .DocumnentProcessingInformationLogWellNumber(data)
      .then((response) => {
        if (response) {
          this.Informationlist = response;
          for (var i = 0; i < this.Informationlist.length; i++) {
            let record = this.Informationlist[i];
            record.documentDiscardedInd =
              record.documentDiscardedInd == 'Y' ? true : false;
            record.duplicateCheckInd = record.dupCheck == 'Y' ? true : false;
            record.multipleRecordInd =
              record.multipleRecordInd == 'Y' ? true : false;
          }
          if (
            this.wellDesignation
              .toUpperCase()
              .includes(Constants.wellNumberPrefix)
          ) {
            this.service.keyRedirection = response.verifiedBhIndexKey;
          } else {
            this.service.keyRedirection = response.verifiedBhQueueKey;
          }
        }
      });
  }
  getfilerInformationVerifiedBhQueueData() {
    const data = {
      verifiedBhQueueKey: Util.getBlankIfIsNull(this.wellId),
    };
    return data;
  }
  getdocumentInformationLogAdditionalWellNumber() {
    const data = this.getfilerInformationVerifiedBhQueueData();
    this.service
      .DocumentProcessingInformationSummaryByVerifiedBhQueueKey(data)
      .then((response) => {
        if (response) {
          this.verifiedKey = response.verifiedBhIndexKey;
          this.getSummary();
        }
      });
  }

  getSummary() {
    const data = this.getfilerInformationVerifiedBhQueueData();
    if (this.verifiedKey && this.verifiedKey != '') {
      const verifyData = {
        verifiedBhIndexKey: Util.getBlankIfIsNull(this.verifiedKey),
      };
      const apisToCall = [
        this.service.DocumentProcessingInformationSummaryByVerifiedBhIndexKey(
          verifyData
        ),
        this.apiService.fetchData(
          'BhPublicationAssoc/getByVerBhIndexKey',
          'GET',
          { verBhIndexKey: this.verifiedKey }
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
          this.Informationlist = response;
          if (response.quarterCodes) {
            var splitLegal = response.quarterCodes.split(',');
            splitLegal.map((item) => {
              if (Util.getFalseIfNot(item))
                this.legalDescription += item + '¼ ';
            });
          }
          this.wellName = this.Informationlist.wellName;
        });
    } else {
      const apisToCall = [
        this.service.DocumentProcessingInformationSummaryByVerifiedBhQueueKey(
          data
        ),
        this.apiService.fetchData(
          'BhPublicationAssoc/getByVerBhQueueKey',
          'GET',
          { verBhQueueKey: this.wellId }
        ),
      ];

      Promise.all(apisToCall)
        .then(([result1, result2]) => {
          if (!result1 || !result2) return;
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
          if (response) {
            this.Informationlist = response;
            if (response.quarterCodes) {
              var splitLegal = response.quarterCodes.split(',');
              splitLegal.map((item) => {
                if (Util.getFalseIfNot(item))
                  this.legalDescription += item + '¼ ';
              });
            }
            this.wellName = this.Informationlist.wellName;
          }
        });
    }
  }

  getfilterInformationWellNumberData() {
    const data = {
      wellNumber: Util.getBlankIfIsNull(this.wellId),
    };
    return data;
  }

  getfilterInformationAdditionalWellNumberData() {
    const data = {
      addtionalWellNumber: Util.getBlankIfIsNull(this.wellNumber),
    };
    return data;
  }

  getfilerData() {
    if (this.hasApplyFilter) {
      this.pageNumber = Constants.initialPageNumber;
      this.currentPage = Constants.initialPageNumber;
    }
    const data = {
      wellNumber: Util.getBlankIfIsNull(this.wellId),
      pageNumber: this.pageNumber,
      orderByItem: Util.getBlankIfIsNull(this.orderByItem),
      orderBy: Util.getBlankIfIsNull(this.orderBy),
      recordPerPage: this.appConstant.recordsPerPage,
    };
    return data;
  }

  getfilerAdditionalWellnumberData() {
    const data = {
      addtionalWellNumber: Util.getBlankIfIsNull(this.wellNumber),
      pageNumber: this.pageNumber,
      orderByItem: Util.getBlankIfIsNull(this.orderByItem),
      orderBy: Util.getBlankIfIsNull(this.orderBy),
      recordPerPage: this.appConstant.recordsPerPage,
    };
    return data;
  }

  deletedocAccessionKey(docAccessionKey: number) {
    this.service.docAccessionKey = docAccessionKey;
  }

  deleterow() {
    const data = this.getfilerDatafordelete();
    this.service.deleteboreholedocumentsummary(data).then((response) => {
      if (response) {
        this.toastrService.success(this.appConstant.DataDeletedSucessMsg);
      } else {
        this.toastrService.error(this.appConstant.DataDeleteFailureMsg);
      }
      this.route.params.subscribe((params) => {
        if (params.wellNumber) {
          this.wellDesignation = params.wellNumber;
          this.wellNumber = params.wellNumber;
          this.wNumber = this.wellNumber
            .toUpperCase()
            .replace(Constants.wellNumberPrefix, '');
        }
      });
      if (this.wellNumber.toUpperCase().includes(Constants.wellNumberPrefix)) {
        this.wellNumber = this.wellNumber.substring(2, this.wellNumber.length);
        this.getdocumentProcessingSummaryLogWellNumber();
        this.getdocumentInformationLogWellNumber();
      } else if (
        this.wellNumber
          .toUpperCase()
          .includes(Constants.additinalWellNumberPrefix)
      ) {
        this.wellNumber = this.wellNumber.substring(4, this.wellNumber.length);
        this.getdocumentProcessingSummaryLogAdditionalWellNumber();
        this.getdocumentInformationLogAdditionalWellNumber();
      } else {
        this.getdocumentProcessingSummaryLogWellNumber();
        this.getdocumentInformationLogWellNumber();
      }
    });
  }

  getfilerDatafordelete() {
    const data = {
      docAccessionKey: Util.getBlankIfIsZero(this.service.docAccessionKey),
      modifyUserName: localStorage.getItem('userID'),
    };
    return data;
  }

  displayCounter(count) {
    this.route.params.subscribe((params) => {
      if (params.wellNumber) {
        this.wellDesignation = params.wellNumber;
        this.wellNumber = params.wellNumber;
        this.wNumber = this.wellNumber
          .toUpperCase()
          .replace(Constants.wellNumberPrefix, '');
      }
    });
    if (this.wellNumber.toUpperCase().includes(Constants.wellNumberPrefix)) {
      this.checkwellnumber = 'well';
      this.wellNumber = this.wellNumber.substring(2, this.wellNumber.length);
      this.wellNum = this.wellNumber;
      this.getdocumentProcessingSummaryLogWellNumber();
      this.getdocumentInformationLogWellNumber();
    } else if (
      this.wellNumber
        .toUpperCase()
        .includes(Constants.additinalWellNumberPrefix)
    ) {
      this.wellNumber = this.wellNumber.substring(4, this.wellNumber.length);
      this.checkwellnumber = 'additionalwell';
      this.addtionalWellNumber = this.wellNumber;
      this.getdocumentProcessingSummaryLogAdditionalWellNumber();
      this.getdocumentInformationLogAdditionalWellNumber();
    }
  }

  navigateBhInfo(flag) {
    localStorage.setItem('loadInViewOrEditRAW', flag);
    if (
      this.Informationlist.verifiedBhIndexKey &&
      this.Informationlist.verifiedBhIndexKey != ''
    ) {
      this.router.navigate([
        'BoreholeInformation',
        'InventoryWell',
        this.Informationlist.verifiedBhIndexKey,
      ]);
    } else {
      this.router.navigate([
        'BoreholeInformation',
        'AdditionalWell',
        this.Informationlist.verifiedBhQueueKey,
      ]);
    }
  }
}
