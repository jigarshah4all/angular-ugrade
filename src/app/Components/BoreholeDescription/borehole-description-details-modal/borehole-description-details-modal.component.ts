import {
  Component,
  OnInit,
  Input,
  OnChanges,
  ViewChild,
  ElementRef,
  EventEmitter,
  Output,
} from '@angular/core';
import { Util } from '@util/app.util';
import { Router, ActivatedRoute } from '@angular/router';
import { Constants } from '@constant/app.constants';
import { DatePipe } from '@angular/common';
import { BoreholeDescriptionDetailsModel } from '@components/BoreholeDescription/borehole-description-details-modal/borehole-description-details-modal.model';
import { BoreholeDescriptionService } from '@components/BoreholeDescription/borehole-description.service';
import { IMyOptions, IMyDateModel } from 'mydatepicker';
import { ToastrService } from 'ngx-toastr';
import { DualListBoxComponent } from '@components/Common/dual-list-box/dual-list-box.component';
//import { debug } from 'util';
import { IfStmt } from '@angular/compiler';

@Component({
    selector: 'app-borehole-description-details-modal',
    templateUrl: './borehole-description-details-modal.component.html',
    standalone: false
})
export class BoreholeDescriptionDetailsModalComponent implements OnInit {
  iBoreholeDescriptionDetailsModel = {} as BoreholeDescriptionDetailsModel;
  public appConstant = new Constants();
  public AccessoryMineralsListobj: any[];
  public AccessoryMineralsKey = 0;
  GeologiList: any[];
  TypeList: any[];
  PorosityTypeList: any[];
  PorosityTypeBindobj: any[];
  CementTypeList: any[];
  colorClickFlag: string;
  copyInterData: boolean = false;
  colorToError: string = '';
  colorFromError: string = '';
  copyData: boolean = false;
  public SedimentaryStructureList: any[];
  public OtherFeaturesList: any[];
  public GeneralFossilsList: any[];
  public tempIndex;
  public LimestoneTypeConfig = { ...this.appConstant.LimestoneTypeConfig };
  public SizeModeConfigS = { ...this.appConstant.SizeModeConfig };
  public SizeModeConfigS1 = { ...this.appConstant.SizeModeConfig };
  public SizeModeConfigL = { ...this.appConstant.SizeModeConfig };
  public SizeModeConfigL1 = { ...this.appConstant.SizeModeConfig };
  public SizeModeConfigD = { ...this.appConstant.SizeModeConfig };
  public SizeModeConfigD1 = { ...this.appConstant.SizeModeConfig };
  public SphericityCodeConfig = { ...this.appConstant.SphericityCodeConfig };
  public AlterationCodeConfig = { ...this.appConstant.AlterationCodeConfig };
  public CrystalinityCodeConfig = {
    ...this.appConstant.CrystalinityCodeConfig,
  };
  public RoundnessCodeConfig = { ...this.appConstant.RoundnessCodeConfig };
  public RoundnessCodeConfig1 = { ...this.appConstant.RoundnessCodeConfig };
  public isReadOnlyS: boolean = false;
  public isReadOnlyL: boolean = false;
  public isReadOnlyD: boolean = false;
  public hideAllTabs: boolean = false;
  public activeTab: string = 'sand';
  @ViewChild('depthFrom', { static: false })
  public depthFrom: ElementRef;
  role = localStorage.getItem('role');
  canVerify =
    localStorage.getItem('hasPGRole') == 'TRUE' ||
    (this.role && ['DB Administrator', 'Archivist'].indexOf(this.role) > -1);

  isReadOnly;
  lessThanChar = '<';

  accessoryCodes: any = [];
  recentBoreholeDescriptionEntries: any;
  btnSaveClick: boolean = false;
  @Input() wellNumber: number;
  @Input() wellName: string;
  @Input() fetchDescriptionTrigger: boolean;
  @Input() descriptionVerifiedDate;
  @Output() valueChangeDescription = new EventEmitter();
  @ViewChild('closeAddExpenseModal', { static: false }) closeModal: ElementRef;
  @ViewChild('tempSelectedotherFeatures', { static: false })
  tempSelectedotherFeatures: DualListBoxComponent;
  @ViewChild('tempSedimentaryStructureList', { static: false })
  tempSedimentaryStructureList: DualListBoxComponent;
  @ViewChild('tempSelectedgeneralFossils', { static: false })
  tempSelectedgeneralFossils: DualListBoxComponent;
  docdata: any;
  isCopyToArchive: boolean = false;
  isFromVerified: boolean = false;
  @Input() DiscriptionKey;
  @Input() bhDirectoryKey;

  orderBy;
  orderByItem = 'interval';
  selectedSedimentaryStructurePrePop = [];
  selectedOtherFeaturesPrePop = [];
  selectedGeneralFossilsPrePop = [];
  oneTimeEdit: boolean = false;
  totalItems;
  currentPage;

  constructor(
    public datePipe: DatePipe,
    public service: BoreholeDescriptionService,
    public route: ActivatedRoute,
    public router: Router,
    public toastrService: ToastrService
  ) {}

  ngOnInit() {
    this.colorFromError = '';
    this.colorToError = '';
    this.copyInterData = false;
    this.getGeologistDropdown();
    this.gettypeDropdown();
    this.getSedimentaryStructure();
    this.getOtherFeatures();
    this.getGeneralFossils();
    this.getPorosityType();
    this.getCementTypeType();
    this.getAccessoryCodeDropdown();
    this.getRecentBorholeDescriptionEntry();
  }

  ngOnChanges(change) {
    if (
      change &&
      change.fetchDescriptionTrigger &&
      change.fetchDescriptionTrigger.currentValue !==
        change.fetchDescriptionTrigger.previousValue
    ) {
      this.colorFromError = '';
      this.colorToError = '';
      if (this.service.DiscriptionKey != -1) {
        this.getPorosityType();
        this.bindDecriptionForUpdate();
        this.getRecentBorholeDescriptionEntry();
      } else {
        this.resetData();
        this.maketabreadonly('');
      }
    } else if (
      change &&
      change.DiscriptionKey &&
      change.DiscriptionKey.currentValue !== change.DiscriptionKey.previousValue
    ) {
      this.colorFromError = '';
      this.colorToError = '';
      if (this.service.DiscriptionKey != -1) {
        this.getPorosityType();
        this.bindDecriptionForUpdate();
        this.getRecentBorholeDescriptionEntry();
      } else {
        this.resetData();
        this.maketabreadonly('');
      }
    }
  }

  handleTraceChange() {
    if (!this.iBoreholeDescriptionDetailsModel.fillTraceMaterial) {
      this.iBoreholeDescriptionDetailsModel.PercentageMineralsText = '0';
    }
  }

  getGeologistDropdown() {
    this.service.getGeologistDropdown().then((response) => {
      if (response) {
        this.GeologiList = response;
      }
    });
  }

  getRecentBorholeDescriptionEntry() {
    this.service
      .getRecentBoreholeDescrptionReducedEntry(
        this.bhDirectoryKey,
        this.orderBy,
        this.orderByItem,
        this.currentPage
      )
      .then(
        (response) => {
          this.recentBoreholeDescriptionEntries = response.contents;
          this.totalItems = response.totalItems;
        },
        (error) => {}
      );
  }

  pageChanged(e) {
    this.currentPage = e.page;
    this.getRecentBorholeDescriptionEntry();
  }

  getPorosityType() {
    this.service.getPorosityType().then((response) => {
      if (response) {
        if (this.service.DiscriptionKey != -1) {
          this.PorosityTypeBindobj = response;
        } else {
          this.PorosityTypeList = response;
        }
      }
    });
  }
  getMaxDepth(){
    let maxVal = 0;
    this.recentBoreholeDescriptionEntries.forEach(item=>{
      if(item.interval.split('-')[0] && maxVal<parseFloat(item.interval.split('-')[0].trim())){
        maxVal = parseFloat(item.interval.split('-')[0].trim());
      }
      if(item.interval.split('-')[1] && maxVal<parseFloat(item.interval.split('-')[1].trim())){
        maxVal = parseFloat(item.interval.split('-')[1].trim());
      }
    });
    return maxVal;
  }
  getCementTypeType() {
    this.service.getCementType().then((response) => {
      if (response) {
        this.CementTypeList = response;
      }
    });
  }

  gettypeDropdown() {
    this.service.getTypeDropdown().then((response) => {
      if (response) {
        this.TypeList = response;
      }
    });
  }

  getAccessoryCodeDropdown() {
    this.service.getAccessoryCodeDropdown().then((response) => {
      this.accessoryCodes = response;
    });
  }

  pickcolorButtonCode(value): void {
    this.colorClickFlag = value;
  }

  getSedimentaryStructure() {
    this.service.getSedimentaryStructure().then((response) => {
      if (response) {
        this.SedimentaryStructureList = response;
      }
    });
  }

  getOtherFeatures() {
    this.service.getOtherFeatures().then((response) => {
      if (response) {
        this.OtherFeaturesList = response;
      }
    });
  }

  getGeneralFossils() {
    this.service.getGeneralFossils().then((response) => {
      if (response) {
        this.GeneralFossilsList = response;
      }
    });
  }
  clearColorCodeFrom() {
    this.iBoreholeDescriptionDetailsModel.selectedColorRangeFrom = '';
    this.iBoreholeDescriptionDetailsModel.selectedColorRangeFromDisplay = '';
    this.iBoreholeDescriptionDetailsModel.selectedColorRangeFromKey = '';
    this.colorFromError = '';
  }
  clearColorCodeTo() {
    this.iBoreholeDescriptionDetailsModel.selectedColorRangeTo = '';
    this.iBoreholeDescriptionDetailsModel.selectedColorRangeToDisplay = '';
    this.iBoreholeDescriptionDetailsModel.selectedColorRangeToKey = '';
    this.colorToError = '';
  }
  onSelectedColorRange(colorData) {
    if (this.colorClickFlag === 'ColorRangeFrom') {
      this.iBoreholeDescriptionDetailsModel.selectedColorRangeFrom =
        colorData.colorKey;
      this.iBoreholeDescriptionDetailsModel['selectedColorRangeFromDisplay'] =
        colorData.longName;
      this.iBoreholeDescriptionDetailsModel.selectedColorRangeFromKey =
        colorData.munsellColorCodeText;
      this.colorFromError = '';
      /* this.iBoreholeDescriptionDetailsModel.OverallMunsellText =
        this.iBoreholeDescriptionDetailsModel['selectedColorRangeFromDisplay'] +
        '-' +
        this.iBoreholeDescriptionDetailsModel['selectedColorRangeToDisplay'];*/
    } else {
      this.iBoreholeDescriptionDetailsModel.selectedColorRangeTo =
        colorData.colorKey;
      this.iBoreholeDescriptionDetailsModel['selectedColorRangeToDisplay'] =
        colorData.longName;
      this.iBoreholeDescriptionDetailsModel.selectedColorRangeToKey =
        colorData.munsellColorCodeText;
      this.colorToError = '';
      /* this.iBoreholeDescriptionDetailsModel.OverallMunsellText =
        this.iBoreholeDescriptionDetailsModel['selectedColorRangeFromDisplay'] +
        '-' +
        this.iBoreholeDescriptionDetailsModel['selectedColorRangeToDisplay'];*/
    }
  }

  onSelectedFossilData(FossilData) {
    this.iBoreholeDescriptionDetailsModel.selectedIndexFossilData = '';
    this.iBoreholeDescriptionDetailsModel.selectedIndexFossilDataKey = [];

    for (var i = 0; i < FossilData.length; i++) {
      this.iBoreholeDescriptionDetailsModel.selectedIndexFossilData +=
        FossilData[i].rockUnitText + (i < FossilData.length - 1 ? ',' : '');
      this.iBoreholeDescriptionDetailsModel.selectedIndexFossilDataKey.push(
        FossilData[i].indexFossilKey
      );
    }
  }
  clearFossileData() {
    this.iBoreholeDescriptionDetailsModel.selectedIndexFossilData = '';
    this.iBoreholeDescriptionDetailsModel.selectedIndexFossilDataKey = [];
  }

