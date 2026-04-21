import { Injectable } from '@angular/core';
import { ApiFetchService } from '@app/Modules/api-fetch.service';
import { GeologicExposureInformationModel } from '@components/GeologicExposure/Model/geologic-exposure-information.model';

@Injectable()
export class GeologicExposureService {
  public key;
  public dockey;
  public thipicdelete = 'false';
  public thisdescdel = 'false';
  public geologicExposureData: GeologicExposureInformationModel;
  public tabIndex;
  public VerificationId: any;

  constructor(public apiService: ApiFetchService) {}

  getQuarterDropdownOptions() {
    return this.apiService.fetchData('/quarterCode/getIdName', 'GET');
  }

  getExposureDetails(
    expoCode,
    county,
    quad,
    drillFrom,
    drillTo,
    formation,
    pageNumber,
    orderByItem,
    orderBy,
    recordPerPage
  ) {
    const data = {
      expoCode: expoCode ? expoCode : '',
      county: county ? county : '',
      quad: quad ? quad : '',
      drillFrom: drillFrom ? drillFrom : '',
      drillTo: drillTo ? drillTo : '',
      formation: formation ? formation : '',
      pageNumber: pageNumber ? pageNumber : '',
      orderByItem: orderByItem ? orderByItem : '',
      orderBy: orderBy ? orderBy : '',
      recordPerPage: recordPerPage ? recordPerPage : '',
    };

    return this.apiService
      .fetchData('GeologicExposIndexe/getExposureDetails', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }

  getCounty(stateCode) {
    //return this.apiService.fetchData('apiCountyCode/getIdName', "GET");
    return this.apiService.fetchData(
      'apiCountyCode/getIdNameByApiStateKey?apiStateKey=' + stateCode,
      'GET'
    );
  }

  getQuads(code) {
    return this.apiService
      .fetchData(
        'quadrangleMapCode/getIdNameByApiCountKeyNoExpiry?apiCountyKey=' + code,
        'GET'
      )
      .then((response) => response);
  }

  //Get geologic summary
  getGeologicExposureSummary(data) {
    return this.apiService
      .fetchData(
        'GeologicExposIndexe/getGeologicExposureSummaryByGeologicExposureId',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }

  getExposurePdf(data: any) {
    return this.apiService.fetchData(
      'GeologicExposIndexe/exportPdfOfGeologicExposureSummary',
      'POST',
      data
    );
  }

  getGeologicExposureSummary2(data) {
    return this.apiService
      .fetchData(
        'GeologicExposIndexe/getGeologicExposIndexKeyByExposureNbr',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }

  getPublications(wellTypeId) {
    return this.apiService.fetchData(
      'BhPublicationAssoc/getByGeophysicalIndexeKey',
      'GET',
      {
        geologicalIndexKey: wellTypeId,
        pageNumber: 1,
        recordPerPage: 100,
      }
    );
  }

  getMSeriesSampleByGeologicExpos(
    geologicExposIndexKey,
    pageNumber,
    orderByItem,
    orderBy,
    recordPerPage
  ) {
    const data = {
      geologicExposIndexKey: geologicExposIndexKey,
      pageNumber: pageNumber,
      orderByItem: orderByItem,
      orderBy: orderBy,
      recordPerPage: recordPerPage,
    };
    return this.apiService
      .fetchData(
        'VerifiedMsIndexe/getMSeriesSampleByGeologicExposIndexKey',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }

  getGeGeneralDetail(geologicExposIndexKey) {
    if (!geologicExposIndexKey) return;
    let data: any = {
      geologicExposIndexKey: geologicExposIndexKey,
    };
    return this.apiService
      .fetchData('GeologicExposIndexe/getByGeologicExposIndexKey', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }

  saveGeologicExposureInformation(data: any) {
    if (data.geologicExposIndexe.geologicExposIndexKey) {
      return this.apiService
        .fetchData('GeologicExposIndexe/customUpdate', 'POST', data)
        .then((response: any) => {
          return response;
        });
    } else {
      return this.apiService
        .fetchData('GeologicExposIndexe/customSave', 'POST', data)
        .then((response: any) => {
          return response;
        });
    }
  }

  // Varification Tab
  getVerificationTabDetailsList(
    geologicExposIndexKey,
    pageNumber,
    orderBy,
    orderByItem,
    recordPerPage
  ) {
    let data: any = {
      geologicExposIndexKey: geologicExposIndexKey,
      pageNumber: pageNumber,
      orderBy: orderBy,
      orderByItem: orderByItem,
      recordPerPage: recordPerPage,
    };
    return this.apiService
      .fetchData(
        'geologicVerificationHS/getByGeologicExposIndexKey',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }

  getVerificationTabDetailsEditList(verificationId) {
    let data: any = {
      verificationId: verificationId,
    };
    return this.apiService
      .fetchData(
        'geologicVerificationHS/getByGeologicVerificationId',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }

  saveVerificationDetails(data: any) {
    return this.apiService
      .fetchData('geologicVerificationHS/customSave', 'POST', data)
      .then((response: any) => response);
  }

  updateVerificationDetails(data: any) {
    return this.apiService
      .fetchData('geologicVerificationHS/customSave', 'POST', data)
      .then((response: any) => response);
  }

  deleteVerificationDetails(VerificationId: any) {
    let data: any = {
      geologicVerificationId: VerificationId,
      modifyUserName: localStorage.getItem('userID'),
    };
    return this.apiService
      .fetchData('geologicVerificationHS/delete', 'POST', data)
      .then((response: any) => response);
  }

  getCollectionMethodDropdown() {
    return this.apiService
      .fetchData('coordinateMethodCodes/getIdName', 'GET')
      .then((response: any) => response);
  }

  getlatitudeDirectionDropdown() {
    return this.apiService
      .fetchData('util/getLatitudeDirectionList', 'GET')
      .then((response: any) => response);
  }

  getlongitudeDirectionDropdown() {
    return this.apiService
      .fetchData('util/getLongitudeDirectionList', 'GET')
      .then((response: any) => response);
  }

  getHorDatumDropdown() {
    return this.apiService
      .fetchData('fgsDatumCode/getHorizontalIdName', 'GET')
      .then((response: any) => response);
  }

  getGeologicExposIndexKeyByExposureNbr(exposureNbr) {
    let data: any = {
      exposureNbr: exposureNbr,
    };
    return this.apiService
      .fetchData(
        'GeologicExposIndexe/getGeologicExposIndexKeyByExposureNbr',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }
}
