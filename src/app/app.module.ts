import { BrowserModule } from '@angular/platform-browser';
import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { ModalModule } from 'ngx-bootstrap/modal';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';
// import { DualListBoxModule } from 'ng2-dual-list-box';
import { MyDatePickerModule } from 'mydatepicker';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { KeyPipes } from '@app/Modules/key-pipes';
import { AppComponent } from '@app/app.component';
import { MenuComponent } from './Components/Master/menu/menu.component';
import { MasterComponent } from '@components/Master/master/master.component';
import { HomeComponent } from '@components/home/home/home.component';
import { DropdownComponent } from '@components/Common/dropdown/dropdown.component';
import { DropdownEnabledComponent } from '@components/Common/dropdown-enabled/dropdown-enabled.component';
import { InventoryWellsComponent } from '@components/home/inventory-wells/inventory-wells.component';
import { AdditionalWellsComponent } from '@components/home/additional-wells/additional-wells.component';
import { MseriesSampleComponent } from '@components/home/mseries-sample/mseries-sample.component';
import { ExposureComponent } from '@components/home/exposure/exposure.component';
import { FiltersComponent } from '@components/home/filters/filters.component';
import { BoreholeSummaryComponent } from '@components/BoreholeInformation/borehole-summary/borehole-summary.component';
import { BoreholeInformationComponent } from '@components/BoreholeInformation/borehole-information/borehole-information.component';
import { GeneralTabComponent } from '@components/BoreholeInformation/general-tab/general-tab.component';
import { LocationTabComponent } from '@components/BoreholeInformation/location-tab/location-tab.component';
import { VerificationTabComponent } from '@components/BoreholeInformation/verification-tab/verification-tab.component';
import { DrillingTabComponent } from '@components/BoreholeInformation/drilling-tab/drilling-tab.component';
import { LogsTabComponent } from '@components/BoreholeInformation/logs-tab/logs-tab.component';
import { SamplesTabComponent } from '@components/BoreholeInformation/samples-tab/samples-tab.component';
import { ConflictsTabComponent } from '@components/BoreholeInformation/conflicts-tab/conflicts-tab.component';
import { ArchiveTabComponent } from '@components/BoreholeInformation/archive-tab/archive-tab.component';
import { BoreholeDescriptionEntryInformationComponent } from '@components/BoreholeDescription/borehole-description-entry-information/borehole-description-entry-information.component';
import { BoreholeDescriptionDetailsModalComponent } from '@components/BoreholeDescription/borehole-description-details-modal/borehole-description-details-modal.component';
import { DualListBoxComponent } from '@components/Common/dual-list-box/dual-list-box.component';
import { DescriptionDetailsTabComponent } from '@components/Common/description-details-tab/description-details-tab.component';
import { FormationPickDetailsModalComponent } from '@components/BoreholeDescription/formation-pick-details-modal/formation-pick-details-modal.component';
import { VerifyBoreholeDesignationModalComponent } from '@components/BoreholeAccession/verify-borehole-designation-modal/verify-borehole-designation-modal.component';
import { BoreholeSampleProcessingHomeComponent } from '@components/BoreholeAccession/borehole-sample-processing-home/borehole-sample-processing-home.component';
import { DesignatedInventoryWellComponent } from '@components/BoreholeAccession/borehole-sample-processing-home/Designated-Inventory-Well-Tab/designated-inventory-well-tab.component';
import { DesignatedMseriesSampleProcessingComponent } from '@components/MSeriesSampleInformation/mseries-designated-sample-processing/mseries-designated-sample-processing.component';
import { HeaderComponent } from '@components/Master/header/header.component';
import { FooterComponent } from '@components/Master/footer/footer.component';
import { ConflictsDetailsModalComponent } from './Components/BoreholeInformation/conflictsModals/conflicts-details-modal/conflicts-details-modal.component';
import { PublicationsListModalComponent } from '@components/Common/publications-list-modal/publications-list-modal.component';
import { ProjectsListModalComponent } from '@components/Common/projects-list-modal/projects-list-modal.component';
import { BoresampleListModalComponent } from '@components/Common/borehole-sample-modal/borehole-sample-modal.component';
import { GeologistListModalComponent } from '@components/Common/geologist-list-modal/geologist-list-modal.component';
import { IndexFossilListModalComponent } from '@components/Common/index-fossil-list-modal/index-fossil-list-modal.component';
import { FormationListModalComponent } from '@components/Common/formation-list-modal/formation-list-modal.component';
import { DrillingCompanyDetailsModalComponent } from '@components/Common/drilling-company-details-modal/drilling-company-details-modal.component';
import { DrillingCompanyDetailsModalComponent2 } from '@components/Common/drilling-company-details-modal-2/drilling-company-details-modal-2.component';

