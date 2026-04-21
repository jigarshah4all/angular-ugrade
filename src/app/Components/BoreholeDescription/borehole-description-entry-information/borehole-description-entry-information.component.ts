import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { BoreholeDescriptionService } from '@components/BoreholeDescription/borehole-description.service';
import { Constants } from '@constant/app.constants';
import { ToastrService } from 'ngx-toastr';
import { Util } from '@util/app.util';
import { UserRoleEnum } from '@constant/userRoleEnum';
import { BoreholeDescriptionDetailsModalComponent } from '@components/BoreholeDescription/borehole-description-details-modal/borehole-description-details-modal.component';
import { IMyOptions, IMyDateModel } from 'mydatepicker';
//import { CacheService } from 'ng2-cache';
import { CacheService } from '@services/cache.service';

@Component({
    selector: 'app-borehole-description-entry-information',
    templateUrl: './borehole-description-entry-information.component.html',
    styles: [],
    standalone: false
})
export class BoreholeDescriptionEntryInformationComponent implements OnInit {
  @ViewChild('btnSampleProcessing', { static: false }) btnSampleProcessing: ElementRef;
  @ViewChild('btnDescription', { static: false }) btnDescription: ElementRef;
  @ViewChild('CloseDoc', { static: false }) CloseDoc: ElementRef;
  @ViewChild('appBoreholeDesModal', { static: false })
  appBoreholeDesModal: BoreholeDescriptionDetailsModalComponent;
  @ViewChild('CancelReassignmentModal', { static: false }) cancelReassignmentModal: ElementRef;
  @ViewChild('CancelCorrectionsModal', { static: false }) cancelCorrectionsModal: ElementRef;
  verifiedBhIndexKey: number;
  UserRoleEnum = UserRoleEnum;
  appConstant = new Constants();
  objData: any = {};
  orderBy = Constants.orderByAsc;
  minimumRecordPerPage = this.appConstant.minRecordsPerPage;
  verifiedpPickUpKey = 0;
  fileStorePathCodeKeyID = 0;
  public tempIndex: any;
  public tempName: any;
  public isLithologicDescEntExist: boolean = false;
  screenname: string;
  // Formation Picks
  formationPickList: any[] = [];
  formationPickintialPageNumber = Constants.initialPageNumber;
  formationPickTotalItems: 0;
  formationPickOrderByItem = 'key';
  lastFormationPickError: boolean = false;
  // Description Interval
  descIntervalPickList: any[] = [];
  descIntervalintialPageNumber = Constants.initialPageNumber;
  descIntervalTotalItems: 0;
  descIntervalOrderByItem = 'maxDepth';

  // Lithologic
  lithologicList: any[] = [];
  lithologic: any = {};
  lithologicintialPageNumber = Constants.initialPageNumber;
  lithologicTotalItems: 0;
  lithologicOrderByItem = 'bhDescrCorrectionKey';
  bhDirectoryKey: number;
  wellNumber: string;
  wellName: string;
  correctionDetailDsc: string;
  bhDescrCorrectionKey: number = 0;
  enteredBy: string;
  enteredDate: string;
  confirmCorrectionId: number = 0;
  isFromVerified: boolean = false;
  boreholeNbr: string = '';
  //Link Document
  LinkDocumentList: any[] = [];
  LinkDocumentPageNumber = Constants.initialPageNumber;
  LinkDocumentTotalItems: 0;
  LinkDocumentOrderByItem = 'bhDescrCorrectionKey';
  fileLocation: string;
  fileLocationName: string;
  subFolder: string;
  fileName: string;
  confirmfileStoreId: number = 0;
  docdata: any;
  errMsg;
  formSubmitStatus = false;
  // totalCount = 0;

  public viewFileExist: any;
  public message: any;

  reassignmentDesignation;
  reassignmentModalSubmit;
  readOnlyMode = false;
  btnSaveClick: boolean = false;
  FileLocationConfig = this.appConstant.FileLocationConfig;

  role = localStorage.getItem('role');
  canVerify =
    localStorage.getItem('hasPGRole') == 'TRUE' ||
    (this.role && ['DB Administrator'].indexOf(this.role) > -1);

