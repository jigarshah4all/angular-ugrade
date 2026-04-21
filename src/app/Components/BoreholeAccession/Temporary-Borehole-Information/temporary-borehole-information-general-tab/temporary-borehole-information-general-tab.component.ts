import {
  Component,
  OnInit,
  Input,
  EventEmitter,
  Output,
  ViewChild,
} from '@angular/core';
import { Constants } from '@constant/app.constants';
import { MyDatePickerModule } from 'mydatepicker';
import { Util } from '@util/app.util';
import { TemporaryBoreholeInformationGeneralTabModel } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information-general-tab/temporary-borehole-information-general-tab.model';
import { TemporaryBoreholeInformationService } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information.service';
import { Location } from '@angular/common';
import { TemporaryBoreholeInformationModel } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information.model';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PublicationsListModalComponent } from '../../../Common/publications-list-modal/publications-list-modal.component';

@Component({
    selector: 'app-temporary-borehole-information-general-tab',
    templateUrl: './temporary-borehole-information-general-tab.component.html',
    standalone: false
})
export class TemporaryBoreholeInformationGeneralTabComponent implements OnInit {
  //#Region Properties
  //@Input() inventoryWellData: TemporaryBoreholeInformationModel;
  @Input() wellInfo: any;
  @Input() data: TemporaryBoreholeInformationModel;
  @Input() loadInViewOrEdit: any;
  submitted: boolean = false;
  @Output() messageEvent = new EventEmitter();
  public bhTypeKey = '';
  public NecronymValidationMsg = '';
  public siteUrlvalidationMsg = '';
  public selectedProject = '';
  public selectedPublication = '';
  public formSubmitStatus = false;
  public asOfInvalidDateMsg = '';
  public asOfInvalidDateFlag = false;
  isFromSampOrDocPage = false;
  // isFromSampOrDocPage=false;
  public todayDate = new Date();
  public appConstant = new Constants();
  public DatePickerOptions: MyDatePickerModule = this.appConstant
    .GobalDatePickerConfig;
  public WellUseConfig = this.appConstant.WellUseConfig2;

  public FgsProgramConfig = this.appConstant.FgsProgramConfig;
  bhProjectAssocKey: string;
  bhPublicationAssocKey: string;
  wellTypeKey: number;
  screenName: string;

  @ViewChild(PublicationsListModalComponent, { static: false })
  public publicationsModal: PublicationsListModalComponent;
  //End Region

  constructor(
    public location: Location,
    public service: TemporaryBoreholeInformationService,
    public activatedRoute: ActivatedRoute,
    public router: Router
  ) {}

  ngOnInit() {
    this.activatedRoute.params.subscribe((param) => {
      this.wellTypeKey = param.id;
      this.screenName = param.name;
    });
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
      height: '30px',
    };

    this.service.inventoryWellData.generalTab = new TemporaryBoreholeInformationGeneralTabModel();

    if (
      this.wellInfo.screenName == 'sampleProcessing' ||
      this.wellInfo.screenName == 'documentProcessing'
    ) {
      this.isFromSampOrDocPage = true;
    }
    //this.WellUseConfig = this.appConstant.WellUseConfig;
    this.WellUseConfig.optionalParameterFlag = false;
    this.WellUseConfig = Object.assign({}, this.WellUseConfig, {
      optionalParameter: {
        bhTypeKey: 0,
      },
    });
    this.FgsProgramConfig.isRequired = false;
  }

  ngOnChanges(change) {
    if (
      change.data &&
      change.data.currentValue &&
      change.data.currentValue.generalTab.bhTypeCodeKey
    ) {
      this.fetchWellUsage(change.data.currentValue.generalTab.bhTypeCodeKey);
    }
  }

  getProjectDetail(projectData) {
    if (projectData) {
      this.service.inventoryWellData.generalTab.internalProject =
        projectData.projectName;
      this.service.inventoryWellData.generalTab.internalProjectKey =
        projectData.internalProjectKey;
    } else {
      this.service.inventoryWellData.generalTab.internalProject = '';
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
      `${this.service.inventoryWellData.generalTab.publicationType.length} record(s): ` +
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

  checkNecronym(data) {
    if (data && data != '')
      return (this.NecronymValidationMsg = Util.NecronymRegex(data));
  }

  checkSiteURL(data) {
    // if (data && data != '')
    //   return (this.siteUrlvalidationMsg = Util.SiteURLRegex(data));
  }

  validateAsOfDate(date) {
    this.asOfInvalidDateMsg = '';
    if (date.value != '' && !date.valid) {
      this.asOfInvalidDateFlag = true;
    } else this.asOfInvalidDateFlag = false;
  }

  updateGeneralTab() {
    this.formSubmitStatus = true;
    this.service.tabIndex = 1;
    this.messageEvent.emit();
  }

  fetchWellUsage(bhTypeKey) {
    if (Util.getStatusOfUndefined(bhTypeKey)) {
      this.WellUseConfig.optionalParameterFlag = false;
      this.WellUseConfig = Object.assign({}, this.WellUseConfig, {
        optionalParameter: {
          bhTypeKey: bhTypeKey,
        },
      });
    }
  }

  public getGeberalTabDetail() {
    return this.service.inventoryWellData.generalTab;
  }

  fetchInventoryWellDetail() {
    this.service
      .getInventoryWellDetail(this.screenName, this.wellTypeKey)
      .then((response) => {
        if (response) {
          this.service.data = response;
          //this.service.inventoryWellData = new TemporaryBoreholeInformationModel(response);
          this.service.inventoryWellData.generalTab = new TemporaryBoreholeInformationGeneralTabModel(
            this.service.data
          );
          this.fetchWellUsage(
            this.service.inventoryWellData.generalTab.bhTypeCodeKey
          );
        } else {
          this.router.navigate(['/BoreholeSummary/' + this.wellTypeKey]);
        }
      });
  }

  goBack() {
    if (this.wellInfo.screenName == 'documentProcessing') {
      localStorage.setItem('activetab', 'Designated-Additional-Well-tab');
    } else {
      localStorage.setItem('activetab', 'Designated-Inventory-Well-tab');
    }
  }
}
