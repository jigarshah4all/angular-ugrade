import { Injectable } from '@angular/core';
import { ApiFetchService } from '@app/Modules/api-fetch.service';
import { SampleRecoveryModel } from './sampling-detail-modal/sample-recovery-detail-model';
import { CommonService } from '@components/Common/common.service';
import { Subject } from 'rxjs';
//import { Observable } from 'rxjs/Rx';
//import 'rxjs/add/observable/fromEvent';
import { Observable, fromEvent } from 'rxjs';
import { GeophysicalLogModel } from './GeophysicalLogModals/geophysical-document-modal/geophysical-log-model';
import { GeophysicalDataModel } from './GeophysicalLogModals/geophysical-document-modal/geophysical-data-model';

@Injectable()
export class BoreholeInformationService {
  public listenLogDocumentSave = new Subject<any>();
  public editSampleAnalysisKey;
  public editSampleAnalysisObj = {
    createUserName: '',
    modifyUserName: '',
    createTs: '',
    bhAnalysisKey: '',
    sampleTopInFeetNbr: null,
    sampleBottomDepthNbr: null,
    sampleTypeCodeKey: '',
    sampleDate: null,
    analysisDate: null,
    analysisCategoryCodeKey: '',
    analysisTypeCodeKey: '',
    fileStorePathCodeKey: '',
    subfolderPathText: '',
    analysisFileName: '',
    commentText: '',
    wellNumber: null,
    selectedAnalysisList: '',
  };
  public analysistypeList: any[];
  public backupAnalysisCategoryCode;
  public backupAnalysisTypeCode;
  public screenName: any;
  public wellNumber: any;
  public editLogDocObj = {};
  public editLogObj: GeophysicalLogModel;
  public gplModalEdit: GeophysicalDataModel;
  tabIndex: number;
  gplNo: string = '';
  logTabDocumentList: any;

  getLithoReport(key) {
    return this.apiService
      .fetchData('VerifiedBhDescrip/exportCodeReport?bhDirectoryKey=' + key)
      .then((res) => res);
  }
  getLithoReportPDF(key, verifiedBhIndexKey, verifiedBhQueueKey) {
    return this.apiService
      .fetchData(
        'VerifiedBhDescrip/exportPicksDescriptionReport?bhDirectoryKey=' +
        key +
        '&verifiedBhQueueKey='+ verifiedBhQueueKey +'&verifiedBhIndexKey=' +  verifiedBhIndexKey
      )
      .then((res) => res);
  }

  listenDocumentSaveChange(): Observable<any> {
    return this.listenLogDocumentSave.asObservable();
  }

  unSubscribeProperty() {
    if (this.listenLogDocumentSave) {
      this.listenLogDocumentSave.unsubscribe();
    }
  }

  refreshLogDocument() {
    this.listenLogDocumentSave.next(null);
  }