  newCorrection = {
    createUserName: '',
    createTs: '',
    bhDescrCorrectionKey: '',
    startInterval: null,
    endInterval: null,
    notes: '',
    picksOrDescriptions: '',
    originalCheck: false,
  };

  // get totalCount() {
  //   return (
  //     (this.formationPickList ? this.formationPickList.length : 0) +
  //     (this.descIntervalPickList ? this.descIntervalPickList.length : 0) +
  //     (this.lithologicList ? this.lithologicList.length : 0) +
  //     (this.LinkDocumentList ? this.LinkDocumentList.length : 0)
  //   );
  // }
  get totalCount() {
    return this.descIntervalTotalItems ? this.descIntervalTotalItems : 0;
  }

  constructor(
    public service: BoreholeDescriptionService,
    public toastrService: ToastrService,
    public activatedRoute: ActivatedRoute,
    public location: Location,
    public router: Router,
    private cache: CacheService
  ) {}

  ngOnInit() {
    this.btnSaveClick = false;
    this.FileLocationConfig.isRequired = true;
    // this.totalCount = 0;
    this.activatedRoute.params.subscribe((param) => {
      this.objData.geologistKey = '';
      this.objData.formationKey = '';
      this.objData.lowestBottomDepthNbr = '';
      this.objData.topOfRockDepthNbr = '';
      this.objData.formationKey = '';
      this.objData.sampleDescriptionCnt = '';
      this.objData.topDepthStartNbr = '';
      this.objData.bottomDepthNbr = '';
      this.objData.descriptionYearNbr = '';
      this.objData.commentText == '';
      this.objData.picksDescriptionText = '';
      this.objData.descriptionVerifiedBy = '';
      this.objData.descriptionVerifiedDate = '';

      this.screenname = param.type;
      this.wellNumber = param.id;
      this.boreholeNbr = param.boreholeNbr;
      this.service.verifiedBhIndexKey = param.id;
      this.verifiedBhIndexKey = param.id;
      this.bhDirectoryKey = param.directoryKey;
      this.initialLoad();
    });

    // this.service
    //   .getLithologicEntryCorrectionsList(
    //     this.bhDirectoryKey,
    //     this.lithologicintialPageNumber,
    //     this.minimumRecordPerPage,
    //     this.lithologicOrderByItem,
    //     this.orderBy
    //   )
    //   .then((response) => {
    //     if (response) {
    // this.totalCount += response.contents.length;
    //       this.lithologicList = response.contents;
    //       this.lithologicTotalItems = response.totalItems;
    //     }
    //     this.service
    //       .getLinkDocumentList(
    //         this.bhDirectoryKey,
    //         this.LinkDocumentPageNumber,
    //         this.minimumRecordPerPage,
    //         this.LinkDocumentOrderByItem,
    //         ''
    //       )
    //       .then((response) => {
    //         if (response) {
    // this.totalCount += response.contents.length;
    //           this.LinkDocumentList = response.contents;
    //           this.LinkDocumentTotalItems = response.totalItems;
    //         }
    //       });
    //   });
    this.errMsg = '';
  }

