import {
  Component,
  OnInit,
  Input,
  ElementRef,
  ViewChild,
  EventEmitter,
  Output,
} from '@angular/core';
import { DropdownOptionConfig } from '@components/Common/dropdown/dropdown';
import { MyDatePickerModule } from 'mydatepicker';
import { Constants } from '../../../../Constants/app.constants';
import { BoreholeInformationService } from '../../borehole-information.service';
import { Util } from '@util/app.util';
import { ToastrService } from 'ngx-toastr';
import { Router, ActivatedRoute, ActivationStart } from '@angular/router';
import { ConflictDetailsModel } from '../conflicts-details-modal/conflict-details-model';

@Component({
    selector: 'app-conflicts-details-modal',
    templateUrl: './conflicts-details-modal.component.html',
    styles: [],
    standalone: false
})
export class ConflictsDetailsModalComponent implements OnInit {
  //Region Properties
  @Input() InventoryQaData: any;
  @Output() refreshSignal = new EventEmitter();
  @ViewChild('closeAddExpenseModal', { static: false }) closeModal: ElementRef;
  @ViewChild('openModal', { static: false }) openModal: ElementRef;

  public wellNumber: any;
  public appConstant = new Constants();
  public conflictDetails: any;
  public formSubmitStatus = false;
  public DUWNOFlag: any = '';
  public conflictType = '';
  public resolvedInvalidDateMsg = '';
  public reportedInvalidDateMsg = '';
  public resolvedInvalidDateFlag = false;
  public reportedInvalidDateFlag = false;
  isBtnDisable: boolean = false;
  screenName;

  constructor(
    public toastrService: ToastrService,
    public service: BoreholeInformationService,
    public activatedRoute: ActivatedRoute
  ) {}

  ngOnInit() {
    this.appConstant.ConflictConfig.isRequired = true;
    this.conflictDetails = new ConflictDetailsModel();
    if (location.href.indexOf('AdditionalWell') != -1) {
      this.screenName = 'AdditionalWell';
    } else {
      this.screenName = 'InventoryWell';
    }
  }
  ngOnChanges(newData) {
    if (newData.InventoryQaData.currentValue) {
      this.wellNumber = newData.InventoryQaData.currentValue.boreholeNbr;
      this.conflictDetails.verifiedBhIndexeKey = this.InventoryQaData.verifiedBhIndexKey;
      this.conflictDetails.verifiedBhQueueKey = this.InventoryQaData.verifiedBhQueueKey;

      if (newData.InventoryQaData.currentValue.inventoryQaKey != 0) {
        this.fetchConflictDetail();
      }
    }
  }
  fetchConflictDetail() {
    this.service
      .getConflictDetailByInventoryQaKey(this.InventoryQaData.inventoryQaKey)
      .then((response) => {
        this.conflictDetails = new ConflictDetailsModel(response);
      });
  }
  getAltWellId(data) {
    this.conflictDetails.dualConflictAltIdNbr = data.number;
    if (this.screenName == 'AdditionalWell') {
      this.conflictDetails.verifiedBhQueueKey2 = data.key;
    } else {
      this.conflictDetails.verifiedBhIndexeKey2 = data.key;
    }

    //this.saveConflictData(this.DUWNOFlag = 'other');
    this.saveConflictDetails();
  }
  saveConflictData(flag?) {
    this.DUWNOFlag = '';
    if (!flag) {
      this.formSubmitStatus = true;
      if (this.resolvedInvalidDateFlag) {
        this.resolvedInvalidDateMsg = this.appConstant.invalidDateMessage;
      }
      if (this.reportedInvalidDateFlag) {
        this.reportedInvalidDateMsg = this.appConstant.invalidDateMessage;
      }

      if (
        !this.resolvedInvalidDateFlag &&
        !this.reportedInvalidDateFlag &&
        this.conflictDetails.remarkText != '' &&
        this.conflictDetails.inventoryQaTypeCodeKey != '' &&
        this.conflictDetails.foundBy != '' &&
        this.conflictDetails.conflictFoundDate
      ) {
        if (this.conflictDetails.resolutionText != '') {
          if (
            this.conflictDetails.resolvedBy == '' ||
            !this.conflictDetails.resolvedDate
          ) {
            return;
            // alert('Resolved By and On are mandatory fields, if the Resolution field is entered');
          }
        }
        if (this.conflictType.includes('DUWNO')) {
          this.DUWNOFlag = 'DUWNO';
          return;
        }
        if (flag == 'save' && this.InventoryQaData.inventoryQaKey) {
          this.saveConflictDetails();
        } else if (this.InventoryQaData.inventoryQaKey) {
        } else {
          this.saveConflictDetails();
        }
        // else {
        // 	this.DUWNOFlag = 'other';
        // 	return;
        // }
      }
    } else {
      if (flag == 'save' && this.InventoryQaData.inventoryQaKey) {
        this.saveConflictDetails();
      }
    }
  }
  saveConflictDetails() {
    this.isBtnDisable = true;
    let data = this.conflictDetails.getDataForSave(this.screenName);

    // if (this.conflictDetails.inventoryQaKey) {
    //   data.inventoryQaKey = this.conflictDetails.inventoryQaKey;
    //   data.modifyUserName = localStorage.getItem('userID');
    // } else {
    //   data.createUserName = localStorage.getItem('userID');
    // }
    // this.service.saveConflictDetail(data).then(
    //   (response) => {
    //     if (response.error) {
    //       this.toastrService.error(
    //         response.error.message,
    //         'Borehole Conflict  Detail'
    //       );
    //     } else if (response.Status == 'Error') {
    //       this.toastrService.error(
    //         response.Message,
    //         'Borehole Conflict  Detail'
    //       );
    //     } else if (response.Status == 'Success') {
    //       this.toastrService.success(
    //         response.Message,
    //         'Borehole Conflict  Detail'
    //       );
    //       this.refreshSignal.emit();
    //       this.closeModal.nativeElement.click();
    //     }
    //     this.isBtnDisable = false;
    //   },
    //   (error) => {
    //     this.isBtnDisable = false;
    //   }
    // );
  }

