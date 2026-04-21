import { Injectable } from '@angular/core';
import { ApiFetchService } from '@app/Modules/api-fetch.service';
import { Constants } from '@constant/app.constants';

@Injectable()
export class boreholeAccessonService {
  public docAccessionKey;
  public verifiedBhIndexKey: number;
  public stgBhIndexKey: number;
  public keyRedirection: number;
  public wellName: String;
  public bhAccessionKey: number;
  public agency;
  public commentText;
  public county;
  appConstant = new Constants();
  constructor(private apiService: ApiFetchService) {}

  getCounty() {
    //return this.apiService.fetchData('apiCountyCode/getIdName', "GET");
    return this.apiService.fetchData(
      'apiCountyCode/getIdNameByFloridaCountiesForFilter',
      'GET'
    );
  }

  getLinkedWgis(wellName, pageNumber, orderBy, orderByItem) {
    let data = {
      verifiedBhIndexKey: wellName,
      pageNumber: pageNumber,
      orderBy: orderBy,
      orderByItem: 'delivery',
      recordPerPage: 15,
    };
    // return this.apiService.fetchData(
    //   'VerifiedBhQueue/getLinkedAdditionalWellByInventoryWell',
    //   'GET',
    //   data
    // );

    // return this.apiService.fetchData(
    //   'DocAccession/getBhDocumentProcessingEntryByVerifiedBhIndexKey',
    //   'GET',
    //   data
    // );

    return this.apiService.fetchData(
      'DocAccession/getBhDocumentByVerifiedBhIndexKey',
      'GET',
      data
    );
  }
  exportToExcelUpdate(data: any) {
    return this.apiService.fetchExcel(
      'bhAccession/exportExcelOfBoreholeProcessingLogDetails',
      'POST',
      data
    );
  }
  getGeologists() {
    //return this.apiService.fetchData('geologist/getIdName', 'GET');
    return this.apiService.fetchData(
      'geologist/search?searchText=&pageNumber=-1&orderByItem=&orderBy=desc&recordPerPage=-1',
      'GET'
    );
  }

  getBoreholeProcessingLog(data: any) {
    return this.apiService
      .fetchData('bhAccession/getBoreholeProcessingLogDetails', 'POST', data)
      .then((response: any) => response);
  }

  getSortLevelDropDown() {
    return this.apiService
      .fetchData('util/getSortLevelListForBoreholeProcessingLog', 'GET')
      .then((response: any) => response);
  }

  exportToPDF(data: any) {
    return this.apiService.fetchData(
      'bhAccession/exportPdfOfBoreholeProcessingLogDetails',
      'POST',
      data
    );
  }

  exportToExcel(data: any) {
    return this.apiService.fetchData(
      'bhAccession/exportExcelOfBoreholeProcessingLogDetails',
      'POST',
      data
    );
  }

  getboreHoleSampleProcessingSummaryByWellNumber(data: any) {
    return this.apiService
      .fetchData(
        'bhAccession/getBhSampleProcessingSummaryByWellNumber',
        'GET',
        data
      )
      .then((response: any) => response);
  }

  getBhSampleProcessingSummaryByAdditonalWellNumber(data: any) {
    return this.apiService
      .fetchData(
        'bhAccession/getBhSampleProcessingSummaryByAdditonalWellNumber',
        'GET',
        data
      )
      .then((response: any) => response);
  }

  saveupdateSampleProcessingSummary(data: any) {
    return this.apiService
      .fetchData('bhSampleProcessing/customSave', 'POST', data)
      .then((response: any) => response);
  }