  verify() {
    if (this.lastFormationPickError) {
      this.toastrService.error(
        'Depth To is required on all Formation Pick records, excluding the last Formation Pick.'
      );
      return;
    }
    this.service
      .verifyDescriptionEntry(this.objData.bhDirectoryKey)
      .then((res) => {
        if (res['Status'] == 'Success') {
          this.toastrService.success(
            res['Message'],
            'Borehole Description Entry'
          );
          this.initialLoad();
        } else {
          this.toastrService.error(this.appConstant.DataSaveFailureMsg);
        }
      });
  }
  initialLoad() {
    if (this.screenname == 'InventoryWell') {
      this.service.getHeader(this.verifiedBhIndexKey).then((res) => {
        this.wellName = res.wellName;
      });
    } else if (this.screenname == 'AdditionalWell') {
      this.service.getHeaderQueue(this.verifiedBhIndexKey).then((res) => {
        this.wellName = res.wellName;
      });
    }
    if (this.bhDirectoryKey > 0) {
      this.isLithologicDescEntExist = true;
      this.getDescriptionInfo().then(() => {
        this.service
          .getFormationPickList(
            this.bhDirectoryKey,
            this.formationPickintialPageNumber,
            this.minimumRecordPerPage,
            this.formationPickOrderByItem,
            this.orderBy
          )
          .then((response) => {
            if (response) {
              // this.totalCount += response.contents.length;
              this.formationPickList = response.contents;
              this.formationPickTotalItems = response.totalItems;
            }
            this.service
              .getDescriptionIntervalList(
                this.bhDirectoryKey,
                this.descIntervalintialPageNumber,
                10,
                this.descIntervalOrderByItem,
                this.orderBy
              )
              .then((response) => {
                if (response) {
                  // this.totalCount += response.contents.length;
                  this.descIntervalPickList = response.contents;
                  this.descIntervalTotalItems = response.totalItems;
                }
                this.service
                  .getLithologicEntryCorrectionsList(
                    this.bhDirectoryKey,
                    this.lithologicintialPageNumber,
                    this.minimumRecordPerPage,
                    this.lithologicOrderByItem,
                    this.orderBy
                  )
                  .then((response) => {
                    if (response) {
                      // this.totalCount += response.contents.length;
                      this.lithologicList = response.contents;
                      this.lithologicTotalItems = response.totalItems;
                    }
                    this.service
                      .getLinkDocumentList(
                        this.bhDirectoryKey,
                        this.LinkDocumentPageNumber,
                        this.minimumRecordPerPage,
                        this.LinkDocumentOrderByItem,
                        ''
                      )
                      .then((response) => {
                        if (response) {
                          // this.totalCount += response.contents.length;
                          this.LinkDocumentList = response.contents;
                          this.LinkDocumentTotalItems = response.totalItems;
                        }
                      });
                  });
              });
          });
      });
    } else {
      this.isLithologicDescEntExist = false;
    }
  }

  handlePicksDescriptionTextChange(e) {}

