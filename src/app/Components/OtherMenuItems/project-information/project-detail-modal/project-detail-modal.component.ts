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
import { DatePipe } from '@angular/common';
import {
  FormGroup,
  FormControl,
  Validators,
  FormArray,
  FormBuilder,
} from '@angular/forms';
import { OtherMenuItemsService } from '@components/OtherMenuItems/othermenuitems.service';
import { IMyOptions, IMyDateModel } from 'mydatepicker';
import { ProjectDetailModel } from '@components/OtherMenuItems/project-information/project-detail-modal/project-detail-modal-model';
import { ToastrService } from 'ngx-toastr';
import { PublicationsListModalComponent } from '../../../Common/publications-list-modal/publications-list-modal.component';
//import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';

@Component({
    selector: 'app-project-detail-modal',
    templateUrl: './project-detail-modal.component.html',
    standalone: false
})
export class ProjectDetailModalComponent implements OnInit, OnChanges {
  appConstant = new Constants();
  @Input() internalProjectKey;
  @Input() scrollTop;
  @ViewChild('btnSampleProcessingclose', { static: false }) btnSampleProcessing: ElementRef;
  objprojectdetail = new ProjectDetailModel();

  @ViewChild(PublicationsListModalComponent, { static: false })
  public publicationsModal: PublicationsListModalComponent;

  @Output() valueChange = new EventEmitter();
  public formSubmitStatus = false;
  constructor(
    public service: OtherMenuItemsService,
    public toastrService: ToastrService
  ) {}
  endyearError = '';
  endYearValid = false;
  public validateData = true;
  deliverableToName = '';
  deliverableYear = '';
  docdata: any;
  loadInViewOrEdit: boolean;
  ngOnInit() {
    this.loadInViewOrEdit =
      localStorage.getItem('loadInViewOrEditFGS') == 'true';
    this.endYearValid = false;
    if (this.internalProjectKey == -1) {
      this.objprojectdetail = new ProjectDetailModel();
    } else {
      this.BinddocumentProcessingDetailsforUpdate();
    }
    if (
      this.objprojectdetail &&
      this.objprojectdetail.deliveryYearNbr &&
      this.objprojectdetail.deliveryYearNbr.length > 0
    ) {
      this.deliverableYear = this.objprojectdetail.deliveryYearNbr;
    }
    if (
      this.objprojectdetail &&
      this.objprojectdetail.deliveredToName &&
      this.objprojectdetail.deliveredToName.length > 0
    ) {
      this.deliverableToName = this.objprojectdetail.deliveredToName;
    }
  }
  ngOnChanges() {
    this.loadInViewOrEdit =
      localStorage.getItem('loadInViewOrEditFGS') == 'true';
    if (this.internalProjectKey == -1) {
      this.objprojectdetail = new ProjectDetailModel();
    } else if (this.internalProjectKey == -2) {
      this.internalProjectKey = JSON.parse(
        this.service.doubleEditBackupRecord
      ).internalProjectKey;
      this.BinddocumentProcessingDetailsforUpdate();
    } else {
      this.BinddocumentProcessingDetailsforUpdate();
    }
  }

  onPublicationsModalOpen() {
    // this.publicationsModal.selectedPublicationIds = this.objprojectdetail.publicationArray.map(
    //   (publication) => publication.internalPublicationKey
    // );
    // this.publicationsModal.selectedPublicationObjects = this.objprojectdetail.publicationArray.map(
    //   (publication) => ({
    //     title: publication.titleText,
    //     publication: publication.internalPublicationKey,
    //   })
    // );
  }

