import { Component, OnInit, ViewChild } from '@angular/core';
import { Constants } from '@constant/app.constants';
import { Location } from '@angular/common';
import { Router, ActivatedRoute, ActivationStart } from '@angular/router';
import { BoreholeInformationService } from '@components/BoreholeInformation/borehole-information.service';
import { BoreholeInformationModel } from '@components/BoreholeInformation/Model/borehole-information-model';
import { GeneralTabModel } from '@components/BoreholeInformation/general-tab/general-tab-model';
import { LocationTabModel } from '@components/BoreholeInformation/location-tab/location-tab-model';
import { DrillingTabModel } from '@components/BoreholeInformation/drilling-tab/drilling-tab-model';
import { LogsTabModel } from '@components/BoreholeInformation/logs-tab/logs-tab-model';
import { TemporaryBoreholeInformationService } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information.service';
import { TemporaryBoreholeInformationModel } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information.model';
import {
  FormsModule,
  FormGroup,
  UntypedFormBuilder,
  Validators,
  ValidationErrors,
} from '@angular/forms';
import { TemporaryBoreholeInformationGeneralTabModel } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information-general-tab/temporary-borehole-information-general-tab.model';
import { TemporaryBoreholeInformationLocationTabModel } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information-location-tab/temporary-borehole-information-location-tab.model';
import { Util } from '@util/app.util';
import { TemproryBoreholeInformationDrillingTabModel } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information-drilling-tab/temporary-borehole-information-drilling-tab.model';
import { ToastrService } from 'ngx-toastr';
import { LogsTabComponent } from '@components/BoreholeInformation/logs-tab/logs-tab.component';
@Component({
    selector: 'app-Temporary-Borehole-Information',
    templateUrl: './Temporary-Borehole-Information.component.html',
    styles: [],
    standalone: false
})
export class TemporaryBoreholeInformationComponent implements OnInit {
  public screenName;
  public appConstant = new Constants();
  onlyNumbersAllow: RegExp = new RegExp(/^\d*[1-9]\d*$/);
  onlyDegreeMinute: RegExp = new RegExp(/^[+-]?[0-9]{0,2}?$/);
  onlySecondAllow: RegExp = new RegExp(/^[+-]?[0-9]{0,2}(\.[0-9]{0,6})?$/);
  onlyDegreeLongAllow: RegExp = new RegExp(/^[+-]?[0-9]{0,3}?$/);
  onlyFiveNumberAllow: RegExp = new RegExp(/^[+-]?[0-9]{0,5}?$/);
  onlySevenNumberAllow: RegExp = new RegExp(/^[+-]?[0-9]{0,5}(\.[0-9]{0,2})?$/);
  onlyFourDigitAllow: RegExp = new RegExp(/^\d{4}$/);
  assignModal: boolean = false;
  deleteModal: boolean = false;

  stickUpHeightInFeetNbr: RegExp = new RegExp(
    /^[+-]?[0-9]{0,6}(\.[0-9]{0,2})?$/
  );
  wellYieldCnt: RegExp = new RegExp(/^[+-]?[0-9]{0,8}(\.[0-9]{0,2})?$/);

  submitted: boolean = false;
  tempraryBoreHole = new TemporaryBoreholeInformationModel();
  inventoryWellData = {} as TemporaryBoreholeInformationModel;
  public designation: string;
  public wellTypeKey = 0;
  public wellInfo: any;
  public DatePickerOptions = new Constants().globaldatePickerConfig;
  generalTabError: any[];
  locationTabError: any[];
  drillTabEror: any[];
  boreholeNumber: string = '';
  modifyUserName = '';
  modifyTs = '';
  isError: boolean = false;
  isDeliveryAvailable: boolean = false;
  deliveryExists :boolean = false;
  deliveriesTabError: any[];
  logTabError: any[];
  public deliveries: any[];
  @ViewChild(LogsTabComponent, { static: false })
  private logComponent: LogsTabComponent;
  public loadInViewOrEdit: boolean = false;
  constructor(
    public location: Location,
    public activatedRoute: ActivatedRoute,
    public service: TemporaryBoreholeInformationService,
    public router: Router,
    public formBuilder: UntypedFormBuilder,
    public toastrService: ToastrService
  ) {}

  ngOnInit() {
    //console.log("ngoninit");
    this.service.inventoryWellData = new TemporaryBoreholeInformationModel();
    this.service.drillDetail = [];
    this.activatedRoute.params.subscribe((param) => {
      if (param.id) {
        this.wellTypeKey = param.id;
        this.screenName = param.name;
        this.service.wellTypeKey = param.id;
      } else {
        this.service.wellTypeKey = 0;
      }
    });
    if (this.screenName === 'nonDesignatedSampleProcessing') {
      this.screenName = 'sampleProcessing';
    }
    if (this.screenName === 'nonDesignatedDocumentProcessing') {
      this.screenName = 'documentProcessing';
    }

    this.wellInfo = {
      key: this.wellTypeKey,
      screenName: this.screenName,
    };
    if (this.wellTypeKey > 0) {
      this.fetchInventoryWellDetail();
    }
    if (this.screenName == 'documentProcessing') {
      this.loadInViewOrEdit =
        localStorage.getItem('loadInViewOrEditAW') == 'true';
    } else {
      this.loadInViewOrEdit =
        localStorage.getItem('loadInViewOrEditIW') == 'true';
    }
  }

  /*ngAfterViewInit() {
    if (this.wellTypeKey > 0) {
      this.fetchInventoryWellDetail();
    }
  }*/

  closeModal() {
    this.assignModal = false;
  }

  assignNumber($event) {
    // this.receiveMessage($event);
    if (!this.isError) {
      this.assignModal = false;
      if (this.service.data && this.service.data.stgBhIndexKey) {
        this.service
          .assignInventoryWellnumber(
            this.service.data.stgBhIndexKey,
            localStorage.getItem('userName')
          )
          .then((res) => {
            this.boreholeNumber = res.Value;
            if (res.Status == 'Success') {
              this.toastrService.success(res.Message);
              //Rerounte
              this.router.navigate(
                ['/BoreholeSummary/InventoryWell', this.boreholeNumber],
                { replaceUrl: true }
              );
            } else {
              this.toastrService.error(res.Message);
            }
          });
      } else if (this.service.data && this.service.data.stgBhQueueKey) {
        this.service
          .assignAdditinalWellnumber(
            this.service.data.stgBhQueueKey,
            localStorage.getItem('userName')
          )
          .then((res) => {
            this.boreholeNumber = res.Value;
            if (res.Status == 'Success') {
              this.toastrService.success(res.Message);
              this.router.navigate(
                ['/BoreholeSummary/AdditionalWell', this.boreholeNumber],
                { replaceUrl: true }
              );
            } else {
              this.toastrService.error(res.Message);
            }
          });
      }
    }
  }

   async deliveryAvailable(wellTypeKey) {
    await this.service
      .deliveryExists(wellTypeKey)
      .then((response) => {
        if(response){
          this.deliveryExists = true;
        }else{
          this.deliveryExists = false;
        }
      });
    }