  addDescriptionEntry(): void {
    this.formSubmitStatus = true;
    this.errMsg = '';
    let objsave: any;
    if (
      this.objData.topDepthStartNbr &&
      this.objData.bottomDepthNbr &&
      parseFloat(this.objData.topDepthStartNbr) >=
        parseFloat(this.objData.bottomDepthNbr)
    ) {
      this.errMsg =
        'Samples/Intervals To must be greater than Samples/Intervals From';
      return;
    }
    // if (
    //   this.objData.geologistKey == '' ||
    //   this.objData.geologistKey == '' ||
    //   this.objData.lowestBottomDepthNbr == '' ||
    //   this.objData.topOfRockDepthNbr == '' ||
    //   this.objData.formationKey == '' ||
    //   this.objData.sampleDescriptionCnt == '' ||
    //   this.objData.topDepthStartNbr == '' ||
    //   this.objData.bottomDepthNbr == '' ||
    //   this.objData.descriptionYearNbr == '' ||
    //   this.objData.commentText == ''
    // ) {
    //   return;
    // }
    if (this.objData.geologistKey == '') {
      return;
    }
    if (this.screenname == 'AdditionalWell') {
      objsave = {
        geologist: { geologistKey: this.objData.geologistKey },
        topOfRockDepthNbr: this.objData.topOfRockDepthNbr,
        sampleDescriptionCnt: this.objData.sampleDescriptionCnt,
        topDepthStartNbr: this.objData.topDepthStartNbr,
        bottomDepthNbr: this.objData.bottomDepthNbr,
        descriptionYearNbr: this.objData.descriptionYearNbr,
        verifiedBhQueue: { verifiedBhQueueKey: this.verifiedBhIndexKey },
        commentText: this.objData.commentText,
        lowestBottomDepthNbr: this.objData.lowestBottomDepthNbr,
        createUserName: localStorage.getItem('userID'),
        createTs: Util.getSysCreateTs(),
        picksDescriptionText: this.objData.picksDescriptionText,
      };
      if (this.objData.formationKey) {
        objsave['formationCode'] = { formationKey: this.objData.formationKey };
      }
    } else {
      objsave = {
        geologist: { geologistKey: this.objData.geologistKey },
        topOfRockDepthNbr: this.objData.topOfRockDepthNbr,
        sampleDescriptionCnt: this.objData.sampleDescriptionCnt,
        topDepthStartNbr: this.objData.topDepthStartNbr,
        bottomDepthNbr: this.objData.bottomDepthNbr,
        descriptionYearNbr: this.objData.descriptionYearNbr,
        verifiedBhIndexe: { verifiedBhIndexKey: this.verifiedBhIndexKey },
        commentText: this.objData.commentText,
        lowestBottomDepthNbr: this.objData.lowestBottomDepthNbr,
        descriptionVerifiedBy:this.objData.descriptionVerifiedBy,
        descriptionVerifiedDate:this.objData.descriptionVerifiedDate,
        createUserName: localStorage.getItem('userID'),
        createTs: Util.getSysCreateTs(),
        picksDescriptionText: this.objData.picksDescriptionText,
      };
      if (this.objData.formationKey) {
        objsave['formationCode'] = { formationKey: this.objData.formationKey };
      }
    }

    if (this.bhDirectoryKey > 0) {
      const objEdit = {
        bhDirectoryKey: this.bhDirectoryKey,
        modifyUserName: localStorage.getItem('userID'),
        modifyTs: Util.getSysCreateTs(),
        createUserName: this.objData.createUserName,
        createTs: this.objData.createTs,
      };
      objsave = Object.assign(objsave, objEdit);
    }

    this.service.saveDescriptionEntry(objsave).then(
      (response) => {
        if (response.Value) {
          // this.totalCount++;
          this.toastrService.success(
            response.Message,
            'Borehole Description Entry'
          );
          this.router.navigate(
            [
              '/BoreholeDescriptionEntryInformation/',
              this.screenname,
              this.verifiedBhIndexKey,
              response.Value,
              this.boreholeNbr,
            ],
            { replaceUrl: true }
          );
        }
      },
      (error) => {
        this.toastrService.error(this.appConstant.DataSaveFailureMsg);
      }
    );
  }

  reassign() {
    this.reassignmentModalSubmit = true;
    if (
      this.reassignmentDesignation.toUpperCase().includes('W-') &&
      !this.reassignmentDesignation.toUpperCase().includes('WGI-')
    ) {
      this.service
        .getInventoryWellInformation(this.reassignmentDesignation)
        .then((res) => {
          if (res) {
            this.service
              .reassignDirectory(
                this.bhDirectoryKey,
                res.verifiedBhIndexKey,
                'inventory'
              )
              .then((res2) => {
                if (res2 != null) {
                  this.toastrService.success('Record reassigned');
                  this.cancelReassignmentModal.nativeElement.click();
                } else if (res2['error']) {
                  this.toastrService.error(res2['error'].message);
                  this.cancelReassignmentModal.nativeElement.click();
                } else if (!res2) {
                  this.toastrService.error('Failed to reassign record');
                  this.cancelReassignmentModal.nativeElement.click();
                }
              });
          }
        });
    } else if (
      !this.reassignmentDesignation.toUpperCase().includes('W-') &&
      this.reassignmentDesignation.toUpperCase().includes('WGI-')
    ) {
      this.service
        .getAdditionalWellInformation(this.reassignmentDesignation)
        .then((res) => {
          if (res) {
            this.service
              .reassignDirectory(
                this.bhDirectoryKey,
                res.verifiedBhQueueKey,
                'additional'
              )
              .then((res2) => {
                if (res2 != null) {
                  this.toastrService.success('Record reassigned');
                  this.cancelReassignmentModal.nativeElement.click();
                } else if (res2['error']) {
                  this.toastrService.error(res2['error'].message);
                  this.cancelReassignmentModal.nativeElement.click();
                } else if (!res2) {
                  this.toastrService.error('Failed to reassign record');
                  this.cancelReassignmentModal.nativeElement.click();
                }
              });
          }
        });
    } else {
      return;
    }
  }