import { BoreholeSampleProcessingSummaryComponent } from '@components/BoreholeAccession/borehole-sample-processing-summary/borehole-sample-processing-summary.component';
import { ColorIndexChartModalComponent } from '@components/Common/color-index-chart-modal/color-index-chart-modal.component';
import { VerificationDetailModalComponent } from '@components/BoreholeInformation/VerificationModals/verification-detail-modal/verification-detail-modal.component';
import { DrillingActivityDetailModalComponent } from '@components/BoreholeInformation/drilling-activity-detail-modal/drilling-activity-detail-modal.component';
//import { GeophysicalDocumentModalComponent } from '@components/BoreholeInformation/geophysical-document-modal/geophysical-document-modal.component';
import { SamplingDetailModalComponent } from '@components/BoreholeInformation/sampling-detail-modal/sampling-detail-modal.component';
import { SampleAnalysisModalComponent } from '@components/BoreholeInformation/sample-analysis-modal/sample-analysis-modal.component';
import { ArchiveDetailModalComponent } from '@components/BoreholeInformation/archive-detail-modal/archive-detail-modal.component';
import { HomeService } from '@components/home/home.service';
import { ApiFetchService } from '@app/Modules/api-fetch.service';
import { CommonService } from '@components/Common/common.service';
import { ReportsComponent } from '@components/reports/reports.component';
import { ViewInventoryComponent } from '@components/view-inventory/view-inventory.component';
import { GeologicExposureSummaryComponent } from '@components/GeologicExposure/geologic-exposure-summary/geologic-exposure-summary.component';
import { BoreholeInformationService } from '@components/BoreholeInformation/borehole-information.service';
import { AuthService } from '@components/auth/auth.service';
import { Util } from '@util/app.util';
import { Auth } from '@components/auth/auth';
import { DeleteConfirmModalComponent } from '@components/Common/delete-confirm-modal/delete-confirm-modal.component';
//import { Ng2CacheModule } from 'ng2-cache';
//import { CacheService } from 'ng2-cache';
import { CacheService } from '@services/cache.service';
import { Globals } from '@util/globals';
import { HyperlinkDocModalComponent } from './Components/Common/hyperlink-doc-modal/hyperlink-doc-modal.component';
import { ConflictResolvingPromptModalComponent } from './Components/BoreholeInformation/conflictsModals/conflict-resolving-prompt-modal/conflict-resolving-prompt-modal.component';
import { GplNumberModalComponent } from './Components/BoreholeInformation/GeophysicalLogModals/gpl-number-modal/gpl-number-modal.component';
import { ReassignmentModalComponent } from './Components/BoreholeInformation/GeophysicalLogModals/reassignment-modal/reassignment-modal.component';
import { NewGplNumberModalComponent } from './Components/BoreholeInformation/GeophysicalLogModals/new-gpl-number-modal/new-gpl-number-modal.component';
import { ExplanationModalComponent } from './Components/BoreholeInformation/explanation-modal/explanation-modal.component';
import { HyperlinkDocumentComponent } from './Components/Common/hyperlink-document/hyperlink-document.component';
import { OkConfirmModalComponent } from './Components/Common/ok-confirm-modal/ok-confirm-modal.component';
import { LocationMovedConfirmationComponent } from './Components/BoreholeInformation/VerificationModals/location-moved-confirmation/location-moved-confirmation.component';
import { NewLocationEnteredConfirmationComponent } from './Components/BoreholeInformation/VerificationModals/new-location-entered-confirmation/new-location-entered-confirmation.component';
import { boreholeAccessonService } from '@components/BoreholeAccession/borehole-accession.service';
import { boreHoleSampleProcessingSummaryModal } from '@components/BoreholeAccession/borehole-sample-processing-summary-modal/borehole-sample-processing-summary-modal.component';
//import { DatePipe, CommonModule } from '@angular/common';
import { DatePipe } from '@angular/common';
import { BoreholeDocumentProcessingModalComponent } from '@components/BoreholeAccession/Borehole-document-Processing-modal/Borehole-document-processing-modal.component';
import { BoreholedocumentProcessingSummaryComponent } from './Components/BoreholeAccession/borehole-document-processing-summary/borehole-document-processing-summary.component';
import { BoreholeDocumentProcessingLogComponent } from './Components/BoreholeAccession/borehole-document-processing-log/borehole-document-processing-log.component';
import { DesignatedAdditionalWellComponent } from './Components/BoreholeAccession/borehole-document-processing-log/Designated-Additional-Well-Tab/designated-additional-well-tab.component';
import { GeoPhysicalIndexLogComponent } from '@components/BoreholeAccession/GeoPhysical-Log-Index/GeoPhysical-Log-Index.component';
import { ConfirmationYesNoComponent } from '@components/Common/confirmation-yes-no/confirmation-yes-no.component';
import { AddCountyModalComponent } from './Components/BoreholeInformation/GeophysicalLogModals/add-county-modal/add-county-modal.component';
import { UniqueIdTransferService } from './Services/unique-id-transfer.service';
import { GeoPhysicalLogSummaryComponent } from '@components/BoreholeAccession/GeoPhysical-Log-processing-summary/GeoPhysical-Log-processing-summary.component';
// import { GeoPhysicaldocumentModalComponent } from "@components/BoreholeAccession/GeoPhysical-document-modal/GeoPhysical-document-modal.component";
import { GeoPhysicaldocumentModalComponent } from './Components/BoreholeAccession/GeoPhysical-document-modal/GeoPhysical-document-modal.component';

