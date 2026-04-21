import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { DropdownOptionConfig } from '@components/Common/dropdown/dropdown';
import { Constants } from '@constant/app.constants';
import { Util } from '@util/app.util';
import { Location } from '@angular/common';
import { BoreholeInformationService } from '@components/BoreholeInformation/borehole-information.service';
import { BoreholeInformationModel } from '@components/BoreholeInformation/Model/borehole-information-model';
import { MyDatePickerModule } from 'mydatepicker';
import { GeneralTabModel } from '@components/BoreholeInformation/general-tab/general-tab-model';
import { ToastrService } from 'ngx-toastr';
import { PublicationsListModalComponent } from '../../Common/publications-list-modal/publications-list-modal.component';

@Component({
    selector: 'app-general-tab',
    templateUrl: './general-tab.component.html',
    styles: [],
    standalone: false
})
export class GeneralTabComponent implements OnInit {
  //#Region Properties

  @Input() inventoryWellData: BoreholeInformationModel;
  @Input() wellInfo: any;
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
  public FgsProgramConfig = {
    ...this.appConstant.FgsProgramConfig,
    isRequired: false,
  };
  public DatePickerOptions: MyDatePickerModule = this.appConstant
    .GobalDatePickerConfig;
  public WellUseConfig = this.appConstant.WellUseConfig2;
  public data: BoreholeInformationModel;
  @Output() messageEvent = new EventEmitter();

  @ViewChild('closeWModal', { static: false })
  closeModal: ElementRef;
  @ViewChild(PublicationsListModalComponent, { static: false })
  public publicationsModal: PublicationsListModalComponent;
  //Need to fix
  public wSrchText;
  public wList = [];
  public wTotalItems;
  public wTotalPages;
  public wPageNumber;
  public wOrderBy = 'asc';
  public wellId;
  public wOrderByItem = 'boreholeNbr';
  //End Region

  constructor(
    public location: Location,
    public service: BoreholeInformationService,
    public toastrService: ToastrService
  ) {}

  ngOnInit() {
    if (this.inventoryWellData)
      this.inventoryWellData.generalTab = new GeneralTabModel();
    this.data = new BoreholeInformationModel();

    if (
      this.wellInfo.screenName == 'sampleProcessing' ||
      this.wellInfo.screenName == 'documentProcessing'
    ) {
      this.isFromSampOrDocPage = true;
    } else {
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
    }
    const data = this.getfilerData();
    this.service.getBoreholeProcessingLog(data).then((res) => {
      this.wList = res['contents'];
      this.wTotalItems = res['totalItems'];
      this.wTotalPages = res['totalPages'];
    });
  }

  wPageChanged(e) {
    this.wPageNumber = e.page;
    this.fetchWList();
  }
  getfilerData() {
    const data = {
      //wellName: Util.getBlankIfIsNull(this.wellName),
      wellName: this.wSrchText || '',
      wellID: this.wellId || '',
      county: -1,
      deliveryDateFrom: '',
      deliveryDateTo: '',
      rockTypeKey: '',
      pageNumber: this.wPageNumber,
      orderByItem: Util.getBlankIfIsNull(this.wOrderByItem),
      orderBy: Util.getBlankIfIsNull(this.wOrderBy),
      recordPerPage: this.appConstant.recordsPerPage,
    };
    return data;
  }
  fetchWList() {
    const data = this.getfilerData();
    this.service.getBoreholeProcessingLog(data).then((res) => {
      this.wList = res['contents'];
      this.wTotalItems = res['totalItems'];
      this.wTotalPages = res['totalPages'];
    });
  }

  clearWList() {
    this.wSrchText = '';
    this.wellId = '';
    const data = this.getfilerData();
    this.service.getBoreholeProcessingLog(data).then((res) => {
      this.wList = res['contents'];
      this.wTotalItems = res['totalItems'];
      this.wTotalPages = res['totalPages'];
    });
  }

  selectW(i) {
    this.inventoryWellData.generalTab.verifiedBhIndexKey = this.wList[
      i
    ].verifiedBhIndexKey;
    this.inventoryWellData.generalTab.wBoreholeNbr = this.wList[i].designation;
    this.closeModal.nativeElement.click();
  }

  ngOnChanges(change) {
    if (
      change.inventoryWellData.currentValue &&
      change.inventoryWellData.currentValue.generalTab.bhTypeCodeKey
    ) {
      this.fetchWellUsage(
        change.inventoryWellData.currentValue.generalTab.bhTypeCodeKey
      );
    }
    if (
      !change.inventoryWellData.previousValue &&
      change.inventoryWellData.currentValue
    ) {
      // this.generalTab = Object.assign({},this.inventoryWellData,this.inventoryWellData);
      this.inventoryWellData = JSON.parse(
        JSON.stringify(this.inventoryWellData)
      );
    }
  }

