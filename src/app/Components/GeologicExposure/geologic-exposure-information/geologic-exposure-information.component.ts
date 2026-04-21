import {Component, OnInit} from '@angular/core';
import {Constants} from '@constant/app.constants';
import {Location} from '@angular/common';
import {Router, ActivatedRoute, ActivationStart} from '@angular/router';
import {GeologicExposureService} from '@components/GeologicExposure/geologic-exposure.service';
import {GeologicExposureInformationModel} from '@components/GeologicExposure/Model/geologic-exposure-information.model';
import {GeologicExposureGeneralTabModel} from '@components/GeologicExposure/geologic-exposure-general-tab/geologic-exposure-general-tab-model';
import {GeologicExposureLocationTabModel} from '@components/GeologicExposure/geologic-exposure-location-tab/geologic-exposure-location-tab-model';
import {Util} from '@util/app.util';
import {UserRoleEnum} from '@constant/userRoleEnum';
import {ToastrService} from 'ngx-toastr';
//import {CacheService} from 'ng2-cache';
import { CacheService } from '@services/cache.service';

@Component({
    selector: 'app-geologic-exposure-information',
    templateUrl: './geologic-exposure-information.component.html',
    standalone: false
})
export class GeologicExposureInformationComponent implements OnInit {
  public appConstant = new Constants();
  public geologicExposureData = {} as GeologicExposureInformationModel;
  onlyNumbersAllow: RegExp = new RegExp(/^\d*[1-9]\d*$/);
  onlyDegreeMinute: RegExp = new RegExp(/^[+-]?[0-9]{0,2}?$/);
  onlySecondAllow: RegExp = new RegExp(/^[+-]?[0-9]{0,2}(\.[0-9]{0,6})?$/);
  onlyDegreeLongAllow: RegExp = new RegExp(/^[+-]?[0-9]{0,3}?$/);
  onlyFiveNumberAllow: RegExp = new RegExp(/^[+-]?[0-9]{0,5}?$/);
  onlySevenNumberAllow: RegExp = new RegExp(/^[+-]?[0-9]{0,5}(\.[0-9]{0,2})?$/);
  onlyFourDigitAllow: RegExp = new RegExp(/^\d{4}$/);
  geologicExposIndexKey: string;
  public DatePickerOptions = new Constants().GobalDatePickerConfig;
  generalTabError: any[];
  locationTabError: any[];
  analysisTabEror: any[];
  UserRoleEnum = UserRoleEnum;
  public roles: any[];

  constructor(
    public location: Location,
    public activatedRoute: ActivatedRoute,
    public service: GeologicExposureService,
    public router: Router,
    public toastrService: ToastrService,
    public cache: CacheService
  ) {
  }

  ngOnInit() {
    this.roles = this.cache.get('userRoles');
    this.service.geologicExposureData = new GeologicExposureInformationModel();
    this.activatedRoute.params.subscribe((param) => {
      this.geologicExposIndexKey = param.id;
    });

    //this.geologicExposureData.generalTab = {} as GeologicExposureGeneralTabModel;
    //this.geologicExposureData.locationTab = new GeologicExposureLocationTabModel();
  }

  parseInt(param) {
    return parseInt(param);
  }

  ngAfterViewInit() {
    this.fetchGeologicExposureDetail();
  }

  get fetchGeologicExposureDetailWithThisBinding() {
    return this.fetchGeologicExposureDetail.bind(this);
  }

  fetchGeologicExposureDetail() {
    if (this.geologicExposIndexKey) {
      this.service
        .getGeGeneralDetail(this.geologicExposIndexKey)
        .then((response) => {
          if (response) {
            this.service
              .getPublications(this.geologicExposIndexKey)
              .then((pubData) => {
                this.service.geologicExposureData = new GeologicExposureInformationModel(
                  response
                );

                this.service.geologicExposureData.generalTab.publicationArray =
                  pubData['contents'];
                this.service.geologicExposureData.generalTab.publicationType =
                  `${this.service.geologicExposureData.generalTab.publicationArray.length} records: ` +
                  this.service.geologicExposureData.generalTab.publicationArray
                    .map(
                      (publication) =>
                        `${publication.internalPublicationKey} - ${publication.titleText}`
                    )
                    .join(', ');
              });
          } else {
            // this.router.navigate([
            //   '/GeologicExposureSummary/' + this.geologicExposIndexKey,
            // ]);
          }
        });
    }
  }