  getBhDocumentProcessingSummaryByWellAndAddWell(
    wellDesignation: string,
    pageNumber: number
  ) {
    if (wellDesignation.toUpperCase().includes(Constants.wellNumberPrefix)) {
      wellDesignation = wellDesignation
        .toUpperCase()
        .replace(Constants.wellNumberPrefix, '');
      const data = {
        wellNumber: wellDesignation,
        pageNumber: pageNumber,
        orderByItem: 'delivery',
        orderBy: Constants.orderByAsc,
        recordPerPage: this.appConstant.recordsPerPage,
      };
      return this.apiService
        .fetchData(
          'DocAccession/getBhDocumentProcessingEntryByWellNumber',
          'GET',
          data
        )
        .then((response: any) => response);
    } else if (
      wellDesignation
        .toUpperCase()
        .includes(Constants.additinalWellNumberPrefix)
    ) {
      wellDesignation = wellDesignation
        .toUpperCase()
        .replace(Constants.additinalWellNumberPrefix, '');
      const data = {
        addtionalWellNumber: wellDesignation,
        pageNumber: pageNumber,
        orderByItem: 'delivery',
        orderBy: Constants.orderByAsc,
        recordPerPage: this.appConstant.recordsPerPage,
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

  getVerifiedByWellName(wellDesignation: string) {
    if (wellDesignation.toUpperCase().includes(Constants.wellNumberPrefix)) {
      wellDesignation = wellDesignation
        .toUpperCase()
        .replace(Constants.wellNumberPrefix, '');
      const data = {
        wellNumber: wellDesignation,
      };
      return this.apiService
        .fetchData('VerifiedBhIndexe/isValidWellNumber', 'GET', data)
        .then((response: any) => response);
    } else if (
      wellDesignation
        .toUpperCase()
        .includes(Constants.additinalWellNumberPrefix)
    ) {
      wellDesignation = wellDesignation
        .toUpperCase()
        .replace(Constants.additinalWellNumberPrefix, '');
      const data = {
        wellNumber: wellDesignation,
      };
      return this.apiService
        .fetchData('VerifiedBhQueue/isValidWellNumber', 'GET', data)
        .then((response: any) => response);
    }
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
      if (wellDesignation.toUpperCase().includes(Constants.wellNumberPrefix)) {
        wellDesignation = wellDesignation
          .toUpperCase()
          .replace(Constants.wellNumberPrefix, '');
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
      } else if (
        wellDesignation
          .toUpperCase()
          .includes(Constants.additinalWellNumberPrefix)
      ) {
        wellDesignation = wellDesignation
          .toUpperCase()
          .replace(Constants.additinalWellNumberPrefix, '');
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
  }

  getBhSampleProcessingSummaryByWellAndAddWell(
    wellNo: string,
    pageNumber: number
  ) {
    const data = {
      wellNumber: wellNo,
      pageNumber: pageNumber,
      orderByItem: 'delivery',
      orderBy: Constants.orderByAsc,
      recordPerPage: this.appConstant.recordsPerPage,
    };
    return this.apiService
      .fetchData(
        'bhAccession/getBhSampleProcessingSummaryByWellNumber',
        'GET',
        data
      )
      .then((response: any) => response);
    //else if (wellDesignation.toUpperCase().includes(Constants.additinalWellNumberPrefix)) {
    //  wellDesignation = wellDesignation.toUpperCase().replace(Constants.additinalWellNumberPrefix, '');
    //  const data = {
    //    addtionalWellNumber: wellDesignation,
    //    pageNumber: pageNumber,
    //    orderByItem: 'delivery',
    //    orderBy: Constants.orderByAsc,
    //    recordPerPage: this.appConstant.recordsPerPage
    //  };
    //  return this.apiService.fetchData('bhAccession/getBhSampleProcessingSummaryByAdditonalWellNumber', 'GET', data).then((response: any) => response);
    //}
  }

  getBhInfromationByStgOrVerfiedIndexKey(
    stgOrVerifiedApi: string,
    bhIndexKeyApi: string
  ) {
    if (stgOrVerifiedApi == 'stgdBh') {
      const data = {
        stgBhIndexKey: bhIndexKeyApi,
      };
      return this.apiService
        .fetchData(
          'StgBhIndexe/getBoreholeSummeryDetailsByStgBhIndexKey',
          'GET',
          data
        )
        .then((response: any) => response);
    } else {
      const data = {
        verifiedBhIndexKey: bhIndexKeyApi,
      };
      return this.apiService
        .fetchData(
          'VerifiedBhIndexe/getBoreholeSummeryDetailsByVerifiedBhIndexKey',
          'GET',
          data
        )
        .then((response: any) => response);
    }
  }

  getBhSamplePrcessingSummaryByStgOrVerfiedIndex(
    stgOrVerifiedApi: string,
    bhIndexKeyApi: string,
    pageNumber: number
  ) {
    if (stgOrVerifiedApi == 'stgBh') {
      const data = {
        stgBhIndexKey: bhIndexKeyApi,
        pageNumber: pageNumber,
        orderByItem: 'delivery',
        orderBy: Constants.orderByAsc,
        recordPerPage: this.appConstant.recordsPerPage,
      };
      return this.apiService
        .fetchData(
          'bhAccession/getBhSampleProcessingSummaryByStgBhIndexKey',
          'GET',
          data
        )
        .then((response: any) => response);
    } else {
      const data = {
        verifiedBhIndexKey: bhIndexKeyApi,
        pageNumber: pageNumber,
        orderByItem: 'delivery',
        orderBy: Constants.orderByAsc,
        recordPerPage: this.appConstant.recordsPerPage,
      };
      return this.apiService
        .fetchData(
          'bhAccession/getBhSampleProcessingSummaryByVerifiedBhIndexKey',
          'GET',
          data
        )
        .then((response: any) => response);
    }
  }

  getDocumentProcessingDocumentTypeDropdown() {
    return this.apiService
      .fetchData('/docTypeCode/getIdName', 'GET')
      .then((response: any) => response);
  }

  getDatafordocProcessingUpdate(data: any) {
    return this.apiService
      .fetchData(
        'DocAccession/getBhDocumentProcessingEntryByDocAccessionKey',
        'GET',
        data
      )
      .then((response: any) => response);
  }

  savedocumentProcessingDetail(data: any) {
    return this.apiService
      .fetchData('DocAccession/save', 'POST', data)
      .then((response: any) => response);
  }
  updatedocumentProcessingDetail(data: any) {
    return this.apiService
      .fetchData('DocAccession/update', 'POST', data)
      .then((response: any) => response);
  }
  exportTopdfBoreholeDocLog(data: any) {
    return this.apiService.fetchData(
      'DocAccession/exportPdfOfBoreholeDocumentProcessingLogDetails',
      'GET',
      data
    );
  }

  exportTopdfGPLIndex(data: any) {
    return this.apiService.fetchData(
      'GeophysicalLogIndexe/exportPdfOfGeophysicalLogDetails',
      'GET',
      data
    );
  }

  DocumnentProcessingLog(data: any) {
    return this.apiService
      .fetchData(
        'DocAccession/getBoreholeDocumentProcessingLogDetails',
        'POST',
        data
      )
      .then((response: any) => response);
  }

  GeoPhysicalLogIndex(data: any) {
    return this.apiService
      .fetchData(
        'GeophysicalLogIndexe/getGeophysicalProcessingLogs',
        'GET',
        data
      )
      .then((response: any) => response);
  }

  ////
  DocumnentProcessingSummaryLogWellNumber(data: any) {
    return this.apiService
      .fetchData(
        'DocAccession/getBhDocumentProcessingEntryByWellNumber',
        'GET',
        data
      )
      .then((response: any) => response);
  }

  DocumnentProcessingSummaryLogAdditionalWellNumber(data: any) {
    return this.apiService
      .fetchData(
        'DocAccession/getBhDocumentProcessingEntryByAddtionalWellNumber',
        'GET',
        data
      )
      .then((response: any) => response);
  }
  ////

  DocumnentProcessingInformationLogWellNumber(data: any) {
    return this.apiService
      .fetchData(
        'VerifiedBhIndexe/getBoreholeSummeryDetailsByWellNumber',
        'GET',
        data
      )
      .then((response: any) => response);
  }

  DocumnentProcessingInformationLogAdditionalWellNumber(data: any) {
    return this.apiService
      .fetchData(
        'VerifiedBhQueue/getBoreholeSummeryDetailsByAddtionalWellNumber',
        'GET',
        data
      )
      .then((response: any) => response);
  }
  DocumentProcessingInformationSummaryByVerifiedBhQueueKey(data: any) {
    return this.apiService
      .fetchData(
        'VerifiedBhQueue/getBoreholeSummeryDetailsByVerifiedBhQueueKey',
        'GET',
        data
      )
      .then((response: any) => response);
  }
  DocumentProcessingInformationSummaryByVerifiedBhIndexKey(data: any) {
    return this.apiService
      .fetchData(
        'VerifiedBhIndexe/getBoreholeSummeryDetailsByVerifiedBhIndexKey',
        'GET',
        data
      )
      .then((response: any) => response);
  }
  exporttoExcelBoreholeDocPro(data: any) {
    return this.apiService
      .fetchData(
        'DocAccession/exportExcelOfBoreholeDocumentProcessingLogDetails',
        'GET',
        data
      )
      .then((response: any) => response);
  }

  exporttoExcelGPLIndex(data: any) {
    return this.apiService.fetchData(
      'GeophysicalLogIndexe/exportExcelOfGeophysicalLogDetails',
      'GET',
      data
    );
  }

  getGplSummaryInfromation(wellDesignation: string, wellId: string) {
    if (wellDesignation.toUpperCase().includes(Constants.wellNumberPrefix)) {
      const data = {
        wellNumber: wellId,
      };
      return this.apiService
        .fetchData(
          'VerifiedBhIndexe/getBoreholeSummeryDetailsByWellNumber',
          'GET',
          data
        )
        .then((response: any) => response);
    } else if (
      wellDesignation
        .toUpperCase()
        .includes(Constants.additinalWellNumberPrefix)
    ) {
      const data = {
        addtionalWellNumber: wellId,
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
  getGplSummaryInfromationNew(wellDesignation: string, wellId: string) {
    if (wellDesignation.toUpperCase().includes(Constants.wellNumberPrefix)) {
      const data = {
        verifiedBhIndexKey: wellId,
      };
      return this.apiService
        .fetchData(
          'VerifiedBhIndexe/getBoreholeSummeryDetailsByVerifiedBhIndexKey',
          'GET',
          data
        )
        .then((response: any) => response);
    } else if (
      wellDesignation
        .toUpperCase()
        .includes(Constants.additinalWellNumberPrefix)
    ) {
      const data = {
        verifiedBhQueueKey: wellId,
      };
      return this.apiService
        .fetchData(
          'VerifiedBhQueue/getBoreholeSummeryDetailsByVerifiedBhQueueKey',
          'GET',
          data
        )
        .then((response: any) => response);
    }
  }
  getGPLMediaTypeDropdown() {
    return this.apiService
      .fetchData('/geophysicalLogMediaCode/getIdName', 'GET')
      .then((response: any) => response);
  }
  getGPLFileLocationDropdown() {
    return this.apiService
      .fetchData('/fileStorePathCode/getIdName', 'GET')
      .then((response: any) => response);
  }
  getGPLdocumentConditionDropdown() {
    return this.apiService
      .fetchData('/conditionCode/getIdName', 'GET')
      .then((response: any) => response);
  }

  getGPLTypeUIDropdown() {
    return this.apiService
      .fetchData('/altCoordSysCode/getIdName', 'GET')
      .then((response: any) => response);
  }

  getGPLTypeUIDropdown2() {
    return this.apiService
      .fetchData('/geophysicalTypeCode/getIdName', 'GET')
      .then((response: any) => response);
  }

  getGPLImageQualityDropdown() {
    return this.apiService
      .fetchData('/imageQualityCode/getIdName', 'GET')
      .then((response: any) => response);
  }
  getDataforGPLDocumentModelUpdate(data: any) {
    return this.apiService.fetchData(
      'GeophysicalDocument/getGeophysicalDocumentModalByGeophysicalDocumentKey',
      'GET',
      data
    );
  }
  getDataforDocumentModelGeoPhysicalLogUpdate(data: any) {
    //return this.apiService.fetchData('GeophysicalLog/getByGeophysicalLogIndexKey', 'GET', data).then((response: any) => response);
    return this.apiService
      .fetchData('GeophysicalLog/getByGeophysicalDocumentKey', 'GET', data)
      .then((response: any) => response);
  }

  saveGPLDocumentModelDetail(data: any) {
    // return this.apiService
    //   .fetchData('GeophysicalDocument/customSave', 'POST', data)
    //   .then((response: any) => response);
    return this.apiService
      .fetchData('GeophysicalLogIndexe/customSave', 'POST', data)
      .then((response: any) => response);
  }
  DeleteGeoPhysicalLog(data: any) {
    return this.apiService
      .fetchData('GeophysicalLogIndexe/customDelete', 'POST', data)
      .then((response: any) => response);
  }

  getBhSampleProcessingInformationByBhAccessionKey(data: any) {
    return this.apiService
      .fetchData(
        'bhSampleProcessing/getBhSampleProcessingInformationByBhAccessionKey',
        'GET',
        data
      )
      .then((response: any) => response);
  }

  getBoreHolePreProcessingStorageLocation() {
    return this.apiService
      .fetchData('fgsRoomLocCode/getIdName', 'GET')
      .then((response: any) => response);
  }

  deleteboreholedocumentsummary(data: any) {
    return this.apiService
      .fetchData('DocAccession/delete', 'POST', data)
      .then((response: any) => response);
  }
  deletegeophysicallogIndex(data: any) {
    return this.apiService
      .fetchData('GeophysicalLogIndexe/customDelete', 'POST', data)
      .then((response: any) => response);
  }

  deleteboreholesamplesummary(data: any) {
    return this.apiService
      .fetchData('bhSampleProcessing/customDelete', 'POST', data)
      .then((response: any) => response);
  }
  getFCListDropdown() {
    return this.apiService
      .fetchData('/util/getFCList', 'GET')
      .then((response: any) => response);
  }
  getGeophysicalLogSummarydetail(
    wellDesignation: string,
    GplIndexkey: string,
    pageNumber: number,
    recordPerPage: number
  ) {
    const data = {
      geophysicalLogIndexKey: GplIndexkey,
      pageNumber: pageNumber,
      orderByItem: '',
      orderBy: '',
      recordPerPage: recordPerPage,
    };
    return this.apiService
      .fetchData(
        'GeophysicalDocument/getGeophysicalDocumentByGeophysicallogIndexKey',
        'GET',
        data
      )
      .then((response: any) => response);
  }

  getGeophysicalLogsTabs(
    screenName,
    wellTypeId,
    page,
    orderByItem,
    orderBy,
    recordPerPage
  ) {
    if (screenName == 'InventoryWell') {
      let data: any = {
        verifiedBhIndexKey: wellTypeId,
        pageNumber: page,
        orderByItem: orderByItem,
        orderBy: orderBy,
        recordPerPage: recordPerPage,
      };
      return this.apiService
        .fetchData('GeophysicalDocument/getByVerifiedBhIndexKey', 'GET', data)
        .then((response: any) => {
          return response;
        });
    } else if (screenName == 'AdditionalWell') {
      let data: any = {
        verifiedBhQueueKey: wellTypeId,
        pageNumber: page,
        orderByItem: orderByItem,
        orderBy: orderBy,
        recordPerPage: recordPerPage,
      };
      return this.apiService
        .fetchData('GeophysicalDocument/getByVerifiedBhQueueKey', 'GET', data)
        .then((response: any) => {
          return response;
        });
    } else if (screenName == 'documentProcessing') {
      let data: any = {
        stageBhQueueKey: wellTypeId,
        pageNumber: page,
        orderByItem: orderByItem,
        orderBy: orderBy,
        recordPerPage: recordPerPage,
      };
      return this.apiService
        .fetchData('GeophysicalDocument/getByStageBhQueueKey', 'GET', data)
        .then((response: any) => {
          return response;
        });
    }
  }

  getGeophysicalLogSummarydetail2(
    wellDesignation: string,
    verifiedBhIndexKey: string,
    pageNumber: number,
    recordPerPage: number
  ) {
    const data = {
      verifiedBhIndexKey: verifiedBhIndexKey,
      pageNumber: pageNumber,
      orderByItem: '',
      orderBy: '',
      recordPerPage: recordPerPage,
    };
    return this.apiService
      .fetchData(
        'GeophysicalLogIndexe/getGeophysicalLogProcessingSummaryByVerifiedBhIndexKey',
        'GET',
        data
      )
      .then((response: any) => response);
  }
  getBhGeoPhysicalLogProcessingSummaryByWellAndAddWell(
    wellDesignation: string,
    pageNumber: number,
    recordPerPage: number
  ) {
    if (wellDesignation.toUpperCase().includes(Constants.wellNumberPrefix)) {
      wellDesignation = wellDesignation
        .toUpperCase()
        .replace(Constants.wellNumberPrefix, '');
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
    } else if (
      wellDesignation
        .toUpperCase()
        .includes(Constants.additinalWellNumberPrefix)
    ) {
      wellDesignation = wellDesignation
        .toUpperCase()
        .replace(Constants.additinalWellNumberPrefix, '');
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

  getGPLDataListByWellNumber(wellNumber) {
    const data = {
      wellNumber: wellNumber,
    };
    return this.apiService
      .fetchData(
        'GeophysicalLogIndexe/getGeophysicalLogDetailsByWellNumber',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }
  getGPLDataListByAdditionalWellNumber(additionalwellNumber) {
    const data = {
      addtionalWellNumber: additionalwellNumber,
    };
    return this.apiService
      .fetchData(
        'GeophysicalLogIndexe/getGeophysicalLogDetailsByAdditonalWellNumber',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }
  addGPLNumber(apiCountyKey, userName, verifiedBhIndexKey, verifiedBhQueueKey) {
    const data = {
      apiCountyKey: apiCountyKey,
      userName: userName,
      verifiedBhIndexKey: verifiedBhIndexKey,
      verifiedBhQueueKey: verifiedBhQueueKey,
    };
    return this.apiService
      .fetchData('GeophysicalLogIndexe/generateNewGplNumber', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }

  addGPLNumber2(
    apiCountyKey,
    userName,
    verifiedBhIndexKey,
    verifiedBhQueueKey,
    wellName,
    agency,
    commentText
  ) {
    const data = {
      apiCountyKey: apiCountyKey,
      userName: userName,
      verifiedBhIndexKey: verifiedBhIndexKey,
      verifiedBhQueueKey: verifiedBhQueueKey,
      wellName: wellName,
      agencyName: agency,
      commentText: commentText,
    };
    return this.apiService
      .fetchData('GeophysicalLogIndexe/generateNewGplNumberWName', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }

  getAddtionalKey(additionalWell) {
    const data = {
      addtionalWellNumber: additionalWell,
    };
    return this.apiService
      .fetchData(
        'VerifiedBhQueue/getBoreholeSummeryDetailsByAddtionalWellNumber',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }

  getInventoryKey(wellNumber) {
    const data = {
      wellNumber: wellNumber,
    };
    return this.apiService
      .fetchData(
        'VerifiedBhIndexe/getBoreholeSummeryDetailsByWellNumber',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }
  getInventoryWellInformation(wellDesignation: string) {
    const data = {
      wellNumber: wellDesignation.toUpperCase().replace('W-', ''),
    };

    return this.apiService
      .fetchData(
        'VerifiedBhIndexe/getBoreholeSummeryDetailsByWellNumber',
        'GET',
        data
      )
      .then((response: any) => response);
  }
  reassignGeoPhysicalLogDocumentDetails(data) {
    return this.apiService
      .fetchData(
        'GeophysicalLogIndexe/reassignLogToNewDesgination',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }
  getAdditionalWellInformation(wellDesignation) {
    const data = {
      addtionalWellNumber: wellDesignation.toUpperCase().replace('WGI-', ''),
    };
    return this.apiService
      .fetchData(
        'VerifiedBhQueue/getBoreholeSummeryDetailsByAddtionalWellNumber',
        'GET',
        data
      )
      .then((response: any) => response);
  }
  assignDeliveryToDesignation(data) {
    return this.apiService
      .fetchData(
        'bhAccession/assignDeliveryToDesignation',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }
  
}