import { NumberOneToNineOnlyDirective } from '@components/Common/Validator/numberOneToNine.directive';
import { NumberGreterThanZeroDirective } from '@components/Common/Validator/numberGreterThanZero.directive';
import { TemporaryBoreholeInformationComponent } from '@components/BoreholeAccession/Temporary-Borehole-Information/Temporary-Borehole-Information.component';
import { MseriesSampleListComponent } from '@components/MSeriesSampleInformation/Mseries-sample-list/mseries-sample-list.component';
import { TemporaryMseriesSampleInformationComponent } from '@components/MSeriesSampleInformation/Temporary-mseries-sample-information/temporary-mseries-sample-information.component';
import { MseriesSampleInfoGeneralTabComponent } from '@components/MSeriesSampleInformation/Mseries-sample-info-general-tab/mseries-sample-info-general-tab.component';
import { MseriesSampleInfoLocationTabComponent } from '@components/MSeriesSampleInformation/Mseries-sample-info-location-tab/mseries-sample-info-location-tab.component';
import { MseriesSampleInformationService } from '@components/MSeriesSampleInformation/mseries-sample-information.service';
import { MSeriesdescriptionModalComponent } from '@components/MSeriesSampleInformation/m-series-description-modal/m-series-description-modal.component';
import { MSeriesPickModalComponent } from '@components/MSeriesSampleInformation/m-series-pick-modal/m-series-pick-modal.component';
import { MSeriesSampleSummaryComponent } from '@components/MSeriesSampleInformation/m-series-sample-summary/m-series-summary.component';
import { TemporaryBoreholeDocumentDeliveriesTabComponent } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-document-deliveries-tab/temporary-borehole-document-deliveries-tab.component';
import { TemporaryBoreholeInformationDeliveriesTabComponent } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information-deliveries-tab/temporary-borehole-information-deliveries-tab.component';
import { TemporaryBoreholeInformationDrillingTabComponent } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information-drilling-tab/temporary-borehole-information-drilling-tab.component';
import { TemporaryBoreholeInformationGeneralTabComponent } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information-general-tab/temporary-borehole-information-general-tab.component';
import { TemporaryBoreholeInformationLocationTabComponent } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information-location-tab/temporary-borehole-information-location-tab.component';
import { TemporaryBoreholeInformationService } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information.service';
import { TemporaryBoreholeInformationDrillingActivityModalComponent } from './Components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information-drilling-activity-modal/temporary-borehole-information-drilling-activity-modal.component';

import { MSeriesSampleInformationDeliveriesTabComponent } from '@components/MSeriesSampleInformation/mseries-sample-info-deliveries-tab/mseries-sample-info-deliveries-tab.component';

