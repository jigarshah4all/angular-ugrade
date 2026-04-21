import {
  Component,
  OnInit,
  OnChanges,
  ElementRef,
  ViewChild,
} from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Constants } from '@constant/app.constants';
import { Util } from '@util/app.util';
import { PageChangedEvent } from 'ngx-bootstrap/pagination';
import { MseriesSampleInformationService } from '@components/MSeriesSampleInformation/mseries-sample-information.service';
import { UserRoleEnum } from '@constant/userRoleEnum';
import { ToastrService } from 'ngx-toastr';
import { MseriesSampleInformationModel } from '@components/MSeriesSampleInformation/Model/mseries-sample-information-model';
import { MSeriesPickModalComponent } from '../m-series-pick-modal/m-series-pick-modal.component';

@Component({
    selector: 'app-m-series-sample-summary',
    templateUrl: './m-series-summary.component.html',
    styles: [],
    standalone: false
})
export class MSeriesSampleSummaryComponent implements OnInit, OnChanges {
  UserRoleEnum = UserRoleEnum;
  verifiedMsIndexKey: number;
  picklist = { contents: [] };
  descriptionlist: any;
  GPLProcessingLogSummary: boreholeSampleProcessingSummaryModal[];
  totalItems: number;
  totalItemsdescription: number;
  wellDesignation: string;
  MseiessummaryInformation: any;
  pageNumber = Constants.initialPageNumber;
  appConstant = new Constants();
  docAccessionKeyData = -1;
  verifiedMsPickKeydata = -1;
  GpId;
  sampleId;
  orderByItem = 'date';
  orderBy = 'desc';
  verifiedMsDescripKey = 0;
  verifiedMsPickKey = 0;
  modifyUserNamedata = '';
  exposureId = '';
  exposureIdNumber = '';
  exposureExistError: boolean = false;
  mSeriesData: any;
  mSeriesNbr = '';
  @ViewChild('exposureConfirmationClose', { static: false })
  exposureConfirmationCloseVc: ElementRef;
  @ViewChild('exposureSetAssociationclose', { static: false })
  exposureSetAssociationcloseVc: ElementRef;

  @ViewChild(MSeriesPickModalComponent, { static: false })
  public mSeriesPickModalComponent: MSeriesPickModalComponent;

  loggedInStatus = localStorage.getItem('userID') != null;

  role = localStorage.getItem('role');
  canVerify =
    localStorage.getItem('hasPGRole') == 'TRUE' ||
    (this.role && ['DB Administrator'].indexOf(this.role) > -1);
  canEditOrAdd =
    this.role &&
    ['Business Administrator', 'Data Entry', 'Business User'].indexOf(
      this.role
    ) < 0;

  public cancelDeleteRow: any;
  public modifyUserName: any;

  editPickIndicator;
  editDescriptionIndicator;
  pickToDelete;
  descriptionToDelete;

  constructor(
    public activatedRoute: ActivatedRoute,
    public router: Router,
    public service: MseriesSampleInformationService,
    public toastrService: ToastrService,
    public location: Location
  ) {}

  ngOnInit() {
    this.activatedRoute.params.subscribe((params) => {
      if (params.id) {
        this.verifiedMsIndexKey = params.id;
        this.sampleId = params.name;

        this.service.MSeriesSampleIDText = params.id;
        this.service.ProjectSampleIDText = params.name;
      }
    });

    this.getMsummaryInfo();
    this.getpicklist();
    this.getdescriptionList();
  }

  ngOnChanges() {
    if (
      this.service.thisdescdel == 'true' ||
      this.service.thipicdelete == 'true'
    ) {
      this.getpicklist();
      this.getdescriptionList();
    }
  }

  Update(record) {
    if (record.key == -1) {
      this.mSeriesPickModalComponent.createForm();
    }
    this.verifiedMsPickKeydata = record.key;
    this.editPickIndicator = record.indicator;
    if (record.key != -1) {
      this.mSeriesPickModalComponent.bindpickforUpdate(
        this.verifiedMsPickKeydata,
        record.indicator
      );
    }
  }

  UpdateDescription(docAccessionKey, obj?) {
    if (this.service.fetchDescriptionTrigger) {
      this.service.fetchDescriptionTrigger = false;
    } else {
      this.service.fetchDescriptionTrigger = true;
    }
    this.service.verifiedMsDescriptionKey = docAccessionKey;
    if (obj) this.editDescriptionIndicator = obj.indicator;
  }

