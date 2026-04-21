import { Injectable } from '@angular/core';
import { ApiFetchService } from '@app/Modules/api-fetch.service';

@Injectable()
export class HomeService {
  public hideDrillFromTo: boolean = true;
  exposureID;
  constructor(public apiService: ApiFetchService) {}

  getCounty() {
    return this.apiService.fetchData(
      'apiCountyCode/getIdNameByFloridaCountiesForFilter',
      'GET'
    );
  }

  getQuad(county) {
    return this.apiService.fetchData(
      'quadrangleMapCode/getIdNameByApiCountKeyNoExpiry?apiCountyKey=' + county,
      'GET'
    );
  }

  getBoreholeProcessingLog(
    wNumber,
    expoCode,
    mNumber,
    wellID,
    county,
    quad,
    drillFrom,
    drillTo,
    formation,
    pageNumber,
    orderByItem,
    orderBy,
    recordPerPage,
    authToken,
    userId,
    goTo
  ) {
    const data = {
      wellName: wellID,
      wellID: wNumber,
      county: county == '' ? '-1' : county,
      quad: quad,
      drillFrom: drillFrom,
      drillTo: drillTo,
      pageNumber: pageNumber,
      orderByItem: orderByItem,
      orderBy: orderBy,
      goTo: goTo,
      recordPerPage: recordPerPage,
      publicView: authToken && userId ? true : false,
    };
    return this.apiService
      .fetchData('bhAccession/getBoreholeProcessingLogDetails', 'POST', data)
      .then((response: any) => response);
  }

  getAdditionalWell(
    wNumber,
    expoCode,
    mNumber,
    wellID,
    county,
    quad,
    drillFrom,
    drillTo,
    formation,
    pageNumber,
    orderByItem,
    orderBy,
    recordPerPage,
    authToken,
    userId,
    goTo
  ) {
    const data = {
      wellName: wNumber,
      wellID: wellID,
      county: county == '' ? '-1' : county,
      quad: quad,
      drillFrom: drillFrom,
      drillTo: drillTo,
      pageNumber: pageNumber,
      orderByItem: orderByItem,
      orderBy: orderBy,
      recordPerPage: recordPerPage,
      goTo: goTo,
      publicView: authToken && userId ? true : false,
    };
    return this.apiService
      .fetchData(
        'DocAccession/getBoreholeDocumentProcessingLogDetails',
        'POST',
        data
      )
      .then((response: any) => response);
  }

  DocumentProcessingLog(
    wNumber,
    expoCode,
    mNumber,
    wellID,
    county,
    quad,
    drillFrom,
    drillTo,
    formation,
    pageNumber,
    orderByItem,
    orderBy,
    recordPerPage,
    authToken,
    userId,
    goTo
  ) {
    if (authToken && userId) {
      const data = {
        wellName: wNumber,
        county: county == '' ? '-1' : county,
        deliveryDateFrom: drillFrom,
        deliveryDateTo: drillTo,
        selectLevel1: '',
        selectLevel2: '',
        pageNumber: pageNumber,
        orderByItem: orderByItem,
        orderBy: orderBy,
        recordPerPage: recordPerPage,
      };

      return this.apiService
        .fetchData(
          'DocAccession/getBoreholeDocumentProcessingLogDetails',
          'GET',
          data
        )
        .then((response: any) => response);
    } else {
      const data = {
        wellName: wNumber,
        county: county == '' ? '-1' : county,
        deliveryDateFrom: drillFrom,
        deliveryDateTo: drillTo,
        selectLevel1: '',
        selectLevel2: '',
        pageNumber: pageNumber,
        orderByItem: orderByItem,
        orderBy: orderBy,
        recordPerPage: recordPerPage,
      };

      return this.apiService
        .fetchData(
          'DocAccession/getBoreholeDocumentProcessingLogDetails',
          'GET',
          data
        )
        .then((response: any) => response);
    }
  }