  fetchInventoryWellDetail() {
    this.service
      .getInventoryWellDetail(this.screenName, this.wellTypeKey)
      .then((response) => {
        if (response) {
          this.modifyTs = response['modifyTs'] ? response['modifyTs'] : '';
          this.modifyUserName = response['modifyUserName']
            ? response['modifyUserName']
            : '';
          this.service.data = response;
          this.boreholeNumber = response['boreholeNbr']
            ? response['boreholeNbr']
            : '';
          this.service.inventoryWellData = new TemporaryBoreholeInformationModel(
            response
          );
          if (
            this.service.inventoryWellData.locationTab.apiCountyCodeKey != ''
          ) {
            this.service.inventoryWellData.hasCounty = true;
          } else {
            this.service.inventoryWellData.hasCounty = false;
          }
          this.checkhasGPL();
        }
      });

    /*console.log("this.screenName: " + this.screenName);
    console.log("this.service.wellTypeKey: " + this.service.wellTypeKey);*/
    if (this.screenName == 'sampleProcessing') {
      if(this.service.inventoryWellData.deliveries)
        {
          this.isDeliveryAvailable = true;
        }else{
          this.isDeliveryAvailable = false;
        }
      this.service
        .getDeliveries(
          'bhAccession/getBhSampleProcessingSummaryByStgBhIndexKey?stgBhIndexKey=',
          this.service.wellTypeKey
        )
        .then((data) => {
          this.service.inventoryWellData.deliveries = [];
          for (var i = 0; i < data.contents.length; i++) {
            this.isDeliveryAvailable = true;
            let fetched = data.contents[i];
            /*console.log("sampleProcessing: " + fetched);*/
            this.service.inventoryWellData.deliveries.push({
              createUserName: fetched.createUserName,
              createTs: fetched.createTs,
              bhAccessionKey: fetched.bhAccessionKey,
              bhSampleKey: fetched.bhSampleKey,
              stgBhIndexKey: fetched.stgBhIndexKey,
              sampleReceivedDate: fetched.delivery,
              recoveryTypeKey: fetched.type,
              recoveryTypeKeyId: fetched.typeId,
              roomId: fetched.roomId,
              roomText: '',
              processEndDate: fetched.finishDate,
              duplicateCheckInd: fetched.dupCheck == 'Y' ? true : false,
              completionReportReceiptInd:
                fetched.completionReportReceiptInd == 'Y' ? true : false,
              packerSampleReceivedInd:
                fetched.packerSampleReceivedInd == 'Y' ? true : false,
              sampleDiscardedInd:
                fetched.sampleDiscardedInd == 'Y' ? true : false,
              sampleTopInFeetNbr: fetched.sampleTopInFeetNbr,
              bottomFootageNbr: fetched.bottomFootageNbr,
              sampleCnt: fetched.sampleCnt,
              averageIntervalNbr: fetched.averageIntervalNbr,
              missingIntervalInd:
                fetched.missingIntervalInd == 'Y' ? true : false,
              missingIntervalText: fetched.missingIntervalText,
              sampleCommentText: fetched.sampleCommentText,
              commentText: fetched.comment,
              processBeginDate: fetched.startDate,
              processedBy: fetched.processedBy,
            });
          }

          /*if (
            this.service.inventoryWellData.deliveries &&
            this.service.inventoryWellData.deliveries.length > 0
          ) {
            console.log("inside length check");
          }*/

        });
    } else if (this.screenName == 'documentProcessing') {
      if(this.service.inventoryWellData.deliveries)
        {
          this.isDeliveryAvailable = true;
        }else{
          this.isDeliveryAvailable = false;
        }
      this.service
        .getDeliveries(
          'DocAccession/getDocAccessionByStgBhQueueKey?stgBhQueueKey=',
          this.service.wellTypeKey
        )
        .then((data) => {
          this.service.inventoryWellData.deliveries = [];
          for (var i = 0; i < data.contents.length; i++) {
            let fetched = data.contents[i];
            this.isDeliveryAvailable = true;
            this.service.inventoryWellData.deliveries.push({
              createTs: fetched.createTs,
              sampleReceivedDate: fetched.delivery,
              processEndDate: fetched.finishDate,
              duplicateCheckInd: fetched.dupCheck == 'Y' ? true : false,
              commentText: fetched.comments,
              processBeginDate: fetched.startDate,
              processedBy: fetched.processedBy,
              docPhysicalLocationText: fetched.docPhysicalLocationText,
              docTypeKey: fetched.docTypeKey,
              docTypeName: fetched.docTypeName,
              documentDiscardedInd:
                fetched.documentDiscardedInd == 'Y' ? true : false,
              documentFormatName: fetched.documentFormatName,
              multipleRecordInd:
                fetched.multipleRecordInd == 'Y' ? true : false,
              conditionCode: fetched.conditionKey,
              docVerifiedBy: fetched.docVerifiedBy,
              docVerifiedDate: fetched.docVerifiedDate,
            });
          }
        });
    }
  }
  checkhasGPL() {
    if (this.wellInfo.screenName == 'documentProcessing') {
      this.service
        .getDeliveries(
          'DocAccession/getDocAccessionByStgBhQueueKey?stgBhQueueKey=',
          this.service.wellTypeKey
        )
        .then((data) => {
          //this.records = data.contents;
          var records = [];
          for (var i = 0; i < data.contents.length; i++) {
            let fetched = data.contents[i];
            records.push({
              createTs: fetched.createTs,
              sampleReceivedDate: fetched.delivery,
              processEndDate: fetched.finishDate,
              duplicateCheckInd: fetched.dupCheck == 'Y' ? true : false,
              commentText: fetched.comments,
              processBeginDate: fetched.startDate,
              processedBy: fetched.processedBy,
              docPhysicalLocationText: fetched.docPhysicalLocationText,
              docTypeKey: fetched.docTypeKey,
              docTypeName: fetched.docTypeName,
              documentDiscardedInd:
                fetched.documentDiscardedInd == 'Y' ? true : false,
              documentFormatName: fetched.documentFormatName,
              multipleRecordInd:
                fetched.multipleRecordInd == 'Y' ? true : false,
              conditionCode: fetched.conditionKey,
              docVerifiedBy: fetched.docVerifiedBy,
              docVerifiedDate: fetched.docVerifiedDate,
            });
          }
          this.service.inventoryWellData.deliveries = records;
          if (
            this.service.inventoryWellData.deliveries &&
            this.service.inventoryWellData.deliveries.length > 0
          ) {
            for (
              var i = 0;
              i < this.service.inventoryWellData.deliveries.length;
              i++
            ) {
              if (
                this.service.inventoryWellData.deliveries[i].docTypeKey == 'GPL'
              ) {
                this.service.inventoryWellData.hasGPL = true;
              }
            }
            this.checksaveGPL();
          }
        });
    }
  }
  checksaveGPL() {
    if (
      this.service.inventoryWellData.locationTab.apiCountyCodeKey != '' &&
      this.service.inventoryWellData.hasGPL
    ) {
      this.service.inventoryWellData.saveGPL = true;
    }
  }
 async validateDeleteAdditionalWell(){
    let isError = false;
    this.deliveriesTabError = [];
    this.logTabError = [];
    this.deleteModal = true;
    if (this.wellTypeKey > 0) {
     await this.deliveryAvailable(this.wellTypeKey);
    }
    if ( this.deliveryExists ) {
      this.deliveriesTabError.push('Please make sure there are no deliveries before deleteing');
      /*console.log("this error...");*/
      isError = true;
      this.deleteModal = false;
      const elements = document.getElementsByClassName('modal-backdrop fade show');
      for (let i = 0; i < elements.length; i++) {
        (elements[i] as HTMLElement).style.display = 'none';
      }
      
      
    }
    if (this.logComponent &&
      this.logComponent.geoPhysicalLogsList &&
      this.logComponent.geoPhysicalLogsList.length > 0
    ) {
      this.logTabError.push('Please make sure there are no Log before deleteing');
      isError = true;
    }
    if(isError){
      (error: any) => {
      this.toastrService.error(this.appConstant.DataSaveFailureMsg);
      }
    }
  }

  deleteAdditionalWell(){
        if (this.service.data && this.service.data.stgBhQueueKey) {
          this.service
            .deleteNonDesignatedWellRecord(
              this.service.data.stgBhQueueKey,
              localStorage.getItem('userName')
            )
            .then((res) => {
              if (res.status.Status == 'Delete') {
                this.toastrService.success(res.status.Value);
                this.location.back();
                
              } else {
                this.toastrService.error(res.status.Value);
              }
            });
        }
    }
  