  getProjectDetail(projectData) {
    this.inventoryWellData.generalTab.internalProject = projectData.projectName;
    this.inventoryWellData.generalTab.internalProjectKey =
      projectData.internalProjectKey;
  }
  clearProjectDetail() {
    this.inventoryWellData.generalTab.internalProject = '';
    this.inventoryWellData.generalTab.internalProjectKey = '';
  }
  getPublicationDetail(publicationData) {
    // this.service.inventoryWellData.generalTab.publicationType =
    //   publicationData.publication;
    // const publications = publicationData.map((entry) => entry.publication);
    this.inventoryWellData.generalTab.publicationType = publicationData;

    // this.service.inventoryWellData.generalTab.publicationType.push(
    //   publicationData.publication
    // );
    // this.service.inventoryWellData.generalTab.bhPublicationAssocKey =
    //   publicationData.publication;
    this.inventoryWellData.generalTab.bhPublicationAssocKey = publicationData;
    // this.service.inventoryWellData.generalTab.bhPublicationAssocKey.push(
    //   publicationData.publication
    // );
    // this.service.inventoryWellData.generalTab.internalPublicationKey =
    //   publicationData.publication;
    this.inventoryWellData.generalTab.internalPublicationKey = publicationData;
    // this.service.inventoryWellData.generalTab.internalPublicationKey.push(
    //   publicationData.publication
    // );

    this.inventoryWellData.generalTab.publicationTypeDisplayString =
      `${
        this.inventoryWellData.generalTab.publicationType.length
      } record(s): ` +
      this.inventoryWellData.generalTab.publicationType
        .map(
          (publication) =>
            `${publication.internalPublicationKey} - ${publication.titleText}`
        )
        .join(', ');
  }

  onPublicationsModalOpen() {
    this.publicationsModal.selectedPublicationIds = this.inventoryWellData.generalTab.publicationType.map(
      (publication) => publication.internalPublicationKey
    );

    this.publicationsModal.selectedPublicationObjects = this.inventoryWellData.generalTab.publicationType.map(
      (publication) => ({
        title: publication.titleText,
        publication: publication.internalPublicationKey,
      })
    );
  }
  getBoresampleDetail(event) {
    this.inventoryWellData.generalTab.boreholeSampleName = event.wellName;
    this.inventoryWellData.generalTab.boreholeSampleNumber = event.designation;
    this.inventoryWellData.generalTab.bhverifiedIndexkey =
      event.verifiedBhIndexKey;
  }
  // checkNecronym(data) {
  //   if (data && data != '')
  //     return (this.NecronymValidationMsg = Util.NecronymRegex(data));
  // }

  // checkSiteURL(data) {
  //   if (data && data != '')
  //     return (this.siteUrlvalidationMsg = Util.SiteURLRegex(data));
  // }

  validateAsOfDate(date) {
    this.asOfInvalidDateMsg = '';
    if (date.value != '' && !date.valid) {
      this.asOfInvalidDateFlag = true;
    } else this.asOfInvalidDateFlag = false;
  }
  updateGeneralTab() {
    this.formSubmitStatus = true;
    if (this.asOfInvalidDateFlag) {
      this.asOfInvalidDateMsg = this.appConstant.invalidDateMessage;
    }

    // if (
    //   this.inventoryWellData.generalTab.internalProject == '' ||
    //   this.inventoryWellData.generalTab.internalProject == null
    // ) {
    //   return;
    // }
    if (this.isFromSampOrDocPage) {
      this.service
        .saveBhTemproryGeneralInformation(
          this.data.getDataForSave(
            this.inventoryWellData,
            this.wellInfo.screenName
          ),
          this.wellInfo.screenName
        )
        .then((response) => {
          if (response.error) {
            this.toastrService.error(
              response.error.message,
              'Borehole General Tab'
            );
          } else if (response.Status == 'Error') {
            this.toastrService.error(response.Value, 'Borehole General Tab');
          } else if (response.Status == 'Success') {
            this.toastrService.success(response.Value, 'Borehole General Tab');
          }
        });
    } else {
      //if (!this.asOfInvalidDateFlag && this.checkValidations() == false) {
      //	this.service.updateInventoryWellDetails(this.data.getDataForSave(this.inventoryWellData)).then(response => {
      //		if (response.error) {
      //			this.toastrService.error(response.error.message, "Borehole General Tab");
      //		}
      //		else if (response.Status == 'Error') {
      //			this.toastrService.error(response.Message, "Borehole General Tab");
      //		}
      //		else if (response.Status == 'Success') {
      //			this.toastrService.success(response.Message, "Borehole General Tab");
      //		}
      //	});
      //}
      this.service.tabIndex = 1;
      this.messageEvent.emit(this.inventoryWellData);
    }
  }

  // checkValidations() {
  //   let returnFlag = false;
  //   if (this.checkNecronym(this.inventoryWellData.generalTab.fluwidId) != '') {
  //     returnFlag = true;
  //   }
  //   if (
  //     this.checkSiteURL(this.inventoryWellData.generalTab.usgsSiteNbr) != ''
  //   ) {
  //     returnFlag = true;
  //   }
  //   return returnFlag;
  // }
  fetchWellUsage(bhTypeKey) {
    if (bhTypeKey && bhTypeKey != '') {
      this.WellUseConfig.optionalParameterFlag = false;
      this.WellUseConfig = Object.assign({}, this.WellUseConfig, {
        optionalParameter: {
          bhTypeKey: bhTypeKey,
        },
      });
    }
  }
}
