import {
  Component,
  OnInit,
  Input,
  EventEmitter,
  Output,
  ViewChild,
} from '@angular/core';
import { DropdownOptionConfig } from '@components/Common/dropdown/dropdown';
import { Constants } from '@constant/app.constants';
import { Util } from '@util/app.util';
import { Location } from '@angular/common';
import { MseriesSampleInformationService } from '@components/MSeriesSampleInformation/mseries-sample-information.service';
import { MseriesSampleInformationModel } from '@components/MSeriesSampleInformation/Model/mseries-sample-information-model';
import { MseriesSampleInfoGeneralTabModel } from '@components/MSeriesSampleInformation/Mseries-sample-info-general-tab/mseries-sample-info-general-tab-model';
import { GeneralTabModel } from '@components/BoreholeInformation/general-tab/general-tab-model';
//import { DebugElement } from '@angular/core/src/debug/debug_node';
import { MyDatePickerModule } from 'mydatepicker';
import { PublicationsListModalComponent } from '../../Common/publications-list-modal/publications-list-modal.component';
import { HomeService } from '@components/home/home.service';

@Component({
    selector: 'app-mseries-sample-info-general-tab',
    templateUrl: './mseries-sample-info-general-tab.component.html',
    styles: [],
    standalone: false
})
export class MseriesSampleInfoGeneralTabComponent implements OnInit {
  @Input() inventoryWellData: MseriesSampleInformationModel;
  @Input() wellInfo: any;
  @Input() wellData: any;
  @Input() loadInViewOrEdit: any;
  public srchText = '';
  public bhTypeKey = '';
  public todayDate = new Date();
  public selectedProject = '';
  public selectedPublication = '';
  public appConstant = new Constants();
  public WellUseConfig = this.appConstant.WellUseConfig;
  SpecimenTypelist: any[];
  @Output() messageEvent = new EventEmitter();
  public NecronymValidationMsg = '';
  public siteUrlvalidationMsg = '';
  public formSubmitStatus = false;
  public asOfInvalidDateMsg = '';
  public asOfInvalidDateFlag = false;
  public data: MseriesSampleInformationModel;
  public DatePickerOptions: MyDatePickerModule = this.appConstant
    .GobalDatePickerConfig;
  public onlyFourDigitAllow: RegExp = new RegExp(/^\d{4}$/);

  public isNewWell;

  public exposuresList = [];
  public orderBy = '';
  public orderByItem = '';
  public currentPage;
  public FgsProgramConfig = this.appConstant.FgsProgramConfig;
  public totalItems;

  @ViewChild(PublicationsListModalComponent, { static: false })
  public publicationsModal: PublicationsListModalComponent;

  constructor(
    public location: Location,
    public service: MseriesSampleInformationService,
    public homeService: HomeService
  ) {}

  ngOnInit() {
    this.FgsProgramConfig.isRequired = false;
    // if (this.inventoryWellData)
    //   this.inventoryWellData.generalTab = new MseriesSampleInfoGeneralTabModel();
    this.getspecimenTypeDropdown();
    this.DatePickerOptions = {
      disableSince: {
        year: this.todayDate.getFullYear(),
        month: this.todayDate.getMonth() + 1,
        day: this.todayDate.getDate() + 1,
      },
      height: '30px',
      disableUntil: {
        year: 1799,
        month: 12,
        day: 31,
      },
    };
    if (window.location.href.includes('vhIndex')) {
      this.isNewWell = false;
    } else {
      if (window.location.href.indexOf('stgIndex') == -1) {
        this.isNewWell = true;
      } else {
        this.isNewWell = false;
      }
    }

    if (!this.service.deliveries) this.service.deliveries = [];
    if (this.wellData) {
      this.service.inventoryWellData = this.wellData;
    } else {
      this.service.inventoryWellData = new MseriesSampleInformationModel();
    }
    this.fetchExposuresList();
  }
  ngOnChanges(change) {
    if (
      this.service.inventoryWellData &&
      this.service.inventoryWellData.generalTab &&
      this.service.inventoryWellData.generalTab.geologicExposIndexKey
    ) {
      this.homeService
        .getExposureDetails(
          '',
          '',
          '',
          '',
          '-1',
          '',
          '',
          '',
          '',
          1,
          '',
          'asc',
          1000,
          localStorage.getItem('jwt'),
          localStorage.getItem('userName'),
          false,
          this.srchText,
        )
        .then((response) => {
          this.exposuresList = response.contents;
          let selectedExposures = this.exposuresList.filter(
            (item) =>
              item.geologicExposIndexKey ==
              this.service.inventoryWellData.generalTab.geologicExposIndexKey
          );
          if (selectedExposures.length) {
            this.service.inventoryWellData.generalTab.exposureDisplayString =
              selectedExposures[0].name;
          }
        });
    }
  }


  fetchExposuresList() {
    this.homeService
      .getExposureDetails(
        '',
        '',
        '',
        '',
        '-1',
        '',
        '',
        '',
        '',
        1,
        this.orderByItem,
        this.orderBy,
        15,
        localStorage.getItem('jwt'),
        localStorage.getItem('userName'),
        false,
        this.srchText,
      )
      .then((response) => {
        this.exposuresList = response.contents;
      });
  }

  clearExposuresList() {
    this.srchText = '';
    this.fetchExposuresList();
  }