  getPublicationDetail(publicationData) {
    ////////
    // this.service
    //       .getPublications(this.geologicExposureId)
    //       .then((pubData) => {
    //         this.service.geologicExposureData.generalTab.publicationArray =
    //           pubData['contents'];
    //         this.service.geologicExposureData.generalTab.publicationType =
    //           `${
    //             this.service.geologicExposureData.generalTab.publicationArray
    //               .length
    //           } records: ` +
    //           this.service.geologicExposureData.generalTab.publicationArray
    //             .map(
    //               (publication) =>
    //                 `${publication.internalPublicationKey} - ${
    //                   publication.titleText
    //                 }`
    //             )
    //             .join(', ');
    //         this.publicationsModal.selectedPublicationIds = this.service.geologicExposureData.generalTab.publicationArray.map(
    //           (publication) => publication.internalPublicationKey
    //         );

    //         this.publicationsModal.selectedPublicationObjects = this.service.geologicExposureData.generalTab.publicationArray.map(
    //           (publication) => ({
    //             title: publication.titleText,
    //             publication: publication.internalPublicationKey,
    //           })
    //         );

    //       });
    //////

    // this.service.inventoryWellData.generalTab.publicationType =
    //   publicationData.publication;
    // const publications = publicationData.map((entry) => entry.publication);

    this.objprojectdetail.publicationArray = publicationData;

    // this.service.inventoryWellData.generalTab.publicationType.push(
    //   publicationData.publication
    // );
    // this.service.inventoryWellData.generalTab.bhPublicationAssocKey =
    //   publicationData.publication;
    this.objprojectdetail.bhPublicationAssocKey = publicationData;
    // this.service.inventoryWellData.generalTab.bhPublicationAssocKey.push(
    //   publicationData.publication
    // );
    // this.service.inventoryWellData.generalTab.internalPublicationKey =
    //   publicationData.publication;
    this.objprojectdetail.internalPublicationKey = publicationData;
    // this.service.inventoryWellData.generalTab.internalPublicationKey.push(
    //   publicationData.publication
    // );

    this.objprojectdetail.publicationType =
      `${this.objprojectdetail.publicationArray.length} records: ` +
      this.objprojectdetail.publicationArray
        .map(
          (publication) =>
            `${publication.internalPublicationKey} - ${publication.titleText}`
        )
        .join(', ');
  }
  deliverableChange(name: string) {
    if (this.objprojectdetail.deliveryYearNbr)
      this.deliverableYear = this.objprojectdetail.deliveryYearNbr.toString();
    this.deliverableToName = name;
    if (this.deliverableYear == '' && this.deliverableToName.length > 0) {
      this.validateData = false;
    } else if (
      this.deliverableYear.length > 3 &&
      this.deliverableToName.length > 0
    ) {
      this.validateData = true;
    } else if (this.deliverableYear == '' && this.deliverableToName == '') {
      this.validateData = true;
    } else if (this.deliverableYear.length < 4) {
      this.validateData = false;
    }
  }
  deliverableYearChange(year): void {
    if (this.objprojectdetail.deliveredToName)
      this.deliverableToName = this.objprojectdetail.deliveredToName.toString();
    if (year) this.deliverableYear = year.toString();
    if (!year) this.deliverableYear = '';
    if (this.deliverableYear == '' && this.deliverableToName.length > 0) {
      this.validateData = false;
    } else if (
      this.deliverableYear.length > 3 &&
      this.deliverableToName.length > 0
    ) {
      this.validateData = true;
    } else if (this.deliverableYear == '' && this.deliverableToName == '') {
      this.validateData = true;
    } else if (this.deliverableYear.length < 4) {
      this.validateData = false;
    }
    // if(year && year != null && year !=''){
    //   if(year.toString() && year.toString().length>3){
    //     this.validateData = true;
    //   }else{
    //     this.validateData = false;
    //   }
    // }else{
    //   this.validateData = true;
    // }
  }
  ongoingChange(check) {
    if (check) {
      this.endyearError = '';
      this.endYearValid = true;
      this.objprojectdetail.projectEndYearNbr = '';
    } else {
      this.endyearError = '';
      this.endYearValid = false;
    }
  }
  verifyEndYear() {
    if (this.objprojectdetail.ongoingProjectInd) {
      this.endYearValid = true;
    }
    if (
      this.objprojectdetail.projectEndYearNbr != null &&
      this.objprojectdetail.projectEndYearNbr.toString() &&
      this.objprojectdetail.projectEndYearNbr.toString().length > 3
    ) {
      this.endYearValid = true;
    }
  }
  savedetail() {
    this.formSubmitStatus = true;
    this.endYearValid = false;
    if (this.objprojectdetail.ongoingProjectInd) {
      this.endYearValid = true;
    }
    if (
      this.objprojectdetail.projectEndYearNbr != null &&
      this.objprojectdetail.projectEndYearNbr.toString() &&
      this.objprojectdetail.projectEndYearNbr.toString().length > 3
    ) {
      this.endYearValid = true;
    }
    if (
      Util.getBlankIfIsNull(this.objprojectdetail.projectEndYearNbr) &&
      this.objprojectdetail.startYearNbr >
        this.objprojectdetail.projectEndYearNbr
    )
      return;
    if (
      this.objprojectdetail.projectName.trim() != '' &&
      this.objprojectdetail.fgsPrincipalName.trim() != '' &&
      this.objprojectdetail.fgsProgramAreaKey != '' &&
      this.objprojectdetail.projectId.trim() != '' &&
      this.objprojectdetail.startYearNbr != ''
    ) {
      if (this.validateData && this.endYearValid) {
        this.getsavedata();
      }
    }
  }
  cancel() {
    this.internalProjectKey = -1;
    this.formSubmitStatus = false;
    this.objprojectdetail = new ProjectDetailModel();
  }
  getsavedata() {
    const data = this.getfilterdataforsave();
    if (data.projectPubAssoc.length == 0) {
      data.internalProject['publishedind'] = 'N';
    } else {
      data.internalProject['publishedind'] = 'Y';
    }
    this.service.saveprojectDetails(data).then((response) => {
      if (response.Status == 'Success') {
        this.toastrService.success(response.Message, 'Project Detail Modal');
        this.formSubmitStatus = false;
        this.objprojectdetail = new ProjectDetailModel();
        this.valueChanged();
        this.btnSampleProcessing.nativeElement.click();
        this.internalProjectKey = -1;
        this.publicationsModal.selectedPublicationIds = [];
        this.publicationsModal.selectedPublicationObjects = [];
      } else {
        this.toastrService.error(response.Message, 'Project Detail Modal');
      }
    });
  }