  getDescriptionInfo() {
    this.lastFormationPickError = false;
    if (this.screenname == 'AdditionalWell') {
      return this.service
        .getBoreholeDescription2(this.bhDirectoryKey)
        .then((response) => {
          if (response) {
            this.objData = Object.assign({}, response);
            if (response.createTs)
              this.objData['createTsDis'] = Util.globalDateFormatString(
                response.createTs
              );
            if (response.modifyTs)
              this.objData['modifyTsDis'] = Util.globalDateFormatString(
                response.modifyTs
              );
            if (response.descriptionVerifiedDate)
              this.objData[
                'descriptionVerifiedDate'
              ] = Util.globalDateFormatString(response.descriptionVerifiedDate);
            /*if (this.objData.descriptionVerifiedBy) {
              this.readOnlyMode = true;
              if (
                this.objData.descriptionVerifiedBy ==
                localStorage.getItem('userID')
              ) {
                this.readOnlyMode = false;
              }
            }*/
          }
        });
    } else {
      return this.service
        .getBoreholeDescription(this.bhDirectoryKey)
        .then((response) => {
          if (response) {
            this.objData = Object.assign({}, response);
            if (response.createTs)
              this.objData['createTsDis'] = Util.globalDateFormatString(
                response.createTs
              );
            if (response.modifyTs)
              this.objData['modifyTsDis'] = Util.globalDateFormatString(
                response.modifyTs
              );
            if (response.descriptionVerifiedDate)
              this.objData[
                'descriptionVerifiedDate'
              ] = Util.globalDateFormatString(response.descriptionVerifiedDate);
            /*if (this.objData.descriptionVerifiedBy) {
              this.readOnlyMode = true;
              if (
                this.objData.descriptionVerifiedBy ==
                localStorage.getItem('userID')
              ) {
                this.readOnlyMode = false;
              }
            }*/
            if (response.lastPickDepth > 0) {
              this.lastFormationPickError = true;
            }
          }
        });
    }
  }

  getFormationPickList(): void {
    this.formationPickList = [];
    this.service
      .getFormationPickList(
        this.bhDirectoryKey,
        this.formationPickintialPageNumber,
        this.minimumRecordPerPage,
        this.formationPickOrderByItem,
        this.orderBy
      )
      .then((response) => {
        if (response) {
          this.formationPickList = response.contents;
          this.formationPickTotalItems = response.totalItems;
        }
      });
  }
  getDescriptionIntervalList(): void {
    this.descIntervalPickList = [];
    this.service
      .getDescriptionIntervalList(
        this.bhDirectoryKey,
        this.descIntervalintialPageNumber,
        this.minimumRecordPerPage,
        this.descIntervalOrderByItem,
        this.orderBy
      )
      .then((response) => {
        if (response) {
          this.descIntervalPickList = response.contents;
          this.descIntervalTotalItems = response.totalItems;
        }
      });
  }
  refreshPageAfterSave(): void {
    this.errMsg = '';
    this.getDescriptionIntervalList();
    if (this.bhDirectoryKey > 0)
          this.getDescriptionInfo();
    // this.totalCount++;
  }
  getLithologicEntryCorrectionsList(): void {
    this.lithologicList = [];
    this.service
      .getLithologicEntryCorrectionsList(
        this.bhDirectoryKey,
        this.lithologicintialPageNumber,
        this.minimumRecordPerPage,
        this.lithologicOrderByItem,
        this.orderBy
      )
      .then((response) => {
        if (response) {
          this.lithologicList = response.contents;
          this.lithologicTotalItems = response.totalItems;
        }
      });
  }
  getlinkedDocumentList(): void {
    this.LinkDocumentList = [];
    this.service
      .getLinkDocumentList(
        this.bhDirectoryKey,
        this.LinkDocumentPageNumber,
        this.minimumRecordPerPage,
        this.LinkDocumentOrderByItem,
        ''
      )
      .then((response) => {
        if (response) {
          this.LinkDocumentList = response.contents;
          this.LinkDocumentTotalItems = response.totalItems;
        }
      });
  }