  pageChanged(event) {}
  openGeoExposureModal() {}
  clearGeoExposureModal() {
    this.service.inventoryWellData.generalTab.geologicExposIndexKey = '';
    this.service.inventoryWellData.generalTab.exposureId = '';
    this.service.inventoryWellData.generalTab.exposureDisplayString = '';
  }
  selectExposure(index) {
    this.service.inventoryWellData.generalTab.geologicExposIndexKey = this.exposuresList[
      index
    ].geologicExposIndexKey;
    this.service.inventoryWellData.generalTab.exposureId = this.exposuresList[
      index
    ].exposureID;
    this.service.inventoryWellData.generalTab.exposureDisplayString = this.exposuresList[
      index
    ].name;
  }

  cancelExposure() {}

  //getProjectDetail(projectData) {
  //  this.service.inventoryWellData.generalTab.internalProjectKey = projectData.internalProjectKey;
  //  this.service.inventoryWellData.generalTab.bhProjectAssocKey = projectData.projectName;
  //  //this.selectedProject = projectData.projectName;
  //  //this.inventoryWellData.generalTab.internalProjectKey = projectData.internalProjectKey
  //}
  //getPublicationDetail(publicationData) {
  //  this.selectedPublication = publicationData.publication;
  //  this.inventoryWellData.generalTab.bhPublicationAssocKey = publicationData.publication;
  //}

  getProjectDetail(projectData) {
    if (projectData) {
      this.service.inventoryWellData.generalTab.internalProject =
        projectData.projectName;
      this.service.inventoryWellData.generalTab.bhProjectAssocKey =
        projectData.internalProjectKey;
      this.service.inventoryWellData.generalTab.internalProjectKey =
        projectData.internalProjectKey;
    } else {
      this.service.inventoryWellData.generalTab.internalProject = '';
      this.service.inventoryWellData.generalTab.bhProjectAssocKey = '';
      this.service.inventoryWellData.generalTab.internalProjectKey = '';
    }
  }

  getPublicationDetail(publicationData) {
    // this.service.inventoryWellData.generalTab.publicationType =
    //   publicationData.publication;
    // const publications = publicationData.map((entry) => entry.publication);

    this.service.inventoryWellData.generalTab.publicationType = publicationData;

    // this.service.inventoryWellData.generalTab.publicationType.push(
    //   publicationData.publication
    // );
    // this.service.inventoryWellData.generalTab.bhPublicationAssocKey =
    //   publicationData.publication;
    this.service.inventoryWellData.generalTab.bhPublicationAssocKey = publicationData;
    // this.service.inventoryWellData.generalTab.bhPublicationAssocKey.push(
    //   publicationData.publication
    // );
    // this.service.inventoryWellData.generalTab.internalPublicationKey =
    //   publicationData.publication;
    this.service.inventoryWellData.generalTab.internalPublicationKey = publicationData;
    // this.service.inventoryWellData.generalTab.internalPublicationKey.push(
    //   publicationData.publication
    // );

    this.service.inventoryWellData.generalTab.publicationTypeDisplayString =
      `${
        this.service.inventoryWellData.generalTab.publicationType.length
      } record(s): ` +
      this.service.inventoryWellData.generalTab.publicationType
        .map(
          (publication) =>
            `${publication.internalPublicationKey} - ${publication.titleText}`
        )
        .join(', ');
  }

  onPublicationsModalOpen() {
    this.publicationsModal.selectedPublicationIds = this.service.inventoryWellData.generalTab.publicationType.map(
      (publication) => publication.internalPublicationKey
    );

    this.publicationsModal.selectedPublicationObjects = this.service.inventoryWellData.generalTab.publicationType.map(
      (publication) => ({
        title: publication.titleText,
        publication: publication.internalPublicationKey,
      })
    );
  }

  getspecimenTypeDropdown() {
    this.service.getSpecimenTypeDropdown().then((response) => {
      if (response) {
        this.SpecimenTypelist = response;
      }
    });
  }

  //fetchWellUsage() {

  //this.WellUseConfig = Object.assign({}, this.WellUseConfig, {
  //	optionalParameter: {
  //		'longName': this.inventoryWellData.generalTab.bhTypeCodeKey
  //	}
  //});
  //// this.WellUseConfig.optionalParameter = { 'bhTypeKey': this.inventoryWellData.generalTab.bhTypeCodeKey };
  //}

  validateAsOfDate(date) {
    this.asOfInvalidDateMsg = '';
    if (date.value != '' && !date.valid) {
      this.asOfInvalidDateFlag = true;
    } else this.asOfInvalidDateFlag = false;
  }

  setSampleCollectedYearNbr(date) {
    /* Set the value of sampleCollectedYearNbr when sampleCollectedDate is changed */
    const year = date.value ? date.value.slice(-4) : '';
    this.service.inventoryWellData.generalTab.sampleCollectedYearNbr = year;
  }

  resetData() {
    this.formSubmitStatus = false;
    this.inventoryWellData.generalTab = new MseriesSampleInfoGeneralTabModel();
  }

  updateGeneralTab() {
    // for testing
    //this.service.inventoryWellData.locationTab.horizontalDatum = "1";
    // end for testing
    this.formSubmitStatus = true;
    this.service.tabIndex = 1;
    // if (
    //   this.service.inventoryWellData.generalTab.internalProject == '' ||
    //   this.service.inventoryWellData.generalTab.internalProject == null
    // )
    //   return;
    this.service.inventoryWellData.locationTab.validateLocation = false;
    this.messageEvent.emit();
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
