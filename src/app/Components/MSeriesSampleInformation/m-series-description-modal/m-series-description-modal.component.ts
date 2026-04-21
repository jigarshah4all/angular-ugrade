import { DualListBoxComponent } from './../../Common/dual-list-box/dual-list-box.component';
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
import {
  FormGroup,
  FormControl,
  Validators,
  FormArray,
  UntypedFormBuilder,
} from '@angular/forms';
import { MseriesSampleInformationService } from '@components/MSeriesSampleInformation/mseries-sample-information.service';
import { MseriesDescriptionModel } from '@components/MSeriesSampleInformation/m-series-description-modal/m-series-description-modal.model';

import {IMyOptions, IMyDateModel, MyDatePickerModule} from 'mydatepicker';
//import { debug } from 'util';
import { ToastrService } from 'ngx-toastr';
import { ApiFetchService } from '@app/Modules/api-fetch.service';

@Component({
    selector: 'app-m-series-description-modal',
    templateUrl: './m-series-description-modal.component.html',
    standalone: false
})
export class MSeriesdescriptionModalComponent implements OnInit, OnChanges {
  @Input() header = 'M Series Sample Description';
  @Input() ID;
  @Input() verifiedMsDescripKey: any;
  @Input() verifiedMsIndexKey: any;
  @Input() fetchDescriptionTrigger: boolean;
  @Input() mSeriesNbr: any;
  GeologiList: any[];
  TypeList: any[];
  docdata: any;
  deliveryDate;
  MSeriesSampleId: number;
  sub;
  form;
  colorToError: string = '';
  colorFromError: string = '';
  geologistKey = 0;
  descriptionDate;
  rockTypeCode;
  public emailList: any;
  public UserList: any = {};
  public selectedColorRangeFrom: any;
  public selectedColorRangeTo: any;
  colorClickFlag: string;
  public SedimentaryStructureList: any[];
  public OtherFeaturesList: any[];
  public GeneralFossilsList: any[];
  public selectedIndexFossilData: any;
  @Output() valueChangeDescription = new EventEmitter();
  @Input() indicator;
  @ViewChild('closeAddExpenseModal', { static: false }) closeModal: ElementRef;
  @ViewChild('tempSelectedotherFeatures', { static: false })
  tempSelectedotherFeatures: DualListBoxComponent;
  @ViewChild('tempSedimentaryStructureList', { static: false })
  tempSedimentaryStructureList: DualListBoxComponent;
  @ViewChild('tempSelectedgeneralFossils', { static: false })
  tempSelectedgeneralFossils: DualListBoxComponent;
  iMseriesDescriptionModel = {} as MseriesDescriptionModel;
  public formSubmitStatus = false;
  public appConstant = new Constants();
  public AccessoryMineralsListobj: any[];
  public AccessoryMineralsKey = 0;
  public tempIndex;
  selectedSedimentaryList: any = [];
  selectedOtherFeature: any = [];
  selectedIndexList: any = [];
  selectedFossilList: any = [];
  public recentMSeriesList: any;
  btnSaveClick: boolean = false;
  public isFromCopyToArchieve: boolean = false;
  public isReadOnlyS: boolean = false;
  public isReadOnlyL: boolean = false;
  public isReadOnlyD: boolean = false;
  public hideAllTabs: boolean = false;
  public activeTab: string = 'sand';
  copyInterData: boolean = false;
  mineralList;
  selectedMineralName;
  selectedSedimentaryStructurePrePop = [];
  selectedOtherFeaturesPrePop = [];
  selectedGeneralFossilsPrePop = [];
  errorMessages = {
    iMseriesDescriptionModel: [],
    sedimentaryStructure: [],
    accessoryMinerals: [],
    selectedOtherFeatures: [],
    SelectedgeneralFossils: [],
    indexFossils: [],
    limestoneTab: [],
  };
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
  public DatePickerOptions: MyDatePickerModule = this.appConstant
    .GobalDatePickerConfig;
  totalItems;
  currentPage = 1;
  orderBy = 'asc';
  orderByItem = '';