  getSampleDetails(sampleRecoveryKey) {
    let data: any = {
      bhSampleKey: sampleRecoveryKey,
    };

    return this.apiService
      .fetchData('BhSample/getByBhSampleKey', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }

  getGeologists() {
    //return this.apiService.fetchData('geologist/getIdName', 'GET');
    return this.apiService.fetchData(
      'geologist/search?searchText=&pageNumber=-1&orderByItem=&orderBy=desc&recordPerPage=-1',
      'GET'
    );
  }

  saveGPLDocumentModelDetail(data: any) {
    return this.apiService
      .fetchData('GeophysicalLogIndexe/customSave', 'POST', data)
      .then((response: any) => response);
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
  reassignGPL(directoryKey, wellKey, type) {
    // if (type == 'inventory') {
    //   return this.apiService
    //     .fetchData(
    //       'BhDirectory/reassign?bhDirectoryKey=' +
    //         directoryKey +
    //         '&verifiedBhIndexKey=' +
    //         wellKey +
    //         '&verifiedBhQueueKey=0',
    //       'GET'
    //     )
    //     .then((response) => response);
    // } else if (type == 'additional') {
    //   return this.apiService
    //     .fetchData(
    //       'BhDirectory/reassign?bhDirectoryKey=' +
    //         directoryKey +
    //         '&verifiedBhIndexKey=0&verifiedBhQueueKey=' +
    //         wellKey,
    //       'GET'
    //     )
    //     .then((response) => response);
    // }
  }

  public drillEditData: any;
  constructor(
    public apiService: ApiFetchService,
    public commonservice: CommonService
  ) {
    this.editLogObj = new GeophysicalLogModel();
  }

  getQuarterDropdownOptions() {
    return this.apiService.fetchData('/quarterCode/getIdName', 'GET');
  }

  getCounty(stateCode) {
    //return this.apiService.fetchData('apiCountyCode/getIdName', "GET");
    return this.apiService.fetchData(
      'apiCountyCode/getIdNameByApiStateKey?apiStateKey=' + stateCode,
      'GET'
    );
  }

  getItemInitialSampleRecovery(
    screenName,
    wellTypeId,
    pageNumber,
    orderByItem,
    orderBy,
    recordPerPage,
    recoveryType?
  ) {
    this.screenName = screenName;
    if (screenName == 'InventoryWell') {
      let data: any = {
        verifiedBhIndexKey: wellTypeId,
        pageNumber: pageNumber,
        orderByItem: orderByItem,
        orderBy: orderBy,
        recordPerPage: recordPerPage,
      };
      if (recoveryType) data['recoveryType'] = recoveryType;

      return this.apiService
        .fetchData(
          'BhSample/getInitialSampleDetailsByVerifiedBhIndexKey',
          'GET',
          data
        )
        .then((response: any) => {
          return response;
        });
    } else if (screenName == 'AdditionalWell') {
      let data: any = {
        verifiedBhQueueKey: wellTypeId,
        pageNumber: pageNumber,
        orderByItem: orderByItem,
        orderBy: orderBy,
        recordPerPage: recordPerPage,
      };
      if (recoveryType) data['recoveryType'] = recoveryType;

      return this.apiService
        .fetchData(
          'BhSample/getInitialSampleDetailsByVerifiedBhQueueKey',
          'GET',
          data
        )
        .then((response: any) => {
          return response;
        });
    }
  }
  getInventoryWellDetail(screenName, wellTypeId) {
    if (screenName == 'InventoryWell') {
      let data = {
        verifiedBhIndexKey: wellTypeId,
      };

      const apisToCall = [
        this.apiService.fetchData(
          'VerifiedBhIndexe/getByVerifiedBhIndexKey',
          'GET',
          data
        ),
        this.apiService.fetchData(
          'BhPublicationAssoc/getByVerBhIndexKey',
          'GET',
          { verBhIndexKey: wellTypeId }
        ),
      ];

      return this.fetchAllData(apisToCall);

      // return this.apiService
      //   .fetchData('VerifiedBhIndexe/getByVerifiedBhIndexKey', 'GET', data)
      //   .then((response: any) => {
      //     return response;
      //   });
    } else if (screenName == 'AdditionalWell') {
      let data = {
        verifiedBhQueueKey: wellTypeId,
      };

      const apisToCall = [
        this.apiService.fetchData(
          'VerifiedBhQueue/getByVerifiedBhQueueKey',
          'GET',
          data
        ),
        this.apiService.fetchData(
          'BhPublicationAssoc/getByVerBhQueueKey',
          'GET',
          { verBhQueueKey: wellTypeId }
        ),
      ];

      return this.fetchAllData(apisToCall);

      // return this.apiService
      //   .fetchData('VerifiedBhQueue/getByVerifiedBhQueueKey', 'GET', data)
      //   .then((response: any) => {
      //     return response;
      //   });
    } else if (screenName == 'documentProcessing') {
      let data: any = {
        //	verifiedBhIndexKey: wellTypeId
        stgBhIndexKey: wellTypeId,
      };

      const apisToCall = [
        this.apiService.fetchData(
          'StgBhIndexe/getByStgBhIndexKey',
          'GET',
          data
        ),
        this.apiService.fetchData(
          'BhPublicationAssoc/getByStgBhIndexKey',
          'GET',
          { stgBhIndexKey: wellTypeId }
        ),
      ];

      return this.fetchAllData(apisToCall);

      // return this.apiService
      //   .fetchData('StgBhIndexe/getByStgBhIndexKey', 'GET', data)
      //   .then((response: any) => {
      //     return response;
      //   });
    } else if (screenName == 'sampleProcessing') {
      let data: any = {
        //	verifiedBhIndexKey: wellTypeId
        stgBhIndexKey: wellTypeId,
      };

      const apisToCall = [
        this.apiService.fetchData(
          'StgBhIndexe/getByStgBhIndexKey',
          'GET',
          data
        ),
        this.apiService.fetchData(
          'BhPublicationAssoc/getByStgBhIndexKey',
          'GET',
          { stgBhIndexKey: wellTypeId }
        ),
      ];

      return this.fetchAllData(apisToCall);

      // return this.apiService
      //   .fetchData('StgBhIndexe/getByStgBhIndexKey', 'GET', data)
      //   .then((response: any) => {
      //     return response;
      //   });
    }
  }

  fetchAllData(apisToCall) {
    return Promise.all(apisToCall)
      .then(([result1, result2]) => {
        return [result1, result2];
      })
      .then(([result1, result2]) => {
        if (result1 && result2) {
          result1['internalPublicationKey'] = result2['contents'];
          return result1;
        }
      });
  }

  getItemSecondarySampleAnalysis(
    screenName,
    wellTypeId,
    pageNumber,
    orderByItem,
    orderBy,
    recordPerPage
  ) {
    if (screenName == 'InventoryWell') {
      let data: any = {
        verifiedBhIndexKey: wellTypeId,
        pageNumber: pageNumber,
        orderByItem: orderByItem,
        orderBy: orderBy,
        recordPerPage: recordPerPage,
      };

      return this.apiService
        .fetchData(
          'BhAnalys/getSecondarySampleDetailsByVerifiedBhIndexKey',
          'GET',
          data
        )
        .then((response: any) => {
          return response;
        });
    } else if (screenName == 'AdditionalWell') {
      let data: any = {
        verifiedBhQueueKey: wellTypeId,
        pageNumber: pageNumber,
        orderByItem: orderByItem,
        orderBy: orderBy,
        recordPerPage: recordPerPage,
      };

      return this.apiService
        .fetchData(
          'BhAnalys/getSecondarySampleDetailsByverifiedBhQueueKey',
          'GET',
          data
        )
        .then((response: any) => {
          return response;
        });
    }
  }
  updateInventoryWellDetails(data, screenName) {
    if (screenName == 'InventoryWell') {
      return this.apiService
        .fetchData('VerifiedBhIndexe/customSave', 'POST', data)
        .then((response: any) => {
          return response;
        });
    } else {
      return this.apiService
        .fetchData('VerifiedBhQueue/customSave', 'POST', data)
        .then((response: any) => {
          return response;
        });
    }
  }
  getGplNumber(dataParam, countryCodeKey, stateCode, countyCode) {
    const data = {};
    data['apiStateKey'] = stateCode;
    data['apiCountyKey'] = countyCode;
    data['countryAbbr'] = countryCodeKey;
    return this.apiService
      .fetchData('GeophysicalLogIndexe/getNewGplNumberForCounty', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }

  getDrillActivityDetail(drillDetailKey) {
    let data = {
      drillDetailKey: drillDetailKey,
    };
    return this.apiService
      .fetchData('DrillDetail/getByDrillDetailKey', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }

  getDefalutDrillCompanyInfoByDrillCompanyKey(drillCompanyKey) {
    let data = {
      drillCompanyKey: drillCompanyKey,
    };
    return this.apiService
      .fetchData('DrillCompanyCode/getDefaultInfo', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }
  getDrillActivityDetailsList(
    screenName,
    wellTypeId,
    pageNumber,
    orderBy,
    orderByItem,
    recordPerPage
  ) {
    if (screenName == 'InventoryWell') {
      let data: any = {
        verifiedBhIndexKey: wellTypeId,
        pageNumber: pageNumber,
        orderBy: orderBy,
        orderByItem: orderByItem,
        recordPerPage: recordPerPage,
      };
      return this.apiService
        .fetchData('DrillDetail/getByVerifiedBhIndexKey', 'GET', data)
        .then((response: any) => {
          return response;
        });
    } else if (screenName == 'AdditionalWell') {
      let data: any = {
        verifiedBhQueueKey: wellTypeId,
        pageNumber: pageNumber,
        orderBy: orderBy,
        orderByItem: orderByItem,
        recordPerPage: recordPerPage,
      };
      return this.apiService
        .fetchData('DrillDetail/getByVerifiedBhQueueKey', 'GET', data)
        .then((response: any) => {
          return response;
        });
    }
  }
  deleteDrillActivityDepth(drillDetailKey) {
    let data = {
      drillDetailKey: drillDetailKey,
      modifyUserName: localStorage.getItem('userID'),
    };
    return this.apiService
      .fetchData('DrillDetail/delete', 'POST', data)
      .then((response: any) => {
        return response;
      });
  }
  saveActivitypeDepth(data) {
    return this.apiService
      .fetchData('DrillDetail/save', 'POST', data)
      .then((response: any) => {
        return response;
      });
  }

  deleteSampleRecovery(bhsampleKey) {
    let data = {
      bhSampleKey: bhsampleKey,
      modifyUserName: localStorage.getItem('userID'),
    };
    return this.apiService
      .fetchData('BhSample/customDelete', 'POST', data)
      .then((response: any) => {
        return response;
      });
  }

  deleteSampleAnalysis(bhAnalysisKey) {
    let data = {
      bhAnalysisKey: bhAnalysisKey,
      modifyUserName: localStorage.getItem('userID'),
    };
    return this.apiService
      .fetchData('BhAnalys/delete', 'POST', data)
      .then((response: any) => {
        return response;
      });
  }

  getBoreholeSummaryOfInventoryWell(data) {
    return this.apiService
      .fetchData(
        'VerifiedBhIndexe/getBoreholeSummeryDetailsByVerifiedBhIndexKey',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }

  getBoreholeSummaryOfAdditionalWell(data) {
    return this.apiService
      .fetchData(
        'VerifiedBhQueue/getBoreholeSummeryDetailsByVerifiedBhQueueKey',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }

  getConflicts(data) {
    return this.apiService
      .fetchData('InventoryQa/getByVerifiedBhIndexKey', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }
  getConflictsAdditionals(data) {
    return this.apiService
      .fetchData('InventoryQa/getByVerifiedBhQueueKey', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }

  getInitialSampleRecovery(data) {
    return this.apiService
      .fetchData(
        'BhSample/getInitialSampleDetailsByVerifiedBhIndexKey',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }
  getInitialSampleRecoveryAdditionals(data) {
    return this.apiService
      .fetchData(
        'BhSample/getInitialSampleDetailsByVerifiedBhQueueKey',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }

  getSecondarySampleRecovery(data) {
    return this.apiService
      .fetchData(
        'BhAnalys/getSecondarySampleDetailsByVerifiedBhIndexKey',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }
  getSecondarySampleRecoveryAdditionals(data) {
    return this.apiService
      .fetchData(
        'BhAnalys/getSecondarySampleDetailsByVerifiedBhIndexKey',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }

  getGeophysicalLogs(data) {
    return this.apiService
      .fetchData(
        'GeophysicalLogIndexe/getGeophysicalLogDetailsByVerifiedBhIndexKey',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }
  getGeophysicalLogsAdditionals(data) {
    return this.apiService
      .fetchData(
        'GeophysicalLogIndexe/getGeophysicalLogDetailsByVerifiedBhQueueKey',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }

  getLithologicDescription(data) {
    return this.apiService
      .fetchData(
        'BhDirectory/getLithologicDescriptionByVerifiedBhIndexKey',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }
  getLithologicDescriptionAdditionals(data) {
    return this.apiService
      .fetchData(
        'BhDirectory/getLithologicDescriptionByVerifiedBhQueueKey',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }

  downloadGeoPhysicalDocumentreportPDF(screenName, wellNumber) {
    if (screenName == 'InventoryWell') {
      let data: any = {
        verifiedBhIndexKey: wellNumber,
        pageNumber: 1,
        orderBy: 'asc',
        orderByItem: 'gplNumber',
        recordPerPage: -1,
      };
      return this.apiService
        .fetchData(
          'GeophysicalLogIndexe/exportPdfOfGeophysicalLogDetailsByVerifiedBhIndexKey',
          'GET',
          data
        )
        .then((response: any) => {
          return response;
        });
    } else if (screenName == 'AdditionalWell') {
      let data: any = {
        verifiedBhQueueKey: wellNumber,
        pageNumber: 1,
        orderBy: 'asc',
        orderByItem: 'gplNumber',
        recordPerPage: -1,
      };
      return this.apiService
        .fetchData(
          'GeophysicalLogIndexe/exportPdfOfGeophysicalLogDetailsByVerifiedBhQueueKey',
          'GET',
          data
        )
        .then((response: any) => {
          return response;
        });
    }
  }

  downloadGeoPhysicalDocumentreportExel(screenName, wellNumber) {
    if (screenName == 'InventoryWell') {
      let data: any = {
        verifiedBhIndexKey: wellNumber,
        pageNumber: 1,
        orderBy: 'asc',
        orderByItem: 'gplNumber',
        recordPerPage: -1,
      };
      return this.apiService
        .fetchData(
          'GeophysicalLogIndexe/exportExcelOfGeophysicalLogDetailsByVerifiedBhIndexKey',
          'GET',
          data
        )
        .then((response: any) => {
          return response;
        });
    } else if (screenName == 'AdditionalWell') {
      let data: any = {
        verifiedBhQueueKey: wellNumber,
        pageNumber: 1,
        orderBy: 'asc',
        orderByItem: 'gplNumber',
        recordPerPage: -1,
      };
      return this.apiService
        .fetchData(
          'GeophysicalLogIndexe/exportExcelOfGeophysicalLogDetailsByVerifiedBhQueueKey',
          'GET',
          data
        )
        .then((response: any) => {
          return response;
        });
    }
  }

  getArchiveDetailsList(
    screenName,
    wellTypeId,
    pageNumber,
    orderBy,
    orderByItem,
    recordPerPage
  ) {
    if (screenName == 'InventoryWell') {
      let data: any = {
        verifiedBhIndexKey: wellTypeId,
        pageNumber: pageNumber,
        orderBy: orderBy,
        orderByItem: orderByItem,
        recordPerPage: recordPerPage,
      };
      return this.apiService
        .fetchData('BhAltLocation/getByVerifiedBhIndexKey', 'GET', data)
        .then((response: any) => {
          return response;
        });
    } else if (screenName == 'AdditionalWell') {
      let data: any = {
        verifiedBhQueueKey: wellTypeId,
        pageNumber: pageNumber,
        orderBy: orderBy,
        orderByItem: orderByItem,
        recordPerPage: recordPerPage,
      };
      return this.apiService
        .fetchData('BhAltLocation/getByVerifiedBhQueueKey', 'GET', data)
        .then((response: any) => {
          return response;
        });
    }
  }

  getArchiveDetailByBhAltLocationKey(bhAltLocationKey) {
    let data = {
      bhAltLocationKey: bhAltLocationKey,
    };
    return this.apiService
      .fetchData('BhAltLocation/getByBhAltLocationKey', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }
  saveArchiveDetail(data) {
    return this.apiService
      .fetchData('BhAltLocation/save', 'POST', data)
      .then((response: any) => {
        return response;
      });
  }
  savetemporarayboreholeLocationInformation(data) {
    return this.apiService
      .fetchData('StgBhIndexe/customUpdate', 'POST', data)
      .then((response: any) => {
        return response;
      });
  }
  deleteArchiveDetails(bhAltLocationKey) {
    let data = {
      bhAltLocationKey: bhAltLocationKey,
      modifyUserName: localStorage.getItem('userID'),
    };
    return this.apiService
      .fetchData('BhAltLocation/delete', 'POST', data)
      .then((response: any) => {
        return response;
      });
  }
  getConflictTabDetailsList(
    screenName,
    wellTypeId,
    pageNumber,
    orderBy,
    orderByItem,
    recordPerPage
  ) {
    if (screenName == 'InventoryWell') {
      let data: any = {
        verifiedBhIndexKey: wellTypeId,
        verifiedBhIndexKey2: wellTypeId,
        pageNumber: pageNumber,
        orderBy: orderBy,
        orderByItem: orderByItem,
        recordPerPage: recordPerPage,
      };
      return this.apiService
        .fetchData('InventoryQa/getByVerifiedBhIndexKey', 'GET', data)
        .then((response: any) => {
          return response;
        });
    } else if (screenName == 'AdditionalWell') {
      let data: any = {
        verifiedBhQueueKey: wellTypeId,
        verifiedBhQueueKey2: wellTypeId,
        pageNumber: pageNumber,
        orderBy: orderBy,
        orderByItem: orderByItem,
        recordPerPage: recordPerPage,
      };
      return this.apiService
        .fetchData('InventoryQa/getByVerifiedBhQueueKey', 'GET', data)
        .then((response: any) => {
          return response;
        });
    }
  }
  getConflictDetailByInventoryQaKey(inventoryQaKey) {
    let data = {
      inventoryQaKey: inventoryQaKey,
    };
    return this.apiService
      .fetchData('InventoryQa/getByInventoryQaKey', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }
  saveConflictDetail(data) {
    return this.apiService
      .fetchData('InventoryQa/save', 'POST', data)
      .then((response: any) => {
        return response;
      });
  }
  deleteConflictDetails(inventoryQaKey) {
    let data = {
      inventoryQaKey: inventoryQaKey,
      modifyUserName: localStorage.getItem('userID'),
    };
    return this.apiService
      .fetchData('InventoryQa/delete', 'POST', data)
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

  getAltermateDesignationFromWgiNumber(wgiNumber) {
    let data = {
      wgiNumber: wgiNumber,
    };
    return this.apiService
      .fetchData('VerifiedBhQueue/getAltWgiNumberByWgiNumber', 'GET', data)
      .then((response: any) => {
        return response;
      });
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
  getVerificationTabDetailsList(
    screenName,
    wellTypeId,
    pageNumber,
    orderBy,
    orderByItem,
    recordPerPage
  ) {
    if (screenName == 'InventoryWell') {
      let data: any = {
        verifiedBhIndexKey: wellTypeId,
        pageNumber: pageNumber,
        orderBy: orderBy,
        orderByItem: orderByItem,
        recordPerPage: recordPerPage,
      };
      return this.apiService
        .fetchData('bhVerificationHs/getByVerifiedBhIndexKey', 'GET', data)
        .then((response: any) => {
          return response;
        });
    } else if (screenName == 'AdditionalWell') {
      let data: any = {
        verifiedBhQueueKey: wellTypeId,
        pageNumber: pageNumber,
        orderBy: orderBy,
        orderByItem: orderByItem,
        recordPerPage: recordPerPage,
      };
      return this.apiService
        .fetchData('bhVerificationHs/getByVerifiedBhQueueKey', 'GET', data)
        .then((response: any) => {
          return response;
        });
    }
  }
  deleteVerificationDetails(verificationId) {
    let data = {
      verificationId: verificationId,
      modifyUserName: localStorage.getItem('userID'),
    };
    return this.apiService
      .fetchData('bhVerificationHs/delete', 'POST', data)
      .then((response: any) => {
        return response;
      });
  }
  getVerificationDetailByVerificationId(verificationId) {
    let data = {
      verificationId: verificationId,
    };
    return this.apiService
      .fetchData('bhVerificationHs/getByVerificationId', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }
  getLastVerificationByIndexKey(verifiedBhIndexKey) {
    let data = {
      verifiedBhIndexKey: verifiedBhIndexKey,
    };
    return this.apiService
      .fetchData('bhVerificationHs/getLastVerificationByIndexKey', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }
  saveVerificationDetails(data) {
    return this.apiService
      .fetchData('bhVerificationHs/customSave', 'POST', data)
      .then((response: any) => {
        return response;
      });
  }
  updateVerificationDetails(data) {
    return this.apiService
      .fetchData('bhVerificationHs/update', 'POST', data)
      .then((response: any) => {
        return response;
      });
  }
  //TODO:
  deleteLogRecordDetail(geophysicalDocumentKey) {
    let data = {
      geophysicalDocumentKey: geophysicalDocumentKey,
      modifyUserName: localStorage.getItem('userID'),
    };
    return this.apiService
      .fetchData('GeophysicalDocument/customDelete', 'POST', data)
      .then((response: any) => {
        return response;
      });
  }
  getRecordExistForGplNumberWellNumberAdditionalDesignation(
    gplNumber,
    wellNumber,
    alternateDesignation
  ) {
    let data = {
      gplNumber: gplNumber,
      wellNumber: wellNumber,
      alternateDesignation: alternateDesignation,
    };
    return this.apiService
      .fetchData(
        'GeophysicalLogIndexe/findByGplNbr?findByGplNbr=' + gplNumber,
        'GET'
      )
      .then((response) => {
        return response;
      });
  }

  getNewGplNumberForCounty(
    countyKey,
    userName,
    verifiedBhIndexKey,
    verifiedBhQueueKey
  ) {
    let data = {
      apiCountyKey: countyKey,
      userName: userName,
      verifiedBhIndexKey: verifiedBhIndexKey,
      verifiedBhQueueKey: verifiedBhQueueKey,
    };
    return this.apiService
      .fetchData('GeophysicalLogIndexe/getNewGplNumberForCounty', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }
  generateParticularGplNumber(
    gplNumber,
    userName,
    verifiedBhIndexKey,
    verifiedBhQueueKey
  ) {
    let data = {
      gplNumber: gplNumber,
      userName: userName,
      verifiedBhIndexKey: verifiedBhIndexKey,
      verifiedBhQueueKey: verifiedBhQueueKey,
    };
    return this.apiService
      .fetchData(
        'GeophysicalLogIndexe/generateParticularGplNumber',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }
  getGeoPhysicalLogDocumentsRecordDetails(geophysicalDocumentKey) {
    let data = {
      geophysicalDocumentKey: geophysicalDocumentKey,
    };
    return this.apiService
      .fetchData('GeophysicalDocument/getByGeophysicalDocumentKey', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }

  getGeoPhysicalLogsDataList(
    geophysicalDocumentKey,
    pageNumber,
    orderBy,
    orderByItem,
    recordPerPage
  ) {
    let data: any = {
      geophysicalDocumentKey: geophysicalDocumentKey,
      pageNumber: pageNumber,
      orderBy: orderBy,
      orderByItem: orderByItem,
      recordPerPage: recordPerPage,
    };
    return this.apiService
      .fetchData('GeophysicalLog/getByGeophysicalDocumentKey', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }
  getLogsRecordDetails(geophysicalLogKey) {
    let data = {
      geophysicalLogKey: geophysicalLogKey,
    };
    return this.apiService
      .fetchData('GeophysicalLog/getByGeophysicalLogKey', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }
  saveGeoPhysicalLogDocumentDetails(data) {
    return this.apiService
      .fetchData('GeophysicalLogIndexe/customSave', 'POST', data)
      .then((response: any) => {
        return response;
      });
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

  updateMissingInd(data) {
    return this.apiService
      .fetchData('GeophysicalLogIndexe/updateMissingSatus', 'POST', data)
      .then((response: any) => {
        return response;
      });
  }

  saveBhTemproryGeneralInformation(data, screenName) {
    if (screenName == 'sampleProcessing') {
      return this.apiService
        .fetchData('StgBhIndexe/customSave', 'POST', data)
        .then(
          (response: any) => {
            return response;
          },
          (error: any) => {
            console.log(error);
          }
        );
    } else if (screenName == 'documentProcessing') {
      return this.apiService
        .fetchData('StgBhQueue/customSave', 'POST', data)
        .then(
          (response: any) => {
            return response;
          },
          (error: any) => {
            console.log(error);
          }
        );
    }
  }

  getLithoPDF(data) {
    return this.apiService
      .fetchData(
        'BhDirectory/exportPdfOfLithologicDescriptionByVerifiedBhIndexKey',
        'GET',
        data
      )
      .then((response) => response);
  }

  saveBhTemproryGeneralInformationByBhIndexe() {}

  bindDropdown(controlName: any, methodName: any, params?: any) {
    return this.commonservice.getDropDownData(
      controlName + '/' + methodName,
      params
    );
  }
  saveSampleDetail(data) {
    return this.apiService
      .fetchData('BhSample/customSave', 'POST', data)
      .then((response: any) => {
        return response;
      });
  }
  getSampleAnalysis(bhAnalysisKey) {
    let data: any = {
      bhAnalysisKey: bhAnalysisKey,
    };
    return this.apiService
      .fetchData('BhAnalys/getByBhAnalysKey', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }
  getAnalyasisType(analysisCategoryKey) {
    const data = {
      analysisCategoryKey: analysisCategoryKey,
    };
    return this.apiService
      .fetchData('analysisTypeCode/getIdNameByAnalysisCategoryKey', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }
  saveSampleAnalysis(data) {
    return this.apiService
      .fetchData('BhAnalys/save', 'POST', data)
      .then((response: any) => {
        return response;
      });
  }
  deleteLithologicalentries(data: any) {
    return this.apiService
      .fetchData('BhDirectory/customDelete', 'POST', data)
      .then((response: any) => response);
  }

  getFileList(geophysicalLogIndexKey, pageNumber, recordPerPage) {
    const data = {
      geophysicalLogIndexKey: geophysicalLogIndexKey,
      pageNumber: pageNumber,
      recordPerPage: recordPerPage,
    };
    return this.apiService
      .fetchData(
        'GeophysicalDocument/getFileListByGeophysicallogIndexKey',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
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

  getBoxTypes() {
    return this.apiService
      .fetchData('boxTypeCode/getIdName', 'GET')
      .then((response) => response);
  }

  getBoxTypesPaginated(data) {
    return this.apiService
      .fetchData('boxTypeCode/getBoxType', 'GET', data)
      .then((res) => res);
  }

  getWNumbers(page, orderByItem, orderBy, searchText?) {
    let data = {
      search: searchText ? searchText : '',
      wellName: '',
      pageNumber: page,
      orderBy: orderBy,
      orderByItem: orderByItem,
      recordPerPage: 15,
    };
    return this.apiService
      .fetchData(
        'VerifiedBhIndexe/getRecentInventoryWellsDetailsByWellName',
        'GET',
        data
      )
      .then((response) => {
        return response;
      });
  }
  getBoreholeProcessingLog(data: any) {
    return this.apiService
      .fetchData('bhAccession/getBoreholeProcessingLogDetails', 'POST', data)
      .then((response: any) => response);
  }

  exportPdfOfAdditionalWllBoreholesSummaryDetails(verifiedBhQueueKey) {
    //TODO : No need of Pagination
    let data = {
      verifiedBhQueueKey: verifiedBhQueueKey,
      pageNumber: -1,
      orderByItem: 'boreholeNbr',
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

  getStaticWaterLevel() {
    return this.apiService
      .fetchData('/VerticalRefCode/getIdName', 'GET')
      .then((response: any) => {
        return response;
      });
  }
}
