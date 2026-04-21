import {
  Component,
  OnInit,
  ViewChild,
  ElementRef,
  Input,
  Output,
  EventEmitter,
} from '@angular/core';
import { BoreholeDescriptionService } from '@components/BoreholeDescription/borehole-description.service';
import { Constants } from '@constant/app.constants';
import { Util } from '@util/app.util';
import { Alert } from 'selenium-webdriver';
import { ToastrService } from 'ngx-toastr';

@Component({
    selector: 'app-formation-pick-details-modal',
    templateUrl: './formation-pick-details-modal.component.html',
    styles: [],
    standalone: false
})
export class FormationPickDetailsModalComponent implements OnInit {
  geologicTimeList: any[];
  getFormationGroupList;
  appConstant = new Constants();
  btnSaveClick = false;
  objPickData: any = {};
  formationKey: number;
  wellDetails: any = {};
  geomorphologicalData: any[];
  @ViewChild('closeFormationPickDetailModal', { static: false }) closeModal: ElementRef;
  @Output() refreshSignal = new EventEmitter();
  @Input() PickupKey;
  @Input() bhDirectoryKey;
  @Input() verifiedDate;
  @Input() verifiedBhIndexKey;
  constructor(
    public service: BoreholeDescriptionService,
    public toastrService: ToastrService
  ) {}

  ngOnInit() {
    this.objPickData = {};
    this.resetData();
    this.objPickData.formationgroupunit = '';
    this.objPickData.geologictimeunit = '';
    this.objPickData.formationCode = '';
    this.getInitialFormationList();
  }

  ngOnChanges() {
    if (this.PickupKey > 0) {
      this.getInitialFormationList();
      this.getData();
      this.getHeader();
    } else {
      this.resetData();
      this.getHeader();
    }
  }
  // onFormationSelection(){
  //   this.service.getGeomorphologicalDropdown(1).then(res=>{

  //   })
  // }
  getHeader() {
    this.service.getHeader(this.verifiedBhIndexKey).then((response) => {
      this.wellDetails = response;
    });
  }
  handleRadioSelect(selection) {
    this.objPickData.noPick = false;
    this.objPickData.pickfillMaterial = false;
    this.objPickData.noSample = false;
    this.objPickData.geologictimeunit = '';
    this.objPickData.formationgroupunit = '';
    this.objPickData.formationCode = '';
    this.objPickData.finalFrmnCode = '';
    // this.objPickData.maplabel = '';
    if (selection == 'fill') {
      this.objPickData.pickfillMaterial = true;
    } else if (selection == 'nopick') {
      this.objPickData.noPick = true;
    } else if (selection == 'nosample') {
      this.objPickData.noSample = true;
    }
  }
  removeMember() {
    this.objPickData.formationCode = '';
  }
  getData() {
    if (this.service.editPick.indicator == 'Y') {
      this.service.getDataById(this.service.PickupKey).then((response) => {
        if (response) {
          this.objPickData = response;
          this.bhDirectoryKey = response.bhDirectoryKey;
          this.objPickData.fromDepthNbr = response.topDepthStartNbr;
          this.objPickData.toDepthNbr = response.bottomDepthEndNbr;
          this.objPickData.formationCode = response.formationMemberKey
            ? response.formationMemberKey
            : '';
          this.objPickData.geologictimeunit = response.geologicTimeUnitKey;
          //this.FormationToGeologicOnChanges(response.formationKey);
          this.objPickData.mapLabel = response.mapLabelText;
          this.objPickData.noPick = response.noPickInd == 'Y' ? true : false;
          this.objPickData.noSample =
            response.noSampleInd == 'Y' ? true : false;
          this.objPickData.pickfillMaterial =
            response.pickFillMaterialInd == 'Y' ? true : false;
          this.objPickData.formationgroupunit = ((response.formationKey == '' || response.formationKey == null) ? response.formationMemberKey : response.formationKey);
          if (Util.getFalseIfNot(response.formationCode)) {
            this.getGeomorphologicalDropdown(response.formationCode);
          }
          if (this.objPickData.formationgroupunit)
            this.formationGroupChange(this.objPickData.formationgroupunit);
          if (this.objPickData.geologictimeunit) {
            this.GeologicOnChanges(this.objPickData.geologictimeunit);
          }
        }
      });
    } else {
      this.service.getDataByIdStg(this.service.PickupKey).then((response) => {
        if (response) {
          this.objPickData = response;
          this.bhDirectoryKey = response.bhDirectoryKey;
          this.objPickData.fromDepthNbr = response.topDepthStartNbr;
          this.objPickData.toDepthNbr = response.bottomDepthEndNbr;
          this.objPickData.formationCode = response.formationMemberKey
            ? response.formationMemberKey
            : '';
          this.objPickData.geologictimeunit = response.geologicTimeUnitKey;
          this.objPickData.noPick = response.noPickInd == 'Y' ? true : false;
          this.objPickData.noSample =
            response.noSampleInd == 'Y' ? true : false;
          this.objPickData.mapLabel = response.mapLabelText;
          this.objPickData.pickfillMaterial =
            response.pickFillMaterialInd == 'Y' ? true : false;
          //this.FormationToGeologicOnChanges(response.formationKey);
          this.objPickData.formationgroupunit = response.formationKey;
          if (Util.getFalseIfNot(response.formationCode)) {
            this.getGeomorphologicalDropdown(response.formationCode);
          }
          if (this.objPickData.formationgroupunit)
            this.formationGroupChange(this.objPickData.formationgroupunit);
          if (this.objPickData.geologictimeunit) {
            this.GeologicOnChanges(this.objPickData.geologictimeunit);
          }
        }
      });
    }
  }

