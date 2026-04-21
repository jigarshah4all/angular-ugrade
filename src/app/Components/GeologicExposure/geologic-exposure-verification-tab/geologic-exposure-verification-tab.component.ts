import {
  Component,
  OnInit,
  Input,
  ViewChild,
  Output,
  EventEmitter,
} from '@angular/core';
import { Constants } from '../../../Constants/app.constants';
import { Router, ActivatedRoute, ActivationStart } from '@angular/router';
import { GeologicExposureService } from '../geologic-exposure.service';
import { GeologicExposureInformationModel } from '@components/GeologicExposure/Model/geologic-exposure-information.model';
import { AlertModule } from 'ngx-bootstrap/alert';
import { UserRoleEnum } from '@constant/userRoleEnum';
import { ToastrService } from 'ngx-toastr';
import { GeVerificationDetailModalComponent } from '../VerificationModals/ge-verification-detail-modal/ge-verification-detail-modal.component';

@Component({
    selector: 'app-geologic-exposure-verification-tab',
    templateUrl: './geologic-exposure-verification-tab.component.html',
    standalone: false
})
export class GeologicExposureVerificationTabComponent implements OnInit {
  @Input() fetchGeologicExposureDetailWithThisBinding;
  public showModal = false;
  public geologicExposureData = {} as GeologicExposureInformationModel;
  public geologicExposIndexKey = '';
  public page = Constants.initialPageNumber;
  public orderByItem = 'date';
  public orderBy = Constants.orderByDesc;
  public totalItems = '';
  public totalPages = '';
  public verificationTabDataList: any = [];
  public tempIndex: any;
  public InventoryQaData: any;
  public appConstant = new Constants();
  UserRoleEnum = UserRoleEnum;

  public verificationData: any;
  @Output() public verificationDataSubmittedForward = new EventEmitter();

  @ViewChild(GeVerificationDetailModalComponent, { static: false })
  public geVerificationDetailModalComponent: GeVerificationDetailModalComponent;

  constructor(
    public service: GeologicExposureService,
    public activatedRoute: ActivatedRoute,
    public toastrService: ToastrService
  ) {}

  ngOnInit() {
    this.service.geologicExposureData = new GeologicExposureInformationModel();
    this.activatedRoute.params.subscribe((param) => {
      this.geologicExposIndexKey = param.id;
      if (this.geologicExposIndexKey) {
        this.fetchVerificationTabList();
      }
    });
  }

  verificationDataSubmitted(event) {
    this.verificationDataSubmittedForward.emit(event);
  }

  parseInt(param) {
    return parseInt(param);
  }

  fetchVerificationTabList() {
    this.service
      .getVerificationTabDetailsList(
        this.geologicExposIndexKey,
        this.page,
        this.orderBy,
        this.orderByItem,
        this.appConstant.minRecordsPerPage
      )
      .then((response) => {
        this.verificationTabDataList = response.contents;
        this.totalItems = response.totalItems;
        this.totalPages = response.totalPages;
      });
  }

  checkStatus(id?) {
    this.service.VerificationId = id;
    this.geVerificationDetailModalComponent.fetchData();
  }

  confirmDeleteModal(index) {
    this.tempIndex = index;
  }

  deleteVerification(id: any) {
    if (
      confirm(
        'You are about to permanently delete the record. Are you sure wanting to continue ?'
      )
    ) {
      this.service.deleteVerificationDetails(id).then((response) => {
        if (response.error) {
          this.toastrService.error(this.appConstant.DataDeleteFailureMsg);
        } else if (response.Status == 'Error') {
          this.toastrService.error(this.appConstant.DataDeleteFailureMsg);
        } else if (response.Status == 'Success') {
          this.toastrService.success(this.appConstant.DataDeletedSucessMsg);
          this.fetchVerificationTabList();
        }
      });
    }
  }

  displayVerificationList(count) {
    this.fetchVerificationTabList();
  }
}