  BinddocumentProcessingDetailsforUpdate() {
    const data = this.getfilerforData();
    this.service.getDataforProjectUpdate(data).then((response) => {
      if (response) {
        this.docdata = response;
        this.objprojectdetail = this.docdata.internalProject;
        this.service.doubleEditBackupRecord = JSON.stringify(
          this.docdata.internalProject
        );

        this.objprojectdetail.projectEndYearNbr = this.docdata.internalProject.projectEndYearNbr;
        this.objprojectdetail.startYearNbr = this.docdata.internalProject
          .startYearNbr
          ? this.docdata.internalProject.startYearNbr
          : '';
        this.objprojectdetail.deliveryYearNbr = this.docdata.internalProject.deliveryYearNbr;

        this.objprojectdetail.fgsGrantNbr = this.docdata.internalProject.fgsGrantNbr;
        this.objprojectdetail.projectName = this.docdata.internalProject
          .projectName
          ? this.docdata.internalProject.projectName
          : '';
        this.internalProjectKey = this.docdata.internalProject.internalProjectKey;
        this.objprojectdetail.ongoingProjectInd = this.docdata.internalProject
          ? this.docdata.internalProject.ongoingProjectInd
            ? this.docdata.internalProject.ongoingProjectInd == 'Y' ||
              this.docdata.internalProject.ongoingProjectInd == true
            : false
          : false;
        this.objprojectdetail.fgsProgramAreaKey = this.docdata.internalProject.fgsProgramAreaKey;
        this.objprojectdetail.deliveredToName = this.docdata.internalProject.deliveredToName;
        this.objprojectdetail.projectPubAssoc = this.docdata.projectPubAssoc;
        this.objprojectdetail.shortName = this.docdata.internalProject.shortName;
        this.objprojectdetail.cooperatingAgency = this.docdata.cooperatingAgency;
        this.objprojectdetail.fgsPrincipalName = this.docdata.internalProject
          .fgsPrincipalName
          ? this.docdata.internalProject.fgsPrincipalName
          : '';
        this.objprojectdetail.projectId = this.docdata.internalProject.projectId
          ? this.docdata.internalProject.projectId
          : '';
        if (this.objprojectdetail.cooperatingAgency) {
          this.objprojectdetail.agencyName = this.objprojectdetail.cooperatingAgency.agencyName;
          this.objprojectdetail.cooperatingAgencyKey = this.objprojectdetail.cooperatingAgency.cooperatingAgencyKey;
        }

        this.objprojectdetail.publicationArray = response.projectPubAssoc;

        if (response.projectPubAssoc) {
          this.publicationsModal.selectedPublicationIds = response.projectPubAssoc.map(
            (publication) => publication.internalPublicationKey
          );

          this.publicationsModal.selectedPublicationObjects = response.projectPubAssoc.map(
            (publication) => ({
              title: publication.titleText,
              publication: publication.internalPublicationKey,
            })
          );

          this.objprojectdetail.publicationType =
            `${response.projectPubAssoc.length} record(s): ` +
            response.projectPubAssoc
              .map(
                (publication) =>
                  `${publication.pubAssignText} - ${publication.titleText}`
              )
              .join(', ');
        }

        this.objprojectdetail.internalProjectInd =
          this.docdata.internalProject.internalProjectInd == 'Y' ? true : false;
        this.objprojectdetail.comments = this.docdata.internalProject.commentText;
      }
    });
  }