import { MseriesSampleInfoVerificationTabComponent } from '@components/MSeriesSampleInformation/mseries-sample-info-verification-tab/mseries-sample-info-verification-tab.component';
import { MseriesSampleInfoVerificationModalComponent } from './Components/MSeriesSampleInformation/mseries-sample-info-verification-modal/mseries-sample-info-verification-modal.component';
import { MseriesSampleInfoVerificationNewModalComponent } from './Components/MSeriesSampleInformation/mseries-sample-info-verification-new-modal/mseries-sample-info-verification-new-modal.component';
import { MseriesSampleInfoAnalysisTabComponent } from '@components/MSeriesSampleInformation/mseries-sample-info-analysis-tab/mseries-sample-info-analysis-tab.component';
import { MseriesSampleProcessingComponent } from './Components/MSeriesSampleInformation/mseries-sample-processing/mseries-sample-processing.component';
import { GeologicExposureListComponent } from '@components/GeologicExposure/geologic-exposure-list/geologic-exposure-list.component';
import { GeologicExposureService } from '@components/GeologicExposure/geologic-exposure.service';
import { GeologicExposureInformationComponent } from '@components/GeologicExposure/geologic-exposure-information/geologic-exposure-information.component';
import { GeologicExposureGeneralTabComponent } from '@components/GeologicExposure/geologic-exposure-general-tab/geologic-exposure-general-tab.component';
import { GeologicExposureLocationTabComponent } from '@components/GeologicExposure/geologic-exposure-location-tab/geologic-exposure-location-tab.component';
import { GeologicExposureVerificationTabComponent } from './Components/GeologicExposure/geologic-exposure-verification-tab/geologic-exposure-verification-tab.component';
import { GeVerificationDetailModalComponent } from './Components/GeologicExposure/VerificationModals/ge-verification-detail-modal/ge-verification-detail-modal.component';
import { VerificationNewModalComponent } from './Components/GeologicExposure/VerificationModals/verification-new-modal/verification-new-modal.component';
import { MSeriesSampleProcessingSummaryComponent } from './Components/MSeriesSampleInformation/mseries-sample-processing-summary/mseries-sample-processing-summary.component';
import { MseriesSampleProcessingSummaryModal } from './Components/MSeriesSampleInformation/mseries-sample-processing-summary-modal/mseries-sample-processing-summary-modal.component';
import { ProjectDetailModalComponent } from './Components/OtherMenuItems/project-information/project-detail-modal/project-detail-modal.component';
import { PublicationDetailModalComponent } from '@components/OtherMenuItems/publication-information/publication-detail-modal/publication-detail-modal.component';
import { ImportFileComponent } from '@components/ImportFile/import-file.component';
import { ImportFileService } from '@components/ImportFile/import-file.service';
import { VerifyMseriesDesignationModalComponent } from './Components/MSeriesSampleInformation/verify-mseries-designation-modal/verify-mseries-designation-modal.component';
import { DisableControlDirective } from '@components/Common/disablecontrol.directive';
// import { RoleGuardService as RoleGuard } from '@components/auth/role-guard.service';
// import { UserRoleEnum } from '@constant/userRoleEnum';
import { PublicationInformationComponent } from '@components/OtherMenuItems/publication-information/publication-information.component';
import { OtherMenuItemsService } from '@components/OtherMenuItems/othermenuitems.service';
import { ProjectInformationComponent } from '@components/OtherMenuItems/project-information/project-information.component';
import { ReportsService } from '@components/reports/reports.service';
import { BoreholeSummaryReportComponent } from './Components/reports/borehole-summary-report/borehole-summary-report.component';
import { MSeriesSummaryReportComponent } from './Components/reports/m-series-summary-report/m-series-summary-report.component';
import { BoreholeProcessingReportComponent } from './Components/reports/borehole-processing-report/borehole-processing-report.component';
import { BoreholeDescriptionService } from '@components/BoreholeDescription/borehole-description.service';
import { AdvanceWellQueryComponent } from './Components/reports/advance-well-query/advance-well-query.component';
import { GeophysicalDocumentModalPopUpComponent } from '@components/BoreholeInformation/GeophysicalLogModals/geophysical-document-modal/geophysical-document-modal.component';
import { TemporaryandRecentBoreholeInfoReviewComponent } from '@components/temporaryand-recent-borehole-info-review/temporaryand-recent-borehole-info-review.component';
import { NonDesignatedAdditionalWellTabComponent } from '@components/temporaryand-recent-borehole-info-review/Non-Designated-Additional-Well-Tab/non-designated-additional-well-tab.component';
import { NonDesignatedInventoryWellTabComponent } from '@components/temporaryand-recent-borehole-info-review/Non-Designated-Inventory-Well-Tab/non-designated-inventory-well-tab.component';
import { TempRecentBoreholeInfoReviewService } from '@components/temporaryand-recent-borehole-info-review/temp-recent-borehole-info-review.service';
import { NonDesignatedMSeriesTabComponent } from '@components/temporaryand-recent-borehole-info-review/Non-Designated M-series-Tab/non-designated-m-series-tab.component';
import { AppGPLmodalComponent } from '@components/BoreholeAccession/GeoPhysical-Log-Index/addGPL/add-GPL-modal.component';
import { screenviewService } from '@components/reports/ScreenView/screenview.services';
import { InventoryVerificationComponent } from '@components/reports/ScreenView/InventoryVerification/inventory-verification.component';
import { CountyGeophysicalLogComponent } from '@components/reports/ScreenView/CountyGeophysicalLog/county-geophysical-log.component';
import { CountyBoreholeReportComponent } from '@components/reports/ScreenView/CountyBorehole/county-borehole-report.component';
import { LocationVerificationSummaryComponent } from '@components/reports/ScreenView/LocationVerificationSummary/location-verification-summary.component';
import { RecentInventoryWellComponent } from '@components/temporaryand-recent-borehole-info-review/recent-inventory-well/recent-inventory-well.component';
import { RecentAdditionalWellTabComponent } from '@components/temporaryand-recent-borehole-info-review/Recent-Additional-Well-Tab/recent-additional-well-tab.component';
import { RecentMSeriesComponent } from '@components/temporaryand-recent-borehole-info-review/recent-m-series/recent-m-series.component';
import { BoreholeConflictReportComponent } from '@components/reports/ScreenView/BoreholeConflict/borehole-conflict-report.component';
import { CodedReportComponent } from '@components/reports/ScreenView/coded-report/coded-report.component';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { NgxSpinnerModule } from 'ngx-spinner';
import { GeophysicalDocumentDownloadModalComponent } from '@components/BoreholeInformation/geophysical-document-modal/geophysical-document-download-modal.component';
import { DebounceClickDirective } from '@components/Common/debounce-click.directive';
import { dateFormatPipe } from '@components/Common/dateformat.pipe';
import { textLimiter } from '@components/Common/text-limiter.pipe';
import { AdminCodesComponent } from './Components/admin/admin-codes/admin-codes.component';
import { AdminCodesService } from './Components/admin/admin-codes/admin-codes.service';
import { AdminCodesConfig } from './Components/admin/admin-codes/admin-codes.config';
//import { MatLegacyFormFieldModule as MatFormFieldModule } from '@angular/material/legacy-form-field';
//import { MatLegacyAutocompleteModule as MatAutocompleteModule } from '@angular/material/legacy-autocomplete';
//import { MatLegacyOptionModule as MatOptionModule } from '@angular/material/legacy-core';
//import { MatLegacyInputModule as MatInputModule } from '@angular/material/legacy-input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatOptionModule } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { NumberGreterThanZeroWithDecimalDirective } from './Components/Common/Validator/number-greter-than-zero-with-decimal.directive';
import { NumbereightdecimaltwoDirective } from './Components/Common/Validator/numbereightdecimaltwo.directive';
import { NumbersevendecimaltwoDirective } from './Components/Common/Validator/numbersevendecimaltwo.directive';
import { NumbertendecimalzeroDirective } from './Components/Common/Validator/numbertendecimalzero.directive';
import { VarcharfourklimitDirective } from './Components/Common/Validator/varcharfourklimit.directive';
import { NumbertendecimaltwoDirective } from './Components/Common/Validator/numbertendecimaltwo.directive';

