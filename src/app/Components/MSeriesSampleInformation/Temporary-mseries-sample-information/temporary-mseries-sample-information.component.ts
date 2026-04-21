import { Component, OnInit, AfterViewInit } from '@angular/core';
import { Constants } from '@constant/app.constants';
import { Location } from '@angular/common';
import { Router, ActivatedRoute, ActivationStart } from '@angular/router';
import { MseriesSampleInformationService } from '@components/MSeriesSampleInformation/mseries-sample-information.service';
import { MseriesSampleInformationModel } from '@components/MSeriesSampleInformation/Model/mseries-sample-information-model';
import { MseriesSampleInfoGeneralTabModel } from '@components/MSeriesSampleInformation/Mseries-sample-info-general-tab/mseries-sample-info-general-tab-model';
import { MseriesSampleInfoLocationTabModel } from '@components/MSeriesSampleInformation/Mseries-sample-info-location-tab/mseries-sample-info-location-tab-model';
import { MseriesSampleInfoAnalysisTabModel } from '@components/MSeriesSampleInformation/mseries-sample-info-analysis-tab/mseries-sample-info-analysis-tab-model';
import { Util } from '@util/app.util';
import { UserRoleEnum } from '@constant/userRoleEnum';
import { ToastrService } from 'ngx-toastr';