  doSave() {
    this.formSubmitStatus = true;
    if (this.conflictDetails.inventoryQaTypeCodeKey == '') return;
    if (this.conflictDetails.remarkText == '') return;
    if (this.conflictDetails.foundBy == '') return;
    if (
      !this.conflictDetails.conflictFoundDate &&
      this.reportedInvalidDateMsg == ''
    )
      return;
    if (
      this.conflictDetails.resolutionText != '' &&
      this.conflictDetails.resolvedBy == ''
    )
      return;
    if (
      this.conflictDetails.resolutionText != '' &&
      !this.conflictDetails.resolvedDate
    )
      return;

    let data = this.conflictDetails.getDataForSave(this.screenName);
    if (this.conflictDetails.inventoryQaKey) {
      data.inventoryQaKey = this.conflictDetails.inventoryQaKey;
      data.modifyUserName = localStorage.getItem('userID');
    } else {
      data.createUserName = localStorage.getItem('userID');
    }
    this.service.saveConflictDetail(data).then(
      (response) => {
        if (response.error) {
          this.toastrService.error(
            response.error.message,
            'Borehole Conflict  Detail'
          );
        } else if (response.Status == 'Error') {
          this.toastrService.error(
            response.Message,
            'Borehole Conflict  Detail'
          );
        } else if (response.Status == 'Success') {
          this.toastrService.success(
            response.Message,
            'Borehole Conflict  Detail'
          );
          this.refreshSignal.emit();
          this.closeModal.nativeElement.click();
        }
        this.isBtnDisable = false;
      },
      (error) => {
        this.isBtnDisable = false;
      }
    );
  }

  handleConflictTypeChange() {
    if (this.conflictDetails.inventoryQaTypeCodeKey == 'DUWNO')
      this.openModal.nativeElement.click();
  }

  resetDefaultValue() {
    this.formSubmitStatus = false;
    this.DUWNOFlag = '';
    this.conflictDetails = new ConflictDetailsModel();
  }

  getConflictTypeName(name) {
    this.conflictType = name;
  }

  checkConflictType() {}

  validateResolvedDate(date) {
    this.resolvedInvalidDateMsg = '';
    if (date.value != '' && !date.valid) {
      this.resolvedInvalidDateFlag = true;
    } else this.resolvedInvalidDateFlag = false;
  }
  validateReportedDate(date) {
    this.reportedInvalidDateMsg = '';
    if (date.value != '' && !date.valid) {
      this.reportedInvalidDateFlag = true;
    } else this.reportedInvalidDateFlag = false;
  }
}