  saveAccessoryMineral() {
    let dn = this.iBoreholeDescriptionDetailsModel.selectedAccessoryMinerals;
    //Filter display name from access code array
    this.accessoryCodes.map(function (ac, index) {
      if (ac.id === dn) {
        dn = ac.displayName;
      }
    });

    this.iBoreholeDescriptionDetailsModel.selectedAccessoryMineralsText = dn;

    if (
      this.iBoreholeDescriptionDetailsModel.selectedAccessoryMinerals != '' &&
      this.iBoreholeDescriptionDetailsModel.PercentageMineralsText != null
    ) {
      const Mineralsobj = {
        objselectedAccessoryMinerals: this.iBoreholeDescriptionDetailsModel
          .selectedAccessoryMinerals,
        objSelectedAccessoryMineralsText: this.iBoreholeDescriptionDetailsModel
          .selectedAccessoryMineralsText,
        objselectedAccessoryMineralsKey: this.iBoreholeDescriptionDetailsModel
          .selectedAccessoryMinerals,
        objPercentageMineralsText: this.iBoreholeDescriptionDetailsModel
          .PercentageMineralsText,
        objfillTraceMaterialstr: this.iBoreholeDescriptionDetailsModel
          .fillTraceMaterial
          ? 'Y'
          : 'N',
      };
      if (
        this.AccessoryMineralsListobj &&
        this.AccessoryMineralsListobj.length > 0 &&
        this.tempIndex > -1
      ) {
        this.AccessoryMineralsListobj.splice(this.tempIndex, 1);
      }
      let inserted = false;
      for (var i = 0; i < this.AccessoryMineralsListobj.length; i++) {
        if (
          this.AccessoryMineralsListobj[i].objPercentageMineralsText <
          Mineralsobj.objPercentageMineralsText
        ) {
          this.AccessoryMineralsListobj.splice(i, 0, Mineralsobj);
          inserted = true;
          break;
        }
      }
      if (!inserted) {
        this.AccessoryMineralsListobj.push(Mineralsobj);
      }
      this.resetMineral();
    }
  }

  resetMineral() {
    this.iBoreholeDescriptionDetailsModel.selectedAccessoryMinerals = '';
    this.iBoreholeDescriptionDetailsModel.PercentageMineralsText = null;
    this.iBoreholeDescriptionDetailsModel.fillTraceMaterial = false;
    this.tempIndex = -1;
  }

  checkStatus(index?) {
    this.tempIndex = index;
    this.iBoreholeDescriptionDetailsModel.selectedAccessoryMinerals = this.AccessoryMineralsListobj[
      index
    ].objselectedAccessoryMinerals;
    this.iBoreholeDescriptionDetailsModel.selectedAccessoryMineralsKey = this.AccessoryMineralsListobj[
      index
    ].objselectedAccessoryMineralsKey;
    this.iBoreholeDescriptionDetailsModel.PercentageMineralsText = this.AccessoryMineralsListobj[
      index
    ].objPercentageMineralsText;
    if (this.AccessoryMineralsListobj[index].objfillTraceMaterialstr == 'Y') {
      this.iBoreholeDescriptionDetailsModel.fillTraceMaterial = true;
      this.iBoreholeDescriptionDetailsModel.PercentageMineralsText = '0';
    } else {
      this.iBoreholeDescriptionDetailsModel.fillTraceMaterial = false;
    }
  }

  confirmDeleteModal(index) {
    this.tempIndex = index;
  }

  deleteAccessoryMineral() {
    let accessoryMineralsKey = this.AccessoryMineralsListobj[this.tempIndex]
      .AccessoryMineralsKey;
    this.AccessoryMineralsListobj.splice(this.tempIndex, 1);
  }

  validateData(): boolean {
    if (
      this.iBoreholeDescriptionDetailsModel.selectedStartInterval === null ||
      this.iBoreholeDescriptionDetailsModel.selectedStartInterval === '' ||
      this.iBoreholeDescriptionDetailsModel.selectedStartInterval === undefined
    ) {
      return false;
    }
    if (
      this.iBoreholeDescriptionDetailsModel.selectedEndInterval === null ||
      this.iBoreholeDescriptionDetailsModel.selectedEndInterval === '' ||
      this.iBoreholeDescriptionDetailsModel.selectedEndInterval === undefined
    ) {
      return false;
    }
    if (
      this.iBoreholeDescriptionDetailsModel.selectedEndInterval <
      this.iBoreholeDescriptionDetailsModel.selectedStartInterval
    ) {
      return false;
    }
    if (!this.iBoreholeDescriptionDetailsModel.selectedRockTypes) {
      return false;
    }
    return true;
  }
  validateFromColor() {
    if (
      this.iBoreholeDescriptionDetailsModel.selectedColorRangeFromDisplay == ''
    ) {
      this.iBoreholeDescriptionDetailsModel.selectedColorRangeFrom = '';
      this.iBoreholeDescriptionDetailsModel.selectedColorRangeFromKey = '';
    }
    if (
      this.iBoreholeDescriptionDetailsModel.selectedColorRangeFromDisplay &&
      this.iBoreholeDescriptionDetailsModel.selectedColorRangeFromDisplay != ''
    ) {
      if (
        !Util.getFalseIfNot(
          this.iBoreholeDescriptionDetailsModel.selectedColorRangeFrom
        ) ||
        !Util.getFalseIfNot(
          this.iBoreholeDescriptionDetailsModel.selectedColorRangeFromKey
        )
      ) {
        this.colorFromError = 'Enter a valid color code';
        return true;
      }
    }
    return false;
  }
  validateToColor() {
    if (
      this.iBoreholeDescriptionDetailsModel.selectedColorRangeToDisplay == ''
    ) {
      this.iBoreholeDescriptionDetailsModel.selectedColorRangeTo = '';
      this.iBoreholeDescriptionDetailsModel.selectedColorRangeToKey = '';
    }
    if (
      this.iBoreholeDescriptionDetailsModel.selectedColorRangeToDisplay &&
      this.iBoreholeDescriptionDetailsModel.selectedColorRangeToDisplay != ''
    ) {
      if (
        !Util.getFalseIfNot(
          this.iBoreholeDescriptionDetailsModel.selectedColorRangeTo
        ) ||
        !Util.getFalseIfNot(
          this.iBoreholeDescriptionDetailsModel.selectedColorRangeToKey
        )
      ) {
        this.colorToError = 'Enter a valid color code';
        return true;
      }
    }
    return false;
  }
  saveBHDescriptionDetail(isFromVerifiedParam: boolean, shouldCloseModal?) {
    this.scrollToTop();
    this.colorToError = '';
    this.colorFromError = '';
    this.isFromVerified = isFromVerifiedParam;
    this.btnSaveClick = false;
    if (!this.validateData()) {
      this.btnSaveClick = true;
      return;
    }
    if (this.validateFromColor()) {
      this.btnSaveClick = true;
      return;
    }
    if (this.validateToColor()) {
      this.btnSaveClick = true;
      return;
    }
    if (this.isCopyToArchive) {
      this.service.verifiedMsDescriptionKey = -1;
    }
    const data = this.getSaveFormData();

    let descrFeatureAssocs = data.descrFeatureAssocs;
    data.descrFeatureAssocs = [];
    if (
      descrFeatureAssocs[0].featureCode != undefined &&
      descrFeatureAssocs[0].featureCode.featureKey != undefined
    ) {
      descrFeatureAssocs[0].featureCode.featureKey.forEach((fk) => {
        let featureObj = {
          createTs: descrFeatureAssocs[0].createTs,
          createUserName: descrFeatureAssocs[0].createUserName,
          featureCode: {
            featureKey: fk,
          },
          modifyUserName: descrFeatureAssocs[0].modifyUserName,
        };
        data.descrFeatureAssocs.push(featureObj);
      });
    }

    let descrFossilAssocs = data.descrFossilAssocs;
    data.descrFossilAssocs = [];

    if (
      descrFossilAssocs[0].fossilCode != undefined &&
      descrFossilAssocs[0].fossilCode.fossilKey != undefined
    ) {
      descrFossilAssocs[0].fossilCode.fossilKey.forEach((fk) => {
        let dfsObj = {
          createTs: descrFossilAssocs[0].createTs,
          createUserName: descrFossilAssocs[0].createUserName,
          fossilCode: {
            fossilKey: fk,
          },
          modifyUserName: descrFossilAssocs[0].modifyUserName,
        };
        data.descrFossilAssocs.push(dfsObj);
      });
    }

    let descrSedStrAssocs = data.descrSedStrAssocs;
    data.descrSedStrAssocs = [];

    if (
      descrSedStrAssocs[0].sedStructureCode != undefined &&
      descrSedStrAssocs[0].sedStructureCode.sedStructureKey != undefined
    ) {
      descrSedStrAssocs[0].sedStructureCode.sedStructureKey.forEach((fk) => {
        let structObj = {
          createTs: descrSedStrAssocs[0].createTs,
          createUserName: descrSedStrAssocs[0].createUserName,
          sedStructureCode: {
            sedStructureKey: fk,
          },
          modifyUserName: descrSedStrAssocs[0].modifyUserName,
        };
        data.descrSedStrAssocs.push(structObj);
      });
    }
    if (data.verifiedBhDescrip) {
      data.verifiedBhDescrip.createTs = Util.getSysCreateTs();
      if (
        !Util.getFalseIfNot(
          this.iBoreholeDescriptionDetailsModel.selectedInduration
        )
      ) {
        delete data.verifiedBhDescrip.indurationCode;
      }
      if (
        !Util.getFalseIfNot(
          this.iBoreholeDescriptionDetailsModel.selectedRoundnessToSand
        )
      ) {
        delete data.verifiedBhDescrip.roundnessCodeMax;
      }
      if (
        !Util.getFalseIfNot(
          this.iBoreholeDescriptionDetailsModel.selectedRoundnessFromSand
        )
      ) {
        delete data.verifiedBhDescrip.roundnessCodeMin;
      }
      if (
        !Util.getFalseIfNot(
          this.iBoreholeDescriptionDetailsModel.selectedSphericitySand
        )
      ) {
        delete data.verifiedBhDescrip.sphericityCode;
      }
      if (
        !Util.getFalseIfNot(
          this.iBoreholeDescriptionDetailsModel.selectedAlterationDolomite
        )
      ) {
        delete data.verifiedBhDescrip.alterationCode;
      }
      if (
        !Util.getFalseIfNot(
          this.iBoreholeDescriptionDetailsModel.selectedCrystallinityDolomite
        )
      ) {
        delete data.verifiedBhDescrip.crystalinityCode;
      }
      if (
        !Util.getFalseIfNot(
          this.iBoreholeDescriptionDetailsModel.selectedInduration
        )
      ) {
        delete data.verifiedBhDescrip.indurationCode;
      }
    }
    if (data.stgBhDescrip) {
      data.stgBhDescrip.createTs = Util.getSysCreateTs();
      if (
        !Util.getFalseIfNot(
          this.iBoreholeDescriptionDetailsModel.selectedInduration
        )
      ) {
        delete data.stgBhDescrip.indurationCode;
      }
      if (
        !Util.getFalseIfNot(
          this.iBoreholeDescriptionDetailsModel.selectedRoundnessToSand
        )
      ) {
        delete data.stgBhDescrip.roundnessCodeMax;
      }
      if (
        !Util.getFalseIfNot(
          this.iBoreholeDescriptionDetailsModel.selectedRoundnessFromSand
        )
      ) {
        delete data.stgBhDescrip.roundnessCodeMin;
      }
      if (
        !Util.getFalseIfNot(
          this.iBoreholeDescriptionDetailsModel.selectedSphericitySand
        )
      ) {
        delete data.stgBhDescrip.sphericityCode;
      }
      if (
        !Util.getFalseIfNot(
          this.iBoreholeDescriptionDetailsModel.selectedAlterationDolomite
        )
      ) {
        delete data.stgBhDescrip.alterationCode;
      }
      if (
        !Util.getFalseIfNot(
          this.iBoreholeDescriptionDetailsModel.selectedCrystallinityDolomite
        )
      ) {
        delete data.stgBhDescrip.crystalinityCode;
      }
      if (
        !Util.getFalseIfNot(
          this.iBoreholeDescriptionDetailsModel.selectedInduration
        )
      ) {
        delete data.stgBhDescrip.indurationCode;
      }
    }
    if (
      !Util.getFalseIfNot(
        this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesA
      )
    ) {
      delete data.descrLmsTypeAssocs.limestoneTypeCodeTypeA;
    }
    if (
      !Util.getFalseIfNot(
        this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesB
      )
    ) {
      delete data.descrLmsTypeAssocs.limestoneTypeCodeTypeB;
    }
    if (
      !Util.getFalseIfNot(
        this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesC
      )
    ) {
      delete data.descrLmsTypeAssocs.limestoneTypeCodeTypeC;
    }
    if (
      !Util.getFalseIfNot(
        this.iBoreholeDescriptionDetailsModel.selectedRockTypesA
      )
    ) {
      delete data.descrPorosityAssocs.porosityCodeTypeA;
    }
    if (
      !Util.getFalseIfNot(
        this.iBoreholeDescriptionDetailsModel.selectedRockTypesB
      )
    ) {
      delete data.descrPorosityAssocs.porosityCodeTypeB;
    }
    if (
      !Util.getFalseIfNot(
        this.iBoreholeDescriptionDetailsModel.selectedRockTypesC
      )
    ) {
      delete data.descrPorosityAssocs.porosityCodeTypeC;
    }
    const myObjStr = JSON.stringify(data);
    // if (this.descriptionVerifiedDate) {
    if (this.service.editDesc && this.service.editDesc.isBhVerified === 'Y') {
      if (this.service.verifiedMsDescriptionKey == -1) {
        this.service.saveBHDescriptionDetails(data).then((response) => {
          if (response.Status == 'Success') {
            this.btnSaveClick = false;
            this.toastrService.success(this.appConstant.DataSaveSucessMsg);
            this.getRecentBorholeDescriptionEntry();
            this.valueChangedDesc();
            this.copyInterData = false;
            this.copyData = false;
            if (shouldCloseModal) {
              this.resetDataWithCopyToInterval();
              this.service.DiscriptionKey = -1;
              this.service.editDesc = undefined;
              this.service.isFromVerified = false;
              this.closeModal.nativeElement.click();
            }
          } else {
            this.toastrService.error(this.appConstant.DataSaveFailureMsg);
            this.service.editDesc = undefined;
            this.service.isFromVerified = false;
          }
        });
      } else {
        this.service.UpdateBHDescriptionDetails(data).then((response) => {
          if (response.Status == 'Success') {
            this.toastrService.success(this.appConstant.DataSaveSucessMsg);
            this.getRecentBorholeDescriptionEntry();
            this.valueChangedDesc();
            this.copyInterData = false;
            this.copyData = false;
            this.btnSaveClick = false;
            if (shouldCloseModal) {
              this.resetDataWithCopyToInterval();
              this.service.DiscriptionKey = -1;
              this.service.isFromVerified = false;
              this.service.editDesc = undefined;
              this.closeModal.nativeElement.click();
            }
          } else {
            this.toastrService.error(this.appConstant.DataSaveFailureMsg);
            this.service.isFromVerified = false;
            this.service.editDesc = undefined;
          }
        });
      }
    } else {
      if (this.service.verifiedMsDescriptionKey == -1) {
        this.service.saveBHDescriptionDetailsStg(data).then((response) => {
          if (response.Status == 'Success') {
            this.btnSaveClick = false;
            this.toastrService.success(this.appConstant.DataSaveSucessMsg);
            this.getRecentBorholeDescriptionEntry();
            this.valueChangedDesc();
            this.copyInterData = false;
            this.copyData = false;
            if (data && data.stgBhDescrip) {
              if (
                data.stgBhDescrip.stgBhDescriptionKey === undefined ||
                data.stgBhDescrip.stgBhDescriptionKey === null ||
                data.stgBhDescrip.stgBhDescriptionKey === -1
              ) {
                this.resetDataWithCopyToInterval();
                this.service.DiscriptionKey = -1;
                this.service.editDesc = undefined;
                this.service.isFromVerified = false;
              }
            }
            if (shouldCloseModal) {
              this.resetDataWithCopyToInterval();
              this.service.DiscriptionKey = -1;
              this.service.editDesc = undefined;
              this.service.isFromVerified = false;
              this.closeModal.nativeElement.click();
            }
          } else {
            this.toastrService.error(this.appConstant.DataSaveFailureMsg);
            this.service.editDesc = undefined;
            this.service.isFromVerified = false;
          }
        });
      } else {
        this.service.UpdateBHDescriptionDetailsStg(data).then((response) => {
          if (response.Status == 'Success') {
            this.toastrService.success(this.appConstant.DataSaveSucessMsg);
            this.getRecentBorholeDescriptionEntry();
            this.valueChangedDesc();
            this.btnSaveClick = false;
            this.copyInterData = false;
            this.copyData = false;
            if (data && data.stgBhDescrip) {
              if (
                data.stgBhDescrip.stgBhDescriptionKey === undefined ||
                data.stgBhDescrip.stgBhDescriptionKey === null ||
                data.stgBhDescrip.stgBhDescriptionKey === -1
              ) {
                this.resetDataWithCopyToInterval();
                this.service.DiscriptionKey = -1;
                this.service.editDesc = undefined;
                this.service.isFromVerified = false;
              }
            }
            if (shouldCloseModal) {
              this.resetDataWithCopyToInterval();
              this.service.isFromVerified = false;
              this.service.editDesc = undefined;
              this.service.DiscriptionKey = -1;
              this.closeModal.nativeElement.click();
            }
          } else {
            this.toastrService.error(this.appConstant.DataSaveFailureMsg);
            this.service.isFromVerified = false;
            this.service.editDesc = undefined;
          }
        });
      }
    }
  }

