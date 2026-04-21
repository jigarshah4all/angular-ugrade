import { Injectable } from '@angular/core';
import { ApiFetchService } from '@app/Modules/api-fetch.service';
import { Util } from '@util/app.util';
import { Constants } from '@constant/app.constants';
import {environment} from '@env/environment';

@Injectable()
export class TempRecentBoreholeInfoReviewService {
  constructor(public apiService: ApiFetchService) {}

  getNonDesignatedInventoryWell(
    wellName,
    county,
    startDate,
    endDate,
    pageNumber,
    orderByItem,
    orderBy,
    recordPerPage
  ) {
    const data = {
      wellName: wellName,
      county: Util.getMinusOneIfIsZero(county),
      deliveryDateFrom: Util.getBlankIfIsZero(startDate),
      deliveryDateTo: Util.getBlankIfIsZero(endDate),
      pageNumber: pageNumber,
      orderBy: orderBy,
      orderByItem: orderByItem,
      recordPerPage: recordPerPage,
    };
    return this.apiService
      .fetchData(
        'StgBhIndexe/getStagingRecords',
        'POST',
        data
      )
      .then((response: any) => {
        return response;
      });
  }
  exportToExcel(data: any) {
    return this.apiService.fetchData(
      'bhAccession/exportExcelOfBoreholeProcessingLogDetails',
      'GET',
      data
    );
  }
  getCounty() {
    //return this.apiService.fetchData('apiCountyCode/getIdName', "GET");
    return this.apiService.fetchData(
      'apiCountyCode/getIdNameByFloridaCountiesForFilter',
      'GET'
    );
  }
  getNonDesignatedAdditionalWell(
    wellName,
    pageNumber,
    county,
    startDate,
    endDate,
    orderByItem,
    orderBy,
    recordPerPage,
    docTypeKey
  ) {
    const data = {
      wellName: wellName,
      pageNumber: pageNumber,
      county: county,
      deliveryDateFrom: startDate,
      deliveryDateTo: endDate,
      orderBy: orderBy,
      orderByItem: orderByItem,
      recordPerPage: recordPerPage,
      docTypeKey: docTypeKey,
    };
    return this.apiService
      .fetchData(
        'StgBhQueue/getStagingRecords',
        'POST',
        data
      )
      .then((response: any) => {
        return response;
      });
  }
  getNonDesignatedMSeriesDetail(data) {
    return this.apiService
      .fetchData(
        'StgMsIndexe/getStagingRecords',
        'POST',
        data
      )
      .then((response: any) => {
        return response;
      });
  }
  getNonDesignatedInventoryWellDetails(data) {
    return this.apiService
      .fetchData(
        'StgBhIndexe/getStagingRecords',
        'POST',
        data
      )
      .then((response: any) => {
        return response;
      });
  }
  assignInventoryWellnumber(wellNumber, userName) {
    const data = {
      stgBhIndexKey: wellNumber,
      createUserName: userName,
    };
    return this.apiService
      .fetchData('StgBhIndexe/assignNewWNumberByStgBhIndexKey', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }

  assignAdditinalWellnumber(wellNumber, userName) {
    const data = {
      stgBhQueueKey: wellNumber,
      createUserName: userName,
    };
    return this.apiService
      .fetchData('StgBhQueue/assignNewWGINumberByStgBhIndexKey', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }

  assignMseriesNumber(wellNumber, userName) {
    const data = {
      stgMsIndexKey: wellNumber,
      createUserName: userName,
    };
    return this.apiService
      .fetchData('StgMsIndexe/assignMSeriesNumberByStgMsIndexeKey', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }

  getRecentInventoryWells(
    wellName,
    pageNumber,
    orderByItem,
    orderBy,
    recordPerPage
  ) {
    const data = {
      search: '',
      wellName: wellName,
      pageNumber: pageNumber,
      orderBy: orderBy,
      orderByItem: orderByItem,
      recordPerPage: recordPerPage,
    };
    return this.apiService
      .fetchData(
        'VerifiedBhIndexe/getRecentInventoryWellsDetailsByWellName',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }

  getAltermateDesignationFromWellNumber(wellNumber) {
    let data = {
      wellNumber: wellNumber,
    };
    return this.apiService
      .fetchData('VerifiedBhIndexe/getAltWellNumberByWellNumber', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }

  getRecentAdditionalWellList(
    wellName,
    pageNumber,
    orderByItem,
    orderBy,
    recordPerPage
  ) {
    const data = {
      wellName: wellName,
      pageNumber: pageNumber,
      orderBy: orderBy,
      orderByItem: orderByItem,
      recordPerPage: recordPerPage,
    };
    return this.apiService
      .fetchData(
        'VerifiedBhQueue/getRecentAdditionalWellsDetailsByWellName',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }

  getRecentMSeries(sampleId, pageNumber, orderByItem, orderBy, recordPerPage) {
    const data = {
      sampleId: sampleId,
      pageNumber: pageNumber,
      orderBy: orderBy,
      orderByItem: orderByItem,
      recordPerPage: recordPerPage,
    };
    return this.apiService
      .fetchData(
        'VerifiedMsIndexe/getRecentMSeriesDetailsBySampleId',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }

  getBoreInfromation(
    wellDesignation: string,
    screenName: string = 'documentProcessing'
  ) {
    if (screenName == 'sampleProcessing') {
      const data = {
        wellNumber: wellDesignation,
      };
      return this.apiService
        .fetchData(
          'VerifiedBhIndexe/getBoreholeSummeryDetailsByWellNumber',
          'GET',
          data
        )
        .then((response: any) => response);
    } else {
      const data = {
        addtionalWellNumber: wellDesignation,
      };
      return this.apiService
        .fetchData(
          'VerifiedBhQueue/getBoreholeSummeryDetailsByAddtionalWellNumber',
          'GET',
          data
        )
        .then((response: any) => response);
    }
  }

  getComparison(param) {
    let data = {
      verifiedBhIndexKey: param.verifiedBhIndexKey
        ? param.verifiedBhIndexKey
        : 0,
      stgBhIndexKey: param.comparisonVerifiedBhIndexKey,
      verifiedBhQueueKey: param.verifiedBhQueueKey
        ? param.verifiedBhQueueKey
        : 0,
      pageNumber: 1,
      orderByItem: 'boreholeNbr',
      orderBy: 'ASC',
      recordPerPage: -1,
    };
    return this.apiService
      .fetchData(
        'VerifiedBhIndexe/exportPdfComparisonOfStagingWellBoreholesSummaryDetails',
        'GET',
        data
      )
      .then((res) => res);
  }
  getAdditionalComparison(param) {
    let data = {
      verifiedBhIndexKey: param.verifiedBhIndexKey
        ? param.verifiedBhIndexKey
        : 0,
      stgBhQueueKey: param.comparisonVerifiedBhIndexKey,
      verifiedBhQueueKey: param.verifiedBhQueueKey
        ? param.verifiedBhQueueKey
        : 0,
      pageNumber: 1,
      orderByItem: 'boreholeNbr',
      orderBy: 'ASC',
      recordPerPage: -1,
    };
    return this.apiService
      .fetchData(
        'VerifiedBhIndexe/exportPdfComparisonOfStagingAdditonalWellWithBoreholeDocument',
        'GET',
        data
      )
      .then((res) => res);
  }

  deleteNonDesigInvWellRecord(recordToDelete) {
    console.log("recordToDelete" + recordToDelete);
    const data = {
      stgBhIndexKey: recordToDelete,
    };

    /*return this.apiService
      .fetchData(
        'StgBhIndexe/customDelete',
        'POST',
        data
      )
      .then((response: any) => {
        return response;
      });*/

    return this.apiService
      .fetchData(
        'StgBhIndexe/customDelete',
        'POST',
        recordToDelete
      )
      .then((response: any) => {
        //console.log(response);
        return response;
      });
    /*return this.http
      .post(environment.apiUrl + 'StgBhIndexe/customDelete', recordToDelete)
      .toPromise()
      .then((res) => {
        return res;
      });*/
  }
}