  Update(pick) {
    this.service.PickupKey = pick.key;
    this.service.editPick = pick;
    this.btnSampleProcessing.nativeElement.click();
  }

  UpdateDiscription(DiscriptionKey, isFromVerifiedParam: boolean, descRecord) {
    if (this.service.fetchDescriptionTrigger) {
      this.service.fetchDescriptionTrigger = false;
    } else {
      this.service.fetchDescriptionTrigger = true;
    }
    this.service.editDesc = descRecord;
    this.service.isFromVerified = isFromVerifiedParam;
    this.service.DiscriptionKey = DiscriptionKey;
    this.btnDescription.nativeElement.click();
  }
  addDescription() {
    if (this.service.fetchDescriptionTrigger) {
      this.service.fetchDescriptionTrigger = false;
    } else {
      this.service.fetchDescriptionTrigger = true;
    }
  }

  deletePickup(verifiedpPickUpKey) {
    //this.verifiedMsDescripKey = verifiedMsDescripKey;
    //this.verifiedMsPickKey = -1;
    //this.modifyUserNamedata = "KCS";
    //this.service.key = this.verifiedMsPickKey;
    //this.service.dockey = this.verifiedMsDescripKey;
  }

  confirmDeleteModal(index, name) {
    this.tempIndex = index;
    this.tempName = name;
  }

  deleteVerificationDetails() {
    if (this.tempName == 'PICKUP') {
      let verificationId = this.formationPickList[this.tempIndex].key;
      let modifyUserName = localStorage.getItem('userID');

      if (this.formationPickList[this.tempIndex].indicator == 'Y') {
        this.service
          .deletePickupDetails(verificationId, modifyUserName)
          .then((response) => {
            if (response.error) {
              this.toastrService.error(
                response.error.message,
                'Borehole Verification Tab'
              );
            } else if (response.Status == 'Error') {
              this.toastrService.error(
                response.Value,
                'Borehole Verification Tab'
              );
            } else if (response.Status == 'Success') {
              // this.totalCount--;
              this.toastrService.success(this.appConstant.DataDeletedSucessMsg);
              this.getFormationPickList();
            }
          });
      } else {
        this.service
          .deletePickupDetailsStg(verificationId, modifyUserName)
          .then((response) => {
            if (response.error) {
              this.toastrService.error(
                response.error.message,
                'Borehole Verification Tab'
              );
            } else if (response.Status == 'Error') {
              this.toastrService.error(
                response.Value,
                'Borehole Verification Tab'
              );
            } else if (response.Status == 'Success') {
              // this.totalCount--;
              this.toastrService.success(this.appConstant.DataDeletedSucessMsg);
              this.getFormationPickList();
            }
          });
      }
    } else {
      let modifyUserName = localStorage.getItem('userID');
      if (this.descIntervalPickList[this.tempIndex].isBhVerified != 'N') {
        // if (1) {
        let verificationId = this.descIntervalPickList[this.tempIndex]
          .verifiedBhDescripKey;
        this.service
          .deleteDescriptionDetails(verificationId, modifyUserName)
          .then((response) => {
            if (response.status.Status == 'Delete') {
              // this.totalCount--;
              this.toastrService.success(this.appConstant.DataDeletedSucessMsg);
            }
            this.getDescriptionIntervalList();
            this.appBoreholeDesModal.getRecentBorholeDescriptionEntry();
          });
      } else {
        let verificationId = this.descIntervalPickList[this.tempIndex]
          .verifiedBhDescripKey;
        this.service
          .deleteDescriptionDetailsStg(verificationId, modifyUserName)
          .then((response) => {
            if (response.status.Status == 'Delete') {
              // this.totalCount--;
              this.toastrService.success(this.appConstant.DataDeletedSucessMsg);
            }
            this.getDescriptionIntervalList();
            this.appBoreholeDesModal.getRecentBorholeDescriptionEntry();
          });
      }
    }
    if (this.bhDirectoryKey > 0)
      this.getDescriptionInfo();
  }
  editLithologicCorrection(item): void {
    if (item) {
      this.newCorrection.bhDescrCorrectionKey = item.bhDescrCorrectionKey;
      this.newCorrection.startInterval = item.correctedRecordTopDepthNbr;
      this.newCorrection.endInterval = item.bottomDepthEndNbr;
      this.newCorrection.notes = item.correctionDetailDsc;
      this.newCorrection.picksOrDescriptions = item.picksDescriptionText;
      this.newCorrection.originalCheck =
        item.comparedToOriginalInd == 'Y' ? true : false;
      this.newCorrection.createUserName = item.createUserName;
      this.newCorrection.createTs = Util.globalDateFormatWithTimeString(
        item.createTs
      );
    }
  }
  confirmDeleteCorrectionId(key): void {
    this.confirmCorrectionId = key;
  }