  scrollToTop() {
    this.depthFrom.nativeElement.focus();
  }

  resetData() {
    this.colorFromError = '';
    this.colorToError = '';
    this.service.verifiedMsDescriptionKey = -1;
    this.iBoreholeDescriptionDetailsModel = {} as BoreholeDescriptionDetailsModel | null;
    this.AccessoryMineralsListobj = [];
    this.iBoreholeDescriptionDetailsModel.BoxIncluded = '';
    this.iBoreholeDescriptionDetailsModel.selectedColorRangeFrom = '';
    this.iBoreholeDescriptionDetailsModel.selectedColorRangeFromKey = '';
    this.iBoreholeDescriptionDetailsModel.selectedColorRangeTo = '';
    this.iBoreholeDescriptionDetailsModel.selectedColorRangeToKey = '';
    this.iBoreholeDescriptionDetailsModel.OverallMunsellText = '';
    this.iBoreholeDescriptionDetailsModel.PorosityText = '';
    this.iBoreholeDescriptionDetailsModel.selectedColorRangeToDisplay = '';
    this.iBoreholeDescriptionDetailsModel.selectedColorRangeFromDisplay = '';
    this.iBoreholeDescriptionDetailsModel.selectedGrainsText = '';
    this.iBoreholeDescriptionDetailsModel.selectedSizeModeLimestone = '';
    this.iBoreholeDescriptionDetailsModel.selectedSizeRangeFromLimestone = '';
    this.iBoreholeDescriptionDetailsModel.selectedSizeRangeToLimestone = '';
    this.iBoreholeDescriptionDetailsModel.selectedAccessoryMineralsKey = '';
    this.iBoreholeDescriptionDetailsModel.selectedAccessoryMineralsText = '';
    this.iBoreholeDescriptionDetailsModel.PercentageMineralsText = null;
    this.iBoreholeDescriptionDetailsModel.fillTraceMaterial = false;
    this.iBoreholeDescriptionDetailsModel.fillTraceMaterialstr = '';
    this.iBoreholeDescriptionDetailsModel.SelectedSedimentaryStructure;
    this.iBoreholeDescriptionDetailsModel.selectedIndexFossilData = '';
    this.iBoreholeDescriptionDetailsModel.CommentsText = '';
    this.iBoreholeDescriptionDetailsModel.selectedRockTypes = '';
    this.iBoreholeDescriptionDetailsModel.selectedRockTypesA = '';
    this.iBoreholeDescriptionDetailsModel.selectedRockTypesB = '';
    this.iBoreholeDescriptionDetailsModel.selectedRockTypesC = '';
    this.iBoreholeDescriptionDetailsModel.selectedCementTypeA = '';
    this.iBoreholeDescriptionDetailsModel.selectedCementTypeB = '';
    this.iBoreholeDescriptionDetailsModel.selectedCementTypeC = '';
    this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesA = '';
    this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesB = '';
    this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesC = '';
    this.iBoreholeDescriptionDetailsModel.selectedSizeModeSand = '';
    this.iBoreholeDescriptionDetailsModel.selectedSizeRangeFromSand = '';
    this.iBoreholeDescriptionDetailsModel.selectedSphericitySand = '';
    this.iBoreholeDescriptionDetailsModel.selectedRoundnessFromSand = '';
    this.iBoreholeDescriptionDetailsModel.selectedRoundnessToSand = '';
    this.iBoreholeDescriptionDetailsModel.selectedSizeRangeToLimestone = '';
    this.iBoreholeDescriptionDetailsModel.selectedSizeRangeToSand = '';
    this.iBoreholeDescriptionDetailsModel.selectedInduration = '';
    this.iBoreholeDescriptionDetailsModel.selectedAccessoryMinerals = '';
    this.iBoreholeDescriptionDetailsModel.selectedAlterationDolomite = '';
    this.iBoreholeDescriptionDetailsModel.selectedCrystallinityDolomite = '';
    this.iBoreholeDescriptionDetailsModel.selectedSizeModeDolomite = '';
    this.iBoreholeDescriptionDetailsModel.selectedSizeRangeFromDolomite = '';
    this.iBoreholeDescriptionDetailsModel.selectedSizeRangeToDolomite = '';
    this.iBoreholeDescriptionDetailsModel.SelectedSedimentaryStructure = [];
    this.iBoreholeDescriptionDetailsModel.SelectedotherFeatures = [];
    this.iBoreholeDescriptionDetailsModel.SelectedgeneralFossils = [];
    setTimeout(() => {
      this.tempSelectedotherFeatures?.clearList();
      this.tempSedimentaryStructureList?.clearList();
      this.tempSelectedgeneralFossils?.clearList();
    });
   
    this.getSedimentaryStructure();
    this.getOtherFeatures();
    this.getGeneralFossils();
    this.iBoreholeDescriptionDetailsModel.sedimentaryStructureList = null;
    this.SedimentaryStructureList = null;
    this.iBoreholeDescriptionDetailsModel.SelectedotherFeatures = null;
    this.OtherFeaturesList = null;
    this.iBoreholeDescriptionDetailsModel.SelectedgeneralFossils = null;
    this.GeneralFossilsList = null;

    this.selectedSedimentaryStructurePrePop = [];
    this.selectedOtherFeaturesPrePop = [];
    this.selectedGeneralFossilsPrePop = [];
    this.iBoreholeDescriptionDetailsModel.selectedIndexFossilDataKey = [];
  }

  resetDataWithCopyToInterval() {
    this.service.editDesc = undefined;
    this.service.isFromVerified = false;
    this.service.DiscriptionKey = -1;
    this.isCopyToArchive = false;
    this.service.isFromVerified = false;
    this.resetData();
  }

  valueChangedDesc() {
    this.valueChangeDescription.emit(null);
  }