const routes: Routes = [
  {
    path: '',
    component: MasterComponent,
    children: [
      { path: '', component: HomeComponent },
      { path: 'Home/:type', component: HomeComponent },
      {
        path: 'BoreholeSummary/:name/:id',
        component: BoreholeSummaryComponent,
      },
      {
        path: 'BoreholeInformation/:name/:id',
        component: BoreholeInformationComponent,
      },
      {
        path: 'BoreholeDescriptionEntryInformation',
        component: BoreholeDescriptionEntryInformationComponent,
        // canActivate: [RoleGuard],
        // data: {
        //   expectedRole: UserRoleEnum.BHDescriptionInformationPageAccess
        // }
      },
      {
        path: 'BoreholeDescriptionEntryInformation/:id',
        component: BoreholeDescriptionEntryInformationComponent,
        // canActivate: [RoleGuard],
        // data: {
        //   expectedRole: UserRoleEnum.BHDescriptionInformationPageAccess
        // }
      },
      {
        path:
          'BoreholeDescriptionEntryInformation/:type/:id/:directoryKey/:boreholeNbr',
        component: BoreholeDescriptionEntryInformationComponent,
      },
      // {
      //   path:
      //     'BoreholeDescriptionEntryInformation/:type/:name/:id/:directoryKey/:boreholeNbr',
      //   component: BoreholeDescriptionEntryInformationComponent,
      // },
      {
        path: 'BoreholeSampleProcessingHomePage',
        component: BoreholeSampleProcessingHomeComponent,
        // canActivate: [RoleGuard],
        // data: {
        //   expectedRole: UserRoleEnum.BHAccessionSampleProcessingPage
        // }
      },
      {
        path: 'BoreholeSampleProcessingSummary/:stgOrVerified/:bhIndexKey',
        component: BoreholeSampleProcessingSummaryComponent,
        // canActivate: [RoleGuard],
        // data: {
        //   expectedRole: UserRoleEnum.BHAccessionSampleProcessingPage
        // }
      },
      {
        path:
          'BoreholeSampleProcessingSummary/:stgOrVerified/:bhIndexKey/:wellNumber',
        component: BoreholeSampleProcessingSummaryComponent,
        // canActivate: [RoleGuard],
        // data: {
        //   expectedRole: UserRoleEnum.BHAccessionSampleProcessingPage
        // }
      },
      {
        path: 'BoreholeSampleProcessingSummary',
        component: BoreholeSampleProcessingSummaryComponent,
        // canActivate: [RoleGuard],
        // data: {
        //   expectedRole: UserRoleEnum.BHAccessionSampleProcessingPage
        // }
      },
      {
        path: 'BoreholeDocumentProcessingLog',
        component: BoreholeDocumentProcessingLogComponent,
        // canActivate: [RoleGuard],
        // data: {
        //   expectedRole: UserRoleEnum.BHAccessionSampleProcessingPage
        // }
      },
      {
        path: 'BoreholeDocumentProcessingSummary/:wellNumber',
        component: BoreholedocumentProcessingSummaryComponent,
        // canActivate: [RoleGuard],
        // data: {
        //   expectedRole: UserRoleEnum.BHAccessionSampleProcessingPage
        // }
      },
      {
        path: 'BoreholeDocumentProcessingSummary/:wellNumber/:wellId',
        component: BoreholedocumentProcessingSummaryComponent,
        // canActivate: [RoleGuard],
        // data: {
        //   expectedRole: UserRoleEnum.BHAccessionSampleProcessingPage
        // }
      },
      {
        path: 'GeoPhysicalIndexLog',
        component: GeoPhysicalIndexLogComponent,
        // canActivate: [RoleGuard],
        // data: {
        //   expectedRole: UserRoleEnum.BHAccessionSampleProcessingPage
        // }
      },
      {
        path:
          'GeoPhysicalProcessingLogSummary/:wellNumber/:geophysicalLogIndexeKey',
        component: GeoPhysicalLogSummaryComponent,
        // canActivate: [RoleGuard],
        // data: {
        //   expectedRole: UserRoleEnum.BHAccessionSampleProcessingPage
        // }
      },
      {
        path:
          'GeoPhysicalProcessingLogSummary/:wellNumber/:geophysicalLogIndexeKey/:gplNumber',
        component: GeoPhysicalLogSummaryComponent,
        // canActivate: [RoleGuard],
        // data: {
        //   expectedRole: UserRoleEnum.BHAccessionSampleProcessingPage
        // }
      },
      {
        path:
          'GeoPhysicalProcessingLogSummary/:wellNumber/:wellId/:geophysicalLogIndexeKey/:gplNumber',
        component: GeoPhysicalLogSummaryComponent,
        // canActivate: [RoleGuard],
        // data: {
        //   expectedRole: UserRoleEnum.BHAccessionSampleProcessingPage
        // }
      },
      {
        path: 'TemporaryBoreholeInforamation/:name/:id',
        component: TemporaryBoreholeInformationComponent,
        // canActivate: [RoleGuard],
        // data: {
        //   expectedRole: UserRoleEnum.BHAccessionSampleProcessingPage
        // }
      },
      {
        path: 'TemporaryBoreholeInforamation/:name',
        component: TemporaryBoreholeInformationComponent,
        // canActivate: [RoleGuard],
        // data: {
        //   expectedRole: UserRoleEnum.BHAccessionSampleProcessingPage
        // }
      },
      { path: 'ReportsSummary/:id', component: ReportsComponent },
      {
        path: 'BoreholeSampleProcessingHomePage',
        component: BoreholeSampleProcessingHomeComponent,
      },
      {
        path: 'BoreholeSampleProcessingSummary/:wellNumber',
        component: BoreholeSampleProcessingSummaryComponent,
      },
      { path: 'ReportsSummary', component: ReportsComponent },
      { path: 'ViewInventory/:id', component: ViewInventoryComponent },
      {
        path: 'GeologicExposureSummary/:id',
        component: GeologicExposureSummaryComponent,
      },
      {
        path: 'GeoPhysicalDocumentModal',
        component: GeoPhysicaldocumentModalComponent,
      },
      { path: 'MseriesSampleList', component: MseriesSampleListComponent },
      {
        path: 'TemporaryMseriesSampleInformation/:id',
        component: TemporaryMseriesSampleInformationComponent,
      },
      {
        path: 'TemporaryMseriesSampleInformation',
        component: TemporaryMseriesSampleInformationComponent,
      },
      {
        path: 'TemporaryMseriesSampleInformation/:screenName/:id',
        component: TemporaryMseriesSampleInformationComponent,
      },
      {
        path: 'MSeriesSampleSummary/:id/:name',
        component: MSeriesSampleSummaryComponent,
      },
      {
        path: 'MseriesSampleProcessingComponent',
        component: MseriesSampleProcessingComponent,
        // canActivate: [RoleGuard],
        // data: {
        //   expectedRole: UserRoleEnum.MSeriesSampleProcessingSummaryPage
        // }
      },
      {
        path: 'GeologicExposureList',
        component: GeologicExposureListComponent,
      },
      {
        path: 'GeologicExposureInformation/:id',
        component: GeologicExposureInformationComponent,
      },
      {
        path: 'GeologicExposureInformation',
        component: GeologicExposureInformationComponent,
      },
      {
        path: 'geologicalExposures',
        component: ExposureComponent,
      },
      {
        path: 'MSeriesSampleProcessingSummary/:id',
        component: MSeriesSampleProcessingSummaryComponent,
        // canActivate: [RoleGuard],
        // data: {
        //   expectedRole: UserRoleEnum.MSeriesSampleProcessingLog
        // }
      },
      {
        path: 'PublicationsInformation',
        component: PublicationInformationComponent,
        // canActivate: [RoleGuard],
        // data: {
        //   expectedRole: .PublicationsInformationPageaccess
        // }
      },
      {
        path: 'ProjectInformation',
        component: ProjectInformationComponent,
        // canActivate: [RoleGuard],
        // data: {
        //   expectedRole: UserRoleEnum.ProjectsInformationPageAccess
        // }
      },
      {
        path: 'ImportFiles',
        component: ImportFileComponent,
        // canActivate: [RoleGuard],
        // data: {
        //   expectedRole: UserRoleEnum.ImportFiles
        // }
      },
      { path: 'AdvanceWellQuery', component: AdvanceWellQueryComponent },
      {
        path: 'tempRecentBoreholeInfoReview',
        component: TemporaryandRecentBoreholeInfoReviewComponent,
        // data: {
        //   expectedRole: UserRoleEnum.TemporaryandRecentBoreholeInformationReview
        // }
      },
      {
        path: 'LocationVerificationSummary',
        component: LocationVerificationSummaryComponent,
      },
      {
        path: 'InventoryVerificationReport',
        component: InventoryVerificationComponent,
      },
      {
        path: 'CountyGeophysicalLog',
        component: CountyGeophysicalLogComponent,
      },
      {
        path: 'CountyBoreholeReport',
        component: CountyBoreholeReportComponent,
      },
      {
        path: 'BoreholeConflictReport',
        component: BoreholeConflictReportComponent,
      },
      { path: 'CodedReport/:bhDirectoryKey', component: CodedReportComponent },
      {
        path: 'codeMaintenance',
        component: AdminCodesComponent,
      },
    ],
  },
  {
    path: 'auth',
    component: Auth,
  },
];

