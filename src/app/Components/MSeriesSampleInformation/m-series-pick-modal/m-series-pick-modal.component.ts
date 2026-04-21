import {
  Component,
  OnInit,
  Input,
  OnChanges,
  Output,
  EventEmitter,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { Util } from '@util/app.util';
import { Router, ActivatedRoute } from '@angular/router';
import { Constants } from '@constant/app.constants';
import { DatePipe } from '@angular/common';
import {
  UntypedFormGroup,
  UntypedFormControl,
  Validators,
  FormArray,
  UntypedFormBuilder,
} from '@angular/forms';
import { MseriesSampleInformationService } from '@components/MSeriesSampleInformation/mseries-sample-information.service';

import { IMyOptions, IMyDateModel } from 'mydatepicker';
import { ToastrService } from 'ngx-toastr';
import { debounceTime } from 'rxjs/operators';
@Component({
    selector: 'app-m-series-pick-modal',
    templateUrl: './m-series-pick-modal.component.html',
    styles: [],
    standalone: false
})
export class MSeriesPickModalComponent implements OnInit, OnChanges {
  geologictimeunit;
  formationgroup: any;
  formationUnitCode: any;
  toDepthNbr: any;
  fromDepthNbr: any;
  @Input() header = 'M Series Sample Pick Details';
  @ViewChild('closeModal', { static: false }) closeModal: ElementRef;
  @Input() ID;
  @Input() verifiedMsPickKey: any;
  @Input() verifiedMsIndexKey: any;
  @Input() indicator;
  @Input() mSeriesNbr;
  @Output() valueChange = new EventEmitter();
  GeologiList: any[];
  FormationList: any[];
  GeologicTimeFilterList: any[];
  FormationGroupList: any[];
  GeologicUnitFilter: any[];
  geomorphologicalData: any[];
  docdata: any;
  deliveryDate;
  sub;
  form;
  geologistKey = '';
  topDepthStartNbr;
  bottomDepthEndNbr;
  formationKey = 0;
  pickDate;
  projectSampleId;
  mSeriesSampleId;
  mapLabelText;
  legacyFormationCodeText;
  frmnUnitCode: string = '';
  mapLabel: string = '';
  uploadedBy: string = '';
  uploadedOn: string = '';
  appConstant = new Constants();
  selectedGeologistData: any;
  formationKey1;
  geologistProperName = '';
  formationCode = '';
  getFormationGroupList;
  formationgroupunit;

  constructor(
    public datePipe: DatePipe,
    public toastrService: ToastrService,
    public service: MseriesSampleInformationService,
    public route: ActivatedRoute,
    public router: Router,
    public fb: UntypedFormBuilder
  ) {}
  today = new Date();
  MseriesPickdetailsForm: UntypedFormGroup;
  public DatePickerOptionsStartedOn = {
    disableSince: {
      year: this.today.getFullYear(),
      month: this.today.getMonth() + 1,
      day: this.today.getDate() + 1,
    },
  };
  public myDatePickerOptions = {
    disableSince: {
      year: this.today.getFullYear(),
      month: this.today.getMonth() + 1,
      day: this.today.getDate() + 1,
    },
    disableUntil: {
      year: 1799,
      month: 12,
      day: 31,
    },
  };
  public DatePickerOptionsFinishedOn: IMyOptions = {
    disableSince: {
      year: this.today.getFullYear(),
      month: this.today.getMonth() + 1,
      day: this.today.getDate() + 1,
    },
    disableUntil: {
      year: 1799,
      month: 12,
      day: 31,
    },
  };
  ngOnInit() {
    this.getInitialFormationList();
    this.route.params.subscribe((params) => {
      if (params.id && params.name) {
        this.mSeriesSampleId = params.id;
        this.projectSampleId = params.name;
      }
    });

    // this.docAccessionKey=localStorage.getItem('Attachments')
    this.createForm();
    if (this.verifiedMsPickKey != -1) {
      this.bindpickforUpdate(this.verifiedMsPickKey, this.indicator);
    }
    //this.getGeologistDropdown();
    //this.getFormationDropdown();

    //this.getgeologictimeDropdown();
    //this.getformationgroupDropdown();
    // this.getgeologicmemberUnitFilter();
  }

  ngOnChanges() {
    if (this.verifiedMsPickKey == -1) {
      return; // 🚨 STOP HERE
    }
    const data = this.getfilerforData(this.verifiedMsPickKey, this.indicator);
    this.service
      .getDataforMseriesSummarypickUpdateStg(data)
      .then((response) => {
        this.formationGroupChange(response?.formationKey);
      });
    this.getInitialFormationList();
    if (this.verifiedMsPickKey == -1) {
      // this.createForm();
    } else {
      // this.bindpickforUpdate(this.verifiedMsPickKey);
    }
  }

  onStartDateChanged(event: IMyDateModel) {
    this.DatePickerOptionsFinishedOn = {
      disableUntil: {
        year: event.date.year,
        month: event.date.month,
        day: event.date.day,
      },
    };
  }

  onFinishedDateChanged(event: IMyDateModel) {
    this.DatePickerOptionsStartedOn = {
      disableSince: {
        year: event.date.year,
        month: event.date.month,
        day: event.date.day,
      },
    };
  }

  GeologicOnChanges(Timetext): void {
    if (!Timetext) {
      this.getInitialFormationList();
      return;
    }
    this.service
      .getFormationGroupByGeologicalTimeConfig(Timetext)
      .then((response) => {
        if (response) {
          this.getFormationGroupList = response['contents'];
        }
      });
  }

  public createForm() {
    let today = new Date();
    let tmpDate = {
      date: {
        year: today.getFullYear(),
        month: today.getMonth() + 1,
        day: today.getDate(),
      },
    };
    this.MseriesPickdetailsForm = new UntypedFormGroup({
      pickDate: new UntypedFormControl(tmpDate),
      formationKey: new UntypedFormControl(0),
      geologistKey: new UntypedFormControl(''),
      geologistProperName: new UntypedFormControl(''),
      bottomDepthEndNbr: new UntypedFormControl(''),
      topDepthStartNbr: new UntypedFormControl('', Validators.required),
      geologictimeunit: new UntypedFormControl(''),
      formationUnitCode: new UntypedFormControl(0),
      formationgroupunit: new UntypedFormControl(''),
      uploadedBy: new UntypedFormControl({ value: 'Uploaded By', disabled: true }),
      uploadedOn: new UntypedFormControl({ value: 'Uploaded On', disabled: true }),
    });
    this.frmnUnitCode = '';
    this.mapLabel = '';
    this.docdata = '';
  }

  bindpickforUpdate(docAccessionKey, indicator) {
    const data = this.getfilerforData(docAccessionKey, indicator);
    if (indicator == 'stagingRecord') {
      this.service
        .getDataforMseriesSummarypickUpdateStg(data)
        .then((response) => {
          this.docdata = response;
          if (response) {
            if (response.pickDate) {
              this.pickDate = response.pickDate;
              this.pickDate = this.datePipe.transform(
                this.pickDate,
                this.appConstant.globalDateFormatText
              );
            } else {
              let today = new Date();
              let tmpDate = {
                year: today.getFullYear(),
                month: today.getMonth() + 1,
                day: today.getDate(),
              };
              this.pickDate = tmpDate;
            }
            this.MseriesPickdetailsForm.patchValue({
              pickDate: {
                date: this.pickDate,
              },
              formationKey: response.formationKey,
              formationCode: response.formationKey1,
              formationgroupunit: response.formationKey,
              frmnUnitCode: response.formationUnitCode,
              geologistKey: response.geologistKey,
              geologistProperName: response.geologistProperName,
              bottomDepthEndNbr: response.bottomDepthEndNbr,
              topDepthStartNbr: response.topDepthStartNbr,
              // geologic time unit missing from response
              formationUnitCode: response.formationKey,
              uploadedBy: response.uploadedBy
                ? response.uploadedBy
                : 'Uploaded By',
              uploadedOn: response.uploadedOn
                ? response.uploadedOn
                : 'Uploaded On',
              mapLabel: response.mapLabelText,
              // formation group unit missing
            });
            this.frmnUnitCode = response.formationUnitCode;

            // this.docdata = response;
            // this.projectSampleId = this.docdata.projectSampleId;
            // this.mSeriesSampleId = this.docdata.mSeriesSampleId;
            // this.pickDate = this.docdata.pickDate;
            // this.bottomDepthEndNbr = this.docdata.bottomDepthEndNbr;
            // this.formationKey = this.docdata.formationKey;
            // this.formationKey1 = this.docdata.formationKey1;
            // this.topDepthStartNbr = this.docdata.topDepthStartNbr;
            // this.geologistKey = this.docdata.geologistKey;
            // this.geologistProperName = this.docdata.geologistProperName;
            // this.formationUnitCode = this.docdata.formationKey;
            // this.legacyFormationCodeText = this.docdata.legacyFormationCodeText;
            // this.mapLabelText = this.docdata.mapLabelText;

            // if (response.formationKey) {
            //   this.getgeologictimeandformationgroup(response.formationKey);
            // }
          }
        });
    } else {
      this.service.getDataforMseriesSummarypickUpdate(data).then((response) => {
        if (response) {
          this.docdata = response;
          this.projectSampleId = this.docdata.projectSampleId;
          this.mSeriesSampleId = this.docdata.mSeriesSampleId;
          if (this.docdata.pickDate) {
            this.pickDate = this.docdata.pickDate;
            this.pickDate = this.datePipe.transform(
              this.pickDate,
              this.appConstant.globalDateFormatText
            );
          } else {
            let today = new Date();
            let tmpDate = {
              year: today.getFullYear(),
              month: today.getMonth() + 1,
              day: today.getDate(),
            };
            this.pickDate = tmpDate;
          }
          this.MseriesPickdetailsForm.patchValue({
            pickDate: {
              date: this.pickDate,
            },
            formationgroupunit: response.formationKey,
            frmnUnitCode: response.formationUnitCode,
            mapLabel: response.mapLabelText,
            geologictimeunit: response.geologicTimeUnitKey,
            formationCode: this.docdata.formationKey1,
            bottomDepthEndNbr: response.bottomDepthEndNbr,
            topDepthStartNbr: response.topDepthStartNbr,
            geologistKey: response.geologistKey,
            geologistProperName: response.geologistProperName,
          });
          this.frmnUnitCode = response.formationUnitCode;
          this.bottomDepthEndNbr = this.docdata.bottomDepthEndNbr;
          this.formationKey = this.docdata.formationKey;
          this.formationKey1 = this.docdata.formationKey1;
          this.topDepthStartNbr = this.docdata.topDepthStartNbr;
          this.geologistKey = this.docdata.geologistKey;
          this.geologistProperName = this.docdata.geologistProperName;
          this.formationUnitCode = this.docdata.formationKey;
          this.legacyFormationCodeText = this.docdata.legacyFormationCodeText;
          this.mapLabel = this.docdata.mapLabelText;
          this.uploadedBy = this.docdata.uploadedBy
            ? this.docdata.uploadedBy
            : 'Uploaded By';
          this.uploadedOn = this.docdata.uploadedOn
            ? this.docdata.uploadedOn
            : 'Uploaded On';

          // if (this.docdata.formationKey) {
          //   this.getgeologictimeandformationgroup(this.docdata.formationKey);
          // }
        }
      });
    }
  }

  getgeologictimeandformationgroup(formationKey1: any) {
    const data = {
      formationKey: Util.getBlankIfIsNull(formationKey1),
    };
    this.service
      .getformationgroupGeologistTimebyformationkeyDropdown(data)
      .then((response) => {
        if (response) {
          this.geologictimeunit = response.geologicalTime;
          this.formationgroup = response.formationGroup;
          this.MseriesPickdetailsForm.patchValue({
            geologictimeunit: this.geologictimeunit,
            formationUnitCode: this.formationKey,
            topDepthStartNbr: this.topDepthStartNbr,
            bottomDepthEndNbr: this.bottomDepthEndNbr,
            geologistProperName: this.geologistProperName,
            uploadedBy: this.uploadedBy ? this.uploadedBy : 'Uploaded By',
            uploadedOn: this.uploadedOn ? this.uploadedOn : 'Uploaded On',
          });

          //if (this.geologictimeunit) {
          //  this.getformationgroupDropdown(this.geologictimeunit);
          //  if (this.FormationGroupList) {
          //    const formationKey = this.FormationGroupList.filter(orders => orders.displayName == this.formationgroup);

          //      this.MseriesPickdetailsForm.setValue({
          //        geologistKey: this.geologistKey,
          //        topDepthStartNbr: this.topDepthStartNbr,
          //        bottomDepthEndNbr: this.bottomDepthEndNbr,
          //        //formationKey: this.formationKey,
          //        formationUnitCode: this.formationUnitCode,
          //        pickDate: this.pickDate,
          //        formationKey: this.formationKey,
          //        geologictimeunit: this.geologictimeunit

          //      });

          //  }
          //}
        }
      });
  }

  getInitialFormationList() {
    this.service.getFormationCodes().then((res) => {
      this.getFormationGroupList = res;
      for (var i = 0; i < this.getFormationGroupList.length; i++) {
        this.getFormationGroupList[i].formationKey = this.getFormationGroupList[
          i
        ].id;
        this.getFormationGroupList[i].formationDsc = this.getFormationGroupList[
          i
        ].displayName;
      }
    });
  }

  /*formationGroupChange(formationgroupunit): void {
    this.service.formationGroupChange(formationgroupunit).then((response) => {
      if (response) {
        this.frmnUnitCode = response.frmnUnitCode;
        this.mapLabel = response.mapLabel;
      }
    });
  }*/

  formationGroupChange(formationgroupunit): void {
    this.geomorphologicalData = [];
    if (formationgroupunit) {
      this.service.formationGroupChange(formationgroupunit).then((response) => {
        if (response) {
          this.getGeomorphologicalDropdown(response.frmnUnitCode);
        }
      });
    }
  }

  getGeomorphologicalDropdown(finalFrmnCode) {
    this.service.getGeomorphologicalDropdown(finalFrmnCode).then((response) => {
      if (response) {
        this.geomorphologicalData = response;
        this.geomorphologicalChange();
      }
    });
  }
  geomorphologicalChange() {
    this.frmnUnitCode = '';
    this.mapLabel = '';
    if (this.geomorphologicalData && this.geomorphologicalData.length)
    {
      this.geomorphologicalData.forEach((item) => {
        const selectedValue = this.MseriesPickdetailsForm.get('formationUnitCode')?.value;

        if (item.id == selectedValue){
          this.frmnUnitCode = item.formationUnitCode;
          this.mapLabel = item.mapLabelText;
        }
      });
    }
  }

  getfilerforData(docAccessionKey, indicator) {
    let data;
    if (indicator == 'stagingRecord') {
      data = {
        // stgMsPickKey: Util.getBlankIfIsNull(this.verifiedMsPickKey),
        stgMsPickKey: Util.getBlankIfIsNull(docAccessionKey),
      };
    } else {
      data = {
        // verifiedMsPickKey: Util.getBlankIfIsNull(this.verifiedMsPickKey),
        verifiedMsPickKey: Util.getBlankIfIsNull(docAccessionKey),
      };
    }
    return data;
  }
  getGeologistDropdown() {
    this.service.getGeologistDropdown().then((response) => {
      if (response) {
        this.GeologiList = response;
      }
    });
  }
  getFormationDropdown() {
    this.service.getGeologistDropdown().then((response) => {
      if (response) {
        this.FormationList = response;
      }
    });
  }
  getgeologictimeDropdown() {
    this.service.getgeologicTimeFilter().then((response) => {
      if (response) {
        this.GeologicTimeFilterList = response;
      }
    });
  }

  getformationgroupDropdown(key: any) {
    var data: any[];
    if (key)
      if (key) {
        //this.geologistKey = this.MseriesPickdetailsForm.get('geologistKey').value;
        this.service.getformationgroupfilter(key).then((response) => {
          if (response) {
            this.FormationGroupList = response;
            if (this.formationgroup)
              this.formationKey = this.FormationGroupList.filter(
                (orders) => orders.displayName == this.formationgroup
              )[0].id;
            if (this.formationKey) {
              this.MseriesPickdetailsForm.patchValue({
                formationKey: this.formationKey,
              });
            }
          }
        });
      }
  }
  getMapLabelandCode(key: any) {
    this.service.getgeologicMaplabelandcodefilter(key).then((response) => {
      if (response) {
        this.frmnUnitCode = response.frmnUnitCode;
        this.mapLabel = response.mapLabel;
      }
    });
  }
  getgeologicmemberUnitFilter(key: any) {
    if (key) {
      this.service.getgeologicUnitfilter(key).then((response) => {
        if (response) {
          this.GeologicUnitFilter = response;
        }
      });

      this.getMapLabelandCode(key);
    }
  }
  validateAllFormFields(formGroup: UntypedFormGroup) {
    Object.keys(formGroup.controls).forEach((field) => {
      const control = formGroup.get(field);
      if (control instanceof UntypedFormControl) {
        control.markAsTouched({ onlySelf: true });
      } else if (control instanceof UntypedFormGroup) {
        this.validateAllFormFields(control);
      }
    });
  }

  savePickDetail() {
    if (this.MseriesPickdetailsForm.valid) {
      const data = this.getfilerData();
      if (this.indicator === 'verifiedRecord') {
        this.service.saveVerifiedMseriesSummaryPick(data).then((response) => {
          if (response.Status == 'Success') {
            this.toastrService.success(response.Message, 'MSeries Pick Modal');
            this.closeModal.nativeElement.click();
            this.createForm();
            this.valueChanged();
          } else {
            this.toastrService.error(this.appConstant.DataSaveFailureMsg);
          }
        });
      } else {
        this.service.saveMseriesSummaryPick(data).then((response) => {
          if (response.Status == 'Success') {
            this.toastrService.success(response.Message, 'MSeries Pick Modal');
            this.closeModal.nativeElement.click();
            this.createForm();
            this.valueChanged();
          } else {
            this.toastrService.error(this.appConstant.DataSaveFailureMsg);
          }
        });
      }
    }
  }

  dateChangeevent(dt): void {}

  getfilerData() {
    const data = {
      modifyUserName: localStorage.getItem('userID'),
      topDepthStartNbr: Util.getBlankIfIsNull(
        this.MseriesPickdetailsForm.get('topDepthStartNbr').value
      ),
      bottomDepthEndNbr: Util.getBlankIfIsNull(
        this.MseriesPickdetailsForm.get('bottomDepthEndNbr').value
      ),
      verifiedMsIndexe: {
        verifiedMsIndexKey: Util.getBlankIfIsNull(this.verifiedMsIndexKey),
      },
      createUserName: localStorage.getItem('userID'),
      createTs: Util.getSysCreateTs(),
    };

    if (this.docdata && this.docdata.stgMsPickKey) {
      data['stgMsPickKey'] = Util.getBlankIfIsNull(this.docdata.stgMsPickKey);
    }

    if (this.verifiedMsPickKey) {
      data['verifiedMsPickKey'] = Util.getBlankIfIsNull(this.verifiedMsPickKey);
    }

    if (this.geologistKey) {
      data['geologist'] = {
        geologistKey: this.geologistKey,
      };
    }

    if (this.formationCode) {
      data['formationMemberKey'] = this.formationCode;
    } else {
      data['formationMemberKey'] = null;
    }

    if (this.MseriesPickdetailsForm.get('formationgroupunit').value) {
      data['formationCode'] = {
        formationKey: this.MseriesPickdetailsForm.get('formationgroupunit')
          .value,
      };
    }

    data['GeologicTimeFormAssoc'] = {
      geologicTimeUnitCode: {
        geologicTimeUnitKey: this.MseriesPickdetailsForm.get('geologictimeunit')
          .value,
      },
      formationCode: {
        formationKey: this.MseriesPickdetailsForm.get('formationgroupunit')
          .value,
      },
    };
    if (
      !this.MseriesPickdetailsForm.get('formationgroupunit').value ||
      this.MseriesPickdetailsForm.get('formationgroupunit').value == ''
    )
      delete data['GeologicTimeFormAssoc']['formationCode'];
    let pickDate = this.MseriesPickdetailsForm.get('pickDate').value;
    if (pickDate && pickDate.date && pickDate.date.year) {
      pickDate = Util.DateFormatFromUI(pickDate);
    } else {
      pickDate = pickDate.date;
    }
    data['pickDate'] = pickDate;

    // this.MseriesPickdetailsForm = new FormGroup({
    //   pickDate: new FormControl(tmpDate),
    //   formationKey: new FormControl(0),
    //   geologistKey: new FormControl(''),
    //   geologistProperName: new FormControl(''),
    //   bottomDepthEndNbr: new FormControl(''),
    //   topDepthStartNbr: new FormControl('', Validators.required),
    //   geologictimeunit: new FormControl(0),
    //   formationUnitCode: new FormControl(0),
    //   formationgroupunit: new FormControl(''),
    // });

    // let date = new Date();

    // if (this.verifiedMsPickKey == -1) {
    //   this.verifiedMsPickKey = 0;
    // }
    // const geologistKeydata = this.MseriesPickdetailsForm.get('geologistKey')
    //   .value;
    // if (geologistKeydata == 0 || Util.getBlankIfIsZero(geologistKeydata)) {
    // } else {
    //   this.geologistKey = geologistKeydata;
    // }

    // // this.formationKey = this.MseriesPickdetailsForm.get('formationKey').value;

    // this.formationKey = this.MseriesPickdetailsForm.get(
    //   'formationgroupunit'
    // ).value;

    // this.pickDate = this.MseriesPickdetailsForm.get('pickDate').value;
    // if (this.pickDate && this.pickDate.date && this.pickDate.date.year) {
    //   this.pickDate = Util.DateFormatFromUI(this.pickDate);
    // } else {
    //   this.pickDate = this.pickDate.date;
    // }

    // var now = new Date();
    // var datetime =
    //   now.getMonth() + 1 + '/' + now.getDate() + '/' + now.getFullYear();
    // datetime +=
    //   ' ' + now.getHours() + ':' + now.getMinutes() + ':' + now.getSeconds();

    // let createTs = this.datePipe.transform(date, 'MM/dd/yyyy hh:mm:ss');
    // const data = {
    //   verifiedMsPickKey: Util.getBlankIfIsNull(this.verifiedMsPickKey),
    //   modifyUserName: localStorage.getItem('userID'),
    //   topDepthStartNbr: Util.getBlankIfIsNull(
    //     this.MseriesPickdetailsForm.get('topDepthStartNbr').value
    //   ),
    //   bottomDepthEndNbr: Util.getBlankIfIsNull(
    //     this.MseriesPickdetailsForm.get('bottomDepthEndNbr').value
    //   ),
    //   verifiedMsIndexe: {
    //     verifiedMsIndexKey: Util.getBlankIfIsNull(this.verifiedMsIndexKey),
    //   },
    //   pickDate: this.pickDate,
    //   createUserName: localStorage.getItem('userID'),
    //   createTs: datetime,
    // };
    // if (this.MseriesPickdetailsForm.get('formationgroupunit').value) {
    //   data['formationCode'] = {
    //     formationKey: this.MseriesPickdetailsForm.get('formationgroupunit')
    //       .value,
    //   };
    // }
    // if (this.geologistKey) {
    //   data['geologist'] = {
    //     geologistKey: this.geologistKey,
    //   };
    // }
    return data;
  }

  onSelectedGeologistData(GeologistData) {
    this.MseriesPickdetailsForm.patchValue({
      geologistProperName: GeologistData.name,
    });
    this.geologistProperName = GeologistData.name;
    this.geologistKey = GeologistData.geologistKey;
  }
  valueChanged() {
    this.valueChange.emit(null);
  }
}