@Component({
    selector: 'app-temporary-mseries-sample-information',
    templateUrl: './temporary-mseries-sample-information.component.html',
    styles: [],
    standalone: false
})
export class TemporaryMseriesSampleInformationComponent
  implements OnInit, AfterViewInit {
  public appConstant = new Constants();
  public screenName = 'stgIndex';
  public inventoryWellData = {} as MseriesSampleInformationModel;
  onlyNumbersAllow: RegExp = new RegExp(/^\d*[1-9]\d*$/);
  onlyDegreeMinute: RegExp = new RegExp(/^[+-]?[0-9]{0,2}?$/);
  onlySecondAllow: RegExp = new RegExp(/^[+-]?[0-9]{0,2}(\.[0-9]{0,6})?$/);
  onlyDegreeLongAllow: RegExp = new RegExp(/^[+-]?[0-9]{0,3}?$/);
  onlyFiveNumberAllow: RegExp = new RegExp(/^[+-]?[0-9]{0,5}?$/);
  onlySevenNumberAllow: RegExp = new RegExp(/^[+-]?[0-9]{0,5}(\.[0-9]{0,2})?$/);
  onlyFourDigitAllow: RegExp = new RegExp(/^\d{4}$/);
  public verifiedMsIndexKey = '0';
  public indexKey;
  public wellInfo: any;
  public DatePickerOptions = new Constants().GobalDatePickerConfig;
  deliveriesTabError: any[];
  generalTabError: any[];
  locationTabError: any[];
  analysisTabEror: any[];
  UserRoleEnum = UserRoleEnum;
  stgMsIndexKey: string;
  isExposureIdExist: boolean = true;
  modifyTs = '';
  modifyUserName = '';
  public showDeliveriesTab = true;
  public wellData;
  public isError: boolean = false;
  public loadInViewOrEdit: boolean;
  constructor(
    public location: Location,
    public activatedRoute: ActivatedRoute,
    public service: MseriesSampleInformationService,
    public router: Router,
    public toastrService: ToastrService
  ) {}

  ngOnInit() {
    this.service.inventoryWellData = new MseriesSampleInformationModel();
    this.activatedRoute.params.subscribe((param) => {
      //if (param.screenName) {
      //  if (param.screenName == "stgIndex") {
      //    if (param.id) {
      //      this.stgMsIndexKey = param.id;
      //    } else {
      //      this.stgMsIndexKey = "0";
      //    }
      //  } else {
      //    if (param.id) {
      //      this.indexKey = param.id;
      //    }
      //  }
      //} else {
      //  param.screenName == "vhIndex";
      //}

      if (param.screenName) {
        if (param.screenName == 'vhIndex') {
          this.showDeliveriesTab = false;
          if (param.id) {
            this.stgMsIndexKey = param.id;
            this.indexKey = param.id;
          } else {
            this.stgMsIndexKey = '0';
            this.indexKey = '0';
          }
          this.screenName = 'vhIndex';
          this.fetchInventoryWellDetail();
        } else {
          this.showDeliveriesTab = true;
          if (param.id) {
            this.indexKey = param.id;
            this.verifiedMsIndexKey = param.id;
            this.screenName == 'stgIndex';
            this.fetchInventoryWellDetail();
          }
        }
      } else {
        this.screenName == 'stgIndex';
      }
    });
    this.wellInfo = {
      key: this.indexKey,
    };
    if (this.wellInfo.key) {
      this.service.getFossilAssocsStg(this.wellInfo.key).then((res) => {
        this.service.inventoryWellData.analysisTab.indexFossilKey = res[
          'contents'
        ].map((item) => item.indexFossilKey);
      });
    }
    //this.inventoryWellData.generalTab = {} as MseriesSampleInfoGeneralTabModel;
    //this.inventoryWellData.analysisTab = {} as MseriesSampleInfoAnalysisTabModel;
    //this.inventoryWellData.locationTab = {} as MseriesSampleInfoLocationTabModel;
    this.loadInViewOrEdit =
      localStorage.getItem('loadInViewOrEditMS') == 'true';
  }

  ngAfterViewInit() {
    //this.fetchInventoryWellDetail();
  }

  async assignNumber($event) {
    this.service.inventoryWellData.locationTab.validateLocation = true;
    await this.receiveMessage($event, false);
    if (!this.isError) {
      this.service
        .assignMseriesNumber(
          this.verifiedMsIndexKey,
          localStorage.getItem('userName')
        )
        .then((res) => {
          this.service.inventoryWellData.mSeriesNbr = res.Value;
          if (res.Status == 'Success') {
            this.toastrService.success(res.Message);
            //Rerounte
            this.router.navigate(
              [
                '/MSeriesSampleProcessingSummary',
                this.service.inventoryWellData.mSeriesNbr,
              ],
              { replaceUrl: true }
            );
          } else {
            this.toastrService.error(res.Message);
          }
        });
    }
  }

  fetchInventoryWellDetail() {
    this.service
      .getMsGeneralDetail(this.indexKey, this.screenName)
      .then((response) => {
        if (response) {
          this.modifyTs = response['modifyTs'];
          this.modifyUserName = response['modifyUserName'];
          this.wellInfo = {
            key: this.indexKey,
          };
          this.service.inventoryWellData = new MseriesSampleInformationModel(
            response
          );
          this.wellData = new MseriesSampleInformationModel(response);
        }
      });
  }

  //getfilerData() {
  //  const data =
  //    {
  //      verifiedMsIndexe:
  //        {
  //          verifiedMsIndexKey: this.verifiedMsIndexKey,
  //          modifyUserName: this.service.inventoryWellData.modifyUserName,
  //          subsampleId: this.service.inventoryWellData.generalTab.subsampleId,
  //          sampleId: this.service.inventoryWellData.generalTab.sampleId,
  //          fgsProgramAreaCode: { "fgsProgramAreaKey": this.service.inventoryWellData.generalTab.fgsProgramAreaKey },
  //          specimenTypeCode: { "specimenTypeKey": this.service.inventoryWellData.generalTab.specimenTypeKey },
  //          sampleCollectedDate: this.service.inventoryWellData.generalTab.sampleCollectedDate,
  //          sampleCollectedByName: this.service.inventoryWellData.generalTab.sampleCollectedByName,
  //          landOwnerName: this.service.inventoryWellData.generalTab.landOwnerName,
  //          waterMgmtDistrictCode: { "waterMgmtDistrictKey": this.service.inventoryWellData.generalTab.waterMgmtDistrictKey },
  //          geologicExposIndexe: { "geologicExposIndexKey": "2", "exposureNbr": "10" },  // Need to verify
  //          miscCodeUnknownOriginText: this.service.inventoryWellData.generalTab.MiscCode,
  //          alternateIdName: this.service.inventoryWellData.generalTab.alternateIdName,
  //          mSeriesCardMissingInd: this.service.inventoryWellData.generalTab.mSeriesCardMissingInd,
  //          commentText: this.service.inventoryWellData.generalTab.commentText,
  //          apiCountyCode: { "apiCountyKey": this.service.inventoryWellData.locationTab.apiCountyKey },
  //          quadrangleMapCode: { "quadrangleMapKey": this.service.inventoryWellData.quadrangleMapKey },
  //          latitudeDegreesNbr: this.service.inventoryWellData.locationTab.latitudeDegreesNbr,
  //          latitudeDirectionText: this.service.inventoryWellData.locationTab.latitudeDirectionText,
  //          latitudeMinutesNbr: this.service.inventoryWellData.locationTab.latitudeMinutesNbr,
  //          latitudeSecondsNbr: this.service.inventoryWellData.locationTab.latitudeSecondsNbr,
  //          longitudeDegreesNbr: this.service.inventoryWellData.locationTab.longitudeDegreesNbr,
  //          longitudeDirectionText: this.service.inventoryWellData.locationTab.longitudeDirectionText,
  //          longitudeMinutesNbr: this.service.inventoryWellData.locationTab.longitudeMinutesNbr,
  //          longitudeSecondsNbr: this.service.inventoryWellData.locationTab.longitudeSecondsNbr,
  //          fgsDatumCodeHoriz: { "fgsDatumKey": this.service.inventoryWellData.locationTab.fgsDatumCodeKeyHoriz },
  //          offshoreInd: this.service.inventoryWellData.locationTab.offshoreInd,
  //          townshipNorthSouthInd: this.service.inventoryWellData.locationTab.townshipNorthSouthInd,
  //          rangeEastWestInd: this.service.inventoryWellData.locationTab.rangeEastWestInd,
  //          sectionNbr: this.service.inventoryWellData.locationTab.sectionNbr,
  //          quarterCode: "1,2,3", // Not Found
  //          documentElevationInFtNbr: this.service.inventoryWellData.locationTab.documentElevationInFtNbr,
  //          fgsDatumCodeVert: { "fgsDatumKey": this.service.inventoryWellData.locationTab.fgsDatumCodeKeyVert },
  //          locationVerifiedDate: "10/11/2018", //this.service.inventoryWellData.locationTab.locationVerifiedDate,
  //          locationVerifiedByName: this.service.inventoryWellData.locationTab.locationVerifiedByName,
  //          acqMethodCodeHoriz:
  //            {
  //              acqMethodKey: "1"     // Not Found
  //            },
  //          acqMethodCodeVert: { "acqMethodKey": "2" }, // Not Found

  //          lithologyText: this.service.inventoryWellData.analysisTab.lithologyText,
  //          formationCodeForm: { "formationKey": this.service.inventoryWellData.analysisTab.formationKey },
  //          lithologyVerifiedByName: this.service.inventoryWellData.analysisTab.lithologyVerifiedByName,
  //          lithologyVerifiedDate: this.service.inventoryWellData.analysisTab.lithologyVerifiedDate,
  //          geochemAnalysisInd: 0, //this.service.inventoryWellData.analysisTab.geochemAnalysisInd,
  //          grainSizeAnalysisInd: this.service.inventoryWellData.analysisTab.grainSizeAnalysisInd,
  //          bedTopDepthNbr: this.service.inventoryWellData.analysisTab.bedTopDepthNbr,
  //          bedBottomDepthNbr: this.service.inventoryWellData.analysisTab.bedBottomDepthNbr,
  //          bedDepthReferencePointText: this.service.inventoryWellData.analysisTab.bedDepthReferencePointText,

  //          coordinateMethodCodes: { "coordinateMethodId": "1" },
  //          createUserName: this.service.inventoryWellData.createUserName,
  //          locationCommentText: this.service.inventoryWellData.locationTab.locationCommentText,
  //          createTs: this.service.inventoryWellData.createTs
  //        },

  //      bhProjectAssoc: {
  //        bhProjectAssocKey: this.service.inventoryWellData.generalTab.bhProjectAssocKey,
  //        internalProject: { "internalProjectKey": this.service.inventoryWellData.generalTab.internalProjectKey },
  //        createTs: this.service.inventoryWellData.createTs,
  //        createUserName: this.service.inventoryWellData.createUserName
  //      },

  //      bhPublicationAssoc: {
  //        bhPublicationAssocKey: this.service.inventoryWellData.generalTab.bhPublicationAssocKey,
  //        internalPublication: { "internalPublicationKey": "1" },
  //        createUserName: this.service.inventoryWellData.createUserName,
  //        createTs: this.service.inventoryWellData.createTs
  //      },

  //      indexFossilAssoc: {
  //        indexFossilAssocKey: "352",
  //        indexFossilCode: { "indexFossilKey": "1", "rockUnitText": "rockText-1" },
  //        createUserName: this.service.inventoryWellData.createUserName,
  //        createTs: this.service.inventoryWellData.createTs
  //      }
  //    }

  //  return data;
  //}

  async receiveMessage($event, $redirecttomsummary = true) {
    this.isError = false;
    this.generalTabError = [];
    this.locationTabError = [];
    this.analysisTabEror = [];
    let isError = false;
    //Deliveriy Tab
    if (this.screenName == 'stgIndex') {
      if (this.service.deliveries.length == 0) {
        return;
      }
    }
    //General Tab
    //this.exposureExist();
    //if (!this.isExposureIdExist) {
    //  let message = "Exposure Id doesn't exist ";
    //  this.generalTabError.push(message);
    //  isError = true;
    //}
    // if (this.service.inventoryWellData.generalTab.bhProjectAssocKey == '') {
    //   let message =
    //     'Initial Purpose/Project ' + this.appConstant.requiredFieldErrorMsg;
    //   this.generalTabError.push(message);
    //   isError = true;
    // }
    if (this.service.inventoryWellData.generalTab.specimenTypeKey == '0') {
      let message = 'Specimen Type ' + this.appConstant.requiredFieldErrorMsg;
      this.generalTabError.push(message);
      isError = true;
    }

    /*if (
      this.service.inventoryWellData.generalTab.fgsProgramAreaKey == '' ||
      this.service.inventoryWellData.generalTab.fgsProgramAreaKey == '0'
    ) {
      let message = 'Program Area ' + this.appConstant.requiredFieldErrorMsg;
      this.generalTabError.push(message);
      isError = true;
    }*/
    /*if (
      (this.service.inventoryWellData.generalTab.sampleCollectedDate == '' ||
        this.service.inventoryWellData.generalTab.sampleCollectedDate ==
          null) &&
      (this.service.inventoryWellData.generalTab.sampleCollectedYearNbr == '' ||
        this.service.inventoryWellData.generalTab.sampleCollectedYearNbr ==
          null)
    ) {
      let message =
        'Either Collection Date or Collection Year ' +
        this.appConstant.requiredFieldErrorMsg;
      this.generalTabError.push(message);
      isError = true;
    }*/
    /*if (
      this.service.inventoryWellData.generalTab.sampleCollectedYearNbr != '' &&
      this.service.inventoryWellData.generalTab.sampleCollectedYearNbr !=
        null &&
      !this.onlyFourDigitAllow.test(
        this.service.inventoryWellData.generalTab.sampleCollectedYearNbr
      )
    ) {
      let message = 'Collection Year, ' + this.appConstant.validation4_0Msg;
      this.generalTabError.push(message);
      isError = true;
    }*/
    /*if (this.service.inventoryWellData.generalTab.sampleCollectedByName == '') {
      let message = 'Collection By ' + this.appConstant.requiredFieldErrorMsg;
      this.generalTabError.push(message);
      isError = true;
    }*/
    // if (this.service.inventoryWellData.generalTab.landOwnerName == '') {
    //   let message = 'Land Owner ' + this.appConstant.requiredFieldErrorMsg;
    //   this.generalTabError.push(message);
    //   isError = true;
    // }
    //End //General Tab

    //if (this.service.inventoryWellData.generalTab.wacsFacilityId != "") {
    //  if (!this.onlyNumbersAllow.test(this.service.inventoryWellData.generalTab.wacsFacilityId)) {
    //    let message = "WACS Facility ID " + this.appConstant.validation8_0Msg;
    //    this.generalTabError.push(message);
    //    isError = true;
    //  }
    //}
    //if (this.service.inventoryWellData.generalTab.monitorWellTestsite != "") {
    //  if (!this.onlyNumbersAllow.test(this.service.inventoryWellData.generalTab.monitorWellTestsite)) {
    //    let message = "WACS MW ID " + this.appConstant.validation8_0Msg;
    //    this.generalTabError.push(message);
    //    isError = true;
    //  }
    //}
    //if (this.service.inventoryWellData.generalTab.injectionWellId != "") {
    //  if (!this.onlyNumbersAllow.test(this.service.inventoryWellData.generalTab.injectionWellId)) {
    //    let message = "WACS Facility ID " + this.appConstant.validation8_0Msg;
    //    this.generalTabError.push(message);
    //    isError = true;
    //  }
    //}
    //if (this.service.inventoryWellData.generalTab.fluwidId != "") {
    //  let message = Util.NecronymRegex(this.service.inventoryWellData.generalTab.fluwidId);
    //  if (message != "") {
    //    this.generalTabError.push(message);
    //    isError = true;
    //  }
    //}
    //if (this.service.inventoryWellData.generalTab.usgsSiteNbr != "") {
    //  let message = Util.SiteURLRegex(this.service.inventoryWellData.generalTab.usgsSiteNbr);
    //  if (message != "") {
    //    message = "USGS Site " + message;
    //    this.generalTabError.push(message);
    //    isError = true;
    //  }
    //}
    ////End General Tab
    //Location Tab
    if (this.screenName == 'stgIndex') {
      if (!this.indexKey || this.indexKey > 0) {
        if (this.service.inventoryWellData.locationTab.countryKey == '') {
          let message = 'Country ' + this.appConstant.requiredFieldErrorMsg;
          this.locationTabError.push(message);
          isError = true;
        }
        if (
          (this.service.inventoryWellData.locationTab.apiStateKey == '0' ||
            this.service.inventoryWellData.locationTab.apiStateKey == '') &&
          this.service.inventoryWellData.locationTab.offshoreInd != true &&
          this.service.inventoryWellData.locationTab.countryKey == 'USA'
        ) {
          let message =
            'State/Territory ' + this.appConstant.requiredFieldErrorMsg;
          this.locationTabError.push(message);
          isError = true;
        }
        if (
          (this.service.inventoryWellData.locationTab.apiCountyKey == '0' ||
            this.service.inventoryWellData.locationTab.apiCountyKey == '') &&
          this.service.inventoryWellData.locationTab.offshoreInd != true &&
          this.service.inventoryWellData.locationTab.countryKey == 'USA' &&
          this.service.inventoryWellData.locationTab.apiStateKey == 'FL'
        ) {
          let message =
            'County / 250K Quad ' + this.appConstant.requiredFieldErrorMsg;
          this.locationTabError.push(message);
          isError = true;
        }
        isError = this.validateCoordinates(isError);
        if (this.service.inventoryWellData.locationTab.validateLocation) {
          if (
            this.service.inventoryWellData.locationTab.latitudeDegreesNbr ==
              '' ||
            this.service.inventoryWellData.locationTab.latitudeMinutesNbr ==
              '' ||
            this.service.inventoryWellData.locationTab.latitudeSecondsNbr ==
              '' ||
            this.service.inventoryWellData.locationTab.latitudeDirectionText ==
              ''
          ) {
            let message = 'Latitude ' + this.appConstant.requiredFieldErrorMsg;
            this.locationTabError.push(message);
            isError = true;
          }
          if (
            this.service.inventoryWellData.locationTab.longitudeDegreesNbr ==
              '' ||
            this.service.inventoryWellData.locationTab.longitudeMinutesNbr ==
              '' ||
            this.service.inventoryWellData.locationTab.longitudeSecondsNbr ==
              '' ||
            this.service.inventoryWellData.locationTab.longitudeDirectionText ==
              ''
          ) {
            let message = 'Longitude ' + this.appConstant.requiredFieldErrorMsg;
            this.locationTabError.push(message);
            isError = true;
          }

          if (
            this.service.inventoryWellData.locationTab.horizontalDatum == '0' ||
            this.service.inventoryWellData.locationTab.horizontalDatum == ''
          ) {
            let message =
              'Horizontal Datum ' + this.appConstant.requiredFieldErrorMsg;
            this.locationTabError.push(message);
            isError = true;
          }
        }
        if (
          this.service.inventoryWellData.locationTab.townshipNbr == '' &&
          !this.service.inventoryWellData.locationTab.offshoreInd
        ) {
          if (
            !this.onlyFiveNumberAllow.test(
              this.service.inventoryWellData.locationTab.townshipNbr
            )
          ) {
            let message = 'Township ' + this.appConstant.validation5_0Msg;
            this.locationTabError.push(message);
            isError = true;
          }
        }
        if (
          this.service.inventoryWellData.locationTab.rangeNbr != '' &&
          !this.service.inventoryWellData.locationTab.offshoreInd
        ) {
          if (
            !this.onlyFiveNumberAllow.test(
              this.service.inventoryWellData.locationTab.rangeNbr
            )
          ) {
            let message = 'Range ' + this.appConstant.validation5_0Msg;
            this.locationTabError.push(message);
            isError = true;
          }
        }
        if (
          this.service.inventoryWellData.locationTab.sectionNbr != '' &&
          !this.service.inventoryWellData.locationTab.offshoreInd
        ) {
          if (
            !this.onlyFiveNumberAllow.test(
              this.service.inventoryWellData.locationTab.sectionNbr
            )
          ) {
            let message = 'Section ' + this.appConstant.validation5_0Msg;
            this.locationTabError.push(message);
            isError = true;
          }
        }
      }
    }
    //End Location Tab

    //Analisys tab
    // if (this.service.inventoryWellData.analysisTab.lithologyText == '') {
    //   let message =
    //     'Brief Lithologic Description ' +
    //     this.appConstant.requiredFieldErrorMsg;
    //   this.analysisTabEror.push(message);
    //   isError = true;
    // }
    if (this.service.inventoryWellData.analysisTab.bedTopDepthNbr != '') {
      if (
        !this.onlyNumbersAllow.test(
          this.service.inventoryWellData.analysisTab.bedTopDepthNbr
        )
      ) {
        let message = 'Top Depth (ft) Only numbers are allowed';
        this.analysisTabEror.push(message);
        isError = true;
      }
    }
    if (this.screenName == 'vhIndex') {
      if (
        this.service.inventoryWellData.analysisTab.formationKey == '' ||
        this.service.inventoryWellData.analysisTab.formationKey == '0'
      ) {
        let message = 'Formation ' + this.appConstant.requiredFieldErrorMsg;
        this.analysisTabEror.push(message);
        isError = true;
      }
    }

    if (this.service.inventoryWellData.analysisTab.bedBottomDepthNbr != '') {
      if (
        !this.onlyNumbersAllow.test(
          this.service.inventoryWellData.analysisTab.bedBottomDepthNbr
        )
      ) {
        let message = 'Bottom Depth (ft) Only numbers are allowed';
        this.analysisTabEror.push(message);
        isError = true;
      }
    }
    if (
      this.service.inventoryWellData.analysisTab.bedBottomDepthNbr != '' &&
      this.service.inventoryWellData.analysisTab.bedTopDepthNbr != ''
    ) {
      if (
        this.onlyNumbersAllow.test(
          this.service.inventoryWellData.analysisTab.bedBottomDepthNbr
        ) &&
        this.onlyNumbersAllow.test(
          this.service.inventoryWellData.analysisTab.bedTopDepthNbr
        )
      ) {
        let topNbr = +this.service.inventoryWellData.analysisTab.bedTopDepthNbr;
        let bottomNbr = +this.service.inventoryWellData.analysisTab
          .bedBottomDepthNbr;
        if (bottomNbr <= topNbr) {
          let message = 'Top depth must be smaller number than bottom depth';
          this.analysisTabEror.push(message);
          isError = true;
        }
      }
    }
    this.isError = isError;
    //Analisys tab
    if (!isError) {
      const data = this.service.inventoryWellData.getSaveData(
        this.service.inventoryWellData,
        this.screenName
      );
      data.msAccessions = [];
      // add the deliveries

      for (var i = 0; i < this.service.deliveries.length; i++) {
        var record = this.service.deliveries[i];
        var formattedRecord = {
          commentText: record.commentText,
          importedBy: '',
          createUserName: record.createUserName
            ? record.createUserName
            : localStorage.getItem('userID'),
          designationAssignDate: '',
          preProcessingLocationText: record.roomId,
          processBeginDate: record.processBeginDate,
          processEndDate: record.processEndDate,
          processedBy: record.processedBy,
          sampleCommentText: record.sampleCommentText,
          sampleDataImportDate: '',
          sampleDiscardedInd: record.sampleDiscardedInd ? 'Y' : 'N',
          sampleSetReceiptDate: record.sampleReceivedDate,
          sourceImportFileName: '',
          stagingIdEndNbr: record.sampleIdTo,
          stagingIdStartNbr: record.sampleIdFrom,
          verifiedSetEndNbr: '',
          verifiedSetStartNbr: '',
          deliveryType: '',
        };
        data.msAccessions.push(formattedRecord);
      }
      if (
        Util.getBlankIfIsNull(data.bhProjectAssoc) &&
        Util.getBlankIfIsNull(data.bhProjectAssoc.internalProject) &&
        !data.bhProjectAssoc.internalProject['internalProjectKey']
      )
        delete data.bhProjectAssoc;
      // if (data.bhProjectAssocKey) delete data.bhProjectAssocKey;
      await this.service.saveMseriesInformation(data, this.screenName).then(
        (response) => {
          if (response) {
            this.toastrService.success(this.appConstant.DataSaveSucessMsg);
            if (this.screenName == 'stgIndex') {
              if ($redirecttomsummary) {
                this.router.navigate(['/MseriesSampleProcessingComponent']);
                localStorage.setItem(
                  'activetab',
                  'Non-Designated-Mseries-Sample-Processing-tab'
                );
                localStorage.setItem('activemenu', 'Mseries');
                localStorage.setItem('activepage', '1');
              }
            } else {
              this.location.back();
            }
            /*if (this.screenName == 'vhIndex') {
              this.router.navigate(['/MseriesSampleProcessingComponent']);
            } else {
              this.router.navigate(['/tempRecentBoreholeInfoReview']);
            }*/
          }
        },
        (error: any) => {
          this.toastrService.error(this.appConstant.DataSaveFailureMsg);
        }
      );
    }
  }

  validateCoordinates(isError) {
    //latitute
    if (this.service.inventoryWellData.locationTab.latitudeDegreesNbr != '') {
      if (
        !this.onlyDegreeMinute.test(
          this.service.inventoryWellData.locationTab.latitudeDegreesNbr
        )
      ) {
        let message =
          'In Latitude Degree Number, ' + this.appConstant.validation2_0Msg;
        this.locationTabError.push(message);
        isError = true;
      }
    }
    if (this.service.inventoryWellData.locationTab.latitudeMinutesNbr != '') {
      if (
        !this.onlySecondAllow.test(
          this.service.inventoryWellData.locationTab.latitudeMinutesNbr
        )
      ) {
        let message =
          'In Latitude Minute Number, ' + this.appConstant.validation8_6Msg;
        this.locationTabError.push(message);
        isError = true;
      }
    }
    if (this.service.inventoryWellData.locationTab.latitudeSecondsNbr != '') {
      if (
        !this.onlySecondAllow.test(
          this.service.inventoryWellData.locationTab.latitudeSecondsNbr
        )
      ) {
        let message =
          'In Latitude Seconds Number, ' + this.appConstant.validation8_6Msg;
        this.locationTabError.push(message);
        isError = true;
      }
    }
    //end latitute

    //Longitude
    if (this.service.inventoryWellData.locationTab.longitudeDegreesNbr != '') {
      if (
        !this.onlyDegreeLongAllow.test(
          this.service.inventoryWellData.locationTab.longitudeDegreesNbr
        )
      ) {
        let message =
          'In Longitude Degree Number, ' + this.appConstant.validation3_0Msg;
        this.locationTabError.push(message);
        isError = true;
      }
    }
    if (this.service.inventoryWellData.locationTab.longitudeMinutesNbr != '') {
      if (
        !this.onlySecondAllow.test(
          this.service.inventoryWellData.locationTab.longitudeMinutesNbr
        )
      ) {
        let message =
          'In Longitude Minute Number, ' + this.appConstant.validation8_6Msg;
        this.locationTabError.push(message);
        isError = true;
      }
    }
    if (this.service.inventoryWellData.locationTab.longitudeSecondsNbr != '') {
      if (
        !this.onlySecondAllow.test(
          this.service.inventoryWellData.locationTab.longitudeSecondsNbr
        )
      ) {
        let message =
          'In Longitude Seconds Number, ' + this.appConstant.validation8_6Msg;
        this.locationTabError.push(message);
        isError = true;
      }
    }
    //End Longitude

    //Max coordinates
    if (this.service.inventoryWellData.locationTab.latitudeDegreesNbr != '') {
      if (
        parseFloat(
          this.service.inventoryWellData.locationTab.latitudeDegreesNbr
        ) >= 90
      ) {
        let message = 'Latitude degrees must be less than 90';
        this.locationTabError.push(message);
        isError = true;
      }
    }
    if (this.service.inventoryWellData.locationTab.latitudeMinutesNbr != '') {
      if (
        parseFloat(
          this.service.inventoryWellData.locationTab.latitudeMinutesNbr
        ) > 59.999999
      ) {
        let message =
          'Latitude minutes must be less than or equal to 59.999999';
        this.locationTabError.push(message);
        isError = true;
      }
    }
    if (this.service.inventoryWellData.locationTab.latitudeSecondsNbr != '') {
      if (
        parseFloat(
          this.service.inventoryWellData.locationTab.latitudeSecondsNbr
        ) > 59.999999
      ) {
        let message =
          'Latitude seconds must be less than or equal to 59.999999';
        this.locationTabError.push(message);
        isError = true;
      }
    }
    //end latitute

    //Longitude
    if (this.service.inventoryWellData.locationTab.longitudeDegreesNbr != '') {
      if (
        parseFloat(
          this.service.inventoryWellData.locationTab.longitudeDegreesNbr
        ) >= 180
      ) {
        let message = 'Longitude degrees must be less than 180';
        this.locationTabError.push(message);
        isError = true;
      }
    }
    if (this.service.inventoryWellData.locationTab.longitudeMinutesNbr != '') {
      if (
        parseFloat(
          this.service.inventoryWellData.locationTab.longitudeMinutesNbr
        ) > 59.999999
      ) {
        let message =
          'Longitude minutes must be less than or equal to 59.999999';
        this.locationTabError.push(message);
        isError = true;
      }
    }
    if (this.service.inventoryWellData.locationTab.longitudeSecondsNbr != '') {
      if (
        parseFloat(
          this.service.inventoryWellData.locationTab.longitudeSecondsNbr
        ) > 59.999999
      ) {
        let message =
          'Longitude seconds must be less than or equal to 59.999999';
        this.locationTabError.push(message);
        isError = true;
      }
    }
    return isError;
  }
  //exposureExitAynch() {
  //  let exposureError;
  //  this.service.exposureIdExist(this.service.inventoryWellData.generalTab.exposureId).then(response => {
  //    if (response.geologicExposIndexKey) {
  //      exposureError = true;
  //    } else {
  //      exposureError = false;
  //    }
  //  });
  //  return exposureError;
  //}

  //async exposureExist() {
  //  if (this.service.inventoryWellData.generalTab.exposureId != "") {
  //    this.isExposureIdExist = await this.exposureExitAynch();
  //  }

  //}
}
