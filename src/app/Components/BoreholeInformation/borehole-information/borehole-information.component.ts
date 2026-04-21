import { Component, OnInit } from '@angular/core';
import { Constants } from '@constant/app.constants';
import { Location } from '@angular/common';
import { Router, ActivatedRoute, ActivationStart } from '@angular/router';
import { BoreholeInformationService } from '@components/BoreholeInformation/borehole-information.service';
import { BoreholeInformationModel } from '@components/BoreholeInformation/Model/borehole-information-model';
import { UserRoleEnum } from '@constant/userRoleEnum';
import { Util } from '@util/app.util';
import { ToastrService } from 'ngx-toastr';
//import { debug } from 'util';

@Component({
    selector: 'app-borehole-information',
    templateUrl: './borehole-information.component.html',
    styles: [],
    standalone: false
})
export class BoreholeInformationComponent implements OnInit {
  public screenName;
  public inventoryWellData: any;
  UserRoleEnum = UserRoleEnum;
  public wellTypeKey = '0';
  public wellInfo: any;
  public DatePickerOptions = new Constants().globaldatePickerConfig;
  generalTabError: any[];
  locationTabError: any[];
  drillingTabError: any[];
  logsTabError: any[];
  conflictsTabError: any[];
  archiveTabError: any[];
  samplesTabError: any[];
  appConstant = new Constants();
  onlyNumbersAllow: RegExp = new RegExp(/^[1-9][0-9]*$/);
  onlyDegreeMinute: RegExp = new RegExp(/^[+-]?[0-9]{0,2}?$/);
  onlySecondAllow: RegExp = new RegExp(/^[+-]?[0-9]{0,2}(\.[0-9]{0,6})?$/);
  onlyDegreeLongAllow: RegExp = new RegExp(/^[+-]?[0-9]{0,3}?$/);
  onlyFiveNumberAllow: RegExp = new RegExp(/^[+-]?[0-9]{0,5}?$/);
  onlySevenNumberAllow: RegExp = new RegExp(/^[+-]?[0-9]{0,5}(\.[0-9]{0,2})?$/);
  onlyFourDigitAllow: RegExp = new RegExp(/^\d{4}$/);
  // public boreholeInformationModel: BoreholeInformationModel;
  public data: BoreholeInformationModel;
  public bhDataConfidentialInd;
  public confidentialityExpireDate;
  public killfields: boolean = false;
  loadInViewOrEdit: boolean;

  role = localStorage.getItem('role');
  canView = this.role && ['Repository Manager'].indexOf(this.role) < 0;

  constructor(
    public location: Location,
    public toastrService: ToastrService,
    public activatedRoute: ActivatedRoute,
    public service: BoreholeInformationService,
    public router: Router
  ) {}

  ngOnInit() {
    this.activatedRoute.params.subscribe((param) => {
      this.wellTypeKey = param.id;
      this.screenName = param.name;
    });
    this.wellInfo = {
      key: this.wellTypeKey ? this.wellTypeKey : 0,
      screenName: this.screenName,
    };
    // this.inventoryWellData = new BoreholeInformationModel();
    this.fetchInventoryWellDetail();
    this.data = new BoreholeInformationModel();
    if (this.screenName == 'AdditionalWell') {
      this.loadInViewOrEdit =
        localStorage.getItem('loadInViewOrEditRAW') == 'true';
    }
  }

  fetchInventoryWellDetail() {
    this.service
      .getInventoryWellDetail(this.screenName, this.wellTypeKey)
      .then((response) => {
        if (response) {
          this.inventoryWellData = new BoreholeInformationModel(response);
          if (this.inventoryWellData.locationTab.countryCodeKey !== 'USA') {
            this.inventoryWellData.locationTab.offshoreInd = true;
          }
          this.bhDataConfidentialInd = this.inventoryWellData.bhDataConfidentialInd;
          this.confidentialityExpireDate = this.inventoryWellData.confidentialityExpireDate;
          this.wellInfo.boreholeNbr = this.inventoryWellData.boreholeNbr;
        }
      });
  }

  updateBoreholeInformation() {
    this.service
      .updateInventoryWellDetails(
        this.inventoryWellData.getDataForSave(),
        this.wellInfo.screenName
      )
      .then((response) => {});
  }