  receiveMessage($event) {
    this.generalTabError = [];
    this.locationTabError = [];
    this.analysisTabEror = [];
    let isError = false;

    //General Tab
    //Todo  - Change object

    // if (this.service.geologicExposureData.generalTab.exposureNbr == '') {
    //   let message = 'Exposure ID ' + this.appConstant.requiredFieldErrorMsg;
    //   this.generalTabError.push(message);
    //   isError = true;
    // }

    if (this.service.geologicExposureData.generalTab.shortName.trim() == '') {
      let message = 'Site Name ' + this.appConstant.requiredFieldErrorMsg;
      this.generalTabError.push(message);
      isError = true;
    }

    if (
      this.service.geologicExposureData.generalTab.geologicExposTypeKey == '' ||
      this.service.geologicExposureData.generalTab.geologicExposTypeKey == '0'
    ) {
      let message = 'Exposure Type ' + this.appConstant.requiredFieldErrorMsg;
      this.generalTabError.push(message);
      isError = true;
    }

    if (
      this.service.geologicExposureData.generalTab.geologicExposStatusKey ==
      '' ||
      this.service.geologicExposureData.generalTab.geologicExposStatusKey == '0'
    ) {
      let message = 'Exposure Status ' + this.appConstant.requiredFieldErrorMsg;
      this.generalTabError.push(message);
      isError = true;
    }
    //End General Tab

    //Location Tab
    if (this.service.geologicExposureData.locationTab.countryKey == 'USA') {
      if (
        this.service.geologicExposureData.locationTab.apiStateCodeKey == '0' ||
        this.service.geologicExposureData.locationTab.apiStateCodeKey == ''
      ) {
        let message =
          'State/Territory ' + this.appConstant.requiredFieldErrorMsg;
        this.locationTabError.push(message);
        isError = true;
      }
    }

    if (this.service.geologicExposureData.locationTab.apiStateCodeKey == 'FL') {
      if (
        this.service.geologicExposureData.locationTab.apiCountyKey == '0' ||
        this.service.geologicExposureData.locationTab.apiCountyKey == '' ||
        this.service.geologicExposureData.locationTab.apiCountyKey == '-1'
      ) {
        let message =
          'County / 250K Quad ' + this.appConstant.requiredFieldErrorMsg;
        this.locationTabError.push(message);
        isError = true;
      }
    }

    /* if (
      this.service.geologicExposureData.locationTab.latitudeDegreesNbr == '' ||
      this.service.geologicExposureData.locationTab.latitudeMinutesNbr == '' ||
      this.service.geologicExposureData.locationTab.latitudeSecondsNbr == '' ||
      this.service.geologicExposureData.locationTab.latitudeDirectionText == ''
    ) {
      let message = 'Latitude ' + this.appConstant.requiredFieldErrorMsg;
      this.locationTabError.push(message);
      isError = true;
    }
    if (
      this.service.geologicExposureData.locationTab.longitudeDegreesNbr == '' ||
      this.service.geologicExposureData.locationTab.longitudeMinutesNbr == '' ||
      this.service.geologicExposureData.locationTab.longitudeSecondsNbr == '' ||
      this.service.geologicExposureData.locationTab.longitudeDirectionText == ''
    ) {
      let message = 'Longitude ' + this.appConstant.requiredFieldErrorMsg;
      this.locationTabError.push(message);
      isError = true;
    }
    //latitute
    if (
      this.service.geologicExposureData.locationTab.latitudeDegreesNbr != ''
    ) {
      if (
        !this.onlyDegreeMinute.test(
          this.service.geologicExposureData.locationTab.latitudeDegreesNbr
        )
      ) {
        let message =
          'In Latitude Degree Number, ' + this.appConstant.validation2_0Msg;
        this.locationTabError.push(message);
        isError = true;
      }
    }
    if (
      this.service.geologicExposureData.locationTab.latitudeMinutesNbr != ''
    ) {
      if (
        !this.onlyDegreeMinute.test(
          this.service.geologicExposureData.locationTab.latitudeMinutesNbr
        )
      ) {
        let message =
          'In Latitude Minute Number, ' + this.appConstant.validation2_0Msg;
        this.locationTabError.push(message);
        isError = true;
      }
    }
    if (
      this.service.geologicExposureData.locationTab.latitudeSecondsNbr != ''
    ) {
      if (
        !this.onlySecondAllow.test(
          this.service.geologicExposureData.locationTab.latitudeSecondsNbr
        )
      ) {
        let message =
          'In Latitude Seconds Number, ' + this.appConstant.validation6_4Msg;
        this.locationTabError.push(message);
        isError = true;
      }
    }
    //end latitute

    //Longitude
    if (
      this.service.geologicExposureData.locationTab.longitudeDegreesNbr != ''
    ) {
      if (
        !this.onlyDegreeLongAllow.test(
          this.service.geologicExposureData.locationTab.longitudeDegreesNbr
        )
      ) {
        let message =
          'In Longitude Degree Number, ' + this.appConstant.validation3_0Msg;
        this.locationTabError.push(message);
        isError = true;
      }
    }
    if (
      this.service.geologicExposureData.locationTab.longitudeMinutesNbr != ''
    ) {
      if (
        !this.onlyDegreeMinute.test(
          this.service.geologicExposureData.locationTab.longitudeMinutesNbr
        )
      ) {
        let message =
          'In Longitude Degree Number, ' + this.appConstant.validation2_0Msg;
        this.locationTabError.push(message);
        isError = true;
      }
    }
    if (
      this.service.geologicExposureData.locationTab.longitudeSecondsNbr != ''
    ) {
      if (
        !this.onlySecondAllow.test(
          this.service.geologicExposureData.locationTab.longitudeSecondsNbr
        )
      ) {
        let message =
          'In Longitude Minute Number, ' + this.appConstant.validation6_4Msg;
        this.locationTabError.push(message);
        isError = true;
      }
    }
    //End Longitude
    if (
      this.service.geologicExposureData.locationTab.fgsDatumCodeKeyHoriz ==
        '0' ||
      this.service.geologicExposureData.locationTab.fgsDatumCodeKeyHoriz == ''
    ) {
      let message =
        'Horizontal Datum ' + this.appConstant.requiredFieldErrorMsg;
      this.locationTabError.push(message);
      isError = true;
    }
    if(
      this.service.geologicExposureData.locationTab.townshipNbr &&
      this.service.geologicExposureData.locationTab.townshipNorthSouthInd &&
      this.service.geologicExposureData.locationTab.rangeNbr &&
      this.service.geologicExposureData.locationTab.rangeEastWestInd &&
      this.service.geologicExposureData.locationTab.sectionNbr
    ) {
      let message = '';
    } else if (
      this.service.geologicExposureData.locationTab.townshipNbr &&
      this.service.geologicExposureData.locationTab.townshipNorthSouthInd &&
      this.service.geologicExposureData.locationTab.rangeNbr &&
      this.service.geologicExposureData.locationTab.rangeEastWestInd &&
      this.service.geologicExposureData.locationTab.sectionNbr
    ) {
      let message = '';
    } else {
      let message =
        'TRS Location: Township, Direction, Range, Direction and Section must be complete or empty.';
      this.locationTabError.push(message);
      isError = true;
    } */
    //latitute
    if (
      this.service.geologicExposureData.locationTab.latitudeDegreesNbr != ''
    ) {
      if (
        !this.onlyDegreeMinute.test(
          this.service.geologicExposureData.locationTab.latitudeDegreesNbr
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
              this.service.geologicExposureData.locationTab.latitudeDegreesNbr
            ) < 90
          )
        ) {
          let message = this.appConstant.validationLat_DMsg;
          this.locationTabError.push(message);
          isError = true;
        }
      }
    }
    if (this.service.geologicExposureData.locationTab.latitudeMinutesNbr != '' &&
      this.service.geologicExposureData.locationTab.latitudeMinutesNbr != null) {
      if (
        !this.onlySecondAllow.test(
          this.service.geologicExposureData.locationTab.latitudeMinutesNbr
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
              this.service.geologicExposureData.locationTab.latitudeMinutesNbr
            ) < 60
          )
        ) {
          let message = this.appConstant.validationLat_MMsg;
          this.locationTabError.push(message);
          isError = true;
        }
      }
    }
    if (
      this.service.geologicExposureData.locationTab.latitudeSecondsNbr != ''
    ) {
      if (
        !this.onlySecondAllow.test(
          this.service.geologicExposureData.locationTab.latitudeSecondsNbr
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
              this.service.geologicExposureData.locationTab.latitudeSecondsNbr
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
    if (
      this.service.geologicExposureData.locationTab.longitudeDegreesNbr != ''
    ) {
      if (
        !this.onlyDegreeLongAllow.test(
          this.service.geologicExposureData.locationTab.longitudeDegreesNbr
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
              this.service.geologicExposureData.locationTab.longitudeDegreesNbr
            ) < 180
          )
        ) {
          let message = this.appConstant.validationLong_DMsg;
          this.locationTabError.push(message);
          isError = true;
        }
      }
    }
    if (
      this.service.geologicExposureData.locationTab.longitudeMinutesNbr != ''
    ) {
      if (
        !this.onlySecondAllow.test(
          this.service.geologicExposureData.locationTab.longitudeMinutesNbr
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
              this.service.geologicExposureData.locationTab.longitudeMinutesNbr
            ) < 60
          )
        ) {
          let message = this.appConstant.validationLong_MMsg;
          this.locationTabError.push(message);
          isError = true;
        }
      }
    }
    if (
      this.service.geologicExposureData.locationTab.longitudeSecondsNbr != ''
    ) {
      if (
        !this.onlySecondAllow.test(
          this.service.geologicExposureData.locationTab.longitudeSecondsNbr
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
              this.service.geologicExposureData.locationTab.longitudeSecondsNbr
            ) < 60
          )
        ) {
          this.locationTabError.push(this.appConstant.validationLong_SMsg);
          isError = true;
        }
      }
    }

    if (
      this.service.geologicExposureData.locationTab.latitudeDegreesNbr === '' &&
      this.service.geologicExposureData.locationTab.latitudeMinutesNbr === '' &&
      this.service.geologicExposureData.locationTab.latitudeSecondsNbr === '' &&
      this.service.geologicExposureData.locationTab.latitudeDirectionText ===
      '' &&
      this.service.geologicExposureData.locationTab.longitudeDegreesNbr === '' &&
      this.service.geologicExposureData.locationTab.longitudeMinutesNbr === '' &&
      this.service.geologicExposureData.locationTab.longitudeSecondsNbr === '' &&
      this.service.geologicExposureData.locationTab.longitudeDirectionText ===
      '' &&
      this.service.geologicExposureData.locationTab.fgsDatumCodeKeyHoriz === ''
    ) {
      let message = '';
    } else if (
      ((this.service.geologicExposureData.locationTab.latitudeDegreesNbr != '') ||
        this.service.geologicExposureData.locationTab.latitudeMinutesNbr != '' ||
        this.service.geologicExposureData.locationTab.latitudeSecondsNbr != '') &&
      this.service.geologicExposureData.locationTab.latitudeDirectionText != '' &&
      (this.service.geologicExposureData.locationTab.longitudeDegreesNbr != '' ||
        this.service.geologicExposureData.locationTab.longitudeMinutesNbr != '' ||
        this.service.geologicExposureData.locationTab.longitudeSecondsNbr != '') &&
      this.service.geologicExposureData.locationTab.longitudeDirectionText !=
      '' &&
      this.service.geologicExposureData.locationTab.fgsDatumCodeKeyHoriz != ''
    ) {
      if (this.service.geologicExposureData.locationTab.latitudeDegreesNbr === '0' ||
        this.service.geologicExposureData.locationTab.latitudeMinutesNbr === '0' ||
        this.service.geologicExposureData.locationTab.latitudeSecondsNbr === '0' ||
        this.service.geologicExposureData.locationTab.longitudeDegreesNbr === '0' ||
        this.service.geologicExposureData.locationTab.longitudeMinutesNbr === '0' ||
        this.service.geologicExposureData.locationTab.longitudeSecondsNbr === '0') {

        let message =
          'A Latitude and Longitude cannot have value 0 (zero), or they must all be blank.';
        this.locationTabError.push(message);
        isError = true;
      } else {
        let message = '';
      }
    } else {

      if (this.service.geologicExposureData.locationTab.latitudeDegreesNbr === '0' ||
        this.service.geologicExposureData.locationTab.latitudeMinutesNbr === '0' ||
        this.service.geologicExposureData.locationTab.latitudeSecondsNbr === '0' ||
        this.service.geologicExposureData.locationTab.longitudeDegreesNbr === '0' ||
        this.service.geologicExposureData.locationTab.longitudeMinutesNbr === '0' ||
        this.service.geologicExposureData.locationTab.longitudeSecondsNbr === '0' ) {

        let message =
          'A Latitude and Longitude cannot have value 0 (zero), or they must all be blank.';
        this.locationTabError.push(message);
        isError = true;

      } else {
        let message =
          'A complete Latitude, Longitude, Directions and Datum must be entered, or they must all be blank.';
        this.locationTabError.push(message);
        isError = true;
      }
    }

    //End Location Tab
    if (!isError) {
      if (this.service.geologicExposureData.geologicExposIndexKey == '') {
        this.checkExposureId(
          this.service.geologicExposureData.generalTab.exposureNbr
        );
      } else if (
        this.service.geologicExposureData.generalTab.exposureNbr !=
        this.service.geologicExposureData.generalTab.oldexposureNbr &&
        this.service.geologicExposureData.generalTab.exposureNbr != ''
      ) {
        this.checkExposureId(
          this.service.geologicExposureData.generalTab.exposureNbr
        );
      } else {
        this.saveExposuresData();
      }
    }
  }

  saveExposuresData(): void {
    const data = this.getSaveData(this.service.geologicExposureData);
    this.service.saveGeologicExposureInformation(data).then(
      (response) => {
        if (response) {
          this.toastrService.success(this.appConstant.DataSaveSucessMsg);
          this.router.navigateByUrl('/geologicalExposures');
        }
      },
      (error: any) => {
        this.toastrService.error(this.appConstant.DataSaveFailureMsg);
      }
    );
  }

  getSaveData(data: any) {
    let updateUser = localStorage.getItem('userID');
    let quarts = [];
    quarts.push(data.locationTab.quart1);
    quarts.push(data.locationTab.quart2);
    quarts.push(data.locationTab.quart3);
    quarts.push(data.locationTab.quart4);
    let quartCode = quarts.join(',');

    let objBhIndex: any = {};
    objBhIndex.geologicExposIndexe = {};
    if (data.geologicExposIndexKey > 0) {
      objBhIndex.geologicExposIndexe.geologicExposIndexKey =
        data.geologicExposIndexKey;
    } else {
    }
    objBhIndex.geologicExposIndexe.createUserName = data.createUserName
      ? data.createUserName
      : localStorage.getItem('userID');
    objBhIndex.geologicExposIndexe.createTs = data.createTs
      ? data.createTs
      : Util.getSysCreateTs();
    objBhIndex.geologicExposIndexe.modifyUserName = localStorage.getItem(
      'userID'
    );
    objBhIndex.geologicExposIndexe.modifyTs = Util.getSysCreateTs();
    //objBhIndex.geologicExposIndexe.modifyTs = Util.getSysCreateTs();

    //General Tab
    objBhIndex.geologicExposIndexe.exposureNbr = data.generalTab.exposureNbr;
    //objBhIndex.geologicExposIndexe.exposureNbr = data.generalTab.exposureNbr;  //Todo - Change object (LocalityId)
    objBhIndex.geologicExposIndexe.localitySiteName =
      data.generalTab.localitySiteName;
    objBhIndex.geologicExposIndexe.alternateIdName =
      data.generalTab.alternateIdName;
    objBhIndex.geologicExposIndexe.usgsLocalityText =
      data.generalTab.usgsLocalityText;
    objBhIndex.geologicExposIndexe.commentText = data.generalTab.commentText;
    objBhIndex.geologicExposIndexe.shortName = data.generalTab.shortName;

    //Todo -- UI mapping padding

    if (
      data.generalTab.locAccuracyKey != '0' &&
      data.generalTab.locAccuracyKey != ''
    ) {
      objBhIndex.geologicExposIndexe.locAccuracyCode = {
        locAccuracyKey: data.generalTab.locAccuracyKey,
      };
    }
    //Todo -- UI mapping padding
    if (
      data.locationTab.quadrangleMapKey != '0' &&
      data.locationTab.quadrangleMapKey != '' &&
      data.locationTab.quadrangleMapKey != '-1'
    ) {
      objBhIndex.geologicExposIndexe.quadrangleMapCode = {
        quadrangleMapKey: data.locationTab.quadrangleMapKey,
      };
    }

    //Todo -- UI mapping padding
    if (
      data.generalTab.coordinateMethodId != '0' &&
      data.generalTab.coordinateMethodId != ''
    ) {
      objBhIndex.geologicExposIndexe.coordinateMethodCodes = {
        coordinateMethodId: data.generalTab.coordinateMethodId,
      };
    }

    // if (data.generalTab.publicationType != '') {
    //   objBhIndex.bhPublicationAssoc = {};

    //   objBhIndex.bhPublicationAssoc.internalPublication = {
    //     internalPublicationKey: data.generalTab.publicationType,
    //   };
    //   objBhIndex.bhPublicationAssoc.createTs = Util.getSysCreateTs();
    //   objBhIndex.bhPublicationAssoc.createUserName = data.createUserName;
    //   //objBhIndex.bhPublicationAssoc.modifyTs = Util.getSysCreateTs();   //Todo - Not available in API
    //   objBhIndex.bhPublicationAssoc.modifyUserName = updateUser;
    // }

    objBhIndex.bhPublicationAssoc = [];
    for (var i = 0; i < data.generalTab.publicationArray.length; i++) {
      let record = data.generalTab.publicationArray[i];
      objBhIndex.bhPublicationAssoc.push({
        internalPublication: {
          internalPublicationKey: record.internalPublicationKey,
        },
        createUserName: localStorage.getItem('userID'),
      });
    }

    if (
      data.generalTab.geologicExposTypeKey != '0' &&
      data.generalTab.geologicExposTypeKey != ''
    ) {
      objBhIndex.geologicExposIndexe.geologicExposTypeCode = {
        geologicExposTypeKey: data.generalTab.geologicExposTypeKey,
      };
    }

    if (
      data.generalTab.geologicExposStatusKey != '0' &&
      data.generalTab.geologicExposStatusKey != ''
    ) {
      objBhIndex.geologicExposIndexe.geologicExposStatusCode = {
        geologicExposStatusKey: data.generalTab.geologicExposStatusKey,
      };
    }

    if (
      data.generalTab.waterMgmtDistrictKey != '0' &&
      data.generalTab.waterMgmtDistrictKey != ''
    ) {
      objBhIndex.geologicExposIndexe.waterMgmtDistrictCode = {
        waterMgmtDistrictKey: data.generalTab.waterMgmtDistrictKey,
      };
    }
    //end General Tab

    //location tab
    objBhIndex.geologicExposIndexe.locationCommentText =
      data.locationTab.locationCommentText;

    objBhIndex.geologicExposIndexe.latitudeDecimalDegreesNbr =
      data.locationTab.latitudeDecimalDegreesNbr;
    objBhIndex.geologicExposIndexe.latitudeDegreesNbr =
      data.locationTab.latitudeDegreesNbr;
    objBhIndex.geologicExposIndexe.latitudeDirectionText =
      data.locationTab.latitudeDirectionText;
    objBhIndex.geologicExposIndexe.latitudeMinutesNbr =
      data.locationTab.latitudeMinutesNbr;
    objBhIndex.geologicExposIndexe.latitudeSecondsNbr =
      data.locationTab.latitudeSecondsNbr;
    objBhIndex.geologicExposIndexe.longitudeDecimalDegreesNbr =
      data.locationTab.longitudeDecimalDegreesNbr;
    objBhIndex.geologicExposIndexe.longitudeDegreesNbr =
      data.locationTab.longitudeDegreesNbr;
    objBhIndex.geologicExposIndexe.longitudeDirectionText =
      data.locationTab.longitudeDirectionText;
    objBhIndex.geologicExposIndexe.longitudeMinutesNbr =
      data.locationTab.longitudeMinutesNbr;
    objBhIndex.geologicExposIndexe.longitudeSecondsNbr =
      data.locationTab.longitudeSecondsNbr;

    //commented Db Change required
    //objBhIndex.geologicExposIndexe.townshipNorthSouthInd = "N"
    objBhIndex.geologicExposIndexe.townshipNorthSouthInd =
      data.locationTab.townshipNorthSouthInd;
    objBhIndex.geologicExposIndexe.rangeEastWestInd = 'E';
    //objBhIndex.geologicExposIndexe.rangeEastWestInd = data.locationTab.rangeEastWestInd;
    objBhIndex.geologicExposIndexe.sectionNbr = data.locationTab.sectionNbr;
    objBhIndex.geologicExposIndexe.quarterCode = quartCode;

    (objBhIndex.geologicExposIndexe.locationVerifiedDate = data.locationTab
      .locationVerifiedDate
      ? Util.DateFormatFromUI(data.locationTab.locationVerifiedDate)
      : null),
      (objBhIndex.geologicExposIndexe.townshipNbr =
        data.locationTab.townshipNbr);
    objBhIndex.geologicExposIndexe.rangeNbr = data.locationTab.rangeNbr;

    //Todo Missing in API
    if (
      data.locationTab.countryKey != '0' &&
      data.locationTab.countryKey != ''
    ) {
      objBhIndex.geologicExposIndexe.countryCode = {
        countryKey: data.locationTab.countryKey,
      };
    }
    if (
      data.locationTab.apiStateCodeKey != '0' &&
      data.locationTab.apiStateCodeKey != ''
    ) {
      objBhIndex.geologicExposIndexe.apiStateCode = {
        apiStateKey: data.locationTab.apiStateCodeKey,
      };
    }

    if (
      data.locationTab.apiCountyKey != '0' &&
      data.locationTab.apiCountyKey != '-1' &&
      data.locationTab.apiCountyKey != ''
    ) {
      objBhIndex.geologicExposIndexe.apiCountyCode = {
        apiCountyKey: data.locationTab.apiCountyKey,
      };
    }

    if (
      data.locationTab.fgsDatumCodeKeyHoriz != '0' &&
      data.locationTab.fgsDatumCodeKeyHoriz != ''
    ) {
      objBhIndex.geologicExposIndexe.fgsDatumCode = {
        fgsDatumKey: data.locationTab.fgsDatumCodeKeyHoriz,
      };
    }

    //deafult properties as data abse issue
    //objBhIndex.geologicExposIndexe.coordinateMethodCodes = { "coordinateMethodId": "CSUR" };
    //objBhIndex.geologicExposIndexe.waterMgmtDistrictCode = { "waterMgmtDistrictKey": 1 };
    //objBhIndex.geologicExposIndexe.quadrangleMapCode = { "quadrangleMapKey": 1 };
    //objBhIndex.geologicExposIndexe.locAccuracyCode = { "locAccuracyKey": 22 };
    //objBhIndex.geologicExposIndexe.geologicExposTypeCode = { "geologicExposTypeKey": 1 };
    return objBhIndex;
  }

  checkExposureId(exposureId): void {
    this.service
      .getGeologicExposIndexKeyByExposureNbr(exposureId)
      .then((response) => {
        if (response) {
          this.generalTabError.push('Exposure ID Already Exists.');
          this.service.geologicExposureData.generalTab.showExposureIderror = true;
        } else {
          this.saveExposuresData();
        }
      });
  }
}