  confirmDeletefileStorePathKey(key): void {
    this.confirmfileStoreId = key;
  }
  deleteEntryCorrectionData(): void {
    if (this.confirmCorrectionId > 0) {
      const objDelete = {
        bhDescrCorrectionKey: this.confirmCorrectionId,
        bhDirectory: { bhDirectoryKey: this.bhDirectoryKey },
        modifyUserName: localStorage.getItem('userID'),
      };
      this.service.deleteEntryCorrectionData(objDelete).then((response) => {
        if (response.Status === 'Success') {
          // this.totalCount--;
          this.toastrService.success(this.appConstant.DataDeletedSucessMsg);
          this.getLithologicEntryCorrectionsList();
        }
      });
      if (this.bhDirectoryKey > 0)
        this.getDescriptionInfo();
    }
  }
  saveCorrection() {
    this.formSubmitStatus = true;
    if (
      this.newCorrection.notes == '' ||
      this.newCorrection.picksOrDescriptions == ''
    )
      return;

    if (
      this.newCorrection.startInterval &&
      this.newCorrection.endInterval &&
      this.newCorrection.startInterval > this.newCorrection.endInterval
    )
      return;
    let datatoPost = {};
    if (this.newCorrection.bhDescrCorrectionKey == '') {
      datatoPost = {
        correctionDetailDsc: this.newCorrection.notes,
        createUserName: localStorage.getItem('userID'),
        correctedBy: localStorage.getItem('userID'),
        createdTs: Util.getSysCreateTs(),
        bhDirectory: { bhDirectoryKey: this.bhDirectoryKey },
        comparedToOriginalInd: this.newCorrection.originalCheck ? 'Y' : 'N',
        picksDescriptionText: this.newCorrection.picksOrDescriptions,
        correctedRecordTopDepthNbr: this.newCorrection.startInterval,
        bottomDepthEndNbr: this.newCorrection.endInterval,
      };
    } else {
      datatoPost = {
        bhDescrCorrectionKey: this.newCorrection.bhDescrCorrectionKey,
        modifyUserName: localStorage.getItem('userID'),
        modifyTs: Util.getSysCreateTs(),
        correctionDetailDsc: this.newCorrection.notes,
        createUserName: this.newCorrection.createUserName,
        correctedBy: this.newCorrection.createUserName,
        createTs: Util.globalDateFormatWithTimeString(
          this.newCorrection.createTs
        ),
        bhDirectory: { bhDirectoryKey: this.bhDirectoryKey },
        comparedToOriginalInd: this.newCorrection.originalCheck ? 'Y' : 'N',
        picksDescriptionText: this.newCorrection.picksOrDescriptions,
        correctedRecordTopDepthNbr: this.newCorrection.startInterval,
        bottomDepthEndNbr: this.newCorrection.endInterval,
      };
    }
    this.service.saveLithologicEntryCorrections(datatoPost).then(
      (response) => {
        if (response.Status === 'Success') {
          // this.totalCount++;
          this.newCorrection = {
            createUserName: '',
            createTs: '',
            bhDescrCorrectionKey: '',
            startInterval: null,
            endInterval: null,
            notes: '',
            picksOrDescriptions: '',
            originalCheck: false,
          };
          this.bhDescrCorrectionKey = 0;
          this.toastrService.success(response.Message, 'Borehole');
          this.getLithologicEntryCorrectionsList();
          this.cancelCorrectionsModal.nativeElement.click();
          this.formSubmitStatus = false;
          if (this.bhDirectoryKey > 0)
            this.getDescriptionInfo();
        }
      },
      (error) => {
        this.toastrService.success(error, 'Borehole');
      }
    );
  }