  verify() {
    this.service
      .verify({
        indexKey: this.verifiedMsIndexKey,
        createUserName: localStorage.getItem('userID'),
      })
      .then((res) => {
        if (res.Status == 'Success') {
          this.toastrService.success(res.Message, 'Verify Confirmation');
          this.getMsummaryInfo();
          this.getpicklist();
          this.getdescriptionList();
        } else {
          this.toastrService.error(res.Message, 'Verify Confirmation');
        }
      });
  }

  deletepick(obj) {
    this.pickToDelete = obj;
    this.verifiedMsPickKey = obj.verifiedMsPickKey;
    this.verifiedMsDescripKey = -1;
    this.service.key = this.verifiedMsPickKey;
    this.service.dockey = this.verifiedMsDescripKey;
    this.modifyUserNamedata = localStorage.getItem('userID');
  }

  deleterow() {
    if (this.pickToDelete) {
      if (this.pickToDelete.indicator == 'stagingRecord') {
        const data = {
          stgMsPickKey: Util.getBlankIfIsNull(this.pickToDelete.key),
          modifyUserName: localStorage.getItem('userID'),
        };
        this.service.deletemseriespickrowStg(data).then((response) => {
          if (response) {
            this.toastrService.success(
              this.appConstant.DataDeletedSucessMsg,
              'Sample Pick'
            );
            this.getpicklist();
          }
        });
      } else {
        const data = {
          verifiedMsPickKey: this.pickToDelete.key,
          modifyUserName: localStorage.getItem('userID'),
        };
        this.service.deletemseriespickrow(data).then((response) => {
          if (response) {
            this.toastrService.success(
              this.appConstant.DataDeletedSucessMsg,
              'Sample Pick'
            );
            this.getpicklist();
          }
        });
      }
    }

    if (this.descriptionToDelete) {
      if (this.descriptionToDelete.indicator == 'Y') {
        const data = {
          verifiedMsDescripKey: Util.getBlankIfIsNull(
            this.descriptionToDelete.verifiedMsDescripKey
          ),
          modifyUserName: localStorage.getItem('userID'),
        };
        this.service.deletemseriesdescriptionrow(data).then((response) => {
          if (response) {
            this.toastrService.success(
              this.appConstant.DataDeletedSucessMsg,
              'Sample Description'
            );
            this.getdescriptionList();
          }
        });
      } else {
        // const data = {
        //   stgMsDescripKey: Util.getBlankIfIsNull(
        //     this.descriptionToDelete.verifiedMsDescripKey
        //   ),
        // };
        const data = {
          stgMsDescrip: {
            stgMsDescriptionKey: this.descriptionToDelete.verifiedMsDescripKey,
          },
        };
        this.service.deletemseriesdescriptionrowStg(data).then((response) => {
          if (response) {
            this.toastrService.success(
              this.appConstant.DataDeletedSucessMsg,
              'Sample Description'
            );
            this.getdescriptionList();
          }
        });
      }
    }

    if (this.verifiedMsDescripKey != -1) {
    }
  }

  displayCounter(count) {
    this.getpicklist();
  }

  deletedescription(obj) {
    this.descriptionToDelete = obj;
    this.verifiedMsDescripKey = obj.verifiedMsDescripKey;
    this.verifiedMsPickKey = -1;
    this.modifyUserNamedata = localStorage.getItem('userID');
    this.service.key = this.verifiedMsPickKey;
    this.service.dockey = this.verifiedMsDescripKey;
  }

  getBoreholeSampleProcessingSummary() {}

  openReport() {
    const date = new Date();
    const data = this.getfilerforOpenReport();
    this.service.exportTopdfMSeriesReport(data).then((response) => {
      if (response) {
        let url = Util.getExportFileURLWithIESupport(
          response,
          'application/octet-stream'
        );
        if (url) {
          var a: any = document.createElement('a');
          document.body.appendChild(a);
          a.style = 'display: none';
          a.href = url;
          a.download =
            'Mseries' + this.verifiedMsIndexKey + date.getSeconds() + '.pdf';
          a.click();
          window.URL.revokeObjectURL(url);
        }
      }
    });
  }