  receiveMessage(inventoryWellDataParam) {
    this.inventoryWellData = inventoryWellDataParam;
    this.inventoryWellData.bhDataConfidentialInd = this.bhDataConfidentialInd;
    this.inventoryWellData.confidentialityExpireDate = this.confidentialityExpireDate;
    this.generalTabError = [];
    this.locationTabError = [];
    this.drillingTabError = [];
    this.logsTabError = [];
    this.conflictsTabError = [];
    this.archiveTabError = [];
    this.samplesTabError = [];
    let isError = false;

    if (
      this.inventoryWellData.bhDataConfidentialInd &&
      this.inventoryWellData.confidentialityExpireDate == null
    ) {
      isError = true;
    }
    //General Tab
    if (this.inventoryWellData.generalTab.wellName == '') {
      let message = 'Well Name ' + this.appConstant.requiredFieldErrorMsg;
      this.generalTabError.push(message);
      isError = true;
    }

    // if (this.inventoryWellData.generalTab.fgsProgramAreaCodeKey == '') {
    //   let message = 'Program Area ' + this.appConstant.requiredFieldErrorMsg;
    //   this.generalTabError.push(message);
    //   isError = true;
    // }
    // if (this.inventoryWellData.generalTab.internalProject == '') {
    //   let message =
    //     'Initial Purpose/Project ' + this.appConstant.requiredFieldErrorMsg;
    //   this.generalTabError.push(message);
    //   isError = true;
    // }
    //End General Tab

    //Location Tab
    if (
      this.inventoryWellData.locationTab.offshoreInd != true &&
      this.inventoryWellData.locationTab.countryCodeKey == 'USA' &&
      this.inventoryWellData.locationTab.apiStateCodeKey == ''
    ) {
      let message = 'State/Territory ' + this.appConstant.requiredFieldErrorMsg;
      this.locationTabError.push(message);
      isError = true;
    }
    if (
      this.inventoryWellData.locationTab.offshoreInd != true &&
      this.inventoryWellData.locationTab.countryCodeKey == 'USA' &&
      this.inventoryWellData.locationTab.apiStateCodeKey == 'FL' &&
      this.inventoryWellData.locationTab.apiCountyCodeKey == ''
    ) {
      let message =
        'County / 250K Quad ' + this.appConstant.requiredFieldErrorMsg;
      this.locationTabError.push(message);
      isError = true;
    }

    if (
      (!Util.isValid(this.inventoryWellData.locationTab.latitudeDegreesNbr) ||
      !Util.isValid(this.inventoryWellData.locationTab.latitudeMinutesNbr) ||
      !Util.isValid(this.inventoryWellData.locationTab.latitudeSecondsNbr) ||
      !Util.isValid(this.inventoryWellData.locationTab.latitudeDirectionText)) &&
      (!Util.isValid(this.inventoryWellData.locationTab.townshipNbr) ||
      !Util.isValid(this.inventoryWellData.locationTab.townshipNorthSouthInd) ||
      !Util.isValid(this.inventoryWellData.locationTab.rangeNbr) ||
      !Util.isValid(this.inventoryWellData.locationTab.rangeEastWestInd)) &&
      !this.inventoryWellData.locationTab.offshoreInd
    ) {
      let message =
        'Latitude or TRS Location ' + this.appConstant.requiredFieldErrorMsg;
      this.locationTabError.push(message);
      isError = true;
    }
    if (
      (!Util.isValid(this.inventoryWellData.locationTab.longitudeDegreesNbr) ||
      !Util.isValid(this.inventoryWellData.locationTab.longitudeMinutesNbr) ||
      !Util.isValid(this.inventoryWellData.locationTab.longitudeSecondsNbr) ||
      !Util.isValid(this.inventoryWellData.locationTab.longitudeDirectionText)) &&
      (!Util.isValid(this.inventoryWellData.locationTab.townshipNbr) ||
      !Util.isValid(this.inventoryWellData.locationTab.townshipNorthSouthInd) ||
      !Util.isValid(this.inventoryWellData.locationTab.rangeNbr) ||
      !Util.isValid(this.inventoryWellData.locationTab.rangeEastWestInd)) &&
      !this.inventoryWellData.locationTab.offshoreInd
    ) {
      let message =
        'Longitude or TRS Location ' + this.appConstant.requiredFieldErrorMsg;
      this.locationTabError.push(message);
      isError = true;
    }
    if (
      (!Util.isValid(this.inventoryWellData.locationTab.townshipNbr) ||
      !Util.isValid(this.inventoryWellData.locationTab.townshipNorthSouthInd)) &&
      (!Util.isValid(this.inventoryWellData.locationTab.longitudeDegreesNbr) ||
      !Util.isValid(this.inventoryWellData.locationTab.longitudeMinutesNbr) ||
      !Util.isValid(this.inventoryWellData.locationTab.longitudeSecondsNbr) ||
      !Util.isValid(this.inventoryWellData.locationTab.longitudeDirectionText)) &&
      (!Util.isValid(this.inventoryWellData.locationTab.latitudeDegreesNbr) ||
      !Util.isValid(this.inventoryWellData.locationTab.latitudeMinutesNbr) ||
      !Util.isValid(this.inventoryWellData.locationTab.latitudeSecondsNbr) ||
      !Util.isValid(this.inventoryWellData.locationTab.latitudeDirectionText)) &&
      !this.inventoryWellData.locationTab.offshoreInd
    ) {
      let message =
        'Latitude/Longitude or Township ' +
        this.appConstant.requiredFieldErrorMsg;
      this.locationTabError.push(message);
      isError = true;
    }
    if (
      (!Util.isValid(this.inventoryWellData.locationTab.rangeNbr) ||
      !Util.isValid(this.inventoryWellData.locationTab.rangeEastWestInd)) &&
      (!Util.isValid(this.inventoryWellData.locationTab.longitudeDegreesNbr) ||
      !Util.isValid(this.inventoryWellData.locationTab.longitudeMinutesNbr) ||
      !Util.isValid(this.inventoryWellData.locationTab.longitudeSecondsNbr) ||
      !Util.isValid(this.inventoryWellData.locationTab.longitudeDirectionText)) &&
      (!Util.isValid(this.inventoryWellData.locationTab.latitudeDegreesNbr) ||
      !Util.isValid(this.inventoryWellData.locationTab.latitudeMinutesNbr) ||
      !Util.isValid(this.inventoryWellData.locationTab.latitudeSecondsNbr) ||
      !Util.isValid(this.inventoryWellData.locationTab.latitudeDirectionText)) &&
      !this.inventoryWellData.locationTab.offshoreInd
    ) {
      let message =
        'Latitude/Longitude or Range ' + this.appConstant.requiredFieldErrorMsg;
      this.locationTabError.push(message);
      isError = true;
    }
    //latitute
    if (this.inventoryWellData.locationTab.latitudeDegreesNbr != '') {
      if (
        !this.onlyDegreeMinute.test(
          this.inventoryWellData.locationTab.latitudeDegreesNbr
        )
      ) {
        let message =
          'In Latitude Degree Number, ' + this.appConstant.validationLatLngMsg;
        this.locationTabError.push(message);
        isError = true;
      } else {
        if (
          !(
            parseInt(this.inventoryWellData.locationTab.latitudeDegreesNbr) < 90
          )
        ) {
          let message = this.appConstant.validationLat_DMsg;
          this.locationTabError.push(message);
          isError = true;
        }
      }
    }
    if (this.inventoryWellData.locationTab.latitudeMinutesNbr != '') {
      if (
        !this.onlySecondAllow.test(
          this.inventoryWellData.locationTab.latitudeMinutesNbr
        )
      ) {
        let message =
          'In Latitude Minute Number, ' + this.appConstant.validation8_6Msg;
        this.locationTabError.push(message);
        isError = true;
      } else {
        if (
          !(
            parseInt(this.inventoryWellData.locationTab.latitudeMinutesNbr) < 60
          )
        ) {
          let message = this.appConstant.validationLat_MMsg;
          this.locationTabError.push(message);
          isError = true;
        }
      }
    }
    if (this.inventoryWellData.locationTab.latitudeSecondsNbr != '') {
      if (
        !this.onlySecondAllow.test(
          this.inventoryWellData.locationTab.latitudeSecondsNbr
        )
      ) {
        let message =
          'In Latitude Seconds Number, ' + this.appConstant.validation8_6Msg;
        this.locationTabError.push(message);
        isError = true;
      } else {
        if (
          !(
            parseInt(this.inventoryWellData.locationTab.latitudeSecondsNbr) < 60
          )
        ) {
          this.locationTabError.push(this.appConstant.validationLat_SMsg);
          isError = true;
        }
      }
    }
    //end latitute

    //Longitude
    if (this.inventoryWellData.locationTab.longitudeDegreesNbr != '') {
      if (
        !this.onlyDegreeLongAllow.test(
          this.inventoryWellData.locationTab.longitudeDegreesNbr
        )
      ) {
        let message =
          'In Longitude Degree Number, ' + this.appConstant.validationLatLngMsg;
        this.locationTabError.push(message);
        isError = true;
      } else {
        if (
          !(
            parseInt(this.inventoryWellData.locationTab.longitudeDegreesNbr) <
            180
          )
        ) {
          let message = this.appConstant.validationLong_DMsg;
          this.locationTabError.push(message);
          isError = true;
        }
      }
    }
    if (this.inventoryWellData.locationTab.longitudeMinutesNbr != '') {
      if (
        !this.onlySecondAllow.test(
          this.inventoryWellData.locationTab.longitudeMinutesNbr
        )
      ) {
        let message =
          'In Longitude Minute Number, ' + this.appConstant.validation8_6Msg;
        this.locationTabError.push(message);
        isError = true;
      } else {
        if (
          !(
            parseInt(this.inventoryWellData.locationTab.longitudeMinutesNbr) <
            60
          )
        ) {
          let message = this.appConstant.validationLong_MMsg;
          this.locationTabError.push(message);
          isError = true;
        }
      }
    }
    if (this.inventoryWellData.locationTab.longitudeSecondsNbr != '') {
      if (
        !this.onlySecondAllow.test(
          this.inventoryWellData.locationTab.longitudeSecondsNbr
        )
      ) {
        let message =
          'In Longitude Second Number, ' + this.appConstant.validation8_6Msg;
        this.locationTabError.push(message);
        isError = true;
      } else {
        if (
          !(
            parseInt(this.inventoryWellData.locationTab.longitudeSecondsNbr) <
            60
          )
        ) {
          this.locationTabError.push(this.appConstant.validationLong_SMsg);
          isError = true;
        }
      }
    }
    //End Longitude

    if (this.inventoryWellData.locationTab.townshipNbr != '') {
      if (
        !this.onlyFiveNumberAllow.test(
          this.inventoryWellData.locationTab.townshipNbr
        )
      ) {
        let message = 'Township ' + this.appConstant.validation5_0Msg;
        this.locationTabError.push(message);
        isError = true;
      }
    }
    if (this.inventoryWellData.locationTab.rangeNbr != '') {
      if (
        !this.onlyFiveNumberAllow.test(
          this.inventoryWellData.locationTab.rangeNbr
        )
      ) {
        let message = 'Range ' + this.appConstant.validation5_0Msg;
        this.locationTabError.push(message);
        isError = true;
      }
    }

    if (this.inventoryWellData.locationTab.sectionNbr != '') {
      if (
        !this.onlyFiveNumberAllow.test(
          this.inventoryWellData.locationTab.sectionNbr
        )
      ) {
        let message = 'Section ' + this.appConstant.validation5_0Msg;
        this.locationTabError.push(message);
        isError = true;
      }
    }

    if (this.inventoryWellData.locationTab.locationSourceText == '') {
      let message = 'Location Source ' + this.appConstant.requiredFieldErrorMsg;
      this.locationTabError.push(message);
      isError = true;
    }

    if (this.inventoryWellData.locationTab.acqMethodCodeHorizKey == '') {
      let message =
        'Horizontal Method ' + this.appConstant.requiredFieldErrorMsg;
      this.locationTabError.push(message);
      isError = true;
    }
    //End Location Tab

    //Begin Drilling Tab
    if (this.inventoryWellData.drillingTab.drillYearNbr == '') {
      let message = 'Completion Year ' + this.appConstant.requiredFieldErrorMsg;
      this.drillingTabError.push(message);
      isError = true;
    }
    if (
      /^[0-9]{0,4}(\.[0-9]{0,2})?$/g.exec(
        this.inventoryWellData.drillingTab.stickUpHeightInFeetNbr
      ) == null
    ) {
      let message = 'Stick Up Height: ' + this.appConstant.validation6_2Msg;
      this.drillingTabError.push(message);
      isError = true;
    }
    if (
      /^[+-]?[0-9]{0,4}(\.[0-9]{0,2})?$/g.exec(
        this.inventoryWellData.drillingTab.staticWaterLevelFeetNbr
      ) == null
    ) {
      let message = 'Static Water Level: ' + this.appConstant.validation6_2Msg;
      this.drillingTabError.push(message);
      isError = true;
    }
    if (
      /^[0-9]{0,6}(\.[0-9]{0,2})?$/g.exec(
        this.inventoryWellData.drillingTab.wellYieldCnt
      ) == null
    ) {
      let message = 'Yield (Gpm): ' + this.appConstant.validation8_2Msg;
      this.drillingTabError.push(message);
      isError = true;
    }
    //End Drilling Tab

    if (!isError) {
      this.service
        .updateInventoryWellDetails(
          this.data.getDataForSave(
            this.inventoryWellData,
            this.wellInfo.screenName
          ),
          this.wellInfo.screenName
        )
        .then(
          (response) => {
            this.toastrService.success(
              response.Message,
              this.appConstant.DataSaveSucessMsg
            );
          },
          (error) => {
            this.toastrService.error(this.appConstant.DataSaveFailureMsg);
          }
        );
    }
  }
}
