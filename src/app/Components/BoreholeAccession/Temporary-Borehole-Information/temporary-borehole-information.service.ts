import { Injectable } from '@angular/core';
import { ApiFetchService } from '@app/Modules/api-fetch.service';
import { TemporaryBoreholeInformationModel } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information.model';
import { HttpErrorResponse } from '@angular/common/http';

@Injectable()
export class TemporaryBoreholeInformationService {
  public wellTypeKey: number = 0;
  public inventoryWellData = {} as TemporaryBoreholeInformationModel;
  public tabIndex;
  public drillEditData;
  public drillDetail: any;
  public data: any;
  public drillActivityDetailsList: any = [];
  public deleteRecord;

  constructor(public apiService: ApiFetchService) {}

  getQuarterDropdownOptions() {
    return this.apiService.fetchData('/quarterCode/getIdName', 'GET');
  }

  getItemInitialSampleRecovery(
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

  getDeliveries(apiPath, id) {
    return this.apiService
      .fetchData(
        apiPath + id + '&pageNumber=1&orderByItem&orderBy&recordPerPage=15',
        'GET'
      )
      .then((response: any) => response);
  }

  getBoreHolePreProcessingStorageLocation() {
    return this.apiService
      .fetchData('fgsRoomLocCode/getIdName', 'GET')
      .then((response: any) => response);
  }
  getdrillActivityKeyCode() {
    return this.apiService
      .fetchData('DrillActivityCode/getIdName', 'GET')
      .then((response: any) => response);
  }
  getDocumentTypeName() {
    return this.apiService
      .fetchData('docTypeCode/getIdName', 'GET')
      .then((response: any) => response);
  }
  getrecoveryTypeCode() {
    return this.apiService
      .fetchData('recoveryTypeCode/getIdName', 'GET')
      .then((response: any) => response);
  }
  getMaterialTypeCode(data) {
    return this.apiService
      .fetchData(
        'DrillMaterialCode/getIdNameByActivityKey?activityKey=' + data,
        'GET'
      )
      .then((response: any) => response);
  }
  getInventoryWellDetail(screenName, wellTypeId) {
    if (screenName == 'documentProcessing') {
      let data: any = {
        //	verifiedBhIndexKey: wellTypeId
        stgBhQueueKey: wellTypeId,
      };

      const apisToCall = [
        this.apiService.fetchData('StgBhQueue/getByStgBhQueueKey', 'GET', data),
        this.apiService.fetchData(
          'BhPublicationAssoc/getByStgBhIndexKey',
          'GET',
          {
            stgBhIndexKey: wellTypeId,
            pageNumber: 1,
            orderBy: 'asc',
            orderByItem: undefined,
            recordPerPage: 15,
          }
        ),
      ];

      return Promise.all(apisToCall)
        .then(([result1, result2]) => {
          return [result1, result2];
        })
        .then(([result1, result2]) => {
          result1['internalPublicationKey'] = result2['contents'];
          return result1;
        });

      //return this.apiService.fetchData('VerifiedBhIndexe/getBoreholeSummeryDetailsByVerifiedBhIndexKey', 'GET', data).then((response: any) => {
      // return this.apiService
      //   .fetchData('StgBhQueue/getByStgBhQueueKey', 'GET', data)
      //   .then((response: any) => {
      //     return response;
      //   });
    } else if (screenName == 'sampleProcessing') {
      let data: any = {
        //	verifiedBhIndexKey: wellTypeId
        stgBhIndexKey: wellTypeId,
      };
      //return this.apiService.fetchData('VerifiedBhIndexe/getBoreholeSummeryDetailsByVerifiedBhIndexKey', 'GET', data).then((response: any) => {

      const apisToCall = [
        this.apiService.fetchData(
          'StgBhIndexe/getByStgBhIndexKey',
          'GET',
          data
        ),
        this.apiService.fetchData(
          'BhPublicationAssoc/getByStgBhIndexKey',
          'GET',
          {
            stgBhIndexKey: wellTypeId,
            pageNumber: 1,
            orderBy: 'asc',
            orderByItem: undefined,
            recordPerPage: 15,
          }
        ),
      ];

      return Promise.all(apisToCall)
        .then(([result1, result2]) => {
          return [result1, result2];
        })
        .then(([result1, result2]) => {
          result1['internalPublicationKey'] = result2['contents'];
          return result1;
        });
      // return this.apiService
      //   .fetchData('StgBhIndexe/getByStgBhIndexKey', 'GET', data)
      //   .then((response: any) => {
      //     return response;
      //   });
    }

    //else if (screenName == 'stgSampleProcessing') {
    //    let data: any = {
    //    //	verifiedBhIndexKey: wellTypeId
    //      stgBhIndexKey: wellTypeId
    //  };
    ////return this.apiService.fetchData('VerifiedBhIndexe/getBoreholeSummeryDetailsByVerifiedBhIndexKey', 'GET', data).then((response: any) => {
    //    return this.apiService.fetchData('StgBhIndexe/getByStgBhIndexKey', 'GET', data).then((response: any) => {

    //  return response;
    //});
    //} else if (screenName == 'stgDocumentProcessing') {
    //  let data: any = {
    //    //	verifiedBhIndexKey: wellTypeId
    //    stgBhQueueKey: wellTypeId
    //  };
    //  //return this.apiService.fetchData('VerifiedBhIndexe/getBoreholeSummeryDetailsByVerifiedBhIndexKey', 'GET', data).then((response: any) => {
    //  return this.apiService.fetchData('StgBhQueue/getByStgBhQueueKey', 'GET', data).then((response: any) => {

    //    return response;
    //  });
    //}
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

  updateInventoryWellDetails(data) {
    return this.apiService
      .fetchData('VerifiedBhIndexe/customSave', 'POST', data)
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

  getDrillActivityDetailsList(
    screenName,
    wellTypeId,
    pageNumber,
    orderBy,
    orderByItem,
    recordPerPage
  ) {
    if (screenName == 'sampleProcessing') {
      // let data: any = {
      //   verifiedBhIndexKey: wellTypeId,
      //   pageNumber: pageNumber,
      //   orderBy: orderBy,
      //   orderByItem: orderByItem,
      //   recordPerPage: recordPerPage
      // };
      let data: any = {
        stgBhIndexKey: wellTypeId,
        pageNumber: pageNumber,
        orderBy: orderBy,
        orderByItem: orderByItem,
        recordPerPage: recordPerPage,
      };
      // return this.apiService.fetchData('DrillDetail/getByVerifiedBhIndexKey', 'GET', data).then((response: any) => {
      return this.apiService
        .fetchData('DrillDetail/getByStgBhIndexKey', 'GET', data)
        .then((response: any) => {
          return response;
        });
    } else if (screenName == 'documentProcessing') {
      let data: any = {
        stgBhQueueKey: wellTypeId,
        pageNumber: pageNumber,
        orderBy: orderBy,
        orderByItem: orderByItem,
        recordPerPage: recordPerPage,
      };
      return (
        this.apiService
          // .fetchData("DrillDetail/getByVerifiedBhQueueKey", "GET", data)
          .fetchData('DrillDetail/getByStgBhQueueKey', 'GET', data)
          .then((response: any) => {
            return response;
          })
      );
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

  getConflicts(data) {
    return this.apiService
      .fetchData('InventoryQa/getByVerifiedBhIndexKey', 'GET', data)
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

  getNewGplNumberForCounty(
    apiCountyKey,
    apiStateKey,
    userName,
    verifiedBhIndexKey,
    verifiedBhQueueKey
  ) {
    let data = {
      apiCountyKey: apiCountyKey,
      apiStateKey: apiStateKey,
      userName: userName,
      verifiedBhIndexKey: verifiedBhIndexKey,
      verifiedBhQueueKey: verifiedBhQueueKey,
    };
    return this.apiService.fetchData(
      'GeophysicalLogIndexe/getNewGplNumberForCounty',
      'GET',
      data
    );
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

  deleteVerificationDetails(inventoryQaKey) {
    // let data = {
    // 	inventoryQaKey: inventoryQaKey,
    // 	modifyUserName: localStorage.getItem("userID")
    // };
    // return this.apiService.fetchData('InventoryQa/delete', 'POST', data).then((response: any) => {
    // 	return response;
    // });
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
  getGeologists() {
    //return this.apiService.fetchData('geologist/getIdName', 'GET');
    return this.apiService.fetchData(
      'geologist/search?searchText=&pageNumber=-1&orderByItem=&orderBy=desc&recordPerPage=-1',
      'GET'
    );
  }

  getGeologistsHasPgNbr() {
    //return this.apiService.fetchData('geologist/getIdName', 'GET');
    return this.apiService.fetchData(
      'geologist/searchByPgNbr?searchText=&pageNumber=-1&orderByItem=&orderBy=desc&recordPerPage=-1',
      'GET'
    );
  }

  assignAdditinalWellnumber(wellNumber, userName) {
    const data = {
      stgBhQueueKey: wellNumber,
      createUserName: userName,
    };
    return this.apiService
      .fetchData('StgBhQueue/assignNewWGINumberByStgBhQueueKey', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }

  saveTemporaryBoreholeInformation(data, screenName) {
    if (screenName == 'sampleProcessing') {
      return this.apiService
        .fetchData('StgBhIndexe/customSave', 'POST', data)
        .then(
          (response: any) => {
            return response;
          },
          (error: HttpErrorResponse) => {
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
          (error: HttpErrorResponse) => {
            console.log(error);
          }
        );
    }
  }

  updateTemporaryBoreholeInformation(data, screenName) {
    console.log("screenName: " + screenName);
    if (screenName == 'sampleProcessing') {
      return this.apiService
        .fetchData('StgBhIndexe/customUpdate', 'POST', data)
        .then(
          (response: any) => {
            return response;
          },
          (error: HttpErrorResponse) => {
            console.log(error);
          }
        );
    } else if (screenName == 'documentProcessing') {
      return this.apiService
        .fetchData('StgBhQueue/customUpdate', 'POST', data)
        .then(
          (response: any) => {
            return response;
          },
          (error: HttpErrorResponse) => {
            console.log(error);
          }
        );
    }
  }

  deleteNonDesignatedWellRecord(wellNumber, userName) {
    let objBhQueue: any = {};
    objBhQueue.stgBhQueue = {};
    objBhQueue.stgBhQueue.stgBhQueueKey = wellNumber;
    objBhQueue.stgBhQueue.userName = userName;
    const data = objBhQueue;
    return this.apiService
        .fetchData('StgBhQueue/customDelete', 'POST', data)
        .then(
          (response: any) => {
            return response;
          },
          (error: HttpErrorResponse) => {
            console.log(error);
          }
        );
  }

  deleteDeliveryDetail(docAccessionKey) {
    let objBhQueue: any = {};
    objBhQueue.docAccession = {};
    objBhQueue.docAccession.docAccessionKey = docAccessionKey;
    const data = objBhQueue;
    return this.apiService
      .fetchData('DocAccession/removeDocAccessionByKey', 'POST', data)
      .then((response: any) => {
        return response;
      },
      (error: HttpErrorResponse) => {
        console.log(error);
      });
  }

  async deliveryExists(data) {
    return await this.apiService
      .fetchData(
        'StgBhQueue/deliveryExists?stgBhQueueKey=' + data,
        'GET',{},true
      )
      .then((response: any) => {
        if(response){
          return true;
        } else{
          return false;
        }
  });
}
  
}