  getfilerforData() {
    const data = {
      internalProjectKey: Util.getBlankIfIsNull(this.internalProjectKey),
    };
    return data;
  }
  close() {
    this.internalProjectKey = -1;
  }
  endyearChange(year: string) {
    if (year == '' || year == null) {
      this.endYearValid = true;
      this.endyearError = '';
    }
    if (year && year.toString() && year.toString().length > 3) {
      if (new Date().getFullYear().toString() > year) {
        this.endyearError = '*End year should be current year or future year';
        this.endYearValid = false;
      } else {
        this.endyearError = '';
        this.endYearValid = true;
      }
    } else if (year && year.toString() && year.toString().length > 0) {
      this.endyearError = '*End year should be current year or future year';
      this.endYearValid = false;
    }
  }
  getfilterdataforsave() {
    var now = new Date();
    var datetime =
      now.getMonth() + 1 + '/' + now.getDate() + '/' + now.getFullYear();
    datetime +=
      ' ' + now.getHours() + ':' + now.getMinutes() + ':' + now.getSeconds();
    let ongoingProjectIndval;
    if (this.objprojectdetail.ongoingProjectInd == true) {
      ongoingProjectIndval = 'Y';
    } else {
      ongoingProjectIndval = 'N';
    }
    if (this.internalProjectKey == -1) {
      const data = {
        internalProject: {
          createTs: datetime,
          modifyTs: datetime,
          shortName: Util.getBlankIfIsNull(this.objprojectdetail.shortName),
          projectName: Util.getBlankIfIsNull(this.objprojectdetail.projectName),
          fgsPrincipalName: Util.getBlankIfIsNull(
            this.objprojectdetail.fgsPrincipalName
          ),
          fgsProgramAreaCode: {
            fgsProgramAreaKey: Util.getBlankIfIsNull(
              this.objprojectdetail.fgsProgramAreaKey
            ),
          },
          fileStorePathCode: { fileStorePathKey: 'FGS-P1' },
          projectId: Util.getBlankIfIsNull(this.objprojectdetail.projectId),
          startYearNbr: Util.getBlankIfIsNull(
            this.objprojectdetail.startYearNbr
          ),
          deliveryYearNbr: Util.getBlankIfIsNull(
            this.objprojectdetail.deliveryYearNbr
          ),
          deliveredToName: Util.getBlankIfIsNull(
            this.objprojectdetail.deliveredToName
          ),
          fgsGrantNbr: Util.getBlankIfIsNull(this.objprojectdetail.fgsGrantNbr),
          createUserName: localStorage.getItem('userID'),
          ongoingProjectInd: ongoingProjectIndval,
          internalProjectInd: this.objprojectdetail.internalProjectInd
            ? 'Y'
            : 'N',
          modifyUserName: localStorage.getItem('userID'),
          commentText: this.objprojectdetail.comments,
        },

        // projectPubAssoc: {
        //   createTs: datetime,
        //   modifyTs: datetime,
        //   internalPublication: { internalPublicationKey: '2' },
        //   createUserName: localStorage.getItem('userID'),
        //   modifyUserName: localStorage.getItem('userID'),
        // },
        projectPubAssoc: [],
      };
      if (this.objprojectdetail.agencyName != '') {
        data['cooperatingAgency'] = {
          createTs: datetime,
          modifyTs: datetime,
          agencyName: Util.getBlankIfIsNull(this.objprojectdetail.agencyName),
          createUserName: localStorage.getItem('userID'),
          modifyUserName: localStorage.getItem('userID'),
          cooperatingAgencyKey: this.objprojectdetail.cooperatingAgencyKey,
        };
      }
      if (ongoingProjectIndval != 'Y') {
        this.objprojectdetail.projectEndYearNbr = '';
        // data['projectEndYearNbr'] = Util.getBlankIfIsNull(
        //   this.objprojectdetail.projectEndYearNbr
        // );
      }
      data.projectPubAssoc = [];
      for (let i = 0; i < this.objprojectdetail.publicationArray.length; i++) {
        let record = this.objprojectdetail.publicationArray[i];
        data.projectPubAssoc.push({
          projectPubAssocKey: record.projectPubAssocKey,
          internalPublication: {
            internalPublicationKey: record.internalPublicationKey,
          },
          createUserName: localStorage.getItem('userID'),
        });
      }

      return data;
    } else {
      if (this.objprojectdetail.agencyName !== '') {
        this.objprojectdetail['cooperatingAgency'] = {
          modifyTs: datetime,
          agencyName: Util.getBlankIfIsNull(this.objprojectdetail.agencyName),
          createTs: datetime,
          createUserName: localStorage.getItem('userID'),
          modifyUserName: localStorage.getItem('userID'),
          cooperatingAgencyKey: this.objprojectdetail.cooperatingAgencyKey,
        };
        // this.objprojectdetail['cooperatingAgency']['modifyTs'] = datetime;
        // this.objprojectdetail['cooperatingAgency'][
        //   'agencyName'
        // ] = this.objprojectdetail.agencyName;
        // this.objprojectdetail['cooperatingAgency']['createTs'] = datetime;
        // this.objprojectdetail['cooperatingAgency'][
        //   'createUserName'
        // ] = localStorage.getItem('userID');
        // this.objprojectdetail['cooperatingAgency'][
        //   'modifyUserName'
        // ] = localStorage.getItem('userID');

        // (this.objprojectdetail.cooperatingAgency.modifyTs = datetime),
        //   (this.objprojectdetail.cooperatingAgency.agencyName = this.objprojectdetail.agencyName);
        // (this.objprojectdetail.cooperatingAgency.createTs = datetime),
        //   (this.objprojectdetail.cooperatingAgency.createUserName = localStorage.getItem(
        //     'userID'
        //   )),
        //   (this.objprojectdetail.cooperatingAgency.modifyUserName = localStorage.getItem(
        //     'userID'
        //   ));
      }

      const data = {
        internalProject: {
          internalProjectKey: this.internalProjectKey,
          createTs: datetime,
          modifyTs: datetime,
          shortName: Util.getBlankIfIsNull(this.objprojectdetail.shortName),
          projectName: Util.getBlankIfIsNull(this.objprojectdetail.projectName),
          fgsPrincipalName: Util.getBlankIfIsNull(
            this.objprojectdetail.fgsPrincipalName
          ),
          fgsProgramAreaCode: {
            fgsProgramAreaKey: Util.getBlankIfIsNull(
              this.objprojectdetail.fgsProgramAreaKey
            ),
          },
          fileStorePathCode: { fileStorePathKey: 'FGS-P1' },
          projectId: Util.getBlankIfIsNull(this.objprojectdetail.projectId),
          startYearNbr: Util.getBlankIfIsNull(
            this.objprojectdetail.startYearNbr
          ),

          deliveryYearNbr: Util.getBlankIfIsNull(
            this.objprojectdetail.deliveryYearNbr
          ),
          deliveredToName: Util.getBlankIfIsNull(
            this.objprojectdetail.deliveredToName
          ),
          fgsGrantNbr: Util.getBlankIfIsNull(this.objprojectdetail.fgsGrantNbr),
          createUserName: localStorage.getItem('userID'),
          ongoingProjectInd: ongoingProjectIndval,
          internalProjectInd: this.objprojectdetail.internalProjectInd
            ? 'Y'
            : 'N',
          modifyUserName: localStorage.getItem('userID'),
          commentText: this.objprojectdetail.comments,
          projectEndYearNbr: Util.getBlankIfIsNull(
            this.objprojectdetail.projectEndYearNbr
          ),
        },

        // projectPubAssoc: {
        //   projectPubAssocKey: this.objprojectdetail.projectPubAssoc
        //     ? this.objprojectdetail.projectPubAssoc.projectPubAssocKey
        //     : '',
        //   createTs: datetime,
        //   modifyTs: datetime,
        //   internalPublication: { internalPublicationKey: '2' },
        //   createUserName: localStorage.getItem('userID'),
        //   modifyUserName: localStorage.getItem('userID'),
        // },
        projectPubAssoc: [],
      };

      if (
        this.objprojectdetail.cooperatingAgency &&
        this.objprojectdetail.cooperatingAgency.agencyName
      ) {
        data['cooperatingAgency'] = this.objprojectdetail.cooperatingAgency;
      }

      if (ongoingProjectIndval != 'Y') {
        data['projectEndYearNbr'] = Util.getBlankIfIsNull(
          this.objprojectdetail.projectEndYearNbr
        );
      }

      data.projectPubAssoc = [];
      for (var i = 0; i < this.objprojectdetail.publicationArray.length; i++) {
        let record = this.objprojectdetail.publicationArray[i];
        data.projectPubAssoc.push({
          projectPubAssocKey: record.projectPubAssocKey,
          internalPublication: {
            internalPublicationKey: record.internalPublicationKey,
          },
          createUserName: localStorage.getItem('userID'),
        });
      }

      return data;
    }
  }

  valueChanged() {
    this.valueChange.emit(null);
  }
}