  getMSeriesSample(
    wNumber,
    expoCode,
    mNumber,
    wellID,
    sampleId,
    county,
    quad,
    drillFrom,
    drillTo,
    formation,
    pageNumber,
    orderByItem,
    orderBy,
    recordPerPage,
    authToken,
    userId,
    goTo
  ) {
    const data = {
      wNumber: wNumber,
      expoCode: expoCode,
      mNumber: mNumber,
      wellID: wellID,
      sampleId: sampleId,
      county: county == '' ? '-1' : county,
      quad: quad,
      drillFrom: drillFrom,
      drillTo: drillTo,
      formation: formation,
      pageNumber: pageNumber,
      orderByItem: orderByItem,
      orderBy: orderBy,
      recordPerPage: recordPerPage,
      authToken: authToken == null ? '' : authToken,
      userId: userId == null ? '' : userId,
      goTo: goTo,
    };

    return this.apiService
      .fetchData('MsAccession/getMSeriesProcessingLog', 'POST', data)
      .then((response: any) => {
        return response;
      });
  }
  exporttoExcelGeoExposure(data: any) {
    return this.apiService
      .fetchData(
        'GeologicExposIndexe/exportExcelOfExposureDetails',
        'POST',
        data
      )
      .then((response: any) => response);
  }
  getExposureDetails(
    wNumber,
    expoCode,
    mNumber,
    wellID,
    county,
    quad,
    drillFrom,
    drillTo,
    formation,
    pageNumber,
    orderByItem,
    orderBy,
    recordPerPage,
    authToken,
    userId,
    goTo,
    exposureSearchText
  ) {
    if (authToken && userId) {
      const data = {
        wNumber: wNumber,
        expoCode: expoCode,
        mNumber: mNumber,
        wellID: wellID,
        county: county == '' ? '-1' : county,
        quad: quad,
        drillFrom: drillFrom,
        drillTo: drillTo,
        formation: formation,
        pageNumber: pageNumber,
        orderByItem: orderByItem,
        orderBy: orderBy,
        recordPerPage: recordPerPage,
        authToken: authToken == null ? '' : authToken,
        userId: userId == null ? '' : userId,
        goTo: goTo,
        exposureSearchText: exposureSearchText
      };
      return this.apiService
        .fetchData('GeologicExposIndexe/getExposureDetails', 'POST', data)
        .then((response: any) => {
          return response;
        });
    } else {
      const data = {
        wNumber: wNumber,
        expoCode: expoCode,
        mNumber: mNumber,
        wellID: wellID,
        county: county == '' ? '-1' : county,
        quad: quad,
        drillFrom: drillFrom,
        drillTo: drillTo,
        formation: formation,
        pageNumber: pageNumber,
        orderByItem: orderByItem,
        orderBy: orderBy,
        recordPerPage: recordPerPage,
        goTo: goTo,
      };
      return this.apiService
        .fetchData('GeologicExposIndexe/getExposureDetails', 'POST', data)
        .then((response: any) => {
          return response;
        });
    }
  }

  homeDeatilsExportToExcel(
    wNumber,
    expoCode,
    mNumber,
    wellID,
    county,
    quad,
    drillFrom,
    drillTo,
    formation,
    pageNumber,
    orderByItem,
    orderBy,
    recordPerPage,
    authToken,
    userId,
    goTo,
    tabName
  ) {
    let url = '';

    if (tabName == 'InventoryWell') {
      //data.wNumber = wNumber;
      url = 'VerifiedBhIndexe/exportExcelOfInventoryWellDetails';
    }
    if (tabName == 'AdditionalWell') {
      //data.wellID = wellID;
      url = 'VerifiedBhQueue/exportExcelSearchByAdditional';
    }
    if (tabName == 'MSeriesSample') {
      //data.mNumber = mNumber;
      url = 'VerifiedMsIndexe/exportExcelOfMSaeriesDetails';
    }
    if (tabName == 'exposures') {
      //data.expoCode = expoCode;
      url = 'GeologicExposIndexe/exportExcelOfExposureDetails';
    }

    if (authToken && userId) {
      const data = {
        wNumber: wNumber,
        expoCode: expoCode,
        mNumber: mNumber,
        wellID: wellID,
        county: county == '' ? '-1' : county,
        quad: quad,
        drillFrom: drillFrom,
        drillTo: drillTo,
        formation: formation,
        pageNumber: pageNumber,
        orderByItem: orderByItem,
        orderBy: orderBy,
        recordPerPage: recordPerPage,
        authToken: authToken == null ? '' : authToken,
        userId: userId == null ? '' : userId,
        goTo: goTo,
      };
      return this.apiService
        .fetchData(url, 'POST', data)
        .then((response: any) => {
          return response;
        });
    } else {
      const data = {
        wNumber: wNumber,
        expoCode: expoCode,
        mNumber: mNumber,
        wellID: wellID,
        county: county == '' ? '-1' : county,
        quad: quad,
        drillFrom: drillFrom,
        drillTo: drillTo,
        formation: formation,
        pageNumber: pageNumber,
        orderByItem: orderByItem,
        orderBy: orderBy,
        recordPerPage: recordPerPage,
        goTo: goTo,
      };
      return this.apiService
        .fetchData(url, 'POST', data)
        .then((response: any) => {
          return response;
        });
    }
  }

