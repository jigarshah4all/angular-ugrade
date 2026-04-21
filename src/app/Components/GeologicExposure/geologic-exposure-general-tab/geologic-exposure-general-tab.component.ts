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
import { ActivatedRoute, Router } from '@angular/router';
import { GeologicExposureService } from '@components/GeologicExposure/geologic-exposure.service';
import { GeologicExposureInformationModel } from '@components/GeologicExposure/Model/geologic-exposure-information.model';
import { GeologicExposureGeneralTabModel } from '@components/GeologicExposure/geologic-exposure-general-tab/geologic-exposure-general-tab-model';
import { PublicationsListModalComponent } from '../../Common/publications-list-modal/publications-list-modal.component';

@Component({
    selector: 'app-geologic-exposure-general-tab',
    templateUrl: './geologic-exposure-general-tab.component.html',
    standalone: false
})
export class GeologicExposureGeneralTabComponent implements OnInit {
  @Input() geologicExposureData: GeologicExposureInformationModel;
  @Output() messageEvent = new EventEmitter();

  geologicExposureId: number;
  GeologicExposureGeneralTabInfo: any;
  public selectedPublication = '';
  public appConstant = new Constants();
  public formSubmitStatus = false;

  public getProjectDetail: any;

  @ViewChild(PublicationsListModalComponent, { static: false })
  public publicationsModal: PublicationsListModalComponent;

  constructor(
    public activatedRoute: ActivatedRoute,
    public router: Router,
    public service: GeologicExposureService,
    public location: Location
  ) {}

  ngOnInit() {
    this.activatedRoute.params.subscribe((params) => {
      if (params.id) {
        this.geologicExposureId = params.id;
      }
    });
    this.getGsummaryInfo();
  }

  parseInt(param) {
    return parseInt(param);
  }

  getGsummaryInfo() {
    if (!this.geologicExposureId) {
      return;
    }
    const data = this.getfilerforData();
    // data.geologicExposureId = data.geologicExposureId.substring(3);
    this.service.getGeologicExposureSummary(data).then((response) => {
      if (response) {
        this.GeologicExposureGeneralTabInfo = response;
        this.service
          .getPublications(this.geologicExposureId)
          .then((pubData) => {
            this.service.geologicExposureData.generalTab.publicationArray =
              pubData['contents'];
            this.service.geologicExposureData.generalTab.publicationType =
              `${
                this.service.geologicExposureData.generalTab.publicationArray
                  .length
              } records: ` +
              this.service.geologicExposureData.generalTab.publicationArray
                .map(
                  (publication) =>
                    `${publication.internalPublicationKey} - ${
                      publication.titleText
                    }`
                )
                .join(', ');

            this.publicationsModal.selectedPublicationIds = this.service.geologicExposureData.generalTab.publicationArray.map(
              (publication) => publication.internalPublicationKey
            );

            this.publicationsModal.selectedPublicationObjects = this.service.geologicExposureData.generalTab.publicationArray.map(
              (publication) => ({
                title: publication.titleText,
                publication: publication.internalPublicationKey,
              })
            );
          });
      }
    });
  }

  onPublicationsModalOpen() {
    this.publicationsModal.selectedPublicationIds = this.service.geologicExposureData.generalTab.publicationArray.map(
      (publication) => publication.internalPublicationKey
    );

    this.publicationsModal.selectedPublicationObjects = this.service.geologicExposureData.generalTab.publicationArray.map(
      (publication) => ({
        title: publication.titleText,
        publication: publication.internalPublicationKey,
      })
    );
  }

  getfilerforData() {
    const data = {
      geologicExposureId: Util.getBlankIfIsNull(this.geologicExposureId),
    };
    return data;
  }

  getPublicationDetail(publicationData) {
    // this.service.inventoryWellData.generalTab.publicationType =
    //   publicationData.publication;
    // const publications = publicationData.map((entry) => entry.publication);

    this.service.geologicExposureData.generalTab.publicationArray = publicationData;

    // this.service.inventoryWellData.generalTab.publicationType.push(
    //   publicationData.publication
    // );
    // this.service.inventoryWellData.generalTab.bhPublicationAssocKey =
    //   publicationData.publication;
    this.service.geologicExposureData.generalTab.bhPublicationAssocKey = publicationData;
    // this.service.inventoryWellData.generalTab.bhPublicationAssocKey.push(
    //   publicationData.publication
    // );
    // this.service.inventoryWellData.generalTab.internalPublicationKey =
    //   publicationData.publication;
    this.service.geologicExposureData.generalTab.internalPublicationKey = publicationData;
    // this.service.inventoryWellData.generalTab.internalPublicationKey.push(
    //   publicationData.publication
    // );

    this.service.geologicExposureData.generalTab.publicationType =
      `${
        this.service.geologicExposureData.generalTab.publicationArray.length
      } records: ` +
      this.service.geologicExposureData.generalTab.publicationArray
        .map(
          (publication) =>
            `${publication.internalPublicationKey} - ${publication.titleText}`
        )
        .join(', ');
  }

  resetData() {
    this.formSubmitStatus = false;
    this.geologicExposureData.generalTab = new GeologicExposureGeneralTabModel();
  }

  updateGeneralTab() {
    this.formSubmitStatus = true;
    this.service.tabIndex = 1;
    this.messageEvent.emit();
  }
}
