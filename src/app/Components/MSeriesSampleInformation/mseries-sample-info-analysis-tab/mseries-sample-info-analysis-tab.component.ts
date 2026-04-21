import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  ViewChild,
} from '@angular/core';
import { Constants } from '@constant/app.constants';
import { MseriesSampleInformationService } from '@components/MSeriesSampleInformation/mseries-sample-information.service';
import { Util } from '@util/app.util';
import { MseriesSampleInfoAnalysisTabModel } from '@components/MSeriesSampleInformation/mseries-sample-info-analysis-tab/mseries-sample-info-analysis-tab-model';
import { Alert } from 'selenium-webdriver';
import { MseriesSampleInformationModel } from '@components/MSeriesSampleInformation/Model/mseries-sample-information-model';
import { MseriesDescriptionModel } from '@components/MSeriesSampleInformation/m-series-description-modal/m-series-description-modal.model';
import { Location } from '@angular/common';
import { IndexFossilListModalComponent } from '../../Common/index-fossil-list-modal/index-fossil-list-modal.component';

@Component({
    selector: 'app-mseries-sample-info-analysis-tab',
    templateUrl: './mseries-sample-info-analysis-tab.component.html',
    styles: [],
    standalone: false
})
export class MseriesSampleInfoAnalysisTabComponent implements OnInit {
  @Input() inventoryWellData: MseriesSampleInformationModel;
  @Input() wellInfo: any;
  @Input() loadInViewOrEdit: any;
  @Output() messageEvent = new EventEmitter();
  public decimalDegreeLat: any;
  public decimalDegreeLong: any;
  public appConstant = new Constants();
  public formSubmitStatus = false;
  public todayDate = new Date();
  public DatePickerOptions: any = {
    ...this.appConstant.GobalDatePickerConfig,
    isRequired: true,
  };
  formationRequired: boolean = false;
  public formationCodeConfig;
  iMseriesDescriptionModel = {} as MseriesDescriptionModel;

  @ViewChild(IndexFossilListModalComponent, { static: false })
  public indexFossilListModal: IndexFossilListModalComponent;

  public getPublicationDetail: any;
  public getProjectDetail: any;
  public isNewWell;

  formationCodeOptions;

  constructor(
    public location: Location,
    public service: MseriesSampleInformationService
  ) {}

  ngOnInit() {
    this.inventoryWellData.analysisTab = new MseriesSampleInfoAnalysisTabModel();
    this.DatePickerOptions = {
      disableSince: {
        year: this.todayDate.getFullYear(),
        month: this.todayDate.getMonth() + 1,
        day: this.todayDate.getDate() + 1,
      },
      disableUntil: {
        year: 1799,
        month: 12,
        day: 31,
      },
    };
    if (window.location.href.includes('vhIndex')) {
      this.isNewWell = false;
      this.formationCodeConfig = {
        ...this.appConstant.formationCodeConfig,
        isRequired: true,
      };
      this.formationRequired = true;
    } else {
      if (window.location.href.indexOf('stgIndex') == -1) {
        this.isNewWell = true;
      } else {
        this.isNewWell = false;
      }
      this.formationCodeConfig = {
        ...this.appConstant.formationCodeConfig,
      };
      this.formationRequired = false;
    }
    this.service.getFormationCodes().then((response) => {
      this.formationCodeOptions = response;
    });

    if (this.wellInfo.key) {
      this.service.getFossilAssocs(this.wellInfo.key).then((res) => {
        this.service.inventoryWellData.analysisTab.indexFossilKey = res[
          'contents'
        ].map((item) => item.indexFossilKey);
      });
    }
  }

  handleFormationSelect() {
    let selectedId = this.service.inventoryWellData.analysisTab.formationKey;
    let selectedMapLabelText = this.formationCodeOptions.filter(
      (item) => item.id == selectedId
    );
    if (selectedMapLabelText.length > 0) {
      selectedMapLabelText = selectedMapLabelText[0].mapLabelText;
    } else {
      selectedMapLabelText = '';
    }
    this.service.inventoryWellData.analysisTab.mapLabelText = selectedMapLabelText;
  }

  onSelectedFossilData(FossilData) {
    if (FossilData.length == 0) {
      this.service.inventoryWellData.analysisTab.indexFossilKey = [];
      this.indexFossilListModal.selectedFossilIds = [];
      this.indexFossilListModal.selectedFossilObjects = [];
    }
    this.service.inventoryWellData.analysisTab.indexFossilKey = FossilData.map(
      (item) => item.indexFossilKey
    );
    this.service.inventoryWellData.analysisTab.fossilTypeDisplayString =
      `${FossilData.length} record(s): ` +
      FossilData.map(
        (fossil) => `${fossil.indexFossilKey} - ${fossil.rockUnitText}`
      ).join(', ');
  }

  resetData() {
    this.formSubmitStatus = false;
    this.inventoryWellData.analysisTab = new MseriesSampleInfoAnalysisTabModel();
  }

  updateAnalysisTab() {
    this.formSubmitStatus = true;
    this.service.tabIndex = 3;
    this.service.inventoryWellData.locationTab.validateLocation = false;
    this.messageEvent.emit();
  }
  onSelectedFormationData(FormationData) {
    this.service.inventoryWellData.analysisTab.formationUnitCode =
      FormationData.code;
  }
  onFossilModalOpen() {
    this.indexFossilListModal.selectedFossilIds = this.service.inventoryWellData.analysisTab.fossilType.map(
      (publication) => publication.indexFossilKey
    );
    this.indexFossilListModal.selectedFossilObjects = this.service.inventoryWellData.analysisTab.fossilType.map(
      (publication) => ({
        speciesName: publication.rockUnitText,
        indexFossilKey: publication.indexFossilKey,
        type: publication.typeName,
      })
    );
  }
  goBack() {
    if (this.isNewWell) {
      localStorage.setItem(
        'activetab',
        'Designated-Mseries-Sample-Processing-tab'
      );
    }
  }
}