  homeDeatilsExportToPDF(
    wNumber,
    expoCode,
    mNumber,
    wellID,
    county,
    quad,
    drillFrom,
    drillTo,
    formation,
    pageNumber,
    orderByItem,
    orderBy,
    recordPerPage,
    authToken,
    userId,
    goTo,
    tabName
  ) {
    let url = '';

    if (tabName == 'InventoryWell') {
      //data.wNumber = serchKey;
      url = 'VerifiedBhIndexe/exportPdfOfInventoryWellDetails';
      if (authToken && userId) {
        const data = {
          wellID: wNumber,
          county: county == '' ? '-1' : county,
          quad: quad,
          drillFrom: drillFrom,
          drillTo: drillTo,
          pageNumber: pageNumber,
          orderByItem: orderByItem,
          orderBy: orderBy,
          recordPerPage: recordPerPage,
          goTo: goTo,
          publicView: false,
        };
        return this.apiService
          .fetchData(url, 'POST', data)
          .then((response: any) => {
            return response;
          });
      } else {
        const data = {
          wellID: wNumber,
          county: county == '' ? '-1' : county,
          quad: quad,
          drillFrom: drillFrom,
          drillTo: drillTo,
          pageNumber: pageNumber,
          orderByItem: orderByItem,
          orderBy: orderBy,
          recordPerPage: recordPerPage,
          goTo: goTo,
          publicView: true,
        };
        return this.apiService
          .fetchData(url, 'POST', data)
          .then((response: any) => {
            return response;
          });
      }
    }
    if (tabName == 'AdditionalWell') {
      //data.wName = serchKey;
      url = 'VerifiedBhQueue/exportPdfOfAdditionalWellDetails';
    }
    if (tabName == 'MSeriesSample') {
      //data.mNumber = serchKey;
      url = 'VerifiedMsIndexe/exportPdfOfMSeriesDetails';
    }
    if (tabName == 'exposures') {
      //data.expoCode = serchKey;
      url = 'GeologicExposIndexe/exportPdfOfExposureDetails';
    }

    if (authToken && userId) {
      const data = {
        wNumber: wNumber,
        expoCode: expoCode,
        mNumber: mNumber,
        wellID: wellID,
        county: county == '' ? '-1' : county,
        quad: quad,
        drillFrom: drillFrom,
        drillTo: drillTo,
        formation: formation,
        pageNumber: pageNumber,
        orderByItem: orderByItem,
        orderBy: orderBy,
        recordPerPage: recordPerPage,
        authToken: authToken == null ? '' : authToken,
        userId: userId == null ? '' : userId,
        goTo: goTo,
      };
      return this.apiService
        .fetchData(url, 'POST', data)
        .then((response: any) => {
          return response;
        });
    } else {
      const data = {
        wNumber: wNumber,
        expoCode: expoCode,
        mNumber: mNumber,
        wellID: wellID,
        county: county == '' ? '-1' : county,
        quad: quad,
        drillFrom: drillFrom,
        drillTo: drillTo,
        formation: formation,
        pageNumber: pageNumber,
        orderByItem: orderByItem,
        orderBy: orderBy,
        recordPerPage: recordPerPage,
        goTo: goTo,
      };

      return this.apiService
        .fetchData(url, 'POST', data)
        .then((response: any) => {
          return response;
        });
    }
  }

  exportPdfOfInventoryBoreholesSummaryDetails(verifiedBhIndexKey) {
    //TODO : No need of Pagination
    let data = {
      verifiedBhIndexKey: verifiedBhIndexKey,
      pageNumber: -1,
      orderByItem: 'boreholeNbr',
      orderBy: 'ASC',
      recordPerPage: -1,
    };
    return this.apiService
      .fetchData(
        'VerifiedBhIndexe/exportPdfOfBoreholesSummaryDetailsByVerifiedBhIndexKey',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }
  //TODO:
  exportPdfOfAdditionalBoreholesSummaryDetails(verifiedBhQueueKey) {
    let data = {
      verifiedBhQueueKey: verifiedBhQueueKey,
      pageNumber: 1,
      orderByItem: 'inventoryQaKey',
      orderBy: 'ASC',
      recordPerPage: -1,
    };
    return this.apiService
      .fetchData(
        'VerifiedBhQueue/exportPdfOfBoreholesSummaryDetailsByVerifiedBhQueueKey',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }

  exportPdfOfMSeriesSummaryDetails(verifiedMsIndexKey) {
    let data = {
      verifiedMsIndexKey: verifiedMsIndexKey,
      pageNumber: 1,
      orderByItem: '',
      orderBy: 'ASC',
      recordPerPage: -1,
    };
    return this.apiService
      .fetchData('VerifiedMsIndexe/exportPdfOfMSeriesSampleSumary', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }

  exportToExcel(data: any) {
    return this.apiService.fetchData(
      'VerifiedBhIndexe/exportExcelOfBoreholesSummaryDetails',
      'GET',
      data
    );
  }
}