  receiveMessage($event) {
    this.isError = false;
    this.generalTabError = [];
    this.locationTabError = [];
    this.drillTabEror = [];
    this.deliveriesTabError = [];
    let isError = false;
    this.logTabError = [];

    if (
      this.service.inventoryWellData.bhDataConfidentialInd &&
      this.service.inventoryWellData.confidentialityExpireDate == null
    ) {
      isError = true;
    }
    if (this.wellTypeKey > 0) {
      this.fetchInventoryWellDetail();
    }

    
    console.log("Deliveries: " + this.service.inventoryWellData.deliveries);
    
      
    if (!this.isDeliveryAvailable && !this.service.inventoryWellData.deliveries) {
      this.deliveriesTabError.push('You must add at least one delivery');
      /*console.log("this error...");*/
      isError = true;
    }

    

    //General Tab
    if (this.service.inventoryWellData.generalTab.wellName == '') {
      let message = 'Well Name ' + this.appConstant.requiredFieldErrorMsg;
      this.generalTabError.push(message);
      isError = true;
    }
    if (this.service.inventoryWellData.generalTab.ownerName == '') {
      let message = 'Owner ' + this.appConstant.requiredFieldErrorMsg;
      this.generalTabError.push(message);
      isError = true;
    }
    if (this.service.inventoryWellData.generalTab.bhTypeCodeKey == '') {
      let message = 'Borehole Type ' + this.appConstant.requiredFieldErrorMsg;
      this.generalTabError.push(message);
      isError = true;
    }

    // if (this.service.inventoryWellData.generalTab.usgsSiteNbr != '') {
    //   let message = Util.SiteURLRegex(
    //     this.service.inventoryWellData.generalTab.usgsSiteNbr
    //   );
    //   if (message != '') {
    //     message = 'USGS Site ' + message;
    //     this.generalTabError.push(message);
    //     isError = true;
    //   }
    // }
    //End General Tab

    
    

    //Location Tab

    if (
      // this.service.inventoryWellData.locationTab.offshoreInd != true &&
      this.service.inventoryWellData.locationTab.countryCodeKey == ''
    ) {
      let message = 'Country ' + this.appConstant.requiredFieldErrorMsg;
      this.locationTabError.push(message);
      isError = true;
    }
    if (
      this.service.inventoryWellData.locationTab.offshoreInd != true &&
      this.service.inventoryWellData.locationTab.countryCodeKey == 'USA' &&
      this.service.inventoryWellData.locationTab.apiStateCodeKey == ''
    ) {
      let message = 'State/Territory ' + this.appConstant.requiredFieldErrorMsg;
      this.locationTabError.push(message);
      isError = true;
    } /*else if (this.service.inventoryWellData.locationTab.apiStateCodeKey == ''){
      let message = '';
      if($event && $event['event'] == 'assign'){
        if (this.screenName == 'documentProcessing'){
          message = 'State is required to Assign wgi Number.';
        } else {
          message = 'State is required to Assign W Number.';
        }
        this.locationTabError.push(message);
        isError = true;
      }
    }*/
    if (
      // this.service.inventoryWellData.locationTab.offshoreInd != true &&
      this.service.inventoryWellData.locationTab.countryCodeKey == 'USA' &&
      this.service.inventoryWellData.locationTab.apiStateCodeKey == 'FL'
    ) {
      if (this.service.inventoryWellData.locationTab.apiCountyCodeKey == '') {
        let message =
          'County / 250K Quad ' + this.appConstant.requiredFieldErrorMsg;
        this.locationTabError.push(message);
        isError = true;
        this.service.inventoryWellData.hasCounty = false;
      } else {
        this.service.inventoryWellData.hasCounty = true;
      }
    } /*else if (this.service.inventoryWellData.locationTab.apiCountyCodeKey == ''){
      let message = '';
      if($event && $event['event'] == 'assign'){
        if (this.screenName == 'documentProcessing'){
          message = 'County is required to Assign wgi Number.';
        } else {
          message = 'County is required to Assign W Number.';
        }
        this.locationTabError.push(message);
        isError = true;
      }
    }*/

    /*if(this.service.inventoryWellData.locationTab.countryCodeKey == 'USA' &&
      this.service.inventoryWellData.locationTab.apiStateCodeKey == 'FL' &&
      this.service.inventoryWellData.locationTab.quadrangleMapCodeKey == ''){
      let message = '';
      if($event && $event['event'] == 'assign'){
        if (this.screenName == 'documentProcessing'){
          message = 'USGS 24K Quad is required to Assign wgi Number.';
        } else {
          message = 'USGS 24K Quad is required to Assign W Number.';
        }
        this.locationTabError.push(message);
        isError = true;
      }
    }*/

    //latitute
    if (this.service.inventoryWellData.locationTab.latitudeDegreesNbr != '') {
      if (
        !this.onlyDegreeMinute.test(
          this.service.inventoryWellData.locationTab.latitudeDegreesNbr
        )
      ) {
        let message =
          'In Latitude Degree Number, ' + this.appConstant.validationLatLngMsg;
        this.locationTabError.push(message);
        isError = true;
      } else {
        if (
          !(
            parseInt(
              this.service.inventoryWellData.locationTab.latitudeDegreesNbr
            ) < 90
          )
        ) {
          let message = this.appConstant.validationLat_DMsg;
          this.locationTabError.push(message);
          isError = true;
        }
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
      } else {
        if (
          !(
            parseInt(
              this.service.inventoryWellData.locationTab.latitudeMinutesNbr
            ) < 60
          )
        ) {
          let message = this.appConstant.validationLat_MMsg;
          this.locationTabError.push(message);
          isError = true;
        }
      }
    }
    if (this.service.inventoryWellData.locationTab.latitudeSecondsNbr != '') {
      if (
        !this.onlySecondAllow.test(
          this.service.inventoryWellData.locationTab.latitudeSecondsNbr
        )
      ) {
        let message =
          'In Latitude Second Number, ' + this.appConstant.validation8_6Msg;
        this.locationTabError.push(message);
        isError = true;
      } else {
        if (
          !(
            parseInt(
              this.service.inventoryWellData.locationTab.latitudeSecondsNbr
            ) < 60
          )
        ) {
          this.locationTabError.push(this.appConstant.validationLat_SMsg);
          isError = true;
        }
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
          'In Longitude Degree Number, ' + this.appConstant.validationLatLngMsg;
        this.locationTabError.push(message);
        isError = true;
      } else {
        if (
          !(
            parseInt(
              this.service.inventoryWellData.locationTab.longitudeDegreesNbr
            ) < 180
          )
        ) {
          let message = this.appConstant.validationLong_DMsg;
          this.locationTabError.push(message);
          isError = true;
        }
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
      } else {
        if (
          !(
            parseInt(
              this.service.inventoryWellData.locationTab.longitudeMinutesNbr
            ) < 60
          )
        ) {
          let message = this.appConstant.validationLong_MMsg;
          this.locationTabError.push(message);
          isError = true;
        }
      }
    }
    if (this.service.inventoryWellData.locationTab.longitudeSecondsNbr != '') {
      if (
        !this.onlySecondAllow.test(
          this.service.inventoryWellData.locationTab.longitudeSecondsNbr
        )
      ) {
        let message =
          'In Longitude Second Number, ' + this.appConstant.validation8_6Msg;
        this.locationTabError.push(message);
        isError = true;
      } else {
        if (
          !(
            parseInt(
              this.service.inventoryWellData.locationTab.longitudeSecondsNbr
            ) < 60
          )
        ) {
          this.locationTabError.push(this.appConstant.validationLong_SMsg);
          isError = true;
        }
      }
    }

    if (
      this.service.inventoryWellData.locationTab.latitudeDegreesNbr == '' &&
      this.service.inventoryWellData.locationTab.latitudeMinutesNbr == '' &&
      this.service.inventoryWellData.locationTab.latitudeSecondsNbr == '' &&
      this.service.inventoryWellData.locationTab.latitudeDirectionText == '' &&
      this.service.inventoryWellData.locationTab.longitudeDegreesNbr == '' &&
      this.service.inventoryWellData.locationTab.longitudeMinutesNbr == '' &&
      this.service.inventoryWellData.locationTab.longitudeSecondsNbr == '' &&
      this.service.inventoryWellData.locationTab.longitudeDirectionText == '' &&
      this.service.inventoryWellData.locationTab.fgsDatumCodeHorKey == ''
    ) {
      let message = '';
      if ($event && $event['event'] == 'assign') {
        if (this.screenName == 'documentProcessing') {
          message =
            'A complete Latitude, Longitude, Directions and Datum must be entered in order to Assign wgi Number.';
        } else {
          message =
            'A complete Latitude, Longitude, Directions and Datum must be entered in order to Assign W Number.';
        }
        this.locationTabError.push(message);
        isError = true;
      }
    } else if (
      this.service.inventoryWellData.locationTab.latitudeDegreesNbr.toString() !==
        '' &&
      this.service.inventoryWellData.locationTab.latitudeMinutesNbr.toString() !=
        '' &&
      this.service.inventoryWellData.locationTab.latitudeSecondsNbr.toString() !=
        '' &&
      this.service.inventoryWellData.locationTab.latitudeDirectionText != '' &&
      this.service.inventoryWellData.locationTab.longitudeDegreesNbr.toString() !=
        '' &&
      this.service.inventoryWellData.locationTab.longitudeMinutesNbr.toString() !=
        '' &&
      this.service.inventoryWellData.locationTab.longitudeSecondsNbr.toString() !=
        '' &&
      this.service.inventoryWellData.locationTab.longitudeDirectionText != '' &&
      this.service.inventoryWellData.locationTab.fgsDatumCodeHorKey != ''
    ) {
      let message = '';
      // if($event['event'] == 'assign'){
      //   if (this.screenName == 'documentProcessing'){
      //     message = 'A complete Latitude, Longitude, Directions and Datum must be entered in order to Assign wgi Number.';
      //   } else {
      //     message = 'A complete Latitude, Longitude, Directions and Datum must be entered in order to Assign W Number.';
      //   }
      //   this.locationTabError.push(message);
      //   isError = true;
      // }
    } else {
      let message =
        'A complete Latitude, Longitude, Directions and Datum must be entered, or they must all be blank.';
      this.locationTabError.push(message);
      isError = true;
    }
    //End Longitude

    if (this.service.inventoryWellData.locationTab.townshipNbr != '') {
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
    if (this.service.inventoryWellData.locationTab.rangeNbr != '') {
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
      this.service.inventoryWellData.locationTab.townshipNbr == '' &&
      this.service.inventoryWellData.locationTab.rangeNbr == '' &&
      this.service.inventoryWellData.locationTab.townshipNorthSouthInd == '' &&
      this.service.inventoryWellData.locationTab.rangeEastWestInd == ''
    ) {
      let message = '';
    } else if (
      this.service.inventoryWellData.locationTab.townshipNbr != '' &&
      this.service.inventoryWellData.locationTab.rangeNbr != '' &&
      this.service.inventoryWellData.locationTab.townshipNorthSouthInd != '' &&
      this.service.inventoryWellData.locationTab.rangeEastWestInd != ''
    ) {
      let message = '';
    } else {
      let message =
        'Township, Range and Directions must be entered, or they must all be blank.';
      this.locationTabError.push(message);
      isError = true;
    }

    if (this.service.inventoryWellData.locationTab.sectionNbr != '') {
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

    if (
      this.service.inventoryWellData.locationTab.documentElevationInFtNbr != ''
    ) {
      if (
        !this.onlySevenNumberAllow.test(
          this.service.inventoryWellData.locationTab.documentElevationInFtNbr
        )
      ) {
        let message = 'Documented (ft)' + this.appConstant.validation7_2Msg;
        this.locationTabError.push(message);
        isError = true;
      }
    }
    if (
      this.service.inventoryWellData.locationTab.digitalElevationInFtNbr != ''
    ) {
      if (
        !this.onlySevenNumberAllow.test(
          this.service.inventoryWellData.locationTab.digitalElevationInFtNbr
        )
      ) {
        let message = 'DEM (ft)' + this.appConstant.validation7_2Msg;
        this.locationTabError.push(message);
        isError = true;
      }
    }

    if (
      this.service.inventoryWellData.hasGPL &&
      !this.service.inventoryWellData.hasCounty
    ) {
      let message =
        'For a GPL delivery, County / 250K Quad ' +
        this.appConstant.requiredFieldErrorMsg;
      this.locationTabError.push(message);
      isError = true;
    }
    //End Location Tab

    if (this.service.inventoryWellData.drillingTab.drillYearNbr != '') {
      if (
        !this.onlyFourDigitAllow.test(
          this.service.inventoryWellData.drillingTab.drillYearNbr
        )
      ) {
        let message = 'Completion Year Should be Proper';
        this.drillTabEror.push(message);
        isError = true;
      }
    }
    if (
      /^[0-9]{0,4}(\.[0-9]{0,2})?$/g.exec(
        this.service.inventoryWellData.drillingTab.stickUpHeightInFeetNbr
      ) == null
    ) {
      let message = 'Stick Up Height: ' + this.appConstant.validation6_2Msg;
      this.drillTabEror.push(message);
      isError = true;
    }
    if (
      /^[0-9]{0,6}(\.[0-9]{0,2})?$/g.exec(
        this.service.inventoryWellData.drillingTab.wellYieldCnt
      ) == null
    ) {
      let message = 'Yield (Gpm): ' + this.appConstant.validation8_2Msg;
      this.drillTabEror.push(message);
      isError = true;
    }

    //End drilling Tab
    //Log tab
    if (this.service.inventoryWellData.saveGPL) {
      if (
        this.service.inventoryWellData.hasGPL &&
        this.service.inventoryWellData.hasCounty
      ) {
        if (
          !this.logComponent.geoPhysicalLogsList ||
          this.logComponent.geoPhysicalLogsList.length == 0
        ) {
          this.logTabError.push('You must add at least one Log');
          isError = true;
        }
      }
    }

    this.isError = isError;
    if (!isError) {
      this.assignModal = true;
      // if($event['event'] == 'assign'){
      //   return;
      // }
      const data = this.getSavData();
      if (this.wellTypeKey > 0) {
        this.service
          .updateTemporaryBoreholeInformation(data, this.screenName)
          .then(
            (response) => {
              if (response) {
                this.toastrService.success(this.appConstant.DataSaveSucessMsg);
                if (this.screenName == 'documentProcessing') {
                  // this.router.navigate(['/BoreholeDocumentProcessingLog']);
                  this.router.navigate(
                    [
                      '/TemporaryBoreholeInforamation/documentProcessing/',
                      this.wellInfo.key,
                    ],
                    { replaceUrl: true }
                  );
                }
                if (
                  this.service.inventoryWellData &&
                  this.service.inventoryWellData.locationTab &&
                  this.service.inventoryWellData.locationTab.apiCountyCodeKey &&
                  this.service.inventoryWellData.locationTab.apiCountyCodeKey !=
                    ''
                ) {
                  this.service.inventoryWellData.hasCounty = true;
                } else {
                  this.service.inventoryWellData.hasCounty = false;
                }
                this.fetchInventoryWellDetail();
                /*console.log("fetchInventoryWellDetail 1");*/
              }
            },
            (error: any) => {
              this.toastrService.error(this.appConstant.DataSaveFailureMsg);
            }
          );
      } else {
        this.service
          .saveTemporaryBoreholeInformation(data, this.screenName)
          .then(
            (response) => {
              if (response) {
                this.toastrService.success(this.appConstant.DataSaveSucessMsg);
                if (this.screenName == 'documentProcessing') {
                  this.router.navigate(
                    [
                      '/TemporaryBoreholeInforamation/documentProcessing',
                      response.Value,
                    ],
                    { replaceUrl: true }
                  );
                  this.wellTypeKey = response.Value;
                  this.wellInfo = {
                    key: response.Value,
                    screenName: this.screenName,
                  };
                  if (this.service.inventoryWellData.hasGPL) {
                    this.fetchInventoryWellDetail();
                    /*console.log("fetchInventoryWellDetail 2");*/
                  }
                } else {
                  this.router.navigate(['/BoreholeSampleProcessingHomePage']);
                }
                if (
                  this.service.inventoryWellData &&
                  this.service.inventoryWellData.locationTab &&
                  this.service.inventoryWellData.locationTab.apiCountyCodeKey &&
                  this.service.inventoryWellData.locationTab.apiCountyCodeKey !=
                    ''
                ) {
                  this.service.inventoryWellData.hasCounty = true;
                } else {
                  this.service.inventoryWellData.hasCounty = false;
                }
              }
            },
            (error: any) => {
              this.toastrService.error(this.appConstant.DataSaveFailureMsg);
            }
          );
      }
    }
  }

  getSavData() {
    let quarts = [];
    this.service.inventoryWellData.boreholeNbr = this.service.inventoryWellData
      .boreholeNbr
      ? this.service.inventoryWellData.boreholeNbr
      : '';
    this.service.inventoryWellData.createTs = this.service.inventoryWellData
      .createTs
      ? this.service.inventoryWellData.createTs
      : Util.getSysCreateTs();
    this.service.inventoryWellData.createUserName = this.service
      .inventoryWellData.createUserName
      ? this.service.inventoryWellData.createUserName
      : localStorage.getItem('userID');
    this.service.inventoryWellData.modifyUserName = this.service
      .inventoryWellData.modifyUserName
      ? this.service.inventoryWellData.modifyUserName
      : localStorage.getItem('userID');
    this.service.inventoryWellData.quadrangleMapKey = this.service
      .inventoryWellData.quadrangleMapKey
      ? this.service.inventoryWellData.quadrangleMapKey
      : '';
    this.service.inventoryWellData.locAccuracyKey = this.service
      .inventoryWellData.locAccuracyKey
      ? this.service.inventoryWellData.locAccuracyKey
      : '';
    this.service.inventoryWellData.locVerMethodKey = this.service
      .inventoryWellData.locVerMethodKey
      ? this.service.inventoryWellData.locVerMethodKey
      : '';
    this.service.inventoryWellData.quadrangleMapKey = this.service
      .inventoryWellData.quadrangleMapKey
      ? this.service.inventoryWellData.quadrangleMapKey
      : '';
    this.service.inventoryWellData.bhDataConfidentialInd = this.service
      .inventoryWellData.bhDataConfidentialInd
      ? true
      : false;

    this.service.inventoryWellData.confidentialityExpireDate = this.service
      .inventoryWellData.confidentialityExpireDate
      ? this.service.inventoryWellData.confidentialityExpireDate.formatted
        ? this.service.inventoryWellData.confidentialityExpireDate.formatted
        : Util.DateFormatFromUI(
            this.service.inventoryWellData.confidentialityExpireDate
          )
      : '';

    quarts.push(this.service.inventoryWellData.locationTab.quart1);
    quarts.push(this.service.inventoryWellData.locationTab.quart2);
    quarts.push(this.service.inventoryWellData.locationTab.quart3);
    quarts.push(this.service.inventoryWellData.locationTab.quart4);
    let quartCode = quarts.join(',');

    let objBhIndex: any = {};
    objBhIndex.stgBhIndexe = {};

    let objBhQueue: any = {};
    objBhQueue.stgBhQueue = {};

    //location Tab
    if (this.screenName == 'documentProcessing') {
      if (
        this.service.inventoryWellData.locationTab.apiCountyCodeKey != '0' &&
        this.service.inventoryWellData.locationTab.apiCountyCodeKey != ''
      ) {
        objBhQueue.stgBhQueue.apiCountyCode = {
          apiCountyKey: this.service.inventoryWellData.locationTab
            .apiCountyCodeKey,
        };
      }

      if (
        this.service.inventoryWellData.locationTab.apiStateCodeKey != '0' &&
        this.service.inventoryWellData.locationTab.apiStateCodeKey != ''
      ) {
        objBhQueue.stgBhQueue.apiStateCode = {
          apiStateKey: this.service.inventoryWellData.locationTab
            .apiStateCodeKey,
        };
      }

      if (
        this.service.inventoryWellData.locationTab.quadrangleMapCodeKey !=
          '0' &&
        this.service.inventoryWellData.locationTab.quadrangleMapCodeKey != ''
      ) {
        objBhQueue.stgBhQueue.quadMapCounties = {
          quadMapCountyKey: this.service.inventoryWellData.locationTab
            .quadrangleMapCodeKey,
        };
      }

      if (
        this.service.inventoryWellData.locationTab.quarterCodes != '0' &&
        this.service.inventoryWellData.locationTab.quarterCodes != ''
      ) {
        objBhQueue.stgBhQueue.quadrangleMapCode = {
          quadrangleMapKey: this.service.inventoryWellData.locationTab
            .quarterCodes,
        };
      }

      if (
        this.service.inventoryWellData.locationTab.fgsDatumCodeVerKey != '0' &&
        this.service.inventoryWellData.locationTab.fgsDatumCodeVerKey != ''
      ) {
        objBhQueue.stgBhQueue.fgsDatumCodeVer = {
          fgsDatumKey: this.service.inventoryWellData.locationTab
            .fgsDatumCodeVerKey,
        };
      }

      if (
        this.service.inventoryWellData.locationTab.elevationRefCodeKey != '0' &&
        this.service.inventoryWellData.locationTab.elevationRefCodeKey != ''
      ) {
        objBhQueue.stgBhQueue.elevationRefCode = {
          elevationRefKey: this.service.inventoryWellData.locationTab
            .elevationRefCodeKey,
        };
      }

      if (
        this.service.inventoryWellData.locationTab.fgsDatumCodeHorKey != '0' &&
        this.service.inventoryWellData.locationTab.fgsDatumCodeHorKey != ''
      ) {
        objBhQueue.stgBhQueue.fgsDatumCodeHor = {
          fgsDatumKey: this.service.inventoryWellData.locationTab
            .fgsDatumCodeHorKey,
        };
      }

      if (
        this.service.inventoryWellData.locationTab.acqMethodCodeHorizKey !=
          '0' &&
        this.service.inventoryWellData.locationTab.acqMethodCodeHorizKey != ''
      ) {
        objBhQueue.stgBhQueue.acqMethodCodeHoriz = {
          acqMethodKey: this.service.inventoryWellData.locationTab
            .acqMethodCodeHorizKey,
        };
      }

      if (
        this.service.inventoryWellData.locationTab.acqMethodCodeVertKey !=
          '0' &&
        this.service.inventoryWellData.locationTab.acqMethodCodeVertKey != ''
      ) {
        objBhQueue.stgBhQueue.acqMethodCodeVert = {
          acqMethodKey: this.service.inventoryWellData.locationTab
            .acqMethodCodeVertKey,
        };
      }
      //Location Tab

      if (this.service.inventoryWellData.generalTab.wacsFacilityId != '0') {
        if (!objBhQueue.stgBhIndexe) objBhQueue.stgBhIndexe = {};
        objBhQueue.stgBhIndexe.wacsFacility = {
          wacsFacilityId: this.service.inventoryWellData.generalTab
            .wacsFacilityId,
        };
      }

      //drilling tab
      if (
        this.service.inventoryWellData.drillingTab.verticalRefCodeStkupKey !=
          '0' &&
        this.service.inventoryWellData.drillingTab.verticalRefCodeStkupKey != ''
      ) {
        objBhQueue.stgBhQueue.verticalRefCodeStkup = {
          verticalRefKey: this.service.inventoryWellData.drillingTab
            .verticalRefCodeStkupKey,
        };
      }

      if (
        this.service.inventoryWellData.drillingTab.verticalRefCodeWatlKey !=
          '0' &&
        this.service.inventoryWellData.drillingTab.verticalRefCodeWatlKey != ''
      ) {
        objBhQueue.stgBhQueue.verticalRefCodeWatl = {
          verticalRefKey: this.service.inventoryWellData.drillingTab
            .verticalRefCodeWatlKey,
        };
      }

      //if (this.service.inventoryWellData.generalTab.monitorWellTestsite != "") {
      //  objBhQueue.stgBhQueue.monitorWellTestsite = {
      //    "nullSetGenerated336": this.service.inventoryWellData.generalTab.monitorWellTestsite
      //  }
      //}

      //end drilling tab
      ///General tab
      if (
        this.service.inventoryWellData.generalTab.bhStatusCodeKey != '0' &&
        this.service.inventoryWellData.generalTab.bhStatusCodeKey != ''
      ) {
        objBhQueue.stgBhQueue.bhStatusCode = {
          bhStatusKey: this.service.inventoryWellData.generalTab
            .bhStatusCodeKey,
        };
      }
      if (
        this.service.inventoryWellData.generalTab.bhUsageCodeKey != '0' &&
        this.service.inventoryWellData.generalTab.bhUsageCodeKey != ''
      ) {
        objBhQueue.stgBhQueue.bhUsageCode = {
          bhUsageKey: this.service.inventoryWellData.generalTab.bhUsageCodeKey,
        };
      }

      if (
        this.service.inventoryWellData.generalTab.bhTypeCodeKey != '0' &&
        this.service.inventoryWellData.generalTab.bhTypeCodeKey != ''
      ) {
        objBhQueue.stgBhQueue.bhTypeCode = {
          bhTypeKey: this.service.inventoryWellData.generalTab.bhTypeCodeKey,
        };
      }

      if (
        this.service.inventoryWellData.generalTab.fgsProgramAreaCodeKey !=
          '0' &&
        this.service.inventoryWellData.generalTab.fgsProgramAreaCodeKey != ''
      ) {
        objBhQueue.stgBhQueue.fgsProgramAreaCode = {
          fgsProgramAreaKey: this.service.inventoryWellData.generalTab
            .fgsProgramAreaCodeKey,
        };
      }

      if (
        this.service.inventoryWellData.generalTab.waterMgmtDistrictCodeKey !=
          '0' &&
        this.service.inventoryWellData.generalTab.waterMgmtDistrictCodeKey != ''
      ) {
        objBhQueue.stgBhQueue.waterMgmtDistrictCode = {
          waterMgmtDistrictKey: this.service.inventoryWellData.generalTab
            .waterMgmtDistrictCodeKey,
        };
      }
      objBhQueue.stgBhQueue.waterLevelDataInd = this.service.inventoryWellData
        .drillingTab.waterLevelDataInd
        ? 'Y'
        : 'N';
      objBhQueue.stgBhQueue.waterQualityDataInd = this.service.inventoryWellData
        .drillingTab.waterQualityDataInd
        ? 'Y'
        : 'N';
      // if(this.service.inventoryWellData.drillingTab.waterLevelDataInd){
      //   waterLevelDataInd: data.sampleTab.waterLevelDataInd ? 'Y' : 'N',
      //     waterMgmtDistrictKey: this.service.inventoryWellData.generalTab
      //       .waterMgmtDistrictCodeKey,
      //   };
      // }

      if (
        this.service.inventoryWellData.generalTab.publicationType.length != 0
      ) {
        objBhQueue.bhPublicationAssoc = this.service.inventoryWellData.generalTab.publicationType.map(
          (publication) => ({
            internalPublication: {
              internalPublicationKey: publication.internalPublicationKey,
            },
            createUserName: localStorage.getItem('userID'),
          })
        );
      }

      if (this.service.inventoryWellData.generalTab.internalProjectKey != '') {
        objBhQueue.bhProjectAssoc = {
          internalProject: {
            internalProjectKey: this.service.inventoryWellData.generalTab
              .internalProjectKey,
          },
          createUserName: localStorage.getItem('userID'),
        };
      }
    } else if (this.screenName == 'sampleProcessing') {
      if (
        this.service.inventoryWellData.locationTab.apiCountyCodeKey != '0' &&
        this.service.inventoryWellData.locationTab.apiCountyCodeKey != ''
      ) {
        objBhIndex.stgBhIndexe.apiCountyCode = {
          apiCountyKey: this.service.inventoryWellData.locationTab
            .apiCountyCodeKey,
        };
      }
      objBhIndex.stgBhIndexe.waterLevelDataInd = this.service.inventoryWellData
        .drillingTab.waterLevelDataInd
        ? 'Y'
        : 'N';
      if (this.service.inventoryWellData.drillingTab.waterLevelDataInd) {
      }
      objBhIndex.stgBhIndexe.waterQualityDataInd = this.service
        .inventoryWellData.drillingTab.waterQualityDataInd
        ? 'Y'
        : 'N';
      if (this.service.inventoryWellData.drillingTab.waterQualityDataInd) {
      }
      if (
        this.service.inventoryWellData.locationTab.apiStateCodeKey != '0' &&
        this.service.inventoryWellData.locationTab.apiStateCodeKey != ''
      ) {
        objBhIndex.stgBhIndexe.apiStateCode = {
          apiStateKey: this.service.inventoryWellData.locationTab
            .apiStateCodeKey,
        };
      }

      if (
        this.service.inventoryWellData.locationTab.quadrangleMapCodeKey !=
          '0' &&
        this.service.inventoryWellData.locationTab.quadrangleMapCodeKey != ''
      ) {
        objBhIndex.stgBhIndexe.quadMapCounties = {
          quadMapCountyKey: this.service.inventoryWellData.locationTab
            .quadrangleMapCodeKey,
        };
      }

      if (
        this.service.inventoryWellData.locationTab.quarterCodes != '0' &&
        this.service.inventoryWellData.locationTab.quarterCodes != ''
      ) {
        objBhIndex.stgBhIndexe.quadrangleMapCode = {
          quadrangleMapKey: this.service.inventoryWellData.locationTab
            .quarterCodes,
        };
      }

      if (
        this.service.inventoryWellData.locationTab.fgsDatumCodeVerKey != '0' &&
        this.service.inventoryWellData.locationTab.fgsDatumCodeVerKey != ''
      ) {
        objBhIndex.stgBhIndexe.fgsDatumCodeVer = {
          fgsDatumKey: this.service.inventoryWellData.locationTab
            .fgsDatumCodeVerKey,
        };
      }

      if (
        this.service.inventoryWellData.locationTab.elevationRefCodeKey != '0' &&
        this.service.inventoryWellData.locationTab.elevationRefCodeKey != ''
      ) {
        objBhIndex.stgBhIndexe.elevationRefCode = {
          elevationRefKey: this.service.inventoryWellData.locationTab
            .elevationRefCodeKey,
        };
      }

      if (
        this.service.inventoryWellData.locationTab.fgsDatumCodeHorKey != '0' &&
        this.service.inventoryWellData.locationTab.fgsDatumCodeHorKey != ''
      ) {
        objBhIndex.stgBhIndexe.fgsDatumCodeHor = {
          fgsDatumKey: this.service.inventoryWellData.locationTab
            .fgsDatumCodeHorKey,
        };
      }

      if (
        this.service.inventoryWellData.locationTab.acqMethodCodeHorizKey !=
          '0' &&
        this.service.inventoryWellData.locationTab.acqMethodCodeHorizKey != ''
      ) {
        objBhIndex.stgBhIndexe.acqMethodCodeHoriz = {
          acqMethodKey: this.service.inventoryWellData.locationTab
            .acqMethodCodeHorizKey,
        };
      }

      if (
        this.service.inventoryWellData.locationTab.acqMethodCodeVertKey !=
          '0' &&
        this.service.inventoryWellData.locationTab.acqMethodCodeVertKey != ''
      ) {
        objBhIndex.stgBhIndexe.acqMethodCodeVert = {
          acqMethodKey: this.service.inventoryWellData.locationTab
            .acqMethodCodeVertKey,
        };
      }
      //Location Tab

      if (
        this.service.inventoryWellData.generalTab &&
        this.service.inventoryWellData.generalTab.wacsFacilityId != '0'
      ) {
        if (!objBhQueue.stgBhIndexe) {
          objBhQueue.stgBhIndexe = {};
        }
        objBhQueue.stgBhIndexe.wacsFacilityId = this.service.inventoryWellData.generalTab.wacsFacilityId;
        // objBhQueue.stgBhIndexe["wacsFacilityId"] = {
        //   wacsFacilityId: this.service.inventoryWellData.generalTab
        //     .wacsFacilityId
        // };
      }

      //drilling tab
      if (
        this.service.inventoryWellData.drillingTab.verticalRefCodeStkupKey !=
          '0' &&
        this.service.inventoryWellData.drillingTab.verticalRefCodeStkupKey != ''
      ) {
        objBhIndex.stgBhIndexe.verticalRefCodeStkup = {
          verticalRefKey: this.service.inventoryWellData.drillingTab
            .verticalRefCodeStkupKey,
        };
      }

      if (
        this.service.inventoryWellData.drillingTab.verticalRefCodeWatlKey !=
          '0' &&
        this.service.inventoryWellData.drillingTab.verticalRefCodeWatlKey != ''
      ) {
        objBhIndex.stgBhIndexe.verticalRefCodeWatl = {
          verticalRefKey: this.service.inventoryWellData.drillingTab
            .verticalRefCodeWatlKey,
        };
      }

      //if (this.service.inventoryWellData.generalTab.monitorWellTestsite != "") {
      //  objBhIndex.stgBhIndexe.monitorWellTestsite = {
      //    "nullSetGenerated336": this.service.inventoryWellData.generalTab.monitorWellTestsite
      //  }
      //}

      //end drilling tab
      ///General tab
      if (
        this.service.inventoryWellData.generalTab.bhStatusCodeKey != '0' &&
        this.service.inventoryWellData.generalTab.bhStatusCodeKey != ''
      ) {
        objBhIndex.stgBhIndexe.bhStatusCode = {
          bhStatusKey: this.service.inventoryWellData.generalTab
            .bhStatusCodeKey,
        };
      }

      if (
        this.service.inventoryWellData.generalTab.bhUsageCodeKey != '0' &&
        this.service.inventoryWellData.generalTab.bhUsageCodeKey != ''
      ) {
        objBhIndex.stgBhIndexe.bhUsageCode = {
          bhUsageKey: this.service.inventoryWellData.generalTab.bhUsageCodeKey,
        };
      }

      if (
        this.service.inventoryWellData.generalTab.bhTypeCodeKey != '0' &&
        this.service.inventoryWellData.generalTab.bhTypeCodeKey != ''
      ) {
        objBhIndex.stgBhIndexe.bhTypeCode = {
          bhTypeKey: this.service.inventoryWellData.generalTab.bhTypeCodeKey,
        };
      }

      if (
        this.service.inventoryWellData.generalTab.fgsProgramAreaCodeKey !=
          '0' &&
        this.service.inventoryWellData.generalTab.fgsProgramAreaCodeKey != ''
      ) {
        objBhIndex.stgBhIndexe.fgsProgramAreaCode = {
          fgsProgramAreaKey: this.service.inventoryWellData.generalTab
            .fgsProgramAreaCodeKey,
        };
      }

      if (
        this.service.inventoryWellData.generalTab.waterMgmtDistrictCodeKey !=
          '0' &&
        this.service.inventoryWellData.generalTab.waterMgmtDistrictCodeKey != ''
      ) {
        objBhIndex.stgBhIndexe.waterMgmtDistrictCode = {
          waterMgmtDistrictKey: this.service.inventoryWellData.generalTab
            .waterMgmtDistrictCodeKey,
        };
      }

      if (
        this.service.inventoryWellData.generalTab.publicationType.length != 0
      ) {
        objBhIndex.bhPublicationAssoc = this.service.inventoryWellData.generalTab.publicationType.map(
          (publication) => ({
            internalPublication: {
              internalPublicationKey: publication.internalPublicationKey,
            },
            createUserName: localStorage.getItem('userID'),
          })
        );
      }

      if (this.service.inventoryWellData.generalTab.internalProjectKey != '') {
        objBhIndex.bhProjectAssoc = {
          internalProject: {
            internalProjectKey: this.service.inventoryWellData.generalTab
              .internalProjectKey,
          },
          createUserName: localStorage.getItem('userID'),
        };
      }
    }

    let decimalDegreee: any = [];
    decimalDegreee = Util.Convert_LatLong(
      +this.service.inventoryWellData.locationTab.latitudeDegreesNbr,
      +this.service.inventoryWellData.locationTab.latitudeMinutesNbr,
      +this.service.inventoryWellData.locationTab.latitudeSecondsNbr,
      this.service.inventoryWellData.locationTab.latitudeDirectionText,
      +this.service.inventoryWellData.locationTab.longitudeDegreesNbr,
      +this.service.inventoryWellData.locationTab.longitudeMinutesNbr,
      +this.service.inventoryWellData.locationTab.longitudeSecondsNbr,
      this.service.inventoryWellData.locationTab.longitudeDirectionText
    );
    this.service.inventoryWellData.locationTab.latitudeDecimalDegreesNbr =
      decimalDegreee[0];
    this.service.inventoryWellData.locationTab.longitudeDecimalDegreesNbr =
      decimalDegreee[1];

    if (this.screenName == 'sampleProcessing') {
      var now = new Date();
      var datetime =
        now.getMonth() + 1 + '/' + now.getDate() + '/' + now.getFullYear();
      datetime +=
        ' ' + now.getHours() + ':' + now.getMinutes() + ':' + now.getSeconds();
      let createdDate = datetime;
      if (this.wellTypeKey > 0) {
        objBhIndex.stgBhIndexe.stgBhIndexKey = this.wellTypeKey;
        objBhIndex.stgBhIndexe.modifyTs = createdDate;
        objBhIndex.stgBhIndexe.modifyUserName = localStorage.getItem('userID');
      }
      objBhIndex.stgBhIndexe.confidentialityExpireDate = this.service.inventoryWellData.confidentialityExpireDate;
      objBhIndex.stgBhIndexe.createUserName = localStorage.getItem('userID');
      objBhIndex.stgBhIndexe.createTs = createdDate;
      objBhIndex.stgBhIndexe.wellName = this.service.inventoryWellData.generalTab.wellName;
      objBhIndex.stgBhIndexe.ownerName = this.service.inventoryWellData.generalTab.ownerName;
      objBhIndex.stgBhIndexe.statusDate = this.service.inventoryWellData
        .generalTab.statusDate
        ? Util.DateFormatFromUI(
            this.service.inventoryWellData.generalTab.statusDate
          )
        : '';
      objBhIndex.stgBhIndexe.wmdSiteId = this.service.inventoryWellData.generalTab.wmdSiteId;
      objBhIndex.stgBhIndexe.commentText = this.service.inventoryWellData.generalTab.commentText;
      objBhIndex.stgBhIndexe.alternateDesignationText = this.service.inventoryWellData.generalTab.alternateDesignationText;
      objBhIndex.stgBhIndexe.fluwidId = this.service.inventoryWellData.generalTab.fluwidId;
      objBhIndex.stgBhIndexe.usgsSiteNbr = this.service.inventoryWellData.generalTab.usgsSiteNbr;
      objBhIndex.stgBhIndexe.oilAndGasApiNbr = this.service.inventoryWellData.generalTab.oilAndGasApiNbr;
      objBhIndex.stgBhIndexe.locationSourceText = this.service.inventoryWellData.locationTab.locationSourceText;
      objBhIndex.stgBhIndexe.boreHoleNbr = this.service.inventoryWellData.boreholeNbr;
      objBhIndex.stgBhIndexe.latitudeDegreesNbr = this.service.inventoryWellData.locationTab.latitudeDegreesNbr;
      objBhIndex.stgBhIndexe.latitudeDirectionText = this.service.inventoryWellData.locationTab.latitudeDirectionText;
      objBhIndex.stgBhIndexe.latitudeMinutesNbr = this.service.inventoryWellData.locationTab.latitudeMinutesNbr;
      objBhIndex.stgBhIndexe.latitudeSecondsNbr = this.service.inventoryWellData.locationTab.latitudeSecondsNbr;
      objBhIndex.stgBhIndexe.longitudeDegreesNbr = this.service.inventoryWellData.locationTab.longitudeDegreesNbr;
      objBhIndex.stgBhIndexe.longitudeDirectionText = this.service.inventoryWellData.locationTab.longitudeDirectionText;
      objBhIndex.stgBhIndexe.longitudeMinutesNbr = this.service.inventoryWellData.locationTab.longitudeMinutesNbr;
      objBhIndex.stgBhIndexe.longitudeSecondsNbr = this.service.inventoryWellData.locationTab.longitudeSecondsNbr;
      objBhIndex.stgBhIndexe.townshipNbr = this.service.inventoryWellData.locationTab.townshipNbr;
      objBhIndex.stgBhIndexe.rangeNbr = this.service.inventoryWellData.locationTab.rangeNbr;
      objBhIndex.stgBhIndexe.sectionNbr = this.service.inventoryWellData.locationTab.sectionNbr;
      objBhIndex.stgBhIndexe.quarterCode = quartCode;
      objBhIndex.stgBhIndexe.documentElevationInFtNbr = this.service.inventoryWellData.locationTab.documentElevationInFtNbr;
      objBhIndex.stgBhIndexe.digitalElevationInFtNbr = this.service.inventoryWellData.locationTab.digitalElevationInFtNbr;
      objBhIndex.stgBhIndexe.demReferenceSourceText = this.service.inventoryWellData.locationTab.demReferenceSourceText;
      objBhIndex.stgBhIndexe.parcelAddressLocationDsc = this.service.inventoryWellData.locationTab.parcelAddressLocationDsc;
      objBhIndex.stgBhIndexe.fgsDrillOpsInd = this.service.inventoryWellData
        .drillingTab.fgsDrillOpsInd
        ? 'Y'
        : 'N';
      objBhIndex.stgBhIndexe.bhDataConfidentialInd = this.service
        .inventoryWellData.bhDataConfidentialInd
        ? 'Y'
        : 'N';
      //drillDate= this.service.inventoryWellData.drillingTab.drillDate,
      objBhIndex.stgBhIndexe.drillDate =
        this.service.inventoryWellData.drillingTab.drillDate != ''
          ? Util.DateFormatFromUI(
              this.service.inventoryWellData.drillingTab.drillDate
            )
          : this.service.inventoryWellData.drillingTab.drillDate;
      objBhIndex.stgBhIndexe.drillYearNbr = this.service.inventoryWellData.drillingTab.drillYearNbr;
      objBhIndex.stgBhIndexe.totalDepthDrilledNbr = this.service.inventoryWellData.drillingTab.totalDepthDrilledNbr;
      objBhIndex.stgBhIndexe.permitNbr = this.service.inventoryWellData.drillingTab.permitNbr;
      (objBhIndex.stgBhIndexe.drillerName = this.service.inventoryWellData.drillingTab.drillerName),
        (objBhIndex.stgBhIndexe.stickUpHeightInFeetNbr = this.service.inventoryWellData.drillingTab.stickUpHeightInFeetNbr);
      objBhIndex.stgBhIndexe.staticWaterLevelFeetNbr = this.service.inventoryWellData.drillingTab.staticWaterLevelFeetNbr;
      objBhIndex.stgBhIndexe.wellYieldCnt = this.service.inventoryWellData.drillingTab.wellYieldCnt;
      objBhIndex.stgBhIndexe.offshoreInd = this.service.inventoryWellData
        .locationTab.offshoreInd
        ? 'Y'
        : 'N';
      (objBhIndex.stgBhIndexe.rangeEastWestInd = this.service.inventoryWellData.locationTab.rangeEastWestInd),
        (objBhIndex.stgBhIndexe.townshipNorthSouthInd = this.service.inventoryWellData.locationTab.townshipNorthSouthInd);

      objBhIndex.stgBhIndexe.latitudeDecimalDegreesNbr = this.service.inventoryWellData.locationTab.latitudeDecimalDegreesNbr;
      objBhIndex.stgBhIndexe.longitudeDecimalDegreesNbr = this.service.inventoryWellData.locationTab.longitudeDecimalDegreesNbr;

      if (this.service.drillDetail.length > 0) {
        objBhIndex.drillDetails = this.service.drillDetail;
      } else {
        objBhIndex.drillDetails = [];
      }
      //
      // add wacsFacilityId for testing
      if (this.service.inventoryWellData.generalTab.wacsFacilityId)
        objBhIndex.stgBhIndexe.wacsFacilityId = this.service.inventoryWellData.generalTab.wacsFacilityId;

      if (this.service.inventoryWellData.generalTab.injectionWellId)
        objBhIndex.stgBhIndexe.injectionWellId = this.service.inventoryWellData.generalTab.injectionWellId;

      if (this.service.inventoryWellData.generalTab.monitorWellTestsite)
        objBhIndex.stgBhIndexe.monitorWellTestsiteId = this.service.inventoryWellData.generalTab.monitorWellTestsite;

      if (this.service.inventoryWellData.locationTab.quadrangleMapCodeKey) {
        objBhIndex.stgBhIndexe.quadrangleMapCode = {
          quadrangleMapKey: this.service.inventoryWellData.locationTab
            .quadrangleMapCodeKey,
        };
      }

      if (this.service.inventoryWellData.drillingTab.drillCompanyCode) {
        objBhIndex.stgBhIndexe.drillCompanyCode = {
          drillCompanyKey: this.service.inventoryWellData.drillingTab
            .drillCompanyCode,
        };
      }

      if (this.service.inventoryWellData.locationTab.countryCodeKey) {
        objBhIndex.stgBhIndexe.countryCode = {
          countryKey: this.service.inventoryWellData.locationTab.countryCodeKey,
        };
      }

      if (this.service.inventoryWellData.deliveries.length > 0) {
        objBhIndex.bhAccessions = [];
        for (
          var i = 0;
          i < this.service.inventoryWellData.deliveries.length;
          i++
        ) {
          var record = this.service.inventoryWellData.deliveries[i];
          var formattedRecord = {
            createTs: record.createTs,
            commentText: record.commentText,
            createUserName: record.createUserName
              ? record.createUserName
              : localStorage.getItem('userID'),
            completionReportReceiptInd: record.completionReportReceiptInd
              ? 'Y'
              : 'N',
            deliveryDate: record.sampleReceivedDate,
            designationAssignDate: '',
            duplicateCheckInd: record.duplicateCheckInd ? 'Y' : 'N',
            packerSampleReceivedInd: record.packerSampleReceivedInd ? 'Y' : 'N',
            processBeginDate: record.processBeginDate,
            processEndDate: record.processEndDate,
            processedBy: record.processedBy,
            sampleDiscardedInd: record.sampleDiscardedInd ? 'Y' : 'N',
            fgsRoomLocCode: {
              fgsRoomLocKey: record.roomId,
            },
            recoveryTypeCode: {
              recoveryTypeKey: record.recoveryTypeKeyId,
            },
            bhSample: {
              createTs: record.createTs,
              sampleTopInFeetNbr: record.sampleTopInFeetNbr,
              bottomFootageNbr: record.bottomFootageNbr,
              sampleCnt: record.sampleCnt,
              averageIntervalNbr: record.averageIntervalNbr,
              missingIntervalInd: record.missingIntervalInd ? 'Y' : 'N',
              missingIntervalText: record.missingIntervalText,
              sampleUnitName: record.sampleUnitName,
              sampleVerifiedBy: record.sampleVerifiedBy,
              sampleVerifiedDate: record.sampleVerifiedDate,
              createUserName: record.createUserName
                ? record.createUserName
                : localStorage.getItem('userID'),
              sampleCommentText: record.sampleCommentText,
            },
          };
          if (record.bhAccessionKey) {
            formattedRecord['bhAccessionKey'] = record.bhAccessionKey;
          }
          if (record.bhSampleKey) {
            formattedRecord['bhSample']['bhSampleKey'] = record.bhSampleKey;
          }
          if (record.stgBhIndexKey) {
            formattedRecord['stgBhIndexKey'] = record.stgBhIndexKey;
          }
          if (record.createTs) {
            formattedRecord['bhSample']['createTs'] = record.createTs;
          }

          objBhIndex.bhAccessions.push(formattedRecord);
        }
      }

      //
      //
      return objBhIndex;
    } else if (this.screenName == 'documentProcessing') {
      //objBhQueue.stgBhQueue.Add(bhInfor);
      //objBhQueue.stgBhIndexe = object;
      var now = new Date();
      var datetime =
        now.getMonth() + 1 + '/' + now.getDate() + '/' + now.getFullYear();
      datetime +=
        ' ' + now.getHours() + ':' + now.getMinutes() + ':' + now.getSeconds();
      let createdDate = datetime;
      if (this.wellTypeKey > 0) {
        objBhQueue.stgBhQueue.stgBhQueueKey = this.wellTypeKey;
        objBhQueue.stgBhQueue.modifyTs = createdDate;
        objBhQueue.stgBhQueue.modifyUserName = localStorage.getItem('userID');
      }
      if (
        Util.getBlankIfIsNull(
          this.service.inventoryWellData.confidentialityExpireDate
        )
      ) {
        objBhQueue.stgBhQueue.confidentialityExpireDate = this.service.inventoryWellData.confidentialityExpireDate;
      }
      //else {
      //  objBhIndex.stgBhQueue.confidentialityExpireDate = "";
      //}
      objBhQueue.stgBhQueue.createUserName = localStorage.getItem('userID');
      objBhQueue.stgBhQueue.createTs = createdDate;
      objBhQueue.stgBhQueue.wellName = this.service.inventoryWellData.generalTab.wellName;
      objBhQueue.stgBhQueue.ownerName = this.service.inventoryWellData.generalTab.ownerName;
      objBhQueue.stgBhQueue.statusDate =
        this.service.inventoryWellData.generalTab.statusDate != ''
          ? Util.DateFormatFromUI(
              this.service.inventoryWellData.generalTab.statusDate
            )
          : this.service.inventoryWellData.generalTab.statusDate;
      objBhQueue.stgBhQueue.wmdSiteId = this.service.inventoryWellData.generalTab.wmdSiteId;
      objBhQueue.stgBhQueue.commentText = this.service.inventoryWellData.generalTab.commentText;
      objBhQueue.stgBhQueue.alternateDesignationText = this.service.inventoryWellData.generalTab.alternateDesignationText;
      objBhQueue.stgBhQueue.fluwidId = this.service.inventoryWellData.generalTab.fluwidId;
      objBhQueue.stgBhQueue.usgsSiteNbr = this.service.inventoryWellData.generalTab.usgsSiteNbr;
      objBhQueue.stgBhQueue.oilAndGasApiNbr = this.service.inventoryWellData.generalTab.oilAndGasApiNbr;
      objBhQueue.stgBhQueue.locationSourceText = this.service.inventoryWellData.locationTab.locationSourceText;
      objBhQueue.stgBhQueue.boreHoleNbr = this.service.inventoryWellData.boreholeNbr;
      objBhQueue.stgBhQueue.latitudeDegreesNbr = this.service.inventoryWellData.locationTab.latitudeDegreesNbr;
      objBhQueue.stgBhQueue.latitudeDirectionText = this.service.inventoryWellData.locationTab.latitudeDirectionText;
      objBhQueue.stgBhQueue.latitudeMinutesNbr = this.service.inventoryWellData.locationTab.latitudeMinutesNbr;
      objBhQueue.stgBhQueue.latitudeSecondsNbr = this.service.inventoryWellData.locationTab.latitudeSecondsNbr;
      objBhQueue.stgBhQueue.longitudeDegreesNbr = this.service.inventoryWellData.locationTab.longitudeDegreesNbr;
      objBhQueue.stgBhQueue.longitudeDirectionText = this.service.inventoryWellData.locationTab.longitudeDirectionText;
      objBhQueue.stgBhQueue.longitudeMinutesNbr = this.service.inventoryWellData.locationTab.longitudeMinutesNbr;
      objBhQueue.stgBhQueue.longitudeSecondsNbr = this.service.inventoryWellData.locationTab.longitudeSecondsNbr;
      objBhQueue.stgBhQueue.townshipNbr = this.service.inventoryWellData.locationTab.townshipNbr;
      objBhQueue.stgBhQueue.rangeNbr = this.service.inventoryWellData.locationTab.rangeNbr;
      objBhQueue.stgBhQueue.sectionNbr = this.service.inventoryWellData.locationTab.sectionNbr;
      objBhQueue.stgBhQueue.quarterCode = quartCode;
      objBhQueue.stgBhQueue.documentElevationInFtNbr = this.service.inventoryWellData.locationTab.documentElevationInFtNbr;
      objBhQueue.stgBhQueue.digitalElevationInFtNbr = this.service.inventoryWellData.locationTab.digitalElevationInFtNbr;
      objBhQueue.stgBhQueue.demReferenceSourceText = this.service.inventoryWellData.locationTab.demReferenceSourceText;
      objBhQueue.stgBhQueue.parcelAddressLocationDsc = this.service.inventoryWellData.locationTab.parcelAddressLocationDsc;
      objBhQueue.stgBhQueue.fgsDrillOpsInd = this.service.inventoryWellData
        .drillingTab.fgsDrillOpsInd
        ? 'Y'
        : 'N';
      objBhQueue.stgBhQueue.bhDataConfidentialInd = this.service
        .inventoryWellData.bhDataConfidentialInd
        ? 'Y'
        : 'N';
      //drillDate= this.service.inventoryWellData.drillingTab.drillDate,
      objBhQueue.stgBhQueue.drillDate =
        this.service.inventoryWellData.drillingTab.drillDate != ''
          ? Util.DateFormatFromUI(
              this.service.inventoryWellData.drillingTab.drillDate
            )
          : this.service.inventoryWellData.drillingTab.drillDate;
      objBhQueue.stgBhQueue.drillYearNbr = this.service.inventoryWellData.drillingTab.drillYearNbr;
      objBhQueue.stgBhQueue.totalDepthDrilledNbr = this.service.inventoryWellData.drillingTab.totalDepthDrilledNbr;
      objBhQueue.stgBhQueue.permitNbr = this.service.inventoryWellData.drillingTab.permitNbr;
      (objBhQueue.stgBhQueue.drillerName = this.service.inventoryWellData.drillingTab.drillerName),
        (objBhQueue.stgBhQueue.stickUpHeightInFeetNbr = this.service.inventoryWellData.drillingTab.stickUpHeightInFeetNbr);
      objBhQueue.stgBhQueue.staticWaterLevelFeetNbr = this.service.inventoryWellData.drillingTab.staticWaterLevelFeetNbr;
      objBhQueue.stgBhQueue.wellYieldCnt = this.service.inventoryWellData.drillingTab.wellYieldCnt;
      objBhQueue.stgBhQueue.offshoreInd = this.service.inventoryWellData
        .locationTab.offshoreInd
        ? 'Y'
        : 'N';
      (objBhQueue.stgBhQueue.rangeEastWestInd = this.service.inventoryWellData.locationTab.rangeEastWestInd),
        (objBhQueue.stgBhQueue.townshipNorthSouthInd = this.service.inventoryWellData.locationTab.townshipNorthSouthInd);

      objBhQueue.stgBhQueue.latitudeDecimalDegreesNbr = this.service.inventoryWellData.locationTab.latitudeDecimalDegreesNbr;
      objBhQueue.stgBhQueue.longitudeDecimalDegreesNbr = this.service.inventoryWellData.locationTab.longitudeDecimalDegreesNbr;

      if (this.service.drillDetail.length > 0) {
        objBhQueue.drillDetails = this.service.drillDetail;
      } else {
        objBhQueue.drillDetails = [];
      }

      if (this.service.inventoryWellData.generalTab.wacsFacilityId)
        objBhQueue.stgBhQueue.wacsFacilityId = this.service.inventoryWellData.generalTab.wacsFacilityId;

      if (this.service.inventoryWellData.generalTab.injectionWellId)
        objBhQueue.stgBhQueue.injectionWellId = this.service.inventoryWellData.generalTab.injectionWellId;

      if (this.service.inventoryWellData.generalTab.monitorWellTestsite)
        objBhQueue.stgBhQueue.monitorWellTestsiteId = this.service.inventoryWellData.generalTab.monitorWellTestsite;

      if (this.service.inventoryWellData.locationTab.quadrangleMapCodeKey) {
        objBhQueue.stgBhQueue.quadrangleMapCode = {
          quadrangleMapKey: this.service.inventoryWellData.locationTab
            .quadrangleMapCodeKey,
        };
      }

      if (this.service.inventoryWellData.drillingTab.drillCompanyCode) {
        objBhQueue.stgBhQueue.drillCompanyCode = {
          drillCompanyKey: this.service.inventoryWellData.drillingTab
            .drillCompanyCode,
        };
      }

      if (this.service.inventoryWellData.locationTab.countryCodeKey) {
        objBhQueue.stgBhQueue.countryCode = {
          countryKey: this.service.inventoryWellData.locationTab.countryCodeKey,
        };
      }

      if (this.service.inventoryWellData.deliveries.length > 0) {
        objBhQueue.docAccessions = [];
        for (
          var i = 0;
          i < this.service.inventoryWellData.deliveries.length;
          i++
        ) {
          var record = this.service.inventoryWellData.deliveries[i];
          var formattedDocRecord = {
            commentText: record.commentText,
            createUserName: record.createUserName
              ? record.createUserName
              : localStorage.getItem('userID'),
            deliveryDate: record.sampleReceivedDate,
            // digitalStorageFileName: '',
            // digitalSubfolderPathText: '',
            docPhysicalLocationText: record.docPhysicalLocationText,
            documentDate: record.sampleReceivedDate,
            documentDiscardedInd: record.documentDiscardedInd ? 'Y' : 'N',
            documentFormatName: record.documentFormatName,
            duplicateCheckInd: record.duplicateCheckInd ? 'Y' : 'N',
            multipleRecordInd: record.multipleRecordInd ? 'Y' : 'N',
            conditionKey: record.conditionCode,
            docTypeCode: {
              docTypeKey: record.docTypeKey,
            },
            // fileStorePathCode: {
            //   fileStorePathKey: record.roomId,
            // },
            processBeginDate: record.processBeginDate,
            processEndDate: record.processEndDate,
            processedBy: record.processedBy,
            docVerifiedBy: record.docVerifiedBy,
            docVerifiedDate: record.docVerifiedDate,
          };
          objBhQueue.docAccessions.push(formattedDocRecord);
        }
      }

      return objBhQueue;
    }
  }
}