  validateData(): boolean {
    if (
      this.objPickData.fromDepthNbr === null ||
      this.objPickData.fromDepthNbr === '' ||
      this.objPickData.fromDepthNbr === undefined
    ) {
      return false;
    } else if (
      this.objPickData.fromDepthNbr &&
      this.objPickData.toDepthNbr &&
      parseFloat(this.objPickData.fromDepthNbr) >
        parseFloat(this.objPickData.toDepthNbr)
    ) {
      this.toastrService.warning('Depth to value is less than Depth From');
      return false;
    } else if (this.objPickData.toDepthNbr === 0) return false;
    return true;
  }

  resetData(): void {
    this.objPickData = {};
    this.objPickData.noPick = false;
    this.objPickData.pickfillMaterial = false;
    this.objPickData.noSample = false;
    this.service.PickupKey = -1;
    this.objPickData.geologictimeunit = '';
    this.objPickData.formationCode = '';
    this.objPickData.formationgroupunit = '';
    this.service.editPick = {};
    this.getInitialFormationList();
  }

  saveformationPick(): void {
    this.btnSaveClick = true;
    if (this.validateData()) {
      const objsave = {
        createTs: Util.getSysCreateTs(),
        modifyUserName: localStorage.getItem('userID'),
        modifyTs: Util.getSysCreateTs(),
        topDepthStartNbr: this.objPickData.fromDepthNbr,
        bottomDepthEndNbr: this.objPickData.toDepthNbr,
        createUserName: localStorage.getItem('userID'),
        bhDirectory: { bhDirectoryKey: this.bhDirectoryKey ,modifyTs: Util.getSysCreateTs(), modifyUserName: localStorage.getItem('userID')},
        noPickInd: this.objPickData.noPick ? 'Y' : 'N',
        pickFillMaterialInd: this.objPickData.pickfillMaterial ? 'Y' : 'N',
        noSampleInd: this.objPickData.noSample ? 'Y' : 'N',
      };

      if (this.service.editPick && this.service.editPick.indicator == 'Y') {
        objsave['verifiedBhPickKey'] = this.PickupKey;
      } else {
        objsave['stgBhPickKey'] = this.PickupKey;
      }

      // if (this.objPickData.formationCode) {
      //   objsave['formationCode'] = {
      //     formationKey: this.objPickData.formationCode,
      //   };
      //   if (this.objPickData.geologictimeunit) {
      //     objsave['GeologicTimeFormAssoc'] = {
      //       geologicTimeUnitCode: {
      //         geologicTimeUnitKey: this.objPickData.geologictimeunit,
      //       },
      //       formationCode: {
      //         formationKey: this.objPickData.formationCode,
      //       },
      //     };
      //   }
      // }
      if (this.objPickData.formationCode != '') {
        objsave['formationMemberKey'] = this.objPickData.formationCode;
      } else {
        objsave['formationMemberKey'] = null;
      }
      if (this.objPickData.formationgroupunit) {
        objsave['formationCode'] = {
          formationKey: this.objPickData.formationgroupunit,
        };
        if (this.objPickData.geologictimeunit) {
          objsave['GeologicTimeFormAssoc'] = {
            geologicTimeUnitCode: {
              geologicTimeUnitKey: this.objPickData.geologictimeunit,
            },
            formationCode: {
              formationKey: this.objPickData.formationgroupunit,
            },
          };
        }
      }
      // if (this.verifiedDate) {
      if (
        this.service.editPick &&
        this.service.editPick.indicator &&
        this.service.editPick.indicator == 'Y'
      ) {
        this.service.saveformationData(objsave).then(
          (response) => {
            this.btnSaveClick = false;
            if (response.Status === 'Success') {
              this.toastrService.success(this.appConstant.DataSaveSucessMsg);
              this.service.PickupKey = -1;
              this.refreshSignal.emit();
              this.closeModal.nativeElement.click();
            } else {
              this.toastrService.error(this.appConstant.DataSaveFailureMsg);
            }
          },
          (error) => {
            this.toastrService.error(this.appConstant.DataSaveFailureMsg);
          }
        );
      } else {
        delete objsave['verifiedBhPickKey'];
        this.service.saveformationDataStg(objsave).then(
          (response) => {
            this.btnSaveClick = false;
            if (response.Status === 'Success') {
              this.toastrService.success(this.appConstant.DataSaveSucessMsg);
              this.service.PickupKey = -1;
              this.refreshSignal.emit();
              this.closeModal.nativeElement.click();
            } else {
              this.toastrService.error(this.appConstant.DataSaveFailureMsg);
            }
          },
          (error) => {
            this.toastrService.error(this.appConstant.DataSaveFailureMsg);
          }
        );
      }
      // } else {
      //   if (this.PickupKey == -1) delete objsave['verifiedBhPickKey'];
      //   this.service.saveformationDataStg(objsave).then(
      //     (response) => {
      //       this.btnSaveClick = false;
      //       if (response.Status === 'Success') {
      //         this.toastrService.success(this.appConstant.DataSaveSucessMsg);
      //         this.service.PickupKey = -1;
      //         this.refreshSignal.emit();
      //         this.closeModal.nativeElement.click();
      //       } else {
      //         this.toastrService.error(this.appConstant.DataSaveFailureMsg);
      //       }
      //     },
      //     (error) => {
      //       this.toastrService.error(this.appConstant.DataSaveFailureMsg);
      //     }
      //   );
      // }
    }
  }

  formationGroupChange(formationgroupunit): void {
    this.geomorphologicalData = [];
    if (formationgroupunit) {
      this.service.formationGroupChange(formationgroupunit).then((response) => {
        if (response) {
          this.objPickData.finalFrmnCode = response.frmnUnitCode;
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
        // if (response[0]) {
        //   if (this.objPickData.formationCode == '') {
        //     this.objPickData.formationCode = response[0].id;
        //   }
        // }
        // this.objPickData.formationCode = response[0].formationUnitCode;
      }
    });
  }
  geomorphologicalChange() {
    //this.objPickData.finalFrmnCode = '';
    this.objPickData.maplabel = '';
    this.geomorphologicalData.forEach((item) => {
      if (item.id == this.objPickData.formationCode) {
        this.objPickData.finalFrmnCode = item.formationUnitCode;
        this.objPickData.maplabel = item.mapLabelText;
      }
    });
  }
  getInitialFormationList() {
    this.service.getAllFormationCodes().then((res) => {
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

  FormationToGeologicOnChanges(FormationID): void {
    this.service
      .FormationToGeologicOnChangesDetails(FormationID)
      .then((response) => {
        if (response) {
          this.objPickData.geologictimeunit = response.geologicalTime;
        }
      });
  }
}