  getSaveFormData() {
    this.iBoreholeDescriptionDetailsModel.SelectedotherFeatures = [];
    this.iBoreholeDescriptionDetailsModel.SelectedSedimentaryStructure = [];
    this.iBoreholeDescriptionDetailsModel.SelectedgeneralFossils = [];
    this.tempSelectedotherFeatures?.selectedList?.forEach((item) => {
      this.iBoreholeDescriptionDetailsModel.SelectedotherFeatures.push(item.id);
    });
    this.tempSedimentaryStructureList?.selectedList?.forEach((item) => {
      this.iBoreholeDescriptionDetailsModel.SelectedSedimentaryStructure.push(
        item.id
      );
    });
    this.tempSelectedgeneralFossils?.selectedList?.forEach((item) => {
      this.iBoreholeDescriptionDetailsModel.SelectedgeneralFossils.push(
        item.id
      );
    });
    let objMineralList = [];
    for (let i = 0; i < this.AccessoryMineralsListobj.length; i++) {
      const objMineral = {
        descrMineralAssocKey: this.iBoreholeDescriptionDetailsModel
          .descrMineralAssocKey,
        accessoryCode: {
          accessoryKey: this.AccessoryMineralsListobj[i]
            .objselectedAccessoryMineralsKey,
        },
        observedMineralPct: this.AccessoryMineralsListobj[i]
          .objPercentageMineralsText,
        traceAmountInd: this.AccessoryMineralsListobj[i]
          .objfillTraceMaterialstr,
        createUserName: localStorage.getItem('userID'),
        createTs: Util.getSysCreateTs(),
        modifyUserName: localStorage.getItem('userID'),
      };
      objMineralList.push(objMineral);
    }
    let sandGrnAssoc = {
      rockCategory: 'Sand',
      createUserName: localStorage.getItem('userID'),
      modifyUserName: localStorage.getItem('userID'),
      createTs: Util.getSysCreateTs(),
    };

    if (
      Util.getFalseIfNot(
        this.iBoreholeDescriptionDetailsModel.selectedSizeModeSand
      )
    ) {
      sandGrnAssoc['grainSizeCodeMode'] = {
        grainSizeKey: this.iBoreholeDescriptionDetailsModel
          .selectedSizeModeSand,
      };
    }
    if (
      Util.getFalseIfNot(
        this.iBoreholeDescriptionDetailsModel.selectedSizeRangeFromSand
      )
    ) {
      sandGrnAssoc['grainSizeCodeMin'] = {
        grainSizeKey: this.iBoreholeDescriptionDetailsModel
          .selectedSizeRangeFromSand,
      };
    }
    if (
      Util.getFalseIfNot(
        this.iBoreholeDescriptionDetailsModel.selectedSizeRangeToSand
      )
    ) {
      sandGrnAssoc['grainSizeCodeMax'] = {
        grainSizeKey: this.iBoreholeDescriptionDetailsModel
          .selectedSizeRangeToSand,
      };
    }

    let limestoneGrnAssoc = {
      rockCategory: 'Limestone',
      createUserName: localStorage.getItem('userID'),
      modifyUserName: localStorage.getItem('userID'),
      createTs: Util.getSysCreateTs(),
    };
    if (
      Util.getFalseIfNot(
        this.iBoreholeDescriptionDetailsModel.selectedSizeModeLimestone
      )
    ) {
      limestoneGrnAssoc['grainSizeCodeMode'] = {
        grainSizeKey: this.iBoreholeDescriptionDetailsModel
          .selectedSizeModeLimestone,
      };
    }
    if (
      Util.getFalseIfNot(
        this.iBoreholeDescriptionDetailsModel.selectedSizeRangeFromLimestone
      )
    ) {
      limestoneGrnAssoc['grainSizeCodeMin'] = {
        grainSizeKey: this.iBoreholeDescriptionDetailsModel
          .selectedSizeRangeFromLimestone,
      };
    }
    if (
      Util.getFalseIfNot(
        this.iBoreholeDescriptionDetailsModel.selectedSizeRangeToLimestone
      )
    ) {
      limestoneGrnAssoc['grainSizeCodeMax'] = {
        grainSizeKey: this.iBoreholeDescriptionDetailsModel
          .selectedSizeRangeToLimestone,
      };
    }

    let dolostoneGrnAssoc = {
      rockCategory: 'Dolostone',
      createUserName: localStorage.getItem('userID'),
      modifyUserName: localStorage.getItem('userID'),
      createTs: Util.getSysCreateTs(),
    };
    if (
      Util.getFalseIfNot(
        this.iBoreholeDescriptionDetailsModel.selectedSizeModeDolomite
      )
    ) {
      dolostoneGrnAssoc['grainSizeCodeMode'] = {
        grainSizeKey: this.iBoreholeDescriptionDetailsModel
          .selectedSizeModeDolomite,
      };
    }
    if (
      Util.getFalseIfNot(
        this.iBoreholeDescriptionDetailsModel.selectedSizeRangeFromDolomite
      )
    ) {
      dolostoneGrnAssoc['grainSizeCodeMin'] = {
        grainSizeKey: this.iBoreholeDescriptionDetailsModel
          .selectedSizeRangeFromDolomite,
      };
    }
    if (
      Util.getFalseIfNot(
        this.iBoreholeDescriptionDetailsModel.selectedSizeRangeToDolomite
      )
    ) {
      dolostoneGrnAssoc['grainSizeCodeMax'] = {
        grainSizeKey: this.iBoreholeDescriptionDetailsModel
          .selectedSizeRangeToDolomite,
      };
    }
    let descrGrnSizeAssocs = [];
    if (!this.isReadOnlyD) {
      descrGrnSizeAssocs.push(dolostoneGrnAssoc);
    }
    if (!this.isReadOnlyL) {
      descrGrnSizeAssocs.push(limestoneGrnAssoc);
    }
    if (!this.isReadOnlyS) {
      descrGrnSizeAssocs.push(sandGrnAssoc);
    }
    if (this.service.verifiedMsDescriptionKey == -1) {
      let data;
      data = {
        descrGrnSizeAssocs: descrGrnSizeAssocs,
        descrPorosityAssocs: {
          porosityCodeTypeA: {
            porosityKey: Util.getBlankIfIsNull(
              this.iBoreholeDescriptionDetailsModel.selectedRockTypesA
            ),
          },
          porosityCodeTypeB: {
            porosityKey: Util.getBlankIfIsNull(
              this.iBoreholeDescriptionDetailsModel.selectedRockTypesB
            ),
          },
          porosityCodeTypeC: {
            porosityKey: Util.getBlankIfIsNull(
              this.iBoreholeDescriptionDetailsModel.selectedRockTypesC
            ),
          },
          createUserName: localStorage.getItem('userID'),
          modifyUserName: localStorage.getItem('userID'),
          createTs: Util.getSysCreateTs(),
        },
        descrSedStrAssocs: [
          {
            sedStructureCode: {
              sedStructureKey: this.iBoreholeDescriptionDetailsModel
                .SelectedSedimentaryStructure,
            },
            createUserName: localStorage.getItem('userID'),
            modifyUserName: localStorage.getItem('userID'),
            createTs: Util.getSysCreateTs(),
          },
        ],
        descrMineralAssocs: objMineralList,

        descrFeatureAssocs: [
          {
            featureCode: {
              featureKey: this.iBoreholeDescriptionDetailsModel
                .SelectedotherFeatures,
            },
            createUserName: localStorage.getItem('userID'),
            modifyUserName: localStorage.getItem('userID'),
            createTs: Util.getSysCreateTs(),
          },
        ],
        descrFossilAssocs: [
          {
            fossilCode: {
              fossilKey: this.iBoreholeDescriptionDetailsModel
                .SelectedgeneralFossils,
            },
            createUserName: localStorage.getItem('userID'),
            modifyUserName: localStorage.getItem('userID'),
            createTs: Util.getSysCreateTs(),
          },
        ],

        descrLmsTypeAssocs: {
          limestoneTypeCodeTypeA: {
            limestoneTypeKey: Util.getBlankIfIsNull(
              this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesA
            ),
          },
          limestoneTypeCodeTypeB: {
            limestoneTypeKey: Util.getBlankIfIsNull(
              this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesB
            ),
          },
          limestoneTypeCodeTypeC: {
            limestoneTypeKey: Util.getBlankIfIsNull(
              this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesC
            ),
          },
          createUserName: localStorage.getItem('userID'),
          modifyUserName: localStorage.getItem('userID'),
          createTs: Util.getSysCreateTs(),
        },
      };

      if (
        this.iBoreholeDescriptionDetailsModel.selectedColorRangeFrom ||
        this.iBoreholeDescriptionDetailsModel.selectedColorRangeTo
      ) {
        let descrColorAssocs = {
          createUserName: localStorage.getItem('userID'),
          modifyUserName: localStorage.getItem('userID'),
          createTs: Util.getSysCreateTs(),
        };
        if (this.iBoreholeDescriptionDetailsModel.selectedColorRangeFrom) {
          descrColorAssocs['colorCodeMin'] = {
            colorKey: this.iBoreholeDescriptionDetailsModel
              .selectedColorRangeFrom,
          };
        }
        if (this.iBoreholeDescriptionDetailsModel.selectedColorRangeTo) {
          descrColorAssocs['colorCodeMax'] = {
            colorKey: this.iBoreholeDescriptionDetailsModel
              .selectedColorRangeTo,
          };
        }
        data['descrColorAssocs'] = descrColorAssocs;
      }

      if (
        this.iBoreholeDescriptionDetailsModel.selectedCementTypeA ||
        this.iBoreholeDescriptionDetailsModel.selectedCementTypeB ||
        this.iBoreholeDescriptionDetailsModel.selectedCementTypeC
      ) {
        let descrCementAssocs = {
          createUserName: localStorage.getItem('userID'),
          createTs: Util.getSysCreateTs(),
        };
        if (this.iBoreholeDescriptionDetailsModel.selectedCementTypeA) {
          descrCementAssocs['cementCodeTypeA'] = {
            cementKey: this.iBoreholeDescriptionDetailsModel
              .selectedCementTypeA,
          };
        }

        if (this.iBoreholeDescriptionDetailsModel.selectedCementTypeB) {
          descrCementAssocs['cementCodeTypeB'] = {
            cementKey: this.iBoreholeDescriptionDetailsModel
              .selectedCementTypeB,
          };
        }

        if (this.iBoreholeDescriptionDetailsModel.selectedCementTypeC) {
          descrCementAssocs['cementCodeTypeC'] = {
            cementKey: this.iBoreholeDescriptionDetailsModel
              .selectedCementTypeC,
          };
        }
        data['descrCementAssocs'] = descrCementAssocs;
      }
      if (this.copyInterData) {
        this.service.DiscriptionKey = -1;
        this.copyInterData = false;
      }
      if (this.service.editDesc && this.service.editDesc.isBhVerified == 'Y') {
        data['verifiedBhDescrip'] = {
          modifyUserName: localStorage.getItem('userID'),
          crystalinityCodeKey: this.iBoreholeDescriptionDetailsModel
            .selectedCrystallinityDolomite,
          boxIncluded: this.iBoreholeDescriptionDetailsModel.BoxIncluded,
          limestoneGrainAllochemsPct: this.iBoreholeDescriptionDetailsModel
            .selectedGrainsText,
          bhDirectory: { bhDirectoryKey: this.bhDirectoryKey },
          topDepthStartNbr: this.iBoreholeDescriptionDetailsModel
            .selectedStartInterval,
          bottomDepthEndNbr: this.iBoreholeDescriptionDetailsModel
            .selectedEndInterval,

          uscsGroupSymbolName: this.iBoreholeDescriptionDetailsModel.UscsText,
          porosityPct: this.iBoreholeDescriptionDetailsModel.PorosityText,
          roundnessCodeMax: {
            roundnessKey: this.iBoreholeDescriptionDetailsModel
              .selectedRoundnessToSand,
          },
          roundnessCodeMin: {
            roundnessKey: this.iBoreholeDescriptionDetailsModel
              .selectedRoundnessFromSand,
          },
          sphericityCode: {
            sphericityKey: this.iBoreholeDescriptionDetailsModel
              .selectedSphericitySand,
          },
          alterationCode: {
            alterationKey: this.iBoreholeDescriptionDetailsModel
              .selectedAlterationDolomite,
          },
          crystalinityCode: {
            crystalinityKey: this.iBoreholeDescriptionDetailsModel
              .selectedCrystallinityDolomite,
          },
          createUserName: localStorage.getItem('userID'),
          indurationCode: {
            indurationKey: this.iBoreholeDescriptionDetailsModel
              .selectedInduration,
          },
          commentText: this.iBoreholeDescriptionDetailsModel.CommentsText,
          createTs: Util.getSysCreateTs,
        };

        if (this.service.DiscriptionKey !== -1) {
          data[
            'verifiedBhDescrip'
          ].verifiedBhDescripKey = this.service.DiscriptionKey;
        }
        if (this.iBoreholeDescriptionDetailsModel.OverallMunsellText) {
          data['verifiedBhDescrip'][
            'averageColor'
          ] = this.iBoreholeDescriptionDetailsModel.OverallMunsellText;
        }
        if (this.iBoreholeDescriptionDetailsModel.selectedAlterationDolomite) {
          data['verifiedBhDescrip'][
            'alterationCodeKey'
          ] = this.iBoreholeDescriptionDetailsModel.selectedAlterationDolomite;
        }
        if (this.service.DiscriptionKey == -1)
          delete data['verifiedBhDescrip'].verifiedBhDescripKey;
        if (this.iBoreholeDescriptionDetailsModel.selectedRockTypes) {
          data['verifiedBhDescrip']['rockTypeCode'] = {
            rockTypeKey: this.iBoreholeDescriptionDetailsModel
              .selectedRockTypes,
          };
        }
      } else {
        data['stgBhDescrip'] = {
          // stgBhDescriptionKey:this.service.DiscriptionKey,
          modifyUserName: localStorage.getItem('userID'),
          crystalinityCodeKey: this.iBoreholeDescriptionDetailsModel
            .selectedCrystallinityDolomite,
          boxIncluded: this.iBoreholeDescriptionDetailsModel.BoxIncluded,
          limestoneGrainAllochemsPct: this.iBoreholeDescriptionDetailsModel
            .selectedGrainsText,
          bhDirectory: { bhDirectoryKey: this.bhDirectoryKey },
          topDepthStartNbr: this.iBoreholeDescriptionDetailsModel
            .selectedStartInterval,
          bottomDepthEndNbr: this.iBoreholeDescriptionDetailsModel
            .selectedEndInterval,

          uscsGroupSymbolName: this.iBoreholeDescriptionDetailsModel.UscsText,
          porosityPct: this.iBoreholeDescriptionDetailsModel.PorosityText,
          roundnessCodeMax: {
            roundnessKey: this.iBoreholeDescriptionDetailsModel
              .selectedRoundnessToSand,
          },
          roundnessCodeMin: {
            roundnessKey: this.iBoreholeDescriptionDetailsModel
              .selectedRoundnessFromSand,
          },
          sphericityCode: {
            sphericityKey: this.iBoreholeDescriptionDetailsModel
              .selectedSphericitySand,
          },
          alterationCode: {
            alterationKey: this.iBoreholeDescriptionDetailsModel
              .selectedAlterationDolomite,
          },
          crystalinityCode: {
            crystalinityKey: this.iBoreholeDescriptionDetailsModel
              .selectedCrystallinityDolomite,
          },
          createUserName: localStorage.getItem('userID'),
          indurationCode: {
            indurationKey: this.iBoreholeDescriptionDetailsModel
              .selectedInduration,
          },
          commentText: this.iBoreholeDescriptionDetailsModel.CommentsText,
          createTs: Util.getSysCreateTs(),
        };
        if (this.service.editDesc) {
          if (this.service.DiscriptionKey != -1) {
            data['stgBhDescrip'][
              'stgBhDescriptionKey'
            ] = this.service.DiscriptionKey;
          }
        }
        if (this.iBoreholeDescriptionDetailsModel.OverallMunsellText) {
          data['stgBhDescrip'][
            'averageColor'
          ] = this.iBoreholeDescriptionDetailsModel.OverallMunsellText;
        }
        if (this.iBoreholeDescriptionDetailsModel.selectedAlterationDolomite) {
          data['stgBhDescrip'][
            'alterationCodeKey'
          ] = this.iBoreholeDescriptionDetailsModel.selectedAlterationDolomite;
        }

        if (this.iBoreholeDescriptionDetailsModel.selectedRockTypes) {
          data['stgBhDescrip']['rockTypeCode'] = {
            rockTypeKey: this.iBoreholeDescriptionDetailsModel
              .selectedRockTypes,
          };
        }
      }

      data['indexFossilAssocs'] = [];
      if (this.iBoreholeDescriptionDetailsModel.selectedIndexFossilDataKey) {
        for (
          var i = 0;
          i <
          this.iBoreholeDescriptionDetailsModel.selectedIndexFossilDataKey
            .length;
          i++
        ) {
          data['indexFossilAssocs'].push({
            indexFossilCode: {
              indexFossilKey: this.iBoreholeDescriptionDetailsModel
                .selectedIndexFossilDataKey[i],
            },
            createUserName: localStorage.getItem('userID'),
            modifyUserName: localStorage.getItem('userID'),
            createTs: Util.getSysCreateTs(),
          });
        }
      }

      return data;
    } else {
      let data = {
        // descrPorosityAssocs: {
        //   descrPorosityAssocKey: this.iBoreholeDescriptionDetailsModel
        //     .descrPorosityAssocKey,
        //   porosityCodeTypeA: {
        //     porosityKey: Util.getBlankIfIsNull(
        //       this.iBoreholeDescriptionDetailsModel.selectedRockTypesA
        //     ),
        //   },
        //   porosityCodeTypeB: {
        //     porosityKey: Util.getBlankIfIsNull(
        //       this.iBoreholeDescriptionDetailsModel.selectedRockTypesB
        //     ),
        //   },
        //   porosityCodeTypeC: {
        //     porosityKey: Util.getBlankIfIsNull(
        //       this.iBoreholeDescriptionDetailsModel.selectedRockTypesC
        //     ),
        //   },
        //   createUserName: localStorage.getItem('userID'),
        //   modifyUserName: localStorage.getItem('userID'),
        //   createTs: Util.getSysCreateTs(),
        // },

        descrGrnSizeAssocs: descrGrnSizeAssocs,
        descrLmsTypeAssocs: {
          descrLmsTypeAssocKey: this.iBoreholeDescriptionDetailsModel
            .descrLmsTypeAssocKey,
          limestoneTypeCodeTypeA: {
            limestoneTypeKey: Util.getBlankIfIsNull(
              this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesA
            ),
          },
          limestoneTypeCodeTypeB: {
            limestoneTypeKey: Util.getBlankIfIsNull(
              this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesB
            ),
          },
          limestoneTypeCodeTypeC: {
            limestoneTypeKey: Util.getBlankIfIsNull(
              this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesC
            ),
          },
          createUserName: localStorage.getItem('userID'),
          modifyUserName: localStorage.getItem('userID'),
          createTs: Util.getSysCreateTs(),
        },

        descrSedStrAssocs: [
          {
            descrSedStrAssocKey: this.iBoreholeDescriptionDetailsModel
              .descrSedStrAssocKey,
            sedStructureCode: {
              sedStructureKey: this.iBoreholeDescriptionDetailsModel
                .SelectedSedimentaryStructure,
            },
            createUserName: localStorage.getItem('userID'),
            modifyUserName: localStorage.getItem('userID'),
            createTs: Util.getSysCreateTs(),
          },
        ],
        descrFeatureAssocs: [
          {
            descrFeatureAssocKey: this.iBoreholeDescriptionDetailsModel
              .descrFeatureAssocKey,
            featureCode: {
              featureKey: this.iBoreholeDescriptionDetailsModel
                .SelectedotherFeatures,
            },
            createUserName: localStorage.getItem('userID'),
            modifyUserName: localStorage.getItem('userID'),
            createTs: Util.getSysCreateTs(),
          },
        ],
        descrFossilAssocs: [
          {
            descrFossilAssocKey: this.iBoreholeDescriptionDetailsModel
              .descrFossilAssocKey,
            fossilCode: {
              fossilKey: this.iBoreholeDescriptionDetailsModel
                .SelectedgeneralFossils,
            },
            createUserName: localStorage.getItem('userID'),
            modifyUserName: localStorage.getItem('userID'),
            createTs: Util.getSysCreateTs(),
          },
        ],
        indexFossilAssocs: [
          {
            indexFossilAssocKey: this.iBoreholeDescriptionDetailsModel
              .indexFossilAssocKey,
            indexFossilCode: {
              indexFossilKey: this.iBoreholeDescriptionDetailsModel
                .selectedIndexFossilDataKey,
            },
            createUserName: localStorage.getItem('userID'),
            modifyUserName: localStorage.getItem('userID'),
            createTs: Util.getSysCreateTs(),
          },
        ],

        descrMineralAssocs: objMineralList,

        descrColorAssocs: {
          colorCodeMin: {
            colorKey: this.iBoreholeDescriptionDetailsModel
              .selectedColorRangeFrom,
          },
          colorCodeMax: {
            colorKey: this.iBoreholeDescriptionDetailsModel
              .selectedColorRangeTo,
          },
          createUserName: localStorage.getItem('userID'),
          modifyUserName: localStorage.getItem('userID'),
          createTs: Util.getSysCreateTs(),
        },
      };

      if (
        this.iBoreholeDescriptionDetailsModel.selectedCementTypeA ||
        this.iBoreholeDescriptionDetailsModel.selectedCementTypeB ||
        this.iBoreholeDescriptionDetailsModel.selectedCementTypeC
      ) {
        let descrCementAssocs = {
          createUserName: localStorage.getItem('userID'),
          createTs: Util.getSysCreateTs(),
        };
        if (this.iBoreholeDescriptionDetailsModel.selectedCementTypeA) {
          descrCementAssocs['cementCodeTypeA'] = {
            cementKey: this.iBoreholeDescriptionDetailsModel
              .selectedCementTypeA,
          };
        }

        if (this.iBoreholeDescriptionDetailsModel.selectedCementTypeB) {
          descrCementAssocs['cementCodeTypeB'] = {
            cementKey: this.iBoreholeDescriptionDetailsModel
              .selectedCementTypeB,
          };
        }

        if (this.iBoreholeDescriptionDetailsModel.selectedCementTypeC) {
          descrCementAssocs['cementCodeTypeC'] = {
            cementKey: this.iBoreholeDescriptionDetailsModel
              .selectedCementTypeC,
          };
        }
        data['descrCementAssocs'] = descrCementAssocs;
      }

      // if (!this.descriptionVerifiedDate) {
      if (this.service.editDesc && this.service.editDesc.isBhVerified !== 'Y') {
        data['stgBhDescrip'] = {
          // stgBhDescriptionKey: this.service.verifiedMsDescriptionKey,
          createTs: Util.getSysCreateTs(),
          modifyUserName: localStorage.getItem('userID'),

          crystalinityCodeKey: this.iBoreholeDescriptionDetailsModel
            .selectedCrystallinityDolomite,
          boxIncluded: this.iBoreholeDescriptionDetailsModel.BoxIncluded,
          limestoneGrainAllochemsPct: this.iBoreholeDescriptionDetailsModel
            .selectedGrainsText,
          bhDirectory: { bhDirectoryKey: this.bhDirectoryKey },
          topDepthStartNbr: this.iBoreholeDescriptionDetailsModel
            .selectedStartInterval,
          bottomDepthEndNbr: this.iBoreholeDescriptionDetailsModel
            .selectedEndInterval,

          uscsGroupSymbolName: this.iBoreholeDescriptionDetailsModel.UscsText,
          porosityPct: this.iBoreholeDescriptionDetailsModel.PorosityText,
          roundnessCodeMax: {
            roundnessKey: this.iBoreholeDescriptionDetailsModel
              .selectedRoundnessToSand,
          },
          roundnessCodeMin: {
            roundnessKey: this.iBoreholeDescriptionDetailsModel
              .selectedRoundnessFromSand,
          },
          sphericityCode: {
            sphericityKey: this.iBoreholeDescriptionDetailsModel
              .selectedSphericitySand,
          },
          alterationCode: {
            alterationKey: this.iBoreholeDescriptionDetailsModel
              .selectedAlterationDolomite,
          },
          crystalinityCode: {
            crystalinityKey: this.iBoreholeDescriptionDetailsModel
              .selectedCrystallinityDolomite,
          },
          createUserName: localStorage.getItem('userID'),
          indurationCode: {
            indurationKey: this.iBoreholeDescriptionDetailsModel
              .selectedInduration,
          },
          commentText: this.iBoreholeDescriptionDetailsModel.CommentsText,
          isBhVerified:
            this.iBoreholeDescriptionDetailsModel.isBhVerified == 'Y'
              ? 'Y'
              : this.isFromVerified
              ? 'Y'
              : 'N',
        };
        if (this.service.editDesc) {
          data['stgBhDescrip'][
            'stgBhDescriptionKey'
          ] = this.service.DiscriptionKey;
        }
        if (this.iBoreholeDescriptionDetailsModel.selectedRockTypes) {
          data['stgBhDescrip']['rockTypeCode'] = {
            rockTypeKey: this.iBoreholeDescriptionDetailsModel
              .selectedRockTypes,
          };
        }

        if (this.iBoreholeDescriptionDetailsModel.selectedAlterationDolomite) {
          data['stgBhDescrip'][
            'alterationCodeKey'
          ] = this.iBoreholeDescriptionDetailsModel.selectedAlterationDolomite;
        }

        if (!this.isFromVerified) {
          data['stgBhDescrip'].isBhVerified = 'N';
        }
      } else {
        data['verifiedBhDescrip'] = {
          verifiedBhDescripKey: this.service.verifiedMsDescriptionKey,
          createTs: Util.getSysCreateTs(),
          modifyUserName: localStorage.getItem('userID'),
          crystalinityCodeKey: this.iBoreholeDescriptionDetailsModel
            .selectedCrystallinityDolomite,
          boxIncluded: this.iBoreholeDescriptionDetailsModel.BoxIncluded,
          limestoneGrainAllochemsPct: this.iBoreholeDescriptionDetailsModel
            .selectedGrainsText,
          bhDirectory: { bhDirectoryKey: this.bhDirectoryKey },
          topDepthStartNbr: this.iBoreholeDescriptionDetailsModel
            .selectedStartInterval,
          bottomDepthEndNbr: this.iBoreholeDescriptionDetailsModel
            .selectedEndInterval,

          uscsGroupSymbolName: this.iBoreholeDescriptionDetailsModel.UscsText,
          porosityPct: this.iBoreholeDescriptionDetailsModel.PorosityText,
          roundnessCodeMax: {
            roundnessKey: this.iBoreholeDescriptionDetailsModel
              .selectedRoundnessToSand,
          },
          roundnessCodeMin: {
            roundnessKey: this.iBoreholeDescriptionDetailsModel
              .selectedRoundnessFromSand,
          },
          sphericityCode: {
            sphericityKey: this.iBoreholeDescriptionDetailsModel
              .selectedSphericitySand,
          },
          alterationCode: {
            alterationKey: this.iBoreholeDescriptionDetailsModel
              .selectedAlterationDolomite,
          },
          crystalinityCode: {
            crystalinityKey: this.iBoreholeDescriptionDetailsModel
              .selectedCrystallinityDolomite,
          },
          createUserName: localStorage.getItem('userID'),
          indurationCode: {
            indurationKey: this.iBoreholeDescriptionDetailsModel
              .selectedInduration,
          },
          commentText: this.iBoreholeDescriptionDetailsModel.CommentsText,
          isBhVerified:
            this.iBoreholeDescriptionDetailsModel.isBhVerified == 'Y'
              ? 'Y'
              : this.isFromVerified
              ? 'Y'
              : 'N',
        };

        if (this.iBoreholeDescriptionDetailsModel.selectedRockTypes) {
          data['verifiedBhDescrip']['rockTypeCode'] = {
            rockTypeKey: this.iBoreholeDescriptionDetailsModel
              .selectedRockTypes,
          };
        }

        if (this.iBoreholeDescriptionDetailsModel.selectedAlterationDolomite) {
          data['verifiedBhDescrip'][
            'alterationCodeKey'
          ] = this.iBoreholeDescriptionDetailsModel.selectedAlterationDolomite;
        }
        if (!this.isFromVerified) {
          data['verifiedBhDescrip'].isBhVerified = 'N';
        }
      }
      return data;
    }
  }
  clearCopy() {
    this.copyData = false;
  }
  getfilerforData() {
    const data = {
      verifiedBhDescripKey: Util.getBlankIfIsNull(this.service.DiscriptionKey),
    };
    return data;
  }
  bindDecriptionForUpdate() {
    this.resetData();
    const data = this.getfilerforData();

    if (this.service.editDesc.isBhVerified == 'Y') {
      if (this.copyData) {
        this.service.editDesc.isBhVerified = 'N';
      }
      this.service
        .getDataforBHSummarydescriptionUpdate(data)
        .then((response) => {
          if (response) {
            if (this.copyData) {
              this.iBoreholeDescriptionDetailsModel.selectedStartInterval = this.getMaxDepth();
              this.iBoreholeDescriptionDetailsModel.selectedEndInterval = '';
            } else {
              this.iBoreholeDescriptionDetailsModel.selectedStartInterval =
                response.verifiedBhDescripData.topDepthStartNbr;
              this.iBoreholeDescriptionDetailsModel.selectedEndInterval =
                response.verifiedBhDescripData.bottomDepthEndNbr;
            }
            this.iBoreholeDescriptionDetailsModel.OverallMunsellText = response
              .verifiedBhDescripData.averageColor
              ? response.verifiedBhDescripData.averageColor
              : '';
            this.iBoreholeDescriptionDetailsModel.selectedRockTypes = response
              .verifiedBhDescripData.rockTypeCodeKey
              ? response.verifiedBhDescripData.rockTypeCodeKey
              : '';
            this.maketabreadonly(
              response.verifiedBhDescripData.rockTypeCodeKey
            );
            this.iBoreholeDescriptionDetailsModel.UscsText = response
              .verifiedBhDescripData.uscsGroupSymbolName
              ? response.verifiedBhDescripData.uscsGroupSymbolName
              : '';
            this.iBoreholeDescriptionDetailsModel.BoxIncluded = response
              .verifiedBhDescripData.boxIncluded
              ? response.verifiedBhDescripData.boxIncluded
              : '';
            if (response.descrColorAssocsData[0]) {
              this.iBoreholeDescriptionDetailsModel.selectedColorRangeFrom = response
                .descrColorAssocsData[0].colorMinKey
                ? response.descrColorAssocsData[0].colorMinKey
                : '';
              this.iBoreholeDescriptionDetailsModel.selectedColorRangeTo = response
                .descrColorAssocsData[0].colorMaxKey
                ? response.descrColorAssocsData[0].colorMaxKey
                : '';
              this.iBoreholeDescriptionDetailsModel[
                'selectedColorRangeFromDisplay'
              ] = response.descrColorAssocsData[0].minLongName
                ? response.descrColorAssocsData[0].minLongName
                : '';
              this.iBoreholeDescriptionDetailsModel[
                'selectedColorRangeToDisplay'
              ] = response.descrColorAssocsData[0].maxLongName
                ? response.descrColorAssocsData[0].maxLongName
                : '';
              this.iBoreholeDescriptionDetailsModel.selectedColorRangeFromKey = response
                .descrColorAssocsData[0].minMunsell
                ? response.descrColorAssocsData[0].minMunsell
                : '';
              this.iBoreholeDescriptionDetailsModel.selectedColorRangeToKey = response
                .descrColorAssocsData[0].maxMunsell
                ? response.descrColorAssocsData[0].maxMunsell
                : '';
            } else {
              this.iBoreholeDescriptionDetailsModel.selectedColorRangeFrom = '';
              this.iBoreholeDescriptionDetailsModel.selectedColorRangeTo = '';
              this.iBoreholeDescriptionDetailsModel.selectedColorRangeFromKey =
                '';
              this.iBoreholeDescriptionDetailsModel.selectedColorRangeToKey =
                '';
              this.iBoreholeDescriptionDetailsModel[
                'selectedColorRangeFromDisplay'
              ] = '';
              this.iBoreholeDescriptionDetailsModel[
                'selectedColorRangeToDisplay'
              ] = '';
            }
            /** Porosity */
            this.iBoreholeDescriptionDetailsModel.PorosityText = response
              .verifiedBhDescripData.porosityPct
              ? response.verifiedBhDescripData.porosityPct
              : '';
            if (Util.getFalseIfNot(response.descrPorosityAssocsData)) {
              this.iBoreholeDescriptionDetailsModel.selectedRockTypesA = response
                .descrPorosityAssocsData.porosityCodeKeyTypeA
                ? response.descrPorosityAssocsData.porosityCodeKeyTypeA
                : '';
              this.iBoreholeDescriptionDetailsModel.selectedRockTypesB = response
                .descrPorosityAssocsData.porosityCodeKeyTypeB
                ? response.descrPorosityAssocsData.porosityCodeKeyTypeB
                : '';
              this.iBoreholeDescriptionDetailsModel.selectedRockTypesC = response
                .descrPorosityAssocsData.porosityCodeKeyTypeC
                ? response.descrPorosityAssocsData.porosityCodeKeyTypeC
                : '';
            } else {
              this.iBoreholeDescriptionDetailsModel.selectedRockTypesA = '';
              this.iBoreholeDescriptionDetailsModel.selectedRockTypesB = '';
              this.iBoreholeDescriptionDetailsModel.selectedRockTypesC = '';
            }

            this.iBoreholeDescriptionDetailsModel.selectedGrainsText = response
              .verifiedBhDescripData.limestoneGrainAllochemsPct
              ? response.verifiedBhDescripData.limestoneGrainAllochemsPct
              : '';

            this.iBoreholeDescriptionDetailsModel.selectedSphericitySand = response
              .verifiedBhDescripData.sphericityCodeKey
              ? response.verifiedBhDescripData.sphericityCodeKey
              : '';

            this.iBoreholeDescriptionDetailsModel.selectedRoundnessFromSand = response
              .verifiedBhDescripData.roundnessCodeMinKey
              ? response.verifiedBhDescripData.roundnessCodeMinKey
              : '';
            this.iBoreholeDescriptionDetailsModel.selectedRoundnessToSand = response
              .verifiedBhDescripData.roundnessCodeMaxKey
              ? response.verifiedBhDescripData.roundnessCodeMaxKey
              : '';
            if (Util.getFalseIfNot(response.descrLmsTypeAssocsData)) {
              this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesA = response
                .descrLmsTypeAssocsData.limestoneTypeCodeKeyTypeA
                ? response.descrLmsTypeAssocsData.limestoneTypeCodeKeyTypeA
                : '';
              this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesB = response
                .descrLmsTypeAssocsData.limestoneTypeCodeKeyTypeB
                ? response.descrLmsTypeAssocsData.limestoneTypeCodeKeyTypeB
                : '';
              this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesC = response
                .descrLmsTypeAssocsData.limestoneTypeCodeKeyTypeC
                ? response.descrLmsTypeAssocsData.limestoneTypeCodeKeyTypeC
                : '';
            } else {
              this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesA =
                '';
              this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesB =
                '';
              this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesC =
                '';
            }
            this.iBoreholeDescriptionDetailsModel.selectedAlterationDolomite = response
              .verifiedBhDescripData.alterationCodeKey
              ? response.verifiedBhDescripData.alterationCodeKey
              : '';
            this.iBoreholeDescriptionDetailsModel.selectedCrystallinityDolomite = response
              .verifiedBhDescripData.crystalinityCodeKey
              ? response.verifiedBhDescripData.crystalinityCodeKey
              : '';
            if (Util.getFalseIfNot(response.descrGrnSizeAssocsData)) {
              for (var i = 0; i < response.descrGrnSizeAssocsData.length; i++) {
                let record = response.descrGrnSizeAssocsData[i];
                if (record.rockCategory == 'Sand') {
                  this.iBoreholeDescriptionDetailsModel.selectedSizeModeSand = record.grainSizeCodeModekey
                    ? record.grainSizeCodeModekey
                    : '';
                  this.iBoreholeDescriptionDetailsModel.selectedSizeRangeFromSand = record.grainSizeCodeMinKey
                    ? record.grainSizeCodeMinKey
                    : '';
                  this.iBoreholeDescriptionDetailsModel.selectedSizeRangeToSand = record.grainSizeCodeMaxKey
                    ? record.grainSizeCodeMaxKey
                    : '';
                } else if (record.rockCategory == 'Limestone') {
                  this.iBoreholeDescriptionDetailsModel.selectedSizeModeLimestone = record.grainSizeCodeModekey
                    ? record.grainSizeCodeModekey
                    : '';
                  this.iBoreholeDescriptionDetailsModel.selectedSizeRangeFromLimestone = record.grainSizeCodeMinKey
                    ? record.grainSizeCodeMinKey
                    : '';
                  this.iBoreholeDescriptionDetailsModel.selectedSizeRangeToLimestone = record.grainSizeCodeMaxKey
                    ? record.grainSizeCodeMaxKey
                    : '';
                } else if (record.rockCategory == 'Dolostone') {
                  this.iBoreholeDescriptionDetailsModel.selectedSizeModeDolomite = record.grainSizeCodeModekey
                    ? record.grainSizeCodeModekey
                    : '';
                  this.iBoreholeDescriptionDetailsModel.selectedSizeRangeFromDolomite = record.grainSizeCodeMinKey
                    ? record.grainSizeCodeMinKey
                    : '';
                  this.iBoreholeDescriptionDetailsModel.selectedSizeRangeToDolomite = record.grainSizeCodeMaxKey
                    ? record.grainSizeCodeMaxKey
                    : '';
                }
              }
            } else {
              this.iBoreholeDescriptionDetailsModel.selectedSizeModeDolomite =
                '';
              this.iBoreholeDescriptionDetailsModel.selectedSizeRangeFromDolomite =
                '';
              this.iBoreholeDescriptionDetailsModel.selectedSizeRangeToDolomite =
                '';
            }

            this.iBoreholeDescriptionDetailsModel.selectedInduration = response
              .verifiedBhDescripData.indurationCodeKey
              ? response.verifiedBhDescripData.indurationCodeKey
              : '';
            if (Util.getFalseIfNot(response.descrCementAssocsData)) {
              this.iBoreholeDescriptionDetailsModel.selectedCementTypeA = response
                .descrCementAssocsData.cementCodeKeyTypeA
                ? response.descrCementAssocsData.cementCodeKeyTypeA
                : '';
              this.iBoreholeDescriptionDetailsModel.selectedCementTypeB = response
                .descrCementAssocsData.cementCodeKeyTypeB
                ? response.descrCementAssocsData.cementCodeKeyTypeB
                : '';
              this.iBoreholeDescriptionDetailsModel.selectedCementTypeC = response
                .descrCementAssocsData.cementCodeKeyTypeC
                ? response.descrCementAssocsData.cementCodeKeyTypeC
                : '';
            } else {
              this.iBoreholeDescriptionDetailsModel.selectedCementTypeA = '';
              this.iBoreholeDescriptionDetailsModel.selectedCementTypeB = '';
              this.iBoreholeDescriptionDetailsModel.selectedCementTypeC = '';
            }

            this.selectedSedimentaryStructurePrePop = [];
            if (Util.getFalseIfNot(response.descrSedStrAssocsData)) {
              for (var i = 0; i < response.descrSedStrAssocsData.length; i++) {
                this.selectedSedimentaryStructurePrePop.push(
                  response.descrSedStrAssocsData[i].sedStructureCodeKey
                );
              }
            }
            this.iBoreholeDescriptionDetailsModel.SelectedSedimentaryStructure = this.selectedSedimentaryStructurePrePop;
            this.AccessoryMineralsListobj = [];
            if (Util.getFalseIfNot(response.descrMineralAssocsData)) {
              for (var i = 0; i < response.descrMineralAssocsData.length; i++) {
                let record = response.descrMineralAssocsData[i];
                this.AccessoryMineralsListobj.push({
                  objPercentageMineralsText: record.observedMineralPct,
                  objSelectedAccessoryMineralsText: record.accessoryCode,
                  objfillTraceMaterialstr: record.traceAmmountInd,
                  objselectedAccessoryMinerals: record.accessoryCodeKey,
                  objselectedAccessoryMineralsKey: record.accessoryCodeKey,
                });
              }
            }

            this.selectedOtherFeaturesPrePop = [];
            if (Util.getFalseIfNot(response.descrFeatureAssocsData)) {
              for (var i = 0; i < response.descrFeatureAssocsData.length; i++) {
                this.selectedOtherFeaturesPrePop.push(
                  response.descrFeatureAssocsData[i].featureCodeKey
                );
              }
            }
            this.iBoreholeDescriptionDetailsModel.SelectedotherFeatures = this.selectedOtherFeaturesPrePop;
            this.selectedGeneralFossilsPrePop = [];
            if (Util.getFalseIfNot(response.descrFossilAssocsData)) {
              for (var i = 0; i < response.descrFossilAssocsData.length; i++) {
                this.selectedGeneralFossilsPrePop.push(
                  response.descrFossilAssocsData[i].fossilCodeKey
                );
              }
            }
            this.iBoreholeDescriptionDetailsModel.SelectedgeneralFossils = this.selectedGeneralFossilsPrePop;

            this.iBoreholeDescriptionDetailsModel.selectedIndexFossilData = '';
            this.iBoreholeDescriptionDetailsModel.selectedIndexFossilDataKey = [];
            if (Util.getFalseIfNot(response.indexFossilAssocsData)) {
              for (var i = 0; i < response.indexFossilAssocsData.length; i++) {
                this.iBoreholeDescriptionDetailsModel.selectedIndexFossilDataKey.push(
                  response.indexFossilAssocsData[i].indexFossilCodeKey
                );
                this.iBoreholeDescriptionDetailsModel.selectedIndexFossilData +=
                  response.indexFossilAssocsData[i].speciesText + ', ';
              }
            }
            this.iBoreholeDescriptionDetailsModel.CommentsText =
              response.verifiedBhDescripData.commentText;
          }
        });
    } else {
      let data = {
        stgBhDescripKey: Util.getBlankIfIsNull(this.service.DiscriptionKey),
      };
      this.service
        .getDataforBHSummarydescriptionUpdateStg(data)
        .then((response) => {
          if (response) {
            if (this.copyData) {
              this.iBoreholeDescriptionDetailsModel.selectedStartInterval = this.getMaxDepth();
              this.iBoreholeDescriptionDetailsModel.selectedEndInterval = '';
            } else {
              this.iBoreholeDescriptionDetailsModel.selectedStartInterval =
                response.stgBhDescripData.topDepthStartNbr;
              this.iBoreholeDescriptionDetailsModel.selectedEndInterval =
                response.stgBhDescripData.bottomDepthEndNbr;
            }
            this.iBoreholeDescriptionDetailsModel.OverallMunsellText = response
              .stgBhDescripData.averageColor
              ? response.stgBhDescripData.averageColor
              : '';
            this.iBoreholeDescriptionDetailsModel.selectedRockTypes = response
              .stgBhDescripData.rockTypeCodeKey
              ? response.stgBhDescripData.rockTypeCodeKey
              : '';
            this.maketabreadonly(response.stgBhDescripData.rockTypeCodeKey);

            this.iBoreholeDescriptionDetailsModel.UscsText = response
              .stgBhDescripData.uscsGroupSymbolName
              ? response.stgBhDescripData.uscsGroupSymbolName
              : '';
            this.iBoreholeDescriptionDetailsModel.BoxIncluded = response
              .stgBhDescripData.boxIncluded
              ? response.stgBhDescripData.boxIncluded
              : '';
            if (response.descrColorAssocsData[0]) {
              this.iBoreholeDescriptionDetailsModel.selectedColorRangeFrom = response
                .descrColorAssocsData[0].colorMinKey
                ? response.descrColorAssocsData[0].colorMinKey
                : '';
              this.iBoreholeDescriptionDetailsModel.selectedColorRangeTo = response
                .descrColorAssocsData[0].colorMaxKey
                ? response.descrColorAssocsData[0].colorMaxKey
                : '';
              this.iBoreholeDescriptionDetailsModel[
                'selectedColorRangeFromDisplay'
              ] = response.descrColorAssocsData[0].minLongName
                ? response.descrColorAssocsData[0].minLongName
                : '';
              this.iBoreholeDescriptionDetailsModel[
                'selectedColorRangeToDisplay'
              ] = response.descrColorAssocsData[0].maxLongName
                ? response.descrColorAssocsData[0].maxLongName
                : '';
              this.iBoreholeDescriptionDetailsModel.selectedColorRangeFromKey = response
                .descrColorAssocsData[0].minMunsell
                ? response.descrColorAssocsData[0].minMunsell
                : '';
              this.iBoreholeDescriptionDetailsModel.selectedColorRangeToKey = response
                .descrColorAssocsData[0].maxMunsell
                ? response.descrColorAssocsData[0].maxMunsell
                : '';
            } else {
              this.iBoreholeDescriptionDetailsModel.selectedColorRangeFrom = '';
              this.iBoreholeDescriptionDetailsModel.selectedColorRangeTo = '';
              this.iBoreholeDescriptionDetailsModel.selectedColorRangeFromKey =
                '';
              this.iBoreholeDescriptionDetailsModel.selectedColorRangeToKey =
                '';
              this.iBoreholeDescriptionDetailsModel[
                'selectedColorRangeFromDisplay'
              ] = '';
              this.iBoreholeDescriptionDetailsModel[
                'selectedColorRangeToDisplay'
              ] = '';
            }
            /** Porosity */
            this.iBoreholeDescriptionDetailsModel.PorosityText = response
              .stgBhDescripData.porosityPct
              ? response.stgBhDescripData.porosityPct
              : '';
            if (Util.getFalseIfNot(response.descrPorosityAssocsData)) {
              this.iBoreholeDescriptionDetailsModel.selectedRockTypesA = response
                .descrPorosityAssocsData.porosityCodeKeyTypeA
                ? response.descrPorosityAssocsData.porosityCodeKeyTypeA
                : '';
              this.iBoreholeDescriptionDetailsModel.selectedRockTypesB = response
                .descrPorosityAssocsData.porosityCodeKeyTypeB
                ? response.descrPorosityAssocsData.porosityCodeKeyTypeB
                : '';
              this.iBoreholeDescriptionDetailsModel.selectedRockTypesC = response
                .descrPorosityAssocsData.porosityCodeKeyTypeC
                ? response.descrPorosityAssocsData.porosityCodeKeyTypeC
                : '';
            } else {
              this.iBoreholeDescriptionDetailsModel.selectedRockTypesA = '';
              this.iBoreholeDescriptionDetailsModel.selectedRockTypesB = '';
              this.iBoreholeDescriptionDetailsModel.selectedRockTypesC = '';
            }

            this.iBoreholeDescriptionDetailsModel.selectedGrainsText = response
              .stgBhDescripData.limestoneGrainAllochemsPct
              ? response.stgBhDescripData.limestoneGrainAllochemsPct
              : '';

            this.iBoreholeDescriptionDetailsModel.selectedSphericitySand = response
              .stgBhDescripData.sphericityCodeKey
              ? response.stgBhDescripData.sphericityCodeKey
              : '';

            this.iBoreholeDescriptionDetailsModel.selectedRoundnessFromSand = response
              .stgBhDescripData.roundnessCodeMinKey
              ? response.stgBhDescripData.roundnessCodeMinKey
              : '';
            this.iBoreholeDescriptionDetailsModel.selectedRoundnessToSand = response
              .stgBhDescripData.roundnessCodeMaxKey
              ? response.stgBhDescripData.roundnessCodeMaxKey
              : '';
            if (Util.getFalseIfNot(response.descrLmsTypeAssocsData)) {
              this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesA = response
                .descrLmsTypeAssocsData.limestoneTypeCodeKeyTypeA
                ? response.descrLmsTypeAssocsData.limestoneTypeCodeKeyTypeA
                : '';
              this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesB = response
                .descrLmsTypeAssocsData.limestoneTypeCodeKeyTypeB
                ? response.descrLmsTypeAssocsData.limestoneTypeCodeKeyTypeB
                : '';
              this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesC = response
                .descrLmsTypeAssocsData.limestoneTypeCodeKeyTypeC
                ? response.descrLmsTypeAssocsData.limestoneTypeCodeKeyTypeC
                : '';
            } else {
              this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesA =
                '';
              this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesB =
                '';
              this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesC =
                '';
            }
            this.iBoreholeDescriptionDetailsModel.selectedAlterationDolomite = response
              .stgBhDescripData.alterationCodeKey
              ? response.stgBhDescripData.alterationCodeKey
              : '';
            this.iBoreholeDescriptionDetailsModel.selectedCrystallinityDolomite = response
              .stgBhDescripData.crystalinityCodeKey
              ? response.stgBhDescripData.crystalinityCodeKey
              : '';
            if (Util.getFalseIfNot(response.descrGrnSizeAssocsData)) {
              for (var i = 0; i < response.descrGrnSizeAssocsData.length; i++) {
                let record = response.descrGrnSizeAssocsData[i];
                if (record.rockCategory == 'Sand') {
                  this.iBoreholeDescriptionDetailsModel.selectedSizeModeSand = record.grainSizeCodeModekey
                    ? record.grainSizeCodeModekey
                    : '';
                  this.iBoreholeDescriptionDetailsModel.selectedSizeRangeFromSand = record.grainSizeCodeMinKey
                    ? record.grainSizeCodeMinKey
                    : '';
                  this.iBoreholeDescriptionDetailsModel.selectedSizeRangeToSand = record.grainSizeCodeMaxKey
                    ? record.grainSizeCodeMaxKey
                    : '';
                } else if (record.rockCategory == 'Limestone') {
                  this.iBoreholeDescriptionDetailsModel.selectedSizeModeLimestone = record.grainSizeCodeModekey
                    ? record.grainSizeCodeModekey
                    : '';
                  this.iBoreholeDescriptionDetailsModel.selectedSizeRangeFromLimestone = record.grainSizeCodeMinKey
                    ? record.grainSizeCodeMinKey
                    : '';
                  this.iBoreholeDescriptionDetailsModel.selectedSizeRangeToLimestone = record.grainSizeCodeMaxKey
                    ? record.grainSizeCodeMaxKey
                    : '';
                } else if (record.rockCategory == 'Dolostone') {
                  this.iBoreholeDescriptionDetailsModel.selectedSizeModeDolomite = record.grainSizeCodeModekey
                    ? record.grainSizeCodeModekey
                    : '';
                  this.iBoreholeDescriptionDetailsModel.selectedSizeRangeFromDolomite = record.grainSizeCodeMinKey
                    ? record.grainSizeCodeMinKey
                    : '';
                  this.iBoreholeDescriptionDetailsModel.selectedSizeRangeToDolomite = record.grainSizeCodeMaxKey
                    ? record.grainSizeCodeMaxKey
                    : '';
                }
              }
            } else {
              this.iBoreholeDescriptionDetailsModel.selectedSizeModeDolomite =
                '';
              this.iBoreholeDescriptionDetailsModel.selectedSizeRangeFromDolomite =
                '';
              this.iBoreholeDescriptionDetailsModel.selectedSizeRangeToDolomite =
                '';
            }

            this.iBoreholeDescriptionDetailsModel.selectedInduration = response
              .stgBhDescripData.indurationCodeKey
              ? response.stgBhDescripData.indurationCodeKey
              : '';
            if (Util.getFalseIfNot(response.descrCementAssocsData)) {
              this.iBoreholeDescriptionDetailsModel.selectedCementTypeA = response
                .descrCementAssocsData.cementCodeKeyTypeA
                ? response.descrCementAssocsData.cementCodeKeyTypeA
                : '';
              this.iBoreholeDescriptionDetailsModel.selectedCementTypeB = response
                .descrCementAssocsData.cementCodeKeyTypeB
                ? response.descrCementAssocsData.cementCodeKeyTypeB
                : '';
              this.iBoreholeDescriptionDetailsModel.selectedCementTypeC = response
                .descrCementAssocsData.cementCodeKeyTypeC
                ? response.descrCementAssocsData.cementCodeKeyTypeC
                : '';
            } else {
              this.iBoreholeDescriptionDetailsModel.selectedCementTypeA = '';
              this.iBoreholeDescriptionDetailsModel.selectedCementTypeB = '';
              this.iBoreholeDescriptionDetailsModel.selectedCementTypeC = '';
            }

            this.selectedSedimentaryStructurePrePop = [];
            if (Util.getFalseIfNot(response.descrSedStrAssocsData)) {
              for (var i = 0; i < response.descrSedStrAssocsData.length; i++) {
                this.selectedSedimentaryStructurePrePop.push(
                  response.descrSedStrAssocsData[i].sedStructureCodeKey
                );
              }
            }
            this.iBoreholeDescriptionDetailsModel.SelectedSedimentaryStructure = this.selectedSedimentaryStructurePrePop;
            this.AccessoryMineralsListobj = [];
            if (Util.getFalseIfNot(response.descrMineralAssocsData)) {
              for (var i = 0; i < response.descrMineralAssocsData.length; i++) {
                let record = response.descrMineralAssocsData[i];
                this.AccessoryMineralsListobj.push({
                  objPercentageMineralsText: record.observedMineralPct,
                  objSelectedAccessoryMineralsText: record.accessoryCode,
                  objfillTraceMaterialstr: record.traceAmmountInd,
                  objselectedAccessoryMinerals: record.accessoryCodeKey,
                  objselectedAccessoryMineralsKey: record.accessoryCodeKey,
                });
              }
            }

            this.selectedOtherFeaturesPrePop = [];
            if (Util.getFalseIfNot(response.descrFeatureAssocsData)) {
              for (var i = 0; i < response.descrFeatureAssocsData.length; i++) {
                this.selectedOtherFeaturesPrePop.push(
                  response.descrFeatureAssocsData[i].featureCodeKey
                );
              }
            }
            this.iBoreholeDescriptionDetailsModel.SelectedotherFeatures = this.selectedOtherFeaturesPrePop;
            this.selectedGeneralFossilsPrePop = [];
            if (Util.getFalseIfNot(response.descrFossilAssocsData)) {
              for (var i = 0; i < response.descrFossilAssocsData.length; i++) {
                this.selectedGeneralFossilsPrePop.push(
                  response.descrFossilAssocsData[i].fossilCodeKey
                );
              }
            }
            this.iBoreholeDescriptionDetailsModel.SelectedgeneralFossils = this.selectedGeneralFossilsPrePop;

            this.iBoreholeDescriptionDetailsModel.selectedIndexFossilData = '';
            this.iBoreholeDescriptionDetailsModel.selectedIndexFossilDataKey = [];
            if (Util.getFalseIfNot(response.indexFossilAssocsData)) {
              for (var i = 0; i < response.indexFossilAssocsData.length; i++) {
                this.iBoreholeDescriptionDetailsModel.selectedIndexFossilDataKey.push(
                  response.indexFossilAssocsData[i].indexFossilCodeKey
                );
                this.iBoreholeDescriptionDetailsModel.selectedIndexFossilData +=
                  response.indexFossilAssocsData[i].speciesText + ', ';
              }
            }
            this.iBoreholeDescriptionDetailsModel.CommentsText =
              response.stgBhDescripData.commentText;
          }
        });
    }
  }