  getfilerforOpenReport() {
    const data = {
      verifiedMsIndexKey: Util.getBlankIfIsNull(this.verifiedMsIndexKey),
      pageNumber: this.pageNumber,
      orderByItem: '',
      orderBy: '',
      recordPerPage: this.appConstant.recordsPerPage,
    };
    return data;
  }

  verifySampleDescription(record) {
    this.service
      .verifySampleDescription(record.verifiedMsDescripKey)
      .then((response) => {});
  }

  getpicklist() {
    const data = this.getfilerpicklistData();
    this.service.getMseriessummarypicklist(data).then((response) => {
      if (response) {
        this.picklist = response;
        this.totalItems = response.totalItems;
        // this.service.getMseriessummarypicklist2(data).then((response2) => {
        //   this.picklist['contents'] = this.picklist['contents'].concat(
        //     response2.contents
        //   );
        //   this.totalItems += response.totalItems;
        // });
      }
    });
  }
  refreshPageData() {
    //window.location.reload();
    this.getdescriptionList();
  }
  getdescriptionList() {
    const data = this.getfilerdescriptionlistData();
    this.service.getMseriessummarydescriptionlist(data).then((response) => {
      if (response) {
        this.descriptionlist = response;
        this.totalItemsdescription = response.totalItems;
      }
    });
  }

  getMsummaryInfo() {
    const data = this.getfilerforData();
    this.service.getMseriessamplesummary(data).then((response) => {
      if (response) {
        this.MseiessummaryInformation = response;
        this.mSeriesNbr = response.mSeriesNbr;
        this.MseiessummaryInformation['indexFossilDisplay'] = '';
        for (var i = 0; i < response.indexFossils.length; i++) {
          this.MseiessummaryInformation['indexFossilDisplay'] +=
            response.indexFossils[i].speciesText + ', ';
        }
        this.exposureId = response.exposureId;
      }
    });
  }

  getfilerforData() {
    const data = {
      verifiedMsIndexKey: Util.getBlankIfIsNull(this.verifiedMsIndexKey),
    };
    return data;
  }

  getfilerpicklistData() {
    const data = {
      verifiedMsIndexKey: Util.getBlankIfIsNull(this.verifiedMsIndexKey),
      pageNumber: this.pageNumber,
      orderByItem: Util.getBlankIfIsNull(this.orderByItem),
      orderBy: Util.getBlankIfIsNull(this.orderBy),
      recordPerPage: this.appConstant.recordsPerPage,
    };
    return data;
  }

  getfilerdescriptionlistData() {
    const data = {
      verifiedMsIndexKey: Util.getBlankIfIsNull(this.verifiedMsIndexKey),
      pageNumber: this.pageNumber,
      orderByItem: Util.getBlankIfIsNull('geologist'),
      orderBy: Util.getBlankIfIsNull('DESC'),
      recordPerPage: this.appConstant.recordsPerPage,
    };
    return data;
  }

  pageChanged(event: any) {
    this.pageNumber = event.page;
    this.getpicklist();
  }

  pageChangeddesc(event: any) {
    this.pageNumber = event.page;
    this.getdescriptionList();
  }

  isExposureExist() {
    let geologicExposIndexKey = 0;
    if (this.exposureIdNumber) {
      this.service.exposureExist2(this.exposureIdNumber).then((response) => {
        if (response) {
          geologicExposIndexKey = response.geologicExposIndexKey;
          this.service
            .getMsGeneralDetail(this.verifiedMsIndexKey, 'vhIndex')
            .then((response) => {
              this.mSeriesData = new MseriesSampleInformationModel(response);
              this.mSeriesData.generalTab.exposureId = this.exposureIdNumber;
              const data = this.mSeriesData.getSaveData(
                this.mSeriesData,
                'vhIndex'
              );
              data['verifiedMsIndexe']['geologicExposIndexe'][
                'geologicExposIndexKey'
              ] = geologicExposIndexKey;
              this.service.saveMseriesInformation(data, 'vhIndex').then(
                (response) => {
                  if (response) {
                    this.exposureExistError = false;
                    this.exposureConfirmationCloseVc.nativeElement.click();
                    this.exposureSetAssociationcloseVc.nativeElement.click();
                    window.location.reload();
                  }
                },
                (error: any) => {}
              );
            });
        } else {
          this.exposureExistError = true;
        }
      });
    }
  }

  closeModal() {
    this.exposureIdNumber = '';
    this.exposureExistError = false;
  }
}