  constructor(
    public datePipe: DatePipe,
    public service: MseriesSampleInformationService,
    public route: ActivatedRoute,
    public router: Router,
    public fb: UntypedFormBuilder,
    public toastrService: ToastrService,
    public fetchService: ApiFetchService
  ) {}
  today = new Date();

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
  };
  public DatePickerOptionsFinishedOn: IMyOptions = {
    disableSince: {
      year: this.today.getFullYear(),
      month: this.today.getMonth() + 1,
      day: this.today.getDate() + 1,
    },
    disableUntil: { year: 0, month: 0, day: 0 },
  };

  public SelectedListNew: any;

  ngOnInit() {
    this.colorFromError = '';
    this.colorToError = '';
    this.copyInterData = false;
    this.getGeologistDropdown();
    this.gettypeDropdown();
    this.getSedimentaryStructure();
    this.getOtherFeatures();
    this.getGeneralFossils();
    this.AccessoryMineralsListobj = [];
    this.resetDropValues();
    this.recentMseriesDescriptionEntry();
    this.fetchMinerals();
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
      this.copyInterData = false;
      if (this.service.verifiedMsDescriptionKey != -1) {
        this.bindDecriptionForUpdate();
      } else {
        this.resetData();
      }
      this.resetErrorMessages();
    }
  }

  pageChanged(e) {
    this.currentPage = e.page;
    this.recentMseriesDescriptionEntry();
  }
  resetErrorMessages() {
    this.errorMessages = {
      iMseriesDescriptionModel: [],
      sedimentaryStructure: [],
      accessoryMinerals: [],
      selectedOtherFeatures: [],
      SelectedgeneralFossils: [],
      indexFossils: [],
      limestoneTab: [],
    };
  }

  fetchMinerals() {
    this.fetchService
      .fetchData('accessoryCode/getIdName', 'GET', {})
      .then((response: any) => {
        this.mineralList = response;
        return response;
      });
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

  confirmDeleteModal(index) {
    this.tempIndex = index;
  }

  copyIntervalData(verifiedMsDescripKey) {
    this.service.verifiedMsDescriptionKey = verifiedMsDescripKey;
    this.bindDecriptionForUpdate();
    // this.isFromCopyToArchieve = true;
    this.copyInterData = true;
  }

  getfilerforData() {
    let data;
    if (this.indicator == 'Y') {
      data = {
        verifiedMsDescripKey: Util.getBlankIfIsNull(
          this.service.verifiedMsDescriptionKey
        ),
      };
    } else {
      data = {
        stgMsDescripKey: Util.getBlankIfIsNull(
          this.service.verifiedMsDescriptionKey
        ),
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

  gettypeDropdown() {
    this.service.getTypeDropdown().then((response) => {
      if (response) {
        this.TypeList = response;
      }
    });
  }

  dateChangeevent(dt): void {}

  pickcolorButtonCode(value): void {
    this.colorClickFlag = value;
  }

  onSelectedColorRange(colorData) {
    if (this.colorClickFlag === 'ColorRangeFrom') {
      this.iMseriesDescriptionModel.selectedColorRangeFromDisplay =
        colorData.longName;
      this.iMseriesDescriptionModel.selectedColorRangeFrom = colorData.colorKey;
      this.iMseriesDescriptionModel.selectedColorRangeFromKey =
        colorData.munsellColorCodeText;
    } else {
      this.iMseriesDescriptionModel.selectedColorRangeToDisplay =
        colorData.longName;
      this.iMseriesDescriptionModel.selectedColorRangeTo = colorData.colorKey;
      this.iMseriesDescriptionModel.selectedColorRangeToKey =
        colorData.munsellColorCodeText;
    }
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

  onSelectedFossilData(FossilData) {
    this.iMseriesDescriptionModel.selectedIndexFossilDataKey = [];
    this.iMseriesDescriptionModel.selectedIndexFossilData = '';
    for (var i = 0; i < FossilData.length; i++) {
      this.iMseriesDescriptionModel.selectedIndexFossilData +=
        FossilData[i].rockUnitText + (i < FossilData.length - 1 ? ', ' : '');
      this.iMseriesDescriptionModel.selectedIndexFossilDataKey.push(
        FossilData[i].indexFossilKey
      );
    }
  }

  onChangeGetValue() {
    if (this.iMseriesDescriptionModel.fillTraceMaterial) {
      this.iMseriesDescriptionModel.fillTraceMaterialstr = 'Y';
      this.iMseriesDescriptionModel.PercentageMineralsText = '0';
    } else {
      this.iMseriesDescriptionModel.fillTraceMaterialstr = 'N';
      this.iMseriesDescriptionModel.PercentageMineralsText = '';
    }
  }

  deleteAccessoryMineral() {
    let accessoryMineralsKey = this.AccessoryMineralsListobj[this.tempIndex]
      .AccessoryMineralsKey;
    this.AccessoryMineralsListobj.splice(this.tempIndex, 1);
    this.tempIndex = -1;
  }

  resetMineral() {
    this.iMseriesDescriptionModel.selectedAccessoryMinerals = '';
    this.iMseriesDescriptionModel.PercentageMineralsText = '';
    this.iMseriesDescriptionModel.fillTraceMaterial = false;
    this.tempIndex = -1;
  }

  checkStatus(index?) {
    this.tempIndex = index;
    this.iMseriesDescriptionModel.selectedAccessoryMinerals = this.AccessoryMineralsListobj[
      index
    ].objselectedAccessoryMinerals;
    this.iMseriesDescriptionModel.selectedAccessoryMineralsKey = this.AccessoryMineralsListobj[
      index
    ].objselectedAccessoryMineralsKey;
    this.iMseriesDescriptionModel.PercentageMineralsText = this.AccessoryMineralsListobj[
      index
    ].objPercentageMineralsText;
    if (this.AccessoryMineralsListobj[index].objfillTraceMaterialstr == 'Y') {
      this.iMseriesDescriptionModel.fillTraceMaterial = true;
      this.iMseriesDescriptionModel.PercentageMineralsText = '0';
    } else {
      this.iMseriesDescriptionModel.fillTraceMaterial = false;
    }
  }

  handleSelectedMineralChange(event) {
    let result = this.mineralList.filter(
      (item) =>
        item.id == this.iMseriesDescriptionModel.selectedAccessoryMinerals
    );
    this.selectedMineralName = result[0].displayName;
  }

  saveAccessoryMineral() {
    let dn = this.iMseriesDescriptionModel.selectedAccessoryMinerals;
    //Filter display name from access code array
    this.mineralList.map(function(ac, index) {
      if (ac.id === dn) {
        dn = ac.displayName;
      }
    });
    this.iMseriesDescriptionModel.selectedAccessoryMineralsText = dn;
    if (
      this.iMseriesDescriptionModel.selectedAccessoryMinerals != '' &&
      this.iMseriesDescriptionModel.PercentageMineralsText != null
    ) {
      const Mineralsobj = {
        objselectedAccessoryMinerals: this.iMseriesDescriptionModel
          .selectedAccessoryMinerals,
        objSelectedAccessoryMineralsText: this.iMseriesDescriptionModel
          .selectedAccessoryMineralsText,
        objselectedAccessoryMineralsKey: this.iMseriesDescriptionModel
          .selectedAccessoryMinerals,
        objPercentageMineralsText: this.iMseriesDescriptionModel
          .PercentageMineralsText,
        objfillTraceMaterialstr: this.iMseriesDescriptionModel.fillTraceMaterial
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
  validateToColor() {
    if (
      this.iMseriesDescriptionModel.selectedColorRangeToDisplay &&
      this.iMseriesDescriptionModel.selectedColorRangeToDisplay != ''
    ) {
      if (
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedColorRangeTo
        ) ||
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedColorRangeToKey
        )
      ) {
        this.colorToError = 'Enter a valid color code';
        return true;
      }
    }
    return false;
  }
  validateFromColor() {
    if (
      this.iMseriesDescriptionModel.selectedColorRangeFromDisplay &&
      this.iMseriesDescriptionModel.selectedColorRangeFromDisplay != ''
    ) {
      if (
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedColorRangeFrom
        ) ||
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedColorRangeFromKey
        )
      ) {
        this.colorFromError = 'Enter a valid color code';
        return true;
      }
    }
    return false;
  }
  validateData(): boolean {
    var flag = true;
    if (
      this.iMseriesDescriptionModel.descriptionDate === '' ||
      this.iMseriesDescriptionModel.descriptionDate === null ||
      this.iMseriesDescriptionModel.descriptionDate === undefined
    ) {
      this.errorMessages.iMseriesDescriptionModel.push(
        'Description Date is Required'
      );
      flag = false;
    }

    if (
      this.iMseriesDescriptionModel.selectedStartInterval === '' ||
      this.iMseriesDescriptionModel.selectedStartInterval === null ||
      this.iMseriesDescriptionModel.selectedStartInterval === undefined
    ) {
      this.errorMessages.iMseriesDescriptionModel.push('Depth To is Required');
      flag = false;
    }

    if (
      this.iMseriesDescriptionModel.selectedEndInterval === '' ||
      this.iMseriesDescriptionModel.selectedEndInterval === null ||
      this.iMseriesDescriptionModel.selectedEndInterval === undefined
    ) {
      this.errorMessages.iMseriesDescriptionModel.push(
        'Depth From is Required'
      );
      flag = false;
    }

    if (
      this.iMseriesDescriptionModel.selectedEndInterval <
      this.iMseriesDescriptionModel.selectedStartInterval
    ) {
      this.errorMessages.iMseriesDescriptionModel.push(
        'Depth To should be greater than Depth From'
      );
      flag = false;
    }

    if (!this.iMseriesDescriptionModel.selectedRockTypes) {
      flag = false;
    }
    return flag;
  }

  saveMSeriesDescriptionDetail(shouldCloseModal?) {
    this.btnSaveClick = true;
    if (this.validateFromColor()) {
      return;
    }
    if (this.validateToColor()) {
      return;
    }
    if (this.validateData()) {
      const data = this.getSaveFormData();
      if (
        data['verifiedMsDescrip'] &&
        data['verifiedMsDescrip']['verifiedMsDescripKey']
      ) {
        const myObjStr = JSON.stringify(data);
        this.service.saveMSeriesDescriptionDetails(data).then((response) => {
          this.btnSaveClick = false;
          if (response.Status == 'Success') {
            this.toastrService.success(
              response.Message,
              this.appConstant.DataSaveSucessMsg
            );
            this.resetData();
            this.valueChangedDesc();
            this.recentMseriesDescriptionEntry();
            this.copyInterData = false;
            if (shouldCloseModal) {
              this.closeModal.nativeElement.click();
            }
          } else {
            this.toastrService.error(
              response.Message,
              this.appConstant.DataSaveFailureMsg
            );
          }
        });
      } else {
        const myObjStr = JSON.stringify(data);
        this.service.saveMSeriesDescriptionDetailsStg(data).then((response) => {
          this.btnSaveClick = false;
          if (response.Status == 'Success') {
            this.toastrService.success(
              response.Message,
              this.appConstant.DataSaveSucessMsg
            );
            this.resetData();
            this.valueChangedDesc();
            this.copyInterData = false;
            this.recentMseriesDescriptionEntry();
            if (shouldCloseModal) {
              this.closeModal.nativeElement.click();
            }
          } else {
            this.toastrService.error(
              response.Message,
              this.appConstant.DataSaveFailureMsg
            );
          }
        });
      }
    }
  }

  resetDropValues() {
    this.iMseriesDescriptionModel.selectedRockTypes = '';
    this.iMseriesDescriptionModel.selectedRockTypesA = '';
    this.iMseriesDescriptionModel.selectedRockTypesB = '';
    this.iMseriesDescriptionModel.selectedRockTypesC = '';
    this.iMseriesDescriptionModel.selectedSizeModeSand = '';
    this.iMseriesDescriptionModel.selectedSizeRangeFromSand = '';
    this.iMseriesDescriptionModel.selectedSizeRangeToSand = '';
    this.iMseriesDescriptionModel.selectedSphericitySand = '';
    this.iMseriesDescriptionModel.selectedRoundnessFromSand = '';
    this.iMseriesDescriptionModel.selectedRoundnessToSand = '';
    this.iMseriesDescriptionModel.selectedLimestoneRockTypesA = '';
    this.iMseriesDescriptionModel.selectedLimestoneRockTypesB = '';
    this.iMseriesDescriptionModel.selectedLimestoneRockTypesC = '';
    this.iMseriesDescriptionModel.selectedSizeModeLimestone = '';
    this.iMseriesDescriptionModel.selectedSizeRangeFromLimestone = '';
    this.iMseriesDescriptionModel.selectedSizeRangeToLimestone = '';
    this.iMseriesDescriptionModel.selectedAlterationDolomite = '';
    this.iMseriesDescriptionModel.selectedCrystallinityDolomite = '';
    this.iMseriesDescriptionModel.selectedSizeModeDolomite = '';
    this.iMseriesDescriptionModel.selectedSizeRangeFromDolomite = '';
    this.iMseriesDescriptionModel.selectedSizeRangeToDolomite = '';
    this.iMseriesDescriptionModel.selectedInduration = '';
    this.iMseriesDescriptionModel.selectedCementTypeA = '';
    this.iMseriesDescriptionModel.selectedCementTypeB = '';
    this.iMseriesDescriptionModel.selectedCementTypeC = '';
    this.iMseriesDescriptionModel.selectedAccessoryMinerals = '';
    this.AccessoryMineralsListobj = [];
  }

  getSaveFormData() {
    let objMineralList = [];
    for (let i = 0; i < this.AccessoryMineralsListobj.length; i++) {
      const objMineral = {
        observedMineralPct: this.AccessoryMineralsListobj[i]
          .objPercentageMineralsText,
        traceAmountInd: this.AccessoryMineralsListobj[i]
          .objfillTraceMaterialstr,
        createUserName: localStorage.getItem('userID'),
        createTs: Util.getSysCreateTs(),
        modifyUserName: localStorage.getItem('userID'),
      };
      if (this.iMseriesDescriptionModel.descrMineralAssocKey) {
        objMineral[
          'descrMineralAssocKey'
        ] = this.iMseriesDescriptionModel.descrMineralAssocKey;
      }
      if (this.AccessoryMineralsListobj[i].objselectedAccessoryMineralsKey) {
        objMineral['accessoryCode'] = {
          accessoryKey: this.AccessoryMineralsListobj[i]
            .objselectedAccessoryMineralsKey,
        };
      }
      objMineralList.push(objMineral);
    }
    this.selectedSedimentaryList = [];
    if (this.iMseriesDescriptionModel.sedimentaryStructureList) {
      for (
        let i = 0;
        i < this.iMseriesDescriptionModel.sedimentaryStructureList.length;
        i++
      ) {
        const objSedimentStructure = {
          createUserName: localStorage.getItem('userID'),
          modifyUserName: localStorage.getItem('userID'),
          createTs: Util.getSysCreateTs(),
        };
        if (this.iMseriesDescriptionModel.sedimentaryStructureList[i]) {
          objSedimentStructure['sedStructureCode'] = {
            sedStructureKey: this.iMseriesDescriptionModel
              .sedimentaryStructureList[i],
          };
        }
        this.selectedSedimentaryList.push(objSedimentStructure);
      }
    }
    this.selectedOtherFeature = [];
    if (this.iMseriesDescriptionModel.SelectedotherFeatures) {
      for (
        let i = 0;
        i < this.iMseriesDescriptionModel.SelectedotherFeatures.length;
        i++
      ) {
        const objFeatureStructure = {
          createUserName: localStorage.getItem('userID'),
        };
        if (this.iMseriesDescriptionModel.SelectedotherFeatures[i]) {
          objFeatureStructure['featureCode'] = {
            featureKey: this.iMseriesDescriptionModel.SelectedotherFeatures[i],
          };
        }
        this.selectedOtherFeature.push(objFeatureStructure);
      }
    }
    this.selectedFossilList = [];
    if (this.iMseriesDescriptionModel.SelectedgeneralFossils) {
      for (
        let i = 0;
        i < this.iMseriesDescriptionModel.SelectedgeneralFossils.length;
        i++
      ) {
        const objfossilStructure = {
          fossilCode: {
            fossilKey: this.iMseriesDescriptionModel.SelectedgeneralFossils[i],
          },
          createUserName: localStorage.getItem('userID'),
          modifyUserName: localStorage.getItem('userID'),
          createTs: Util.getSysCreateTs(),
        };
        if (this.iMseriesDescriptionModel.SelectedgeneralFossils[i]) {
          objfossilStructure['fossilCode'] = {
            fossilKey: this.iMseriesDescriptionModel.SelectedgeneralFossils[i],
          };
        }
        this.selectedFossilList.push(objfossilStructure);
      }
    }
    if (this.isFromCopyToArchieve || this.copyInterData) {
      this.service.verifiedMsDescriptionKey = -1;
      this.isFromCopyToArchieve = false;
      this.copyInterData = false;
    }

    let sandGrnAssoc = {
      rockCategory: 'Sand',
      createUserName: localStorage.getItem('userID'),
      modifyUserName: localStorage.getItem('userID'),
      createTs: Util.getSysCreateTs(),
    };
    if (this.iMseriesDescriptionModel.selectedSizeModeSand) {
      sandGrnAssoc['grainSizeCodeMode'] = {
        grainSizeKey: this.iMseriesDescriptionModel.selectedSizeModeSand,
      };
    }
    if (this.iMseriesDescriptionModel.selectedSizeRangeFromSand) {
      sandGrnAssoc['grainSizeCodeMin'] = {
        grainSizeKey: this.iMseriesDescriptionModel.selectedSizeRangeFromSand,
      };
    }
    if (this.iMseriesDescriptionModel.selectedSizeRangeToSand) {
      sandGrnAssoc['grainSizeCodeMax'] = {
        grainSizeKey: this.iMseriesDescriptionModel.selectedSizeRangeToSand,
      };
    }

    let limestoneGrnAssoc = {
      rockCategory: 'Limestone',
      createUserName: localStorage.getItem('userID'),
      modifyUserName: localStorage.getItem('userID'),
      createTs: Util.getSysCreateTs(),
    };
    if (this.iMseriesDescriptionModel.selectedSizeModeLimestone) {
      limestoneGrnAssoc['grainSizeCodeMode'] = {
        grainSizeKey: this.iMseriesDescriptionModel.selectedSizeModeLimestone,
      };
    }
    if (this.iMseriesDescriptionModel.selectedSizeRangeFromLimestone) {
      limestoneGrnAssoc['grainSizeCodeMin'] = {
        grainSizeKey: this.iMseriesDescriptionModel
          .selectedSizeRangeFromLimestone,
      };
    }
    if (this.iMseriesDescriptionModel.selectedSizeRangeToLimestone) {
      limestoneGrnAssoc['grainSizeCodeMax'] = {
        grainSizeKey: this.iMseriesDescriptionModel
          .selectedSizeRangeToLimestone,
      };
    }
    let dolostoneGrnAssoc = {
      rockCategory: 'Dolostone',
      createUserName: localStorage.getItem('userID'),
      modifyUserName: localStorage.getItem('userID'),
      createTs: Util.getSysCreateTs(),
    };
    if (this.iMseriesDescriptionModel.selectedSizeModeDolomite) {
      dolostoneGrnAssoc['grainSizeCodeMode'] = {
        grainSizeKey: this.iMseriesDescriptionModel.selectedSizeModeDolomite,
      };
    }
    if (this.iMseriesDescriptionModel.selectedSizeRangeFromDolomite) {
      dolostoneGrnAssoc['grainSizeCodeMin'] = {
        grainSizeKey: this.iMseriesDescriptionModel
          .selectedSizeRangeFromDolomite,
      };
    }
    if (this.iMseriesDescriptionModel.selectedSizeRangeToDolomite) {
      dolostoneGrnAssoc['grainSizeCodeMax'] = {
        grainSizeKey: this.iMseriesDescriptionModel.selectedSizeRangeToDolomite,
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
    if (this.indicator == 'Y') {
      let verifiedMsDescrip = {
        verifiedMsDescripKey: this.service.verifiedMsDescriptionKey,
        modifyUserName: localStorage.getItem('userID'),
        crystalinityCodeKey: this.iMseriesDescriptionModel
          .selectedCrystallinityDolomite,
        limestoneGrainAllochemsPct: this.iMseriesDescriptionModel
          .selectedGrainsText,
        geologist: { geologistKey: this.iMseriesDescriptionModel.geologist },
        descriptionDate:   Util.DateFormatFromUI(this.iMseriesDescriptionModel.descriptionDate),
        verifiedMsIndexe: {
          verifiedMsIndexKey: this.service.MSeriesSampleIDText,
        },
        rockTypeCode: {
          rockTypeKey: this.iMseriesDescriptionModel.selectedRockTypes,
        },
        topDepthStartNbr: this.iMseriesDescriptionModel.selectedStartInterval,
        bottomDepthEndNbr: this.iMseriesDescriptionModel.selectedEndInterval,
        uscsGroupSymbolName: this.iMseriesDescriptionModel.UscsText,
        porosityPct: this.iMseriesDescriptionModel.PorosityText,
        roundnessCodeMax: {
          roundnessKey: this.iMseriesDescriptionModel.selectedRoundnessToSand,
        },
        roundnessCodeMin: {
          roundnessKey: this.iMseriesDescriptionModel.selectedRoundnessFromSand,
        },
        sphericityCode: {
          sphericityKey: this.iMseriesDescriptionModel.selectedSphericitySand,
        },
        alterationCode: {
          alterationKey: this.iMseriesDescriptionModel
            .selectedAlterationDolomite,
        },
        crystalinityCode: {
          crystalinityKey: this.iMseriesDescriptionModel
            .selectedCrystallinityDolomite,
        },
        createUserName: localStorage.getItem('userID'),
        indurationCode: {
          indurationKey: this.iMseriesDescriptionModel.selectedInduration,
        },
        commentText: this.iMseriesDescriptionModel.CommentsText,
        createTs: Util.getSysCreateTs(),
        averageColor: this.iMseriesDescriptionModel.OverallMunsellText,
      };
      if (
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.geologist
        )
      ) {
        delete verifiedMsDescrip.geologist;
      }

      if (this.service.verifiedMsDescriptionKey == -1)
        delete verifiedMsDescrip.verifiedMsDescripKey;
      if (
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedCrystallinityDolomite
        )
      ) {
        delete verifiedMsDescrip.crystalinityCode;
      }
      if (
        !Util.getFalseIfNot(this.iMseriesDescriptionModel.selectedGrainsText)
      ) {
        delete verifiedMsDescrip.limestoneGrainAllochemsPct;
      }
      if (!Util.getFalseIfNot(this.iMseriesDescriptionModel.UscsText)) {
        delete verifiedMsDescrip.uscsGroupSymbolName;
      }
      if (!Util.getFalseIfNot(this.iMseriesDescriptionModel.PorosityText)) {
        delete verifiedMsDescrip.porosityPct;
      }
      if (
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedRoundnessToSand
        )
      ) {
        delete verifiedMsDescrip.roundnessCodeMax;
      }
      if (
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedRoundnessFromSand
        )
      ) {
        delete verifiedMsDescrip.roundnessCodeMin;
      }
      if (
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedSphericitySand
        )
      ) {
        delete verifiedMsDescrip.sphericityCode;
      }
      if (
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedAlterationDolomite
        )
      ) {
        delete verifiedMsDescrip.alterationCode;
      }
      if (
        !Util.getFalseIfNot(this.iMseriesDescriptionModel.selectedInduration)
      ) {
        delete verifiedMsDescrip.indurationCode;
      }
      if (!Util.getFalseIfNot(this.iMseriesDescriptionModel.CommentsText)) {
        delete verifiedMsDescrip.commentText;
      }
      let descrCementAssocs = {
        createUserName: localStorage.getItem('userID'),
        modifyUserName: localStorage.getItem('userID'),
        createTs: Util.getSysCreateTs(),
      };

      if (this.iMseriesDescriptionModel.selectedCementTypeA) {
        descrCementAssocs['cementCodeTypeA'] = {
          cementKey: Util.getZeroIfIsNull(
            this.iMseriesDescriptionModel.selectedCementTypeA
          ),
        };
      }

      if (this.iMseriesDescriptionModel.selectedCementTypeB) {
        descrCementAssocs['cementCodeTypeB'] = {
          cementKey: Util.getZeroIfIsNull(
            this.iMseriesDescriptionModel.selectedCementTypeB
          ),
        };
      }

      if (this.iMseriesDescriptionModel.selectedCementTypeC) {
        descrCementAssocs['cementCodeTypeC'] = {
          cementKey: Util.getZeroIfIsNull(
            this.iMseriesDescriptionModel.selectedCementTypeC
          ),
        };
      }

      let descrColorAssocs = {
        createUserName: localStorage.getItem('userID'),
        modifyUserName: localStorage.getItem('userID'),
        createTs: Util.getSysCreateTs(),
      };

      if (this.iMseriesDescriptionModel.selectedColorRangeFrom) {
        descrColorAssocs['colorCodeMin'] = {
          colorKey: this.iMseriesDescriptionModel.selectedColorRangeFrom,
        };
      }

      if (this.iMseriesDescriptionModel.selectedColorRangeTo) {
        descrColorAssocs['colorCodeMax'] = {
          colorKey: this.iMseriesDescriptionModel.selectedColorRangeTo,
        };
      }

      let descrPorosityAssocs = {
        createUserName: localStorage.getItem('userID'),
        modifyUserName: localStorage.getItem('userID'),
        createTs: Util.getSysCreateTs(),
      };

      if (this.iMseriesDescriptionModel.selectedRockTypesA) {
        descrPorosityAssocs['porosityCodeTypeA'] = {
          porosityKey: this.iMseriesDescriptionModel.selectedRockTypesA,
        };
      }

      if (this.iMseriesDescriptionModel.selectedRockTypesB) {
        descrPorosityAssocs['porosityCodeTypeB'] = {
          porosityKey: this.iMseriesDescriptionModel.selectedRockTypesB,
        };
      }

      if (this.iMseriesDescriptionModel.selectedRockTypesC) {
        descrPorosityAssocs['porosityCodeTypeC'] = {
          porosityKey: this.iMseriesDescriptionModel.selectedRockTypesC,
        };
      }
      let descrLmsTypeAssocs = {
        createUserName: localStorage.getItem('userID'),
        modifyUserName: localStorage.getItem('userID'),
        createTs: Util.getSysCreateTs(),
      };
      if (this.iMseriesDescriptionModel.selectedLimestoneRockTypesA) {
        descrLmsTypeAssocs['limestoneTypeCodeTypeA'] = {
          limestoneTypeKey: this.iMseriesDescriptionModel
            .selectedLimestoneRockTypesA,
        };
      }

      if (this.iMseriesDescriptionModel.selectedLimestoneRockTypesB) {
        descrLmsTypeAssocs['limestoneTypeCodeTypeB'] = {
          limestoneTypeKey: this.iMseriesDescriptionModel
            .selectedLimestoneRockTypesB,
        };
      }

      if (this.iMseriesDescriptionModel.selectedLimestoneRockTypesB) {
        descrLmsTypeAssocs['limestoneTypeCodeTypeC'] = {
          limestoneTypeKey: this.iMseriesDescriptionModel
            .selectedLimestoneRockTypesB,
        };
      }
      const data = {
        verifiedMsDescrip: verifiedMsDescrip,
        descrCementAssocs: descrCementAssocs,
        descrColorAssocs: descrColorAssocs,
        descrPorosityAssocs: descrPorosityAssocs,
        descrGrnSizeAssocs: descrGrnSizeAssocs,
        descrSedStrAssocs: this.selectedSedimentaryList,
        descrMineralAssocs: objMineralList, //Mutiple Data Save in Object.
        descrFeatureAssocs: this.selectedOtherFeature,
        descrFossilAssocs: this.selectedFossilList,
        indexFossilAssocs: [],
        descrLmsTypeAssocs: descrLmsTypeAssocs,
      };

      if (this.iMseriesDescriptionModel.selectedIndexFossilDataKey) {
        for (
          var i = 0;
          i < this.iMseriesDescriptionModel.selectedIndexFossilDataKey.length;
          i++
        ) {
          data.indexFossilAssocs.push({
            indexFossilCode: {
              indexFossilKey: this.iMseriesDescriptionModel
                .selectedIndexFossilDataKey[i],
            },
            createUserName: localStorage.getItem('userID'),
            modifyUserName: localStorage.getItem('userID'),
            createTs: Util.getSysCreateTs(),
          });
        }
      }
      if (
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedCementTypeA
        ) &&
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedCementTypeB
        ) &&
        !Util.getFalseIfNot(this.iMseriesDescriptionModel.selectedCementTypeC)
      ) {
        delete data.descrCementAssocs;
      }
      if (
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedColorRangeFrom
        ) &&
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedColorRangeTo
        ) &&
        !Util.getFalseIfNot(this.iMseriesDescriptionModel.selectedCementTypeC)
      ) {
        delete data.descrColorAssocs;
      }

      if (
        !Util.getFalseIfNot(this.iMseriesDescriptionModel.selectedRockTypesA) &&
        !Util.getFalseIfNot(this.iMseriesDescriptionModel.selectedRockTypesB) &&
        !Util.getFalseIfNot(this.iMseriesDescriptionModel.selectedRockTypesC)
      ) {
        delete data.descrPorosityAssocs;
      }
      if (
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedLimestoneRockTypesA
        ) &&
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedLimestoneRockTypesB
        ) &&
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedLimestoneRockTypesC
        )
      ) {
        delete data.descrLmsTypeAssocs;
      }
      return data;
    } else {
      let stgMsDescrip = {
        stgMsDescriptionKey: this.service.verifiedMsDescriptionKey,
        modifyUserName: localStorage.getItem('userID'),
        crystalinityCodeKey: this.iMseriesDescriptionModel
          .selectedCrystallinityDolomite,
        limestoneGrainAllochemsPct: this.iMseriesDescriptionModel
          .selectedGrainsText,
        geologist: { geologistKey: this.iMseriesDescriptionModel
            .geologist },
        descriptionDate:   Util.DateFormatFromUI(this.iMseriesDescriptionModel.descriptionDate),
        verifiedMsIndexe: {
          verifiedMsIndexKey: this.service.MSeriesSampleIDText,
        },
        rockTypeCode: {
          rockTypeKey: this.iMseriesDescriptionModel.selectedRockTypes,
        },
        topDepthStartNbr: this.iMseriesDescriptionModel.selectedStartInterval,
        bottomDepthEndNbr: this.iMseriesDescriptionModel.selectedEndInterval,
        uscsGroupSymbolName: this.iMseriesDescriptionModel.UscsText,
        porosityPct: this.iMseriesDescriptionModel.PorosityText,
        roundnessCodeMax: {
          roundnessKey: this.iMseriesDescriptionModel.selectedRoundnessToSand,
        },
        roundnessCodeMin: {
          roundnessKey: this.iMseriesDescriptionModel.selectedRoundnessFromSand,
        },
        sphericityCode: {
          sphericityKey: this.iMseriesDescriptionModel.selectedSphericitySand,
        },
        alterationCode: {
          alterationKey: this.iMseriesDescriptionModel
            .selectedAlterationDolomite,
        },
        crystalinityCode: {
          crystalinityKey: this.iMseriesDescriptionModel
            .selectedCrystallinityDolomite,
        },
        createUserName: localStorage.getItem('userID'),
        indurationCode: {
          indurationKey: this.iMseriesDescriptionModel.selectedInduration,
        },
        commentText: this.iMseriesDescriptionModel.CommentsText,
        createTs: Util.getSysCreateTs(),
        averageColor: this.iMseriesDescriptionModel.OverallMunsellText,
      };
      if (
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.geologist
        )
      ) {
        delete stgMsDescrip.geologist;
      }
      if (this.service.verifiedMsDescriptionKey == -1)
        delete stgMsDescrip.stgMsDescriptionKey;
      if (
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedCrystallinityDolomite
        )
      ) {
        delete stgMsDescrip.crystalinityCode;
      }
      if (
        !Util.getFalseIfNot(this.iMseriesDescriptionModel.selectedGrainsText)
      ) {
        delete stgMsDescrip.limestoneGrainAllochemsPct;
      }
      if (!Util.getFalseIfNot(this.iMseriesDescriptionModel.UscsText)) {
        delete stgMsDescrip.uscsGroupSymbolName;
      }
      if (!Util.getFalseIfNot(this.iMseriesDescriptionModel.PorosityText)) {
        delete stgMsDescrip.porosityPct;
      }
      if (
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedRoundnessToSand
        )
      ) {
        delete stgMsDescrip.roundnessCodeMax;
      }
      if (
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedRoundnessFromSand
        )
      ) {
        delete stgMsDescrip.roundnessCodeMin;
      }
      if (
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedSphericitySand
        )
      ) {
        delete stgMsDescrip.sphericityCode;
      }
      if (
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedAlterationDolomite
        )
      ) {
        delete stgMsDescrip.alterationCode;
      }
      if (
        !Util.getFalseIfNot(this.iMseriesDescriptionModel.selectedInduration)
      ) {
        delete stgMsDescrip.indurationCode;
      }
      if (!Util.getFalseIfNot(this.iMseriesDescriptionModel.CommentsText)) {
        delete stgMsDescrip.commentText;
      }
      let descrCementAssocs = {
        createUserName: localStorage.getItem('userID'),
        modifyUserName: localStorage.getItem('userID'),
        createTs: Util.getSysCreateTs(),
      };

      if (this.iMseriesDescriptionModel.selectedCementTypeA) {
        descrCementAssocs['cementCodeTypeA'] = {
          cementKey: Util.getZeroIfIsNull(
            this.iMseriesDescriptionModel.selectedCementTypeA
          ),
        };
      }

      if (this.iMseriesDescriptionModel.selectedCementTypeB) {
        descrCementAssocs['cementCodeTypeB'] = {
          cementKey: Util.getZeroIfIsNull(
            this.iMseriesDescriptionModel.selectedCementTypeB
          ),
        };
      }

      if (this.iMseriesDescriptionModel.selectedCementTypeC) {
        descrCementAssocs['cementCodeTypeC'] = {
          cementKey: Util.getZeroIfIsNull(
            this.iMseriesDescriptionModel.selectedCementTypeC
          ),
        };
      }

      let descrColorAssocs = {
        createUserName: localStorage.getItem('userID'),
        modifyUserName: localStorage.getItem('userID'),
        createTs: Util.getSysCreateTs(),
      };

      if (this.iMseriesDescriptionModel.selectedColorRangeFrom) {
        descrColorAssocs['colorCodeMin'] = {
          colorKey: this.iMseriesDescriptionModel.selectedColorRangeFrom,
        };
      }

      if (this.iMseriesDescriptionModel.selectedColorRangeTo) {
        descrColorAssocs['colorCodeMax'] = {
          colorKey: this.iMseriesDescriptionModel.selectedColorRangeTo,
        };
      }

      let descrPorosityAssocs = {
        createUserName: localStorage.getItem('userID'),
        modifyUserName: localStorage.getItem('userID'),
        createTs: Util.getSysCreateTs(),
      };

      if (this.iMseriesDescriptionModel.selectedRockTypesA) {
        descrPorosityAssocs['porosityCodeTypeA'] = {
          porosityKey: this.iMseriesDescriptionModel.selectedRockTypesA,
        };
      }

      if (this.iMseriesDescriptionModel.selectedRockTypesB) {
        descrPorosityAssocs['porosityCodeTypeB'] = {
          porosityKey: this.iMseriesDescriptionModel.selectedRockTypesB,
        };
      }

      if (this.iMseriesDescriptionModel.selectedRockTypesC) {
        descrPorosityAssocs['porosityCodeTypeC'] = {
          porosityKey: this.iMseriesDescriptionModel.selectedRockTypesC,
        };
      }
      let descrLmsTypeAssocs = {
        createUserName: localStorage.getItem('userID'),
        modifyUserName: localStorage.getItem('userID'),
        createTs: Util.getSysCreateTs(),
      };
      if (this.iMseriesDescriptionModel.selectedRockTypesA) {
        descrLmsTypeAssocs['limestoneTypeCodeTypeA'] = {
          limestoneTypeKey: this.iMseriesDescriptionModel
            .selectedLimestoneRockTypesA,
        };
      }

      if (this.iMseriesDescriptionModel.selectedRockTypesB) {
        descrLmsTypeAssocs['limestoneTypeCodeTypeB'] = {
          limestoneTypeKey: this.iMseriesDescriptionModel
            .selectedLimestoneRockTypesB,
        };
      }

      if (this.iMseriesDescriptionModel.selectedRockTypesA) {
        descrLmsTypeAssocs['limestoneTypeCodeTypeC'] = {
          limestoneTypeKey: this.iMseriesDescriptionModel
            .selectedLimestoneRockTypesB,
        };
      }
      const data = {
        stgMsDescrip: stgMsDescrip,
        descrCementAssocs: descrCementAssocs,
        descrColorAssocs: descrColorAssocs,
        descrPorosityAssocs: descrPorosityAssocs,
        descrGrnSizeAssocs: descrGrnSizeAssocs,
        descrSedStrAssocs: this.selectedSedimentaryList,
        descrMineralAssocs: objMineralList, //Mutiple Data Save in Object.
        descrFeatureAssocs: this.selectedOtherFeature,
        descrFossilAssocs: this.selectedFossilList,
        indexFossilAssocs: [],
        descrLmsTypeAssocs: descrLmsTypeAssocs,
      };

      // if (this.iMseriesDescriptionModel.selectedIndexFossilData) {
      //   data.indexFossilAssocs.push({
      //     indexFossilCode: {
      //       indexFossilKey: this.iMseriesDescriptionModel
      //         .selectedIndexFossilDataKey,
      //     },
      //     createUserName: localStorage.getItem('userID'),
      //   });
      // }

      if (this.iMseriesDescriptionModel.selectedIndexFossilDataKey) {
        for (
          var i = 0;
          i < this.iMseriesDescriptionModel.selectedIndexFossilDataKey.length;
          i++
        ) {
          data.indexFossilAssocs.push({
            indexFossilCode: {
              indexFossilKey: this.iMseriesDescriptionModel
                .selectedIndexFossilDataKey[i],
            },
            createUserName: localStorage.getItem('userID'),
            modifyUserName: localStorage.getItem('userID'),
            createTs: Util.getSysCreateTs(),
          });
        }
      }
      if (
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedCementTypeA
        ) &&
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedCementTypeB
        ) &&
        !Util.getFalseIfNot(this.iMseriesDescriptionModel.selectedCementTypeC)
      ) {
        delete data.descrCementAssocs;
      }
      if (
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedColorRangeFrom
        ) &&
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedColorRangeTo
        ) &&
        !Util.getFalseIfNot(this.iMseriesDescriptionModel.selectedCementTypeC)
      ) {
        delete data.descrColorAssocs;
      }

      if (
        !Util.getFalseIfNot(this.iMseriesDescriptionModel.selectedRockTypesA) &&
        !Util.getFalseIfNot(this.iMseriesDescriptionModel.selectedRockTypesB) &&
        !Util.getFalseIfNot(this.iMseriesDescriptionModel.selectedRockTypesC)
      ) {
        delete data.descrPorosityAssocs;
      }
      if (
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedLimestoneRockTypesA
        ) &&
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedLimestoneRockTypesB
        ) &&
        !Util.getFalseIfNot(
          this.iMseriesDescriptionModel.selectedLimestoneRockTypesC
        )
      ) {
        delete data.descrLmsTypeAssocs;
      }
      return data;
    }
  }

  resetData() {
    this.btnSaveClick = false;
    this.resetErrorMessages();
    this.iMseriesDescriptionModel = {} as MseriesDescriptionModel;
    this.resetDropValues();
    this.tempSelectedotherFeatures?.clearList();
    this.tempSedimentaryStructureList?.clearList();
    this.tempSelectedgeneralFossils?.clearList();
    this.getSedimentaryStructure();
    this.getOtherFeatures();
    this.getGeneralFossils();
    this.iMseriesDescriptionModel.sedimentaryStructureList = null;
    this.SedimentaryStructureList = null;
    this.iMseriesDescriptionModel.SelectedotherFeatures = null;
    this.OtherFeaturesList = null;
    this.iMseriesDescriptionModel.SelectedgeneralFossils = null;
    this.GeneralFossilsList = null;
    this.iMseriesDescriptionModel.uploadBy = '';
    this.iMseriesDescriptionModel.uploadOn = '';
    this.iMseriesDescriptionModel.verifiedBy = '';
    this.iMseriesDescriptionModel.verifiedOn = '';
    this.iMseriesDescriptionModel.selectedStartInterval = '';
    this.iMseriesDescriptionModel.selectedEndInterval = '';
    this.iMseriesDescriptionModel.selectedRockTypes = '';
    this.iMseriesDescriptionModel.UscsText = '';
    this.iMseriesDescriptionModel.selectedColorRangeFromDisplay = '';
    this.iMseriesDescriptionModel.selectedColorRangeFrom = '';
    this.iMseriesDescriptionModel.selectedColorRangeFromKey = '';
    this.iMseriesDescriptionModel.selectedColorRangeToDisplay = '';
    this.iMseriesDescriptionModel.selectedColorRangeToKey = '';
    this.iMseriesDescriptionModel.selectedColorRangeTo = '';
    this.iMseriesDescriptionModel.OverallMunsellText = '';
    this.iMseriesDescriptionModel.PorosityText = '';
    this.iMseriesDescriptionModel.selectedRockTypesA = '';
    this.iMseriesDescriptionModel.selectedRockTypesB = '';
    this.iMseriesDescriptionModel.selectedRockTypesC = '';
    this.iMseriesDescriptionModel.selectedSizeModeSand = '';
    this.iMseriesDescriptionModel.selectedSizeRangeFromSand = '';
    this.iMseriesDescriptionModel.selectedSizeRangeToSand = '';
    this.iMseriesDescriptionModel.selectedSphericitySand = '';
    this.iMseriesDescriptionModel.selectedRoundnessFromSand = '';
    this.iMseriesDescriptionModel.selectedRoundnessToSand = '';
    this.iMseriesDescriptionModel.selectedLimestoneRockTypesA = '';
    this.iMseriesDescriptionModel.selectedLimestoneRockTypesB = '';
    this.iMseriesDescriptionModel.selectedLimestoneRockTypesC = '';
    this.iMseriesDescriptionModel.selectedGrainsText = '';
    this.iMseriesDescriptionModel.selectedSizeModeLimestone = '';
    this.iMseriesDescriptionModel.selectedSizeRangeFromLimestone = '';
    this.iMseriesDescriptionModel.selectedSizeRangeToLimestone = '';
    this.iMseriesDescriptionModel.selectedAlterationDolomite = '';
    this.iMseriesDescriptionModel.selectedCrystallinityDolomite = '';
    this.iMseriesDescriptionModel.selectedSizeModeDolomite = '';
    this.iMseriesDescriptionModel.selectedSizeRangeFromDolomite = '';
    this.iMseriesDescriptionModel.selectedSizeRangeToDolomite = '';
    this.iMseriesDescriptionModel.selectedInduration = '';
    this.iMseriesDescriptionModel.selectedCementTypeA = '';
    this.iMseriesDescriptionModel.selectedCementTypeB = '';
    this.iMseriesDescriptionModel.selectedCementTypeC = '';
    this.iMseriesDescriptionModel.sedimentaryStructureList = [];
    this.SedimentaryStructureList = [];
    this.selectedSedimentaryStructurePrePop = [];
    this.iMseriesDescriptionModel.selectedAccessoryMinerals = '';
    this.AccessoryMineralsListobj = [];
    this.iMseriesDescriptionModel.fillTraceMaterial = false;
    this.iMseriesDescriptionModel.PercentageMineralsText = '';
    this.iMseriesDescriptionModel.SelectedotherFeatures = [];
    this.OtherFeaturesList = [];
    this.selectedOtherFeaturesPrePop = [];
    this.iMseriesDescriptionModel.SelectedgeneralFossils = [];
    this.GeneralFossilsList = [];
    this.selectedGeneralFossilsPrePop = [];
    this.iMseriesDescriptionModel.selectedIndexFossilData = '';
    this.iMseriesDescriptionModel.CommentsText = '';
  }

  valueChangedDesc() {
    this.valueChangeDescription.emit(null);
  }

  bindDecriptionForUpdate() {
    this.resetData();
    const data = this.getfilerforData();
    if (this.indicator == 'Y') {
      this.service
        .getDataforMseriesSummarydescriptionUpdate(data)
        .then((response) => {
          if (response) {
            this.iMseriesDescriptionModel.selectedStartInterval =
              response.verifiedMsDescripData.topDepthStartNbr;
            this.iMseriesDescriptionModel.selectedEndInterval =
              response.verifiedMsDescripData.bottomDepthEndNbr;
            this.iMseriesDescriptionModel.OverallMunsellText = response
              .verifiedMsDescripData.averageColor
              ? response.verifiedMsDescripData.averageColor
              : '';
            this.iMseriesDescriptionModel.uploadBy =
              response.verifiedMsDescripData.createUserName;
            this.iMseriesDescriptionModel.uploadOn =
              response.verifiedMsDescripData.createTs;
            this.iMseriesDescriptionModel.verifiedBy =
              response.verifiedMsDescripData.lithologyVerifiedByName;
            this.iMseriesDescriptionModel.verifiedOn =
              response.verifiedMsDescripData.lithologyVerifiedDate;
            this.iMseriesDescriptionModel.selectedRockTypes = response
              .verifiedMsDescripData.rockTypeCodeKey
              ? response.verifiedMsDescripData.rockTypeCodeKey
              : '';
            if (
              Util.getFalseIfNot(response.verifiedMsDescripData.rockTypeCodeKey)
            ) {
              this.maketabreadonly(
                response.verifiedMsDescripData.rockTypeCodeKey
              );
            }
            this.iMseriesDescriptionModel.UscsText =
              response.verifiedMsDescripData.uscsGroupSymbolName;
            if (response.descrColorAssocsData) {
              this.iMseriesDescriptionModel.selectedColorRangeFrom = response
                .descrColorAssocsData.colorMinKey
                ? response.descrColorAssocsData.colorMinKey
                : '';
              this.iMseriesDescriptionModel.selectedColorRangeTo = response
                .descrColorAssocsData.colorMaxKey
                ? response.descrColorAssocsData.colorMaxKey
                : '';
              this.iMseriesDescriptionModel.selectedColorRangeFromDisplay = response
                .descrColorAssocsData.minLongName
                ? response.descrColorAssocsData.minLongName
                : '';
              this.iMseriesDescriptionModel.selectedColorRangeFromKey = response
                .descrColorAssocsData.minMunsell
                ? response.descrColorAssocsData.minMunsell
                : '';
              this.iMseriesDescriptionModel.selectedColorRangeToKey = response
                .descrColorAssocsData.minMunsell
                ? response.descrColorAssocsData.minMunsell
                : '';
              this.iMseriesDescriptionModel[
                'selectedColorRangeToDisplay'
              ] = response.descrColorAssocsData.maxLongName
                ? response.descrColorAssocsData.maxLongName
                : '';
            } else {
              this.iMseriesDescriptionModel.selectedColorRangeFrom = '';
              this.iMseriesDescriptionModel.selectedColorRangeTo = '';
              this.iMseriesDescriptionModel.selectedColorRangeFromKey = '';
              this.iMseriesDescriptionModel.selectedColorRangeToKey = '';
              this.iMseriesDescriptionModel['selectedColorRangeFromDisplay'] =
                '';
              this.iMseriesDescriptionModel['selectedColorRangeToDisplay'] = '';
            }
            /** Porosity */
            this.iMseriesDescriptionModel.PorosityText =
              response.verifiedMsDescripData.porosityPct;
            if (Util.getFalseIfNot(response.descrPorosityAssocsData)) {
              this.iMseriesDescriptionModel.selectedRockTypesA = response
                .descrPorosityAssocsData.porosityCodeKeyTypeA
                ? response.descrPorosityAssocsData.porosityCodeKeyTypeA
                : '';
              this.iMseriesDescriptionModel.selectedRockTypesB = response
                .descrPorosityAssocsData.porosityCodeKeyTypeB
                ? response.descrPorosityAssocsData.porosityCodeKeyTypeB
                : '';
              this.iMseriesDescriptionModel.selectedRockTypesC = response
                .descrPorosityAssocsData.porosityCodeKeyTypeC
                ? response.descrPorosityAssocsData.porosityCodeKeyTypeC
                : '';
            } else {
              this.iMseriesDescriptionModel.selectedRockTypesA = '';
              this.iMseriesDescriptionModel.selectedRockTypesB = '';
              this.iMseriesDescriptionModel.selectedRockTypesC = '';
            }

            this.iMseriesDescriptionModel.selectedGrainsText = response
              .verifiedMsDescripData.limestoneGrainAllochemsPct
              ? response.verifiedMsDescripData.limestoneGrainAllochemsPct
              : '';

            this.iMseriesDescriptionModel.selectedSphericitySand = response
              .verifiedMsDescripData.sphericityCodeKey
              ? response.verifiedMsDescripData.sphericityCodeKey
              : '';

            this.iMseriesDescriptionModel.selectedRoundnessFromSand = response
              .verifiedMsDescripData.roundnessCodeMinKey
              ? response.verifiedMsDescripData.roundnessCodeMinKey
              : '';
            this.iMseriesDescriptionModel.selectedRoundnessToSand = response
              .verifiedMsDescripData.roundnessCodeMaxKey
              ? response.verifiedMsDescripData.roundnessCodeMaxKey
              : '';
            if (Util.getFalseIfNot(response.descrLmsTypeAssocsData)) {
              this.iMseriesDescriptionModel.selectedLimestoneRockTypesA = response
                .descrLmsTypeAssocsData.limestoneTypeCodeKeyTypeA
                ? response.descrLmsTypeAssocsData.limestoneTypeCodeKeyTypeA
                : '';
              this.iMseriesDescriptionModel.selectedLimestoneRockTypesB = response
                .descrLmsTypeAssocsData.limestoneTypeCodeKeyTypeB
                ? response.descrLmsTypeAssocsData.limestoneTypeCodeKeyTypeB
                : '';
              this.iMseriesDescriptionModel.selectedLimestoneRockTypesC = response
                .descrLmsTypeAssocsData.limestoneTypeCodeKeyTypeC
                ? response.descrLmsTypeAssocsData.limestoneTypeCodeKeyTypeC
                : '';
            } else {
              this.iMseriesDescriptionModel.selectedLimestoneRockTypesA = '';
              this.iMseriesDescriptionModel.selectedLimestoneRockTypesB = '';
              this.iMseriesDescriptionModel.selectedLimestoneRockTypesC = '';
            }
            this.iMseriesDescriptionModel.selectedAlterationDolomite = response
              .verifiedMsDescripData.alterationCodeKey
              ? response.verifiedMsDescripData.alterationCodeKey
              : '';
            this.iMseriesDescriptionModel.selectedCrystallinityDolomite = response
              .verifiedMsDescripData.crystalinityCodeKey
              ? response.verifiedMsDescripData.crystalinityCodeKey
              : '';
            if (Util.getFalseIfNot(response.descrGrnSizeAssocsData)) {
              for (var i = 0; i < response.descrGrnSizeAssocsData.length; i++) {
                let record = response.descrGrnSizeAssocsData[i];
                if (record.rockCategory == 'Sand') {
                  this.iMseriesDescriptionModel.selectedSizeModeSand = record.grainSizeCodeModekey
                    ? record.grainSizeCodeModekey
                    : '';
                  this.iMseriesDescriptionModel.selectedSizeRangeFromSand = record.grainSizeCodeMinKey
                    ? record.grainSizeCodeMinKey
                    : '';
                  this.iMseriesDescriptionModel.selectedSizeRangeToSand = record.grainSizeCodeMaxKey
                    ? record.grainSizeCodeMaxKey
                    : '';
                } else if (record.rockCategory == 'Limestone') {
                  this.iMseriesDescriptionModel.selectedSizeModeLimestone = record.grainSizeCodeModekey
                    ? record.grainSizeCodeModekey
                    : '';
                  this.iMseriesDescriptionModel.selectedSizeRangeFromLimestone = record.grainSizeCodeMinKey
                    ? record.grainSizeCodeMinKey
                    : '';
                  this.iMseriesDescriptionModel.selectedSizeRangeToLimestone = record.grainSizeCodeMaxKey
                    ? record.grainSizeCodeMaxKey
                    : '';
                } else if (record.rockCategory == 'Dolostone') {
                  this.iMseriesDescriptionModel.selectedSizeModeDolomite = record.grainSizeCodeModekey
                    ? record.grainSizeCodeModekey
                    : '';
                  this.iMseriesDescriptionModel.selectedSizeRangeFromDolomite = record.grainSizeCodeMinKey
                    ? record.grainSizeCodeMinKey
                    : '';
                  this.iMseriesDescriptionModel.selectedSizeRangeToDolomite = record.grainSizeCodeMaxKey
                    ? record.grainSizeCodeMaxKey
                    : '';
                }
              }
            } else {
              this.iMseriesDescriptionModel.selectedSizeModeDolomite = '';
              this.iMseriesDescriptionModel.selectedSizeRangeFromDolomite = '';
              this.iMseriesDescriptionModel.selectedSizeRangeToDolomite = '';
            }

            this.iMseriesDescriptionModel.selectedInduration = response
              .verifiedMsDescripData.indurationCodeKey
              ? response.verifiedMsDescripData.indurationCodeKey
              : '';
            if (Util.getFalseIfNot(response.descrCementAssocsData)) {
              this.iMseriesDescriptionModel.selectedCementTypeA = response
                .descrCementAssocsData.cementCodeKeyTypeA
                ? response.descrCementAssocsData.cementCodeKeyTypeA
                : '';
              this.iMseriesDescriptionModel.selectedCementTypeB = response
                .descrCementAssocsData.cementCodeKeyTypeB
                ? response.descrCementAssocsData.cementCodeKeyTypeB
                : '';
              this.iMseriesDescriptionModel.selectedCementTypeC = response
                .descrCementAssocsData.cementCodeKeyTypeC
                ? response.descrCementAssocsData.cementCodeKeyTypeC
                : '';
            } else {
              this.iMseriesDescriptionModel.selectedCementTypeA = '';
              this.iMseriesDescriptionModel.selectedCementTypeB = '';
              this.iMseriesDescriptionModel.selectedCementTypeC = '';
            }

            this.selectedSedimentaryStructurePrePop = [];
            if (Util.getFalseIfNot(response.descrSedStrAssocsData)) {
              for (var i = 0; i < response.descrSedStrAssocsData.length; i++) {
                this.selectedSedimentaryStructurePrePop.push(
                  response.descrSedStrAssocsData[i].sedStructureCodeKey
                );
              }
            }
            this.iMseriesDescriptionModel.sedimentaryStructureList = this.selectedSedimentaryStructurePrePop;
            this.AccessoryMineralsListobj = [];
            if (Util.getFalseIfNot(response.descrMineralAssocsData)) {
              for (var i = 0; i < response.descrMineralAssocsData.length; i++) {
                let record = response.descrMineralAssocsData[i];
                this.AccessoryMineralsListobj.push({
                  objPercentageMineralsText: record.observedMineralPct
                    ? record.observedMineralPct
                    : '0',
                  objSelectedAccessoryMineralsText: record.accessoryCode,
                  objfillTraceMaterialstr: record.traceAmountInd,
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
            this.iMseriesDescriptionModel.SelectedotherFeatures = this.selectedOtherFeaturesPrePop;
            this.selectedGeneralFossilsPrePop = [];
            if (Util.getFalseIfNot(response.descrFossilAssocsData)) {
              for (var i = 0; i < response.descrFossilAssocsData.length; i++) {
                this.selectedGeneralFossilsPrePop.push(
                  response.descrFossilAssocsData[i].fossilCodeKey
                );
              }
            }
            this.iMseriesDescriptionModel.SelectedgeneralFossils = this.selectedGeneralFossilsPrePop;

            this.iMseriesDescriptionModel.selectedIndexFossilData = '';
            this.iMseriesDescriptionModel.selectedIndexFossilDataKey = [];
            if (Util.getFalseIfNot(response.indexFossilAssocsData)) {
              for (var i = 0; i < response.indexFossilAssocsData.length; i++) {
                this.iMseriesDescriptionModel.selectedIndexFossilDataKey.push(
                  response.indexFossilAssocsData[i].indexFossilCodeKey
                );
                this.iMseriesDescriptionModel.selectedIndexFossilData +=
                  response.indexFossilAssocsData[i].speciesText + ', ';
              }
            }
            this.iMseriesDescriptionModel.CommentsText =
              response.verifiedMsDescripData.commentText;
          }
        });
    } else {
      this.service
        .getDataforMseriesSummarydescriptionUpdateStg(data)
        .then((response) => {
          if (response) {
            this.iMseriesDescriptionModel.selectedStartInterval =
              response.stgMsDescripData.topDepthStartNbr;
            this.iMseriesDescriptionModel.OverallMunsellText = response
              .stgMsDescripData.averageColor
              ? response.stgMsDescripData.averageColor
              : '';
            this.iMseriesDescriptionModel.selectedEndInterval =
              response.stgMsDescripData.bottomDepthEndNbr;
            this.iMseriesDescriptionModel.geologist = response
              .stgMsDescripData.geologistKey
              ? response.stgMsDescripData.geologistKey
              : '';
            this.iMseriesDescriptionModel.descriptionDate = response.stgMsDescripData
              ? response.stgMsDescripData.descriptionDate
                ? {
                  date: Util.StringToDatePickerMoment(response.stgMsDescripData.descriptionDate),
                }
                : null
              : null;
            this.iMseriesDescriptionModel.selectedRockTypes = response
              .stgMsDescripData.rockTypeCodeKey
              ? response.stgMsDescripData.rockTypeCodeKey
              : '';
            this.iMseriesDescriptionModel.uploadBy =
              response.stgMsDescripData.createUserName;
            this.iMseriesDescriptionModel.uploadOn =
              response.stgMsDescripData.createTs;
            this.iMseriesDescriptionModel.verifiedBy = '';
            this.iMseriesDescriptionModel.verifiedOn = '';
            if (Util.getFalseIfNot(response.stgMsDescripData.rockTypeCodeKey)) {
              this.maketabreadonly(response.stgMsDescripData.rockTypeCodeKey);
            }
            this.iMseriesDescriptionModel.UscsText =
              response.stgMsDescripData.uscsGroupSymbolName;
            if (response.descrColorAssocsData) {
              this.iMseriesDescriptionModel.selectedColorRangeFrom = response
                .descrColorAssocsData.colorMinKey
                ? response.descrColorAssocsData.colorMinKey
                : '';
              this.iMseriesDescriptionModel.selectedColorRangeTo = response
                .descrColorAssocsData.colorMaxKey
                ? response.descrColorAssocsData.colorMaxKey
                : '';
              this.iMseriesDescriptionModel.selectedColorRangeFromDisplay = response
                .descrColorAssocsData.minLongName
                ? response.descrColorAssocsData.minLongName
                : '';
              this.iMseriesDescriptionModel[
                'selectedColorRangeToDisplay'
              ] = response.descrColorAssocsData.maxLongName
                ? response.descrColorAssocsData.maxLongName
                : '';
              this.iMseriesDescriptionModel.selectedColorRangeFromKey = response
                .descrColorAssocsData.minMunsell
                ? response.descrColorAssocsData.minMunsell
                : '';
              this.iMseriesDescriptionModel.selectedColorRangeToKey = response
                .descrColorAssocsData.minMunsell
                ? response.descrColorAssocsData.minMunsell
                : '';
            } else {
              this.iMseriesDescriptionModel.selectedColorRangeFrom = '';
              this.iMseriesDescriptionModel.selectedColorRangeTo = '';
              this.iMseriesDescriptionModel.selectedColorRangeFromKey = '';
              this.iMseriesDescriptionModel.selectedColorRangeToKey = '';
              this.iMseriesDescriptionModel['selectedColorRangeFromDisplay'] =
                '';
              this.iMseriesDescriptionModel['selectedColorRangeToDisplay'] = '';
            }
            /** Porosity */
            this.iMseriesDescriptionModel.PorosityText =
              response.stgMsDescripData.porosityPct;
            if (Util.getFalseIfNot(response.descrPorosityAssocsData)) {
              this.iMseriesDescriptionModel.selectedRockTypesA = response
                .descrPorosityAssocsData.porosityCodeKeyTypeA
                ? response.descrPorosityAssocsData.porosityCodeKeyTypeA
                : '';
              this.iMseriesDescriptionModel.selectedRockTypesB = response
                .descrPorosityAssocsData.porosityCodeKeyTypeB
                ? response.descrPorosityAssocsData.porosityCodeKeyTypeB
                : '';
              this.iMseriesDescriptionModel.selectedRockTypesC = response
                .descrPorosityAssocsData.porosityCodeKeyTypeC
                ? response.descrPorosityAssocsData.porosityCodeKeyTypeC
                : '';
            } else {
              this.iMseriesDescriptionModel.selectedRockTypesA = '';
              this.iMseriesDescriptionModel.selectedRockTypesB = '';
              this.iMseriesDescriptionModel.selectedRockTypesC = '';
            }

            this.iMseriesDescriptionModel.selectedGrainsText = response
              .stgMsDescripData.limestoneGrainAllochemsPct
              ? response.stgMsDescripData.limestoneGrainAllochemsPct
              : '';

            this.iMseriesDescriptionModel.selectedSphericitySand = response
              .stgMsDescripData.sphericityCodeKey
              ? response.stgMsDescripData.sphericityCodeKey
              : '';

            this.iMseriesDescriptionModel.selectedRoundnessFromSand = response
              .stgMsDescripData.roundnessCodeMinKey
              ? response.stgMsDescripData.roundnessCodeMinKey
              : '';
            this.iMseriesDescriptionModel.selectedRoundnessToSand = response
              .stgMsDescripData.roundnessCodeMaxKey
              ? response.stgMsDescripData.roundnessCodeMaxKey
              : '';
            if (Util.getFalseIfNot(response.descrLmsTypeAssocsData)) {
              this.iMseriesDescriptionModel.selectedLimestoneRockTypesA = response
                .descrLmsTypeAssocsData.limestoneTypeCodeKeyTypeA
                ? response.descrLmsTypeAssocsData.limestoneTypeCodeKeyTypeA
                : '';
              this.iMseriesDescriptionModel.selectedLimestoneRockTypesB = response
                .descrLmsTypeAssocsData.limestoneTypeCodeKeyTypeB
                ? response.descrLmsTypeAssocsData.limestoneTypeCodeKeyTypeB
                : '';
              this.iMseriesDescriptionModel.selectedLimestoneRockTypesC = response
                .descrLmsTypeAssocsData.limestoneTypeCodeKeyTypeC
                ? response.descrLmsTypeAssocsData.limestoneTypeCodeKeyTypeC
                : '';
            } else {
              this.iMseriesDescriptionModel.selectedLimestoneRockTypesA = '';
              this.iMseriesDescriptionModel.selectedLimestoneRockTypesB = '';
              this.iMseriesDescriptionModel.selectedLimestoneRockTypesC = '';
            }
            this.iMseriesDescriptionModel.selectedAlterationDolomite = response
              .stgMsDescripData.alterationCodeKey
              ? response.stgMsDescripData.alterationCodeKey
              : '';
            this.iMseriesDescriptionModel.selectedCrystallinityDolomite = response
              .stgMsDescripData.crystalinityCodeKey
              ? response.stgMsDescripData.crystalinityCodeKey
              : '';
            if (Util.getFalseIfNot(response.descrGrnSizeAssocsData)) {
              for (var i = 0; i < response.descrGrnSizeAssocsData.length; i++) {
                let record = response.descrGrnSizeAssocsData[i];
                if (record.rockCategory == 'Sand') {
                  this.iMseriesDescriptionModel.selectedSizeModeSand = record.grainSizeCodeModekey
                    ? record.grainSizeCodeModekey
                    : '';
                  this.iMseriesDescriptionModel.selectedSizeRangeFromSand = record.grainSizeCodeMinKey
                    ? record.grainSizeCodeMinKey
                    : '';
                  this.iMseriesDescriptionModel.selectedSizeRangeToSand = record.grainSizeCodeMaxKey
                    ? record.grainSizeCodeMaxKey
                    : '';
                } else if (record.rockCategory == 'Limestone') {
                  this.iMseriesDescriptionModel.selectedSizeModeLimestone = record.grainSizeCodeModekey
                    ? record.grainSizeCodeModekey
                    : '';
                  this.iMseriesDescriptionModel.selectedSizeRangeFromLimestone = record.grainSizeCodeMinKey
                    ? record.grainSizeCodeMinKey
                    : '';
                  this.iMseriesDescriptionModel.selectedSizeRangeToLimestone = record.grainSizeCodeMaxKey
                    ? record.grainSizeCodeMaxKey
                    : '';
                } else if (record.rockCategory == 'Dolostone') {
                  this.iMseriesDescriptionModel.selectedSizeModeDolomite = record.grainSizeCodeModekey
                    ? record.grainSizeCodeModekey
                    : '';
                  this.iMseriesDescriptionModel.selectedSizeRangeFromDolomite = record.grainSizeCodeMinKey
                    ? record.grainSizeCodeMinKey
                    : '';
                  this.iMseriesDescriptionModel.selectedSizeRangeToDolomite = record.grainSizeCodeMaxKey
                    ? record.grainSizeCodeMaxKey
                    : '';
                }
              }
            } else {
              this.iMseriesDescriptionModel.selectedSizeModeDolomite = '';
              this.iMseriesDescriptionModel.selectedSizeRangeFromDolomite = '';
              this.iMseriesDescriptionModel.selectedSizeRangeToDolomite = '';
            }

            this.iMseriesDescriptionModel.selectedInduration = response
              .stgMsDescripData.indurationCodeKey
              ? response.stgMsDescripData.indurationCodeKey
              : '';
            if (Util.getFalseIfNot(response.descrCementAssocsData)) {
              this.iMseriesDescriptionModel.selectedCementTypeA = response
                .descrCementAssocsData.cementCodeKeyTypeA
                ? response.descrCementAssocsData.cementCodeKeyTypeA
                : '';
              this.iMseriesDescriptionModel.selectedCementTypeB = response
                .descrCementAssocsData.cementCodeKeyTypeB
                ? response.descrCementAssocsData.cementCodeKeyTypeB
                : '';
              this.iMseriesDescriptionModel.selectedCementTypeC = response
                .descrCementAssocsData.cementCodeKeyTypeC
                ? response.descrCementAssocsData.cementCodeKeyTypeC
                : '';
            } else {
              this.iMseriesDescriptionModel.selectedCementTypeA = '';
              this.iMseriesDescriptionModel.selectedCementTypeB = '';
              this.iMseriesDescriptionModel.selectedCementTypeC = '';
            }

            this.selectedSedimentaryStructurePrePop = [];
            if (Util.getFalseIfNot(response.descrSedStrAssocsData)) {
              for (var i = 0; i < response.descrSedStrAssocsData.length; i++) {
                this.selectedSedimentaryStructurePrePop.push(
                  response.descrSedStrAssocsData[i].sedStructureCodeKey
                );
              }
            }
            this.iMseriesDescriptionModel.sedimentaryStructureList = this.selectedSedimentaryStructurePrePop;
            this.AccessoryMineralsListobj = [];
            if (Util.getFalseIfNot(response.descrMineralAssocsData)) {
              for (var i = 0; i < response.descrMineralAssocsData.length; i++) {
                let record = response.descrMineralAssocsData[i];
                this.AccessoryMineralsListobj.push({
                  objPercentageMineralsText: record.observedMineralPct
                    ? record.observedMineralPct
                    : '0',
                  objSelectedAccessoryMineralsText: record.accessoryCode,
                  objfillTraceMaterialstr: record.traceAmountInd,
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
            this.iMseriesDescriptionModel.SelectedotherFeatures = this.selectedOtherFeaturesPrePop;
            this.selectedGeneralFossilsPrePop = [];
            if (Util.getFalseIfNot(response.descrFossilAssocsData)) {
              for (var i = 0; i < response.descrFossilAssocsData.length; i++) {
                this.selectedGeneralFossilsPrePop.push(
                  response.descrFossilAssocsData[i].fossilCodeKey
                );
              }
            }
            this.iMseriesDescriptionModel.SelectedgeneralFossils = this.selectedGeneralFossilsPrePop;

            this.iMseriesDescriptionModel.selectedIndexFossilData = '';
            this.iMseriesDescriptionModel.selectedIndexFossilDataKey = [];
            if (Util.getFalseIfNot(response.indexFossilAssocsData)) {
              for (var i = 0; i < response.indexFossilAssocsData.length; i++) {
                this.iMseriesDescriptionModel.selectedIndexFossilDataKey.push(
                  response.indexFossilAssocsData[i].indexFossilCodeKey
                );
                this.iMseriesDescriptionModel.selectedIndexFossilData +=
                  response.indexFossilAssocsData[i].speciesText + ', ';
              }
            }
            this.iMseriesDescriptionModel.CommentsText =
              response.stgMsDescripData.commentText;
          }
        });
    }
  }

  recentMseriesDescriptionEntry() {
    const data = {
      verifiedMsIndexKey: this.service.MSeriesSampleIDText,
      pageNumber: this.currentPage,
      orderByItem: this.orderByItem,
      orderBy: this.orderBy,
      recordPerPage: 10,
    };
    this.service.getRecentMseriesEntry(data).then(
      (response) => {
        if (response) {
          this.recentMSeriesList = response.contents;
          this.totalItems = response.totalItems;
        }
      },
      (error) => {}
    );
  }
  maketabreadonly(data) {
    this.hideAllTabs = false;
    this.resetRockType();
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
      this.SizeModeConfigS1 = this.SizeModeConfigS = {
        ...this.appConstant.SizeModeConfig,
      };
      this.SphericityCodeConfig = {
        ...this.appConstant.SphericityCodeConfig,
      };
      this.RoundnessCodeConfig1 = this.RoundnessCodeConfig = {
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
      this.SizeModeConfigS1 = this.SizeModeConfigS = {
        ...this.appConstant.SizeModeConfig,
        disabled: 'true',
      };
      this.SphericityCodeConfig = {
        ...this.appConstant.SphericityCodeConfig,
        disabled: 'true',
      };
      this.RoundnessCodeConfig1 = this.RoundnessCodeConfig = {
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
      this.SizeModeConfigS1 = this.SizeModeConfigS = {
        ...this.appConstant.SizeModeConfig,
        disabled: 'true',
      };
      this.SphericityCodeConfig = {
        ...this.appConstant.SphericityCodeConfig,
        disabled: 'true',
      };
      this.RoundnessCodeConfig1 = this.RoundnessCodeConfig = {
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
      this.SizeModeConfigS1 = this.SizeModeConfigS = {
        ...this.appConstant.SizeModeConfig,
        disabled: 'true',
      };
      this.SphericityCodeConfig = {
        ...this.appConstant.SphericityCodeConfig,
        disabled: 'true',
      };
      this.RoundnessCodeConfig1 = this.RoundnessCodeConfig = {
        ...this.appConstant.RoundnessCodeConfig,
        disabled: 'true',
      };
      this.isReadOnlyS = this.isReadOnlyD = this.isReadOnlyL = true;
      this.hideAllTabs = true;
    }
  }

  resetRockType() {
    this.iMseriesDescriptionModel.selectedLimestoneRockTypesA = '';
    this.iMseriesDescriptionModel.selectedLimestoneRockTypesB = '';
    this.iMseriesDescriptionModel.selectedLimestoneRockTypesC = '';
    this.iMseriesDescriptionModel.selectedGrainsText = '';
    this.iMseriesDescriptionModel.selectedSizeModeLimestone = '';
    this.iMseriesDescriptionModel.selectedSizeRangeFromLimestone = '';
    this.iMseriesDescriptionModel.selectedSizeRangeToLimestone = '';
    this.iMseriesDescriptionModel.selectedAlterationDolomite = '';
    this.iMseriesDescriptionModel.selectedCrystallinityDolomite = '';
    this.iMseriesDescriptionModel.selectedSphericitySand = '';
    this.iMseriesDescriptionModel.selectedSizeModeDolomite = '';
    this.iMseriesDescriptionModel.selectedSizeRangeFromDolomite = '';
    this.iMseriesDescriptionModel.selectedSizeRangeToDolomite = '';
    this.iMseriesDescriptionModel.selectedSizeRangeToSand = '';
    this.iMseriesDescriptionModel.selectedRoundnessFromSand = '';
    this.iMseriesDescriptionModel.selectedSizeModeSand = '';
    this.iMseriesDescriptionModel.selectedSizeRangeFromSand = '';
    this.iMseriesDescriptionModel.selectedRoundnessToSand = '';
  }
  getColorCodeFrom() {
    if (
      parseInt(this.iMseriesDescriptionModel.selectedColorRangeFromDisplay) > 0
    ) {
      this.service
        .getColorCodeData(
          this.iMseriesDescriptionModel.selectedColorRangeFromDisplay,
          1,
          '',
          'ASC',
          1
        )
        .then((response) => {
          if (response && response.totalItems > 0) {
            this.iMseriesDescriptionModel.selectedColorRangeFromDisplay =
              response.contents[0].longName;
            this.iMseriesDescriptionModel.selectedColorRangeFrom =
              response.contents[0].colorKey;
            this.iMseriesDescriptionModel.selectedColorRangeFromKey =
              response.contents[0].munsellColorCodeText;
          } else {
            this.iMseriesDescriptionModel.selectedColorRangeFromDisplay = '';
            this.iMseriesDescriptionModel.selectedColorRangeFromKey = '';
          }
        });
    }
  }
  getColorCodeTo() {
    if (
      parseInt(this.iMseriesDescriptionModel.selectedColorRangeToDisplay) > 0
    ) {
      this.service
        .getColorCodeData(
          this.iMseriesDescriptionModel.selectedColorRangeToDisplay,
          1,
          '',
          'ASC',
          1
        )
        .then((response) => {
          if (response && response.totalItems > 0) {
            this.iMseriesDescriptionModel.selectedColorRangeToDisplay =
              response.contents[0].longName;
            this.iMseriesDescriptionModel.selectedColorRangeTo =
              response.contents[0].colorKey;
            this.iMseriesDescriptionModel.selectedColorRangeToKey =
              response.contents[0].munsellColorCodeText;
          } else {
            this.iMseriesDescriptionModel.selectedColorRangeToDisplay = '';
            this.iMseriesDescriptionModel.selectedColorRangeToKey = '';
          }
        });
    }
  }
  setSizeRangeFrom(val) {
    if (val) {
      this.iMseriesDescriptionModel.selectedSizeRangeToSand = '';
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
      this.iMseriesDescriptionModel.selectedRoundnessToSand = '';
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
      this.iMseriesDescriptionModel.selectedSizeRangeToLimestone = '';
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
      this.iMseriesDescriptionModel.selectedSizeRangeToDolomite = '';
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