  copyIntervalData(dataItem): void {
    if (dataItem && dataItem.verifiedBhDescripKey) {
      this.service.editDesc = dataItem;
      this.copyInterData = true;
      this.copyData = true;
      this.service.DiscriptionKey = dataItem.verifiedBhDescripKey;
    }
  }

  maketabreadonly(data) {
    this.resetRockType();
    this.hideAllTabs = false;
    if (
      data == 'Q' ||
      data == 'C' ||
      data == 'R' ||
      data == 'S' ||
      data == 'T' ||
      data == 'U' ||
      data == 'W'
    ) {
      this.isReadOnlyD = this.isReadOnlyL = true;
      this.isReadOnlyS = false;
      this.activeTab = 'sand';
      this.LimestoneTypeConfig = {
        ...this.appConstant.LimestoneTypeConfig,
        disabled: 'true',
      };
      this.SizeModeConfigL1 = this.SizeModeConfigL = {
        ...this.appConstant.SizeModeConfig,
        disabled: 'true',
      };
      this.SizeModeConfigD1 = this.SizeModeConfigD = {
        ...this.appConstant.SizeModeConfig,
        disabled: 'true',
      };
      this.AlterationCodeConfig = {
        ...this.appConstant.AlterationCodeConfig,
        disabled: 'true',
      };
      this.CrystalinityCodeConfig = {
        ...this.appConstant.CrystalinityCodeConfig,
        disabled: 'true',
      };
      this.SizeModeConfigS = {
        ...this.appConstant.SizeModeConfig,
      };
      this.SizeModeConfigS1 = {
        ...this.appConstant.SizeModeConfig,
      };
      this.SphericityCodeConfig = {
        ...this.appConstant.SphericityCodeConfig,
      };
      this.RoundnessCodeConfig = {
        ...this.appConstant.RoundnessCodeConfig,
      };
      this.RoundnessCodeConfig1 = {
        ...this.appConstant.RoundnessCodeConfig,
      };
    } else if (
      data == '1' ||
      data == '2' ||
      data == '3' ||
      data == '4' ||
      data == 'K' ||
      data == 'L' ||
      data == 'M' ||
      data == 'E'
    ) {
      this.isReadOnlyD = this.isReadOnlyS = true;
      this.isReadOnlyL = false;
      this.activeTab = 'limestone';
      this.LimestoneTypeConfig = {
        ...this.appConstant.LimestoneTypeConfig,
      };
      this.SizeModeConfigL1 = this.SizeModeConfigL = {
        ...this.appConstant.SizeModeConfig,
      };
      this.SizeModeConfigD1 = this.SizeModeConfigD = {
        ...this.appConstant.SizeModeConfig,
        disabled: 'true',
      };
      this.AlterationCodeConfig = {
        ...this.appConstant.AlterationCodeConfig,
        disabled: 'true',
      };
      this.CrystalinityCodeConfig = {
        ...this.appConstant.CrystalinityCodeConfig,
        disabled: 'true',
      };
      this.SizeModeConfigS = {
        ...this.appConstant.SizeModeConfig,
        disabled: 'true',
      };
      this.SizeModeConfigS1 = {
        ...this.appConstant.SizeModeConfig,
        disabled: 'true',
      };
      this.SphericityCodeConfig = {
        ...this.appConstant.SphericityCodeConfig,
        disabled: 'true',
      };
      this.RoundnessCodeConfig = {
        ...this.appConstant.RoundnessCodeConfig,
        disabled: 'true',
      };
      this.RoundnessCodeConfig1 = {
        ...this.appConstant.RoundnessCodeConfig,
        disabled: 'true',
      };
    } else if (data == 'D' || data == 'I') {
      this.isReadOnlyL = this.isReadOnlyS = true;
      this.isReadOnlyD = false;
      this.activeTab = 'dolomite';

      this.LimestoneTypeConfig = {
        ...this.appConstant.LimestoneTypeConfig,
        disabled: 'true',
      };
      this.SizeModeConfigL1 = this.SizeModeConfigL = {
        ...this.appConstant.SizeModeConfig,
        disabled: 'true',
      };
      this.SizeModeConfigD1 = this.SizeModeConfigD = {
        ...this.appConstant.SizeModeConfig,
      };
      this.AlterationCodeConfig = {
        ...this.appConstant.AlterationCodeConfig,
      };
      this.CrystalinityCodeConfig = {
        ...this.appConstant.CrystalinityCodeConfig,
      };
      this.SizeModeConfigS = {
        ...this.appConstant.SizeModeConfig,
        disabled: 'true',
      };
      this.SizeModeConfigS1 = {
        ...this.appConstant.SizeModeConfig,
        disabled: 'true',
      };
      this.SphericityCodeConfig = {
        ...this.appConstant.SphericityCodeConfig,
        disabled: 'true',
      };
      this.RoundnessCodeConfig = {
        ...this.appConstant.RoundnessCodeConfig,
        disabled: 'true',
      };
      this.RoundnessCodeConfig1 = {
        ...this.appConstant.RoundnessCodeConfig,
        disabled: 'true',
      };
    } else {
      this.LimestoneTypeConfig = {
        ...this.appConstant.LimestoneTypeConfig,
        disabled: 'true',
      };
      this.SizeModeConfigL1 = this.SizeModeConfigL = {
        ...this.appConstant.SizeModeConfig,
        disabled: 'true',
      };
      this.SizeModeConfigD1 = this.SizeModeConfigD = {
        ...this.appConstant.SizeModeConfig,
        disabled: 'true',
      };
      this.AlterationCodeConfig = {
        ...this.appConstant.AlterationCodeConfig,
        disabled: 'true',
      };
      this.CrystalinityCodeConfig = {
        ...this.appConstant.CrystalinityCodeConfig,
        disabled: 'true',
      };
      this.SizeModeConfigS = {
        ...this.appConstant.SizeModeConfig,
        disabled: 'true',
      };
      this.SizeModeConfigS1 = {
        ...this.appConstant.SizeModeConfig,
        disabled: 'true',
      };
      this.SphericityCodeConfig = {
        ...this.appConstant.SphericityCodeConfig,
        disabled: 'true',
      };
      this.RoundnessCodeConfig = {
        ...this.appConstant.RoundnessCodeConfig,
        disabled: 'true',
      };
      this.RoundnessCodeConfig1 = {
        ...this.appConstant.RoundnessCodeConfig,
        disabled: 'true',
      };
      this.isReadOnlyS = this.isReadOnlyD = this.isReadOnlyL = true;
      this.hideAllTabs = true;
    }
  }
  resetRockType() {
    this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesA = '';
    this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesB = '';
    this.iBoreholeDescriptionDetailsModel.selectedLimestoneRockTypesC = '';
    this.iBoreholeDescriptionDetailsModel.selectedGrainsText = '';
    this.iBoreholeDescriptionDetailsModel.selectedSizeModeLimestone = '';
    this.iBoreholeDescriptionDetailsModel.selectedSizeRangeFromLimestone = '';
    this.iBoreholeDescriptionDetailsModel.selectedSizeRangeToLimestone = '';
    this.iBoreholeDescriptionDetailsModel.selectedAlterationDolomite = '';
    this.iBoreholeDescriptionDetailsModel.selectedCrystallinityDolomite = '';
    this.iBoreholeDescriptionDetailsModel.selectedSphericitySand = '';
    this.iBoreholeDescriptionDetailsModel.selectedSizeModeDolomite = '';
    this.iBoreholeDescriptionDetailsModel.selectedSizeRangeFromDolomite = '';
    this.iBoreholeDescriptionDetailsModel.selectedSizeRangeToDolomite = '';
    this.iBoreholeDescriptionDetailsModel.selectedSizeRangeToSand = '';
    this.iBoreholeDescriptionDetailsModel.selectedRoundnessFromSand = '';
    this.iBoreholeDescriptionDetailsModel.selectedSizeModeSand = '';
    this.iBoreholeDescriptionDetailsModel.selectedSizeRangeFromSand = '';
    this.iBoreholeDescriptionDetailsModel.selectedRoundnessToSand = '';
  }

