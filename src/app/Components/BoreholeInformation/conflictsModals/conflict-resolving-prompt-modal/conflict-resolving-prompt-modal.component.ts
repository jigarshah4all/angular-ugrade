import {
  Component,
  OnInit,
  Output,
  ViewChild,
  EventEmitter,
  ElementRef,
  SimpleChange,
} from '@angular/core';
import { BoreholeInformationService } from '../../borehole-information.service';
@Component({
    selector: 'app-conflict-resolving-prompt-modal',
    templateUrl: './conflict-resolving-prompt-modal.component.html',
    styles: [],
    standalone: false
})
export class ConflictResolvingPromptModalComponent implements OnInit {
  //# Region properties
  public header = '';
  public message = 'What is the second W number?';
  public wellNumber = '';
  // public invalidInputMSg =
  //   'Please enter a valid well number. Are you sure you want to save?';
  public invalidInputMSg = 'Not a valid well number';
  public invalidInput = false;
  public error = '';
  @Output() altWellId = new EventEmitter();
  @ViewChild('closeAddExpenseModal', { static: false }) closeModal: ElementRef;
  @ViewChild('inputButton', { static: false }) inputButton: ElementRef;
  @ViewChild('closeThis', { static: false }) closeThis: ElementRef;
  //End Region

  constructor(public service: BoreholeInformationService) {}

  ngOnInit() {
    if (location.href.indexOf('AdditionalWell') != -1) {
      this.message = 'What is the second wgi number?';
    } else {
      this.message = 'What is the second W number?';
    }
    this.error = '';
  }

  verifyWellNo() {
    this.invalidInput = false;
    this.error = '';
    if (location.href.indexOf('AdditionalWell') != -1) {
      this.service
        .getAltermateDesignationFromWgiNumber(this.wellNumber)
        .then((response) => {
          if (response && response.verifiedBhQueueKey) {
            this.altWellId.emit({
              number: this.wellNumber,
              key: response.verifiedBhQueueKey,
            });
            this.closeThis.nativeElement.click();
          } else {
            this.error = 'Please enter a valid well number';
            // if (
            //   confirm(
            //     'That is not an existing number. Are you sure you want to save?'
            //   )
            // ) {
            //   this.altWellId.emit({ number: this.wellNumber, key: '' });
            //   this.closeThis.nativeElement.click();
            //   //this.altWellId.emit(response.altWellId);
            // }
          }

          //{"altWellId":"1234","verifiedBhIndexKey":1}
          //if (!response) {
          //this.inputButton.nativeElement.click();
          //} else {
          //alert("Alt designation id is:" + response.altWellId);
          //this.altWellId.emit(response.altWellId);
          //this.closeModal.nativeElement.click();
          //}
          // this.wellNumber = '';
        });
    } else {
      this.service
        .getAltermateDesignationFromWellNumber(this.wellNumber)
        .then((response) => {
          if (response && response.verifiedBhIndexKey) {
            this.altWellId.emit({
              number: this.wellNumber,
              key: response.verifiedBhIndexKey,
            });
            this.closeThis.nativeElement.click();
          } else {
            this.error = 'Please enter a valid well number';
            // if (
            //   confirm(
            //     'That is not an existing number. Are you sure you want to save?'
            //   )
            // ) {
            //   this.altWellId.emit({ number: this.wellNumber, key: '' });
            //   this.closeThis.nativeElement.click();
            //   //this.altWellId.emit(response.altWellId);
            // }
          }

          //{"altWellId":"1234","verifiedBhIndexKey":1}
          //if (!response) {
          //this.inputButton.nativeElement.click();
          //} else {
          //alert("Alt designation id is:" + response.altWellId);
          //this.altWellId.emit(response.altWellId);
          //this.closeModal.nativeElement.click();
          //}
          // this.wellNumber = '';
        });
    }
  }
  saveWellId() {
    this.altWellId.emit(this.wellNumber);
    this.closeModal.nativeElement.click();
  }
  closeOkModal() {
    this.altWellId.emit(this.wellNumber);
    this.closeModal.nativeElement.click();
    //this.wellNumber='';
    //this.closeModal.nativeElement.click();
  }
}