  clearNewCorrection() {
    this.newCorrection = {
      createUserName: '',
      createTs: '',
      bhDescrCorrectionKey: '',
      startInterval: null,
      endInterval: null,
      notes: '',
      picksOrDescriptions: '',
      originalCheck: false,
    };
  }

  deleteLinkDocData(): void {
    if (this.confirmfileStoreId > 0) {
      const objDelete = {
        fileStoreAssocKey: this.confirmfileStoreId,
      };
      this.service.deleteLinkDocDetails(objDelete).then(
        (response) => {
          // this.totalCount--;
          this.toastrService.success(this.appConstant.DataDeletedSucessMsg);
          this.getlinkedDocumentList();
          if (this.bhDirectoryKey > 0)
            this.getDescriptionInfo();
        },
        (error) => {
          this.toastrService.error(this.appConstant.DataDeleteFailureMsg);
        }
      );
    }
  }

  getCorrection(correction) {
    this.service
      .getLithologicEntryCorrections(correction.bhDescrCorrectionKey)
      .then((response) => {
        return;
      });
  }
  getFileName(data) {
    this.fileLocationName = data;
  }

  ResetLinkDoc() {
    this.fileLocation = '';
    this.subFolder = '';
    this.fileName = '';
    this.correctionDetailDsc = '';
    this.bhDescrCorrectionKey = 0;
    this.fileStorePathCodeKeyID = 0;
    if (this.bhDirectoryKey > 0)
      this.getDescriptionInfo();
  }

  saveRecord() {
    if (!this.validateData()) {
      return;
    }
    const postData = {
      fileStoreAssocKey: this.fileStorePathCodeKeyID,
      subfolderArchivePathText: this.subFolder,
      archiveFileName: this.fileName,
      bhDirectory: {
        bhDirectoryKey: this.bhDirectoryKey,
      },
      fileStorePathCode: {
        fileStorePathKey: this.fileLocation,
      },
      modifyUserName: localStorage.getItem('userID'),
      modifyTs: Util.getSysCreateTs(),
    };

    this.service.saveLinkDocument(postData).then(
      (response) => {
        this.toastrService.success(
          response.Message,
          'Hyperlinked Document Saved Successfully.'
        );
        // this.totalCount++;
        this.getlinkedDocumentList();
        this.ResetLinkDoc();
        this.CloseDoc.nativeElement.click();
        this.btnSaveClick = false;

      },
      (error) => {
        this.toastrService.error(this.appConstant.DataSaveFailureMsg);
      }
    );
  }

  bindforEdit(fileStorePathCodeKey) {
    this.fileStorePathCodeKeyID = fileStorePathCodeKey;
    this.service
      .BindforUpdateLinkDocument(fileStorePathCodeKey)
      .then((response) => {
        if (response) {
          this.docdata = response;
          this.fileLocation = response.fileStoreAssoc.fileStorePathKey;
          this.subFolder = response.fileStoreAssoc.subfolderArchivePathText;
          this.fileName = response.fileStoreAssoc.archiveFileName;
        }
      });
  }
  backButton() {
    if (this.isLithologicDescEntExist) {
      window.history.go(-2);
    } else {
      this.location.back();
    }
  }
  getReportPDF(): void {
    const data = {
      bhDirectoryKey: this.bhDirectoryKey,
    };
    this.service.exportToPDF(data).then((response) => {
      if (response) {
        const url = Util.getExportFileURLWithIESupport(
          response,
          'application/octet-stream'
        );
        if (url) {
          Util.downloadExportToPdf('BoreholeDescriptionCoded', url);
        }
      }
    });
  }

  validateData() {
    this.btnSaveClick = true;
    this.message = '';
    if (!this.fileLocation || !this.subFolder || !this.fileName) {
      return false;
    }
    return true;
  }
}