@NgModule({ declarations: [
        AppComponent,
        MenuComponent,
        MasterComponent,
        HomeComponent,
        DropdownComponent,
        DropdownEnabledComponent,
        InventoryWellsComponent,
        AdditionalWellsComponent,
        ExposureComponent,
        FiltersComponent,
        BoreholeSummaryComponent,
        BoreholeInformationComponent,
        GeneralTabComponent,
        LocationTabComponent,
        VerificationTabComponent,
        DrillingTabComponent,
        LogsTabComponent,
        SamplesTabComponent,
        ConflictsTabComponent,
        ArchiveTabComponent,
        BoreholeDescriptionEntryInformationComponent,
        BoreholeDescriptionDetailsModalComponent,
        DualListBoxComponent,
        KeyPipes,
        DescriptionDetailsTabComponent,
        FormationPickDetailsModalComponent,
        VerifyBoreholeDesignationModalComponent,
        BoreholeSampleProcessingHomeComponent,
        DesignatedInventoryWellComponent,
        DesignatedMseriesSampleProcessingComponent,
        HeaderComponent,
        FooterComponent,
        ConflictsDetailsModalComponent,
        PublicationsListModalComponent,
        ProjectsListModalComponent,
        BoresampleListModalComponent,
        GeologistListModalComponent,
        IndexFossilListModalComponent,
        FormationListModalComponent,
        DrillingCompanyDetailsModalComponent,
        DrillingCompanyDetailsModalComponent2,
        BoreholeSampleProcessingSummaryComponent,
        ColorIndexChartModalComponent,
        VerificationDetailModalComponent,
        DrillingActivityDetailModalComponent,
        SamplingDetailModalComponent,
        SampleAnalysisModalComponent,
        ArchiveDetailModalComponent,
        ReportsComponent,
        ViewInventoryComponent,
        GeologicExposureSummaryComponent,
        DeleteConfirmModalComponent,
        Auth,
        GplNumberModalComponent,
        HyperlinkDocModalComponent,
        ConflictResolvingPromptModalComponent,
        ReassignmentModalComponent,
        NewGplNumberModalComponent,
        ExplanationModalComponent,
        HyperlinkDocumentComponent,
        OkConfirmModalComponent,
        LocationMovedConfirmationComponent,
        NewLocationEnteredConfirmationComponent,
        boreHoleSampleProcessingSummaryModal,
        GeoPhysicalIndexLogComponent,
        BoreholedocumentProcessingSummaryComponent,
        BoreholeDocumentProcessingModalComponent,
        BoreholeDocumentProcessingLogComponent,
        DesignatedAdditionalWellComponent,
        NumberOneToNineOnlyDirective,
        NumberGreterThanZeroDirective,
        GeoPhysicalLogSummaryComponent,
        GeoPhysicaldocumentModalComponent,
        TemporaryBoreholeInformationComponent,
        MseriesSampleListComponent,
        TemporaryMseriesSampleInformationComponent,
        MSeriesSampleInformationDeliveriesTabComponent,
        MseriesSampleInfoGeneralTabComponent,
        MseriesSampleInfoLocationTabComponent,
        MSeriesdescriptionModalComponent,
        MseriesSampleComponent,
        MSeriesPickModalComponent,
        MSeriesSampleSummaryComponent,
        TemporaryBoreholeDocumentDeliveriesTabComponent,
        TemporaryBoreholeInformationDrillingTabComponent,
        TemporaryBoreholeInformationGeneralTabComponent,
        TemporaryBoreholeInformationLocationTabComponent,
        TemporaryBoreholeInformationDrillingActivityModalComponent,
        TemporaryBoreholeInformationDeliveriesTabComponent,
        MseriesSampleInfoVerificationTabComponent,
        MseriesSampleInfoVerificationModalComponent,
        MseriesSampleInfoVerificationNewModalComponent,
        MseriesSampleInfoAnalysisTabComponent,
        MseriesSampleProcessingComponent,
        GeologicExposureListComponent,
        GeologicExposureInformationComponent,
        GeologicExposureGeneralTabComponent,
        GeologicExposureLocationTabComponent,
        GeologicExposureVerificationTabComponent,
        GeVerificationDetailModalComponent,
        VerificationNewModalComponent,
        MSeriesSampleProcessingSummaryComponent,
        MseriesSampleProcessingSummaryModal,
        VerifyMseriesDesignationModalComponent,
        DisableControlDirective,
        ProjectInformationComponent,
        ProjectDetailModalComponent,
        PublicationInformationComponent,
        PublicationDetailModalComponent,
        ImportFileComponent,
        BoreholeSummaryReportComponent,
        MSeriesSummaryReportComponent,
        BoreholeProcessingReportComponent,
        AdvanceWellQueryComponent,
        TemporaryandRecentBoreholeInfoReviewComponent,
        NonDesignatedAdditionalWellTabComponent,
        NonDesignatedInventoryWellTabComponent,
        GeophysicalDocumentModalPopUpComponent,
        NonDesignatedMSeriesTabComponent,
        ConfirmationYesNoComponent,
        AppGPLmodalComponent,
        LocationVerificationSummaryComponent,
        InventoryVerificationComponent,
        CountyGeophysicalLogComponent,
        CountyBoreholeReportComponent,
        RecentInventoryWellComponent,
        RecentAdditionalWellTabComponent,
        RecentMSeriesComponent,
        BoreholeConflictReportComponent,
        CodedReportComponent,
        GeophysicalDocumentDownloadModalComponent,
        DebounceClickDirective,
        dateFormatPipe,
        textLimiter,
        AddCountyModalComponent,
        AdminCodesComponent,
        NumberGreterThanZeroWithDecimalDirective,
        NumbereightdecimaltwoDirective,
        NumbersevendecimaltwoDirective,
        NumbertendecimalzeroDirective,
        VarcharfourklimitDirective,
        NumbertendecimaltwoDirective,
    ],
    bootstrap: [AppComponent],
    schemas: [NO_ERRORS_SCHEMA], imports: [
        // //CommonModule,
        ModalModule.forRoot(),
        BsDropdownModule.forRoot(),
        TooltipModule.forRoot(),
        RouterModule.forRoot(routes, {}),
        BsDatepickerModule.forRoot(),
        PaginationModule.forRoot(),
        FormsModule,
        ToastrModule.forRoot({ timeOut: 2000, preventDuplicates: true }),
        BrowserAnimationsModule,
        ReactiveFormsModule,
        BrowserModule,
        //Ng2CacheModule,
        // // DualListBoxModule.forRoot()
        //MyDatePickerModule,
        //AlertModule.forRoot(),
        NgxSpinnerModule,
        NgMultiSelectDropDownModule.forRoot(),
        MatFormFieldModule,
        MatAutocompleteModule,
        MatOptionModule,
        MatInputModule], providers: [
        HomeService,
        ApiFetchService,
        CommonService,
        boreholeAccessonService,
        BoreholeInformationService,
        MseriesSampleInformationService,
        TemporaryBoreholeInformationService,
        AuthService,
        Util,
        Globals,
        DatePipe,
        GeologicExposureService,
        UniqueIdTransferService,
        ReportsService,
        // RoleGuard,
        OtherMenuItemsService,
        ImportFileService,
        BoreholeDescriptionService,
        TempRecentBoreholeInfoReviewService,
        screenviewService,
        AdminCodesService,
        AdminCodesConfig,
        CacheService,
        provideHttpClient(withInterceptorsFromDi()),
    ] })
export class AppModule {}