  getColorCodeFrom() {
    this.colorFromError = '';
    if (
      parseInt(
        this.iBoreholeDescriptionDetailsModel.selectedColorRangeFromDisplay
      ) > 0
    ) {
      this.service
        .getColorCodeData(
          this.iBoreholeDescriptionDetailsModel.selectedColorRangeFromDisplay,
          1,
          '',
          'ASC',
          1
        )
        .then((response) => {
          if (response && response.totalItems > 0) {
            this.iBoreholeDescriptionDetailsModel.selectedColorRangeFromDisplay =
              response.contents[0].longName;
            this.iBoreholeDescriptionDetailsModel.selectedColorRangeFrom =
              response.contents[0].colorKey;
            this.iBoreholeDescriptionDetailsModel.selectedColorRangeFromKey =
              response.contents[0].munsellColorCodeText;
          } else {
            this.iBoreholeDescriptionDetailsModel.selectedColorRangeFromDisplay =
              '';
            this.iBoreholeDescriptionDetailsModel.selectedColorRangeFromKey =
              '';
            this.colorFromError = 'Enter a valid color code';
          }
        });
    } else {
      this.iBoreholeDescriptionDetailsModel.selectedColorRangeFromDisplay = '';
      this.iBoreholeDescriptionDetailsModel.selectedColorRangeFromKey = '';
      this.colorFromError = 'Enter a valid color code';
    }
  }
  getColorCodeTo() {
    this.colorToError = '';
    if (
      parseInt(
        this.iBoreholeDescriptionDetailsModel.selectedColorRangeToDisplay
      ) > 0
    ) {
      this.service
        .getColorCodeData(
          this.iBoreholeDescriptionDetailsModel.selectedColorRangeToDisplay,
          1,
          '',
          'ASC',
          1
        )
        .then((response) => {
          if (response && response.totalItems > 0) {
            this.iBoreholeDescriptionDetailsModel.selectedColorRangeToDisplay =
              response.contents[0].longName;
            this.iBoreholeDescriptionDetailsModel.selectedColorRangeTo =
              response.contents[0].colorKey;
            this.iBoreholeDescriptionDetailsModel.selectedColorRangeToKey =
              response.contents[0].munsellColorCodeText;
          } else {
            this.iBoreholeDescriptionDetailsModel.selectedColorRangeToDisplay =
              '';
            this.iBoreholeDescriptionDetailsModel.selectedColorRangeToKey = '';
            this.colorToError = 'Enter a valid color code';
          }
        });
    } else {
      this.iBoreholeDescriptionDetailsModel.selectedColorRangeToDisplay = '';
      this.iBoreholeDescriptionDetailsModel.selectedColorRangeToKey = '';
      this.colorToError = 'Enter a valid color code';
    }
  }
  setSizeRangeFrom(val) {
    if (val) {
      this.iBoreholeDescriptionDetailsModel.selectedSizeRangeToSand = '';
      this.SizeModeConfigS1 = {
        controller: 'grainSizeCode',
        method: 'getIdName',
        controlLabel: '',
        disableTill: val,
      };
    } else {
      this.SizeModeConfigS1 = {
        controller: 'grainSizeCode',
        method: 'getIdName',
        controlLabel: '',
        disableTill: '',
      };
    }
  }
  setRoundnessFrom(val) {
    if (val) {
      this.iBoreholeDescriptionDetailsModel.selectedRoundnessToSand = '';
      this.RoundnessCodeConfig1 = {
        controller: 'roundnessCode',
        method: 'getIdName',
        controlLabel: '',
        disableTill: val,
      };
    } else {
      this.RoundnessCodeConfig1 = {
        controller: 'roundnessCode',
        method: 'getIdName',
        controlLabel: '',
        disableTill: '',
      };
    }
  }
  setSizeRangeFromL(val) {
    if (val) {
      this.iBoreholeDescriptionDetailsModel.selectedSizeRangeToLimestone = '';
      this.SizeModeConfigL1 = {
        controller: 'grainSizeCode',
        method: 'getIdName',
        controlLabel: '',
        disableTill: val,
      };
    } else {
      this.SizeModeConfigL1 = {
        controller: 'grainSizeCode',
        method: 'getIdName',
        controlLabel: '',
        disableTill: '',
      };
    }
  }
  setSizeRangeFromD(val) {
    if (val) {
      this.iBoreholeDescriptionDetailsModel.selectedSizeRangeToDolomite = '';
      this.SizeModeConfigD1 = {
        controller: 'grainSizeCode',
        method: 'getIdName',
        controlLabel: '',
        disableTill: val,
      };
    } else {
      this.SizeModeConfigD1 = {
        controller: 'grainSizeCode',
        method: 'getIdName',
        controlLabel: '',
        disableTill: '',
      };
    }
  }
}
