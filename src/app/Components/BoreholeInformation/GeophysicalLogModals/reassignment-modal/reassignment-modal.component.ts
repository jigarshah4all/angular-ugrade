import {
  Component,
  OnInit,
  Input,
  ViewChild,
  ElementRef,
  Output,
  EventEmitter,
} from '@angular/core';
import { BoreholeInformationService } from '@components/BoreholeInformation/borehole-information.service';
import { ToastrService } from 'ngx-toastr';
import { Constants } from '@constant/app.constants';

@Component({
    selector: 'app-reassignment-modal',
    templateUrl: './reassignment-modal.component.html',
    styles: [],
    standalone: false
})
export class ReassignmentModalComponent implements OnInit {
  //#Region properties
  @ViewChild('reassignmentcloseModal', { static: false }) closeModal: ElementRef;

  @Input() designation: any;
  @Input() gplInfo: any;
  @Input() logsDetailData: any;
  @Output() closeModalFlag = new EventEmitter();
  @Output() refreshSignal = new EventEmitter();
  @Input() message: any;
  @Input() isShowHideYesOrNo: boolean;
  appConstant = new Constants();
  public showDocModal = false;

  //End Region
  constructor(
    public service: BoreholeInformationService,
    public toastrService: ToastrService
  ) {}

  ngOnInit() {}

  clickOnYes() {
    this.showDocModal = true;
    this.closeModalFlag.emit();
    this.closeModal.nativeElement.click();

    //this.service.reAssignLogsToNewDesignationNumber(this.designation, this.logsDetailData.verifiedBhIndexKey, this.logsDetailData.verifiedBhQueueKey, localStorage.getItem("userID")).then((response) => {
    //  if (response){
    //    this.toastrService.success(this.appConstant.DataSaveSucessMsg);
    //  }
    //}, (error) => {
    //  if (error){
    //    this.toastrService.error(this.appConstant.DataSaveFailureMsg);
    //  }
    // });
  }

  clickOnNo() {
    this.closeModal.nativeElement.click();
  }
  refreshSignals() {
    this.refreshSignal.emit();
  }
}
