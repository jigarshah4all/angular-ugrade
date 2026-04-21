import { Injectable } from '@angular/core';
import { ApiFetchService } from '@app/Modules/api-fetch.service';
import { MseriesSampleInformationModel } from '@components/MSeriesSampleInformation/Model/mseries-sample-information-model';
import { Constants } from '@constant/app.constants';

@Injectable()
export class MseriesSampleInformationService {
  public key;
  public dockey;
  public thipicdelete = 'false';
  public thisdescdel = 'false';
  public msVerificationId: number;
  public inventoryWellData;
  public tabIndex;
  public msAccessionKey: number = -1;
  public verifiedMsIndexKey: string = '';
  public verifiedMsDescriptionKey: number = -1;
  public fetchDescriptionTrigger: boolean = false;
  public MSeriesSampleIDText: string = '';
  public ProjectSampleIDText: string = '';
  public fossilTypeDisplayString: any;
  public stgMsIndexKeyReal;

  public wellTypeKey;
  public data;
  public deliveries: any[];

  constructor(public apiService: ApiFetchService) {}

  getQuarterDropdownOptions() {
    return this.apiService.fetchData('/quarterCode/getIdName', 'GET');
  }

  getMSeriesSample(
    mNumber,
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
      mNumber: mNumber,
      county: county,
      quad: quad,
      drillFrom: drillFrom,
      drillTo: drillTo,
      formation: formation,
      pageNumber: pageNumber,
      orderByItem: orderByItem,
      orderBy: orderBy,
      recordPerPage: recordPerPage,
    };
    return this.apiService
      .fetchData('VerifiedMsIndexe/getMSeriesSampleDetails', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }

  getDeliveries(id) {
    return this.apiService
      .fetchData(
        'MsAccession/getMSeriesSampleInformationByStgMsIndexKey?stgMsIndexKey=' +
          id +
          '&pageNumber=1&recordPerPage=15',
        'GET'
      )
      .then((response: any) => {
        return response;
      });
  }

  getCounty() {
    //return this.apiService.fetchData('apiCountyCode/getIdName', "GET");
    return this.apiService.fetchData(
      'apiCountyCode/getIdNameByFloridaCountiesForFilter',
      'GET'
    );
  }

  getCountyByState(stateCode) {
    //return this.apiService.fetchData('apiCountyCode/getIdName', "GET");
    return this.apiService.fetchData(
      'apiCountyCode/getIdNameByApiStateKey?apiStateKey=' + stateCode,
      'GET'
    );
  }

  getFormationGroupByGeologicalTimeConfig(Timetext) {
    return this.apiService
      .fetchData(
        'GeologicTimeFormAssoc/getGeologicTimeFormAssocByTimeKey?geologicTimeUnitKey=' +
          Timetext +
          '&pageNumber=-1&orderBy=asc&orderByItem=test&recordPerPage=-1',
        'GET'
      )
      .then((response: any) => response);
  }

  getGeomorphologicalDropdown(formationKey) {
    return this.apiService
      .fetchData(
        'formationCode/getFormationByUnitCode?formationUnitCode=' +
        formationKey,
        'GET'
      )
      .then((response: any) => response);
  }

  formationGroupChange(key: string) {
    const data = {
      formationKey: key,
    };
    return this.apiService
      .fetchData('formationCode/getMapLabelFrmnCodeByFormationKey', 'GET', data)
      .then((response: any) => response);
  }

  verify(data) {
    return this.apiService
      .fetchData(
        'StgMsPick/tranferDataStgMsPickDescripToVerifiedMsPickDescrip?indexKey=' +
          data.indexKey +
          '&createUserName=' +
          data.createUserName,
        'GET'
      )
      .then((response: any) => {
        return response;
      });
  }

  verifySampleDescription(data) {
    return this.apiService
      .fetchData(
        'StgMsDescription/transferDataStgMsDescriptionToVerifiedMsDescription?indexKey=' +
          data +
          '&createUserName=' +
          localStorage.getItem('userID'),
        'POST'
      )
      .then((response) => {
        return response;
      });
  }
  // getIndexFossils(data) {
  //   return this.apiService
  //     .fetchData(
  //       'IndexFossilAssoc/getByVerMsIndexKey?verMsIndexKey=764&pageNumber=1&orderBy=asc&orderByItem=undefined&recordPerPage=15',
  //       'GET'
  //     )
  //     .then((response) => {
  //       return response;
  //     });
  // }
  getGeologists() {
    //return this.apiService.fetchData('geologist/getIdName', 'GET');
    return this.apiService.fetchData(
      'geologist/search?searchText=&pageNumber=-1&orderByItem=&orderBy=desc&recordPerPage=-1',
      'GET'
    );
  }

  getMseriessamplesummary(data) {
    return this.apiService
      .fetchData(
        'VerifiedMsIndexe/getMSeriesSampleSummaryByVerifiedMsIndexKey',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }
  getMseriessummarypicklist(data) {
    return this.apiService
      .fetchData(
        'VerifiedMsPick/getSamplePicksByVerifiedMsIndexKey',
        'GET',
        data
      )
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

  getMseriessummarypicklist2(data) {
    return this.apiService
      .fetchData('StgMsPick/getSamplePicksByStgMsIndexKey', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }
  getMseriessummarydescriptionlist(data) {
    return this.apiService
      .fetchData(
        'VerifiedMsDescrip/getMSeriesSampleDescriptionByVerifiedMsIndexeKey',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }
  deletemseriespickrow(data: any) {
    return this.apiService
      .fetchData('VerifiedMsPick/delete', 'POST', data)
      .then((response: any) => response);
  }
  deletemseriespickrowStg(data: any) {
    return this.apiService
      .fetchData('StgMsPick/delete', 'POST', data)
      .then((response: any) => response);
  }
  deletemseriesdescriptionrow(data: any) {
    return this.apiService
      .fetchData('VerifiedMsDescrip/customDelete', 'POST', data)
      .then((response: any) => response);
  }
  deletemseriesdescriptionrowStg(data: any) {
    return this.apiService
      .fetchData('StgMsDescription/customDelete', 'POST', data)
      .then((response: any) => response);
  }
  deletemseriesdescriptionrowStgGet(data: any) {
    return this.apiService
      .fetchData('StgMsDescription/customDelete', 'GET', data)
      .then((response: any) => response);
  }
  getDataforMseriesSummarypickUpdate(data: any) {
    return this.apiService
      .fetchData('VerifiedMsPick/getByVerifiedMsPickKey', 'GET', data)
      .then((response: any) => response);
  }

  getDataforMseriesSummarypickUpdateStg(data: any) {
    return this.apiService
      .fetchData('StgMsPick/getByStgMsPickKey', 'GET', data)
      .then((response: any) => response);
  }

  getDataforMseriesSummarydescriptionUpdate(data: any) {
    return this.apiService
      .fetchData('VerifiedMsDescrip/getByVerifiedMsDescripKey', 'GET', data)
      .then((response: any) => response);
  }

  getDataforMseriesSummarydescriptionUpdateStg(data: any) {
    return this.apiService
      .fetchData('StgMsDescription/getByStgMsDescripKey', 'GET', data)
      .then((response: any) => response);
  }

  saveMseriesSummaryPick(data: any) {
    return this.apiService
      .fetchData('StgMsPick/save', 'POST', data)
      .then((response: any) => response);
  }

  saveVerifiedMseriesSummaryPick(data: any) {
    return this.apiService
      .fetchData('VerifiedMsPick/save', 'POST', data)
      .then((response: any) => response);
  }

  saveMseriesSummaryDescription(data: any) {
    return this.apiService
      .fetchData('StgMsDescription/customSave', 'POST', data)
      .then((response: any) => response);
  }
  getGeologistDropdown() {
    return this.apiService
      .fetchData('geologist/getIdName', 'GET')
      .then((response: any) => response);
  }
  getformationgroupGeologistTimebyformationkeyDropdown(data: any) {
    return this.apiService
      .fetchData(
        'formationCode/getFormationGroupGeologicalTimeByFormationKey',
        'GET',
        data
      )
      .then((response: any) => response);
  }
  getFormationDropdown() {
    return this.apiService
      .fetchData('formationCode/getIdName', 'GET')
      .then((response: any) => response);
  }
  getTypeDropdown() {
    return this.apiService
      .fetchData('altCoordSysCode/getIdName', 'GET')
      .then((response: any) => response);
  }
  exportTopdfMSeriesReport(data: any) {
    return this.apiService
      .fetchData('VerifiedMsIndexe/exportPdfOfMSeriesSampleSumary', 'GET', data)
      .then((response: any) => response);
  }
  getgeologicUnitfilter(key: any) {
    const data = {
      formationKey: key,
    };
    return this.apiService
      .fetchData('formationCode/getMemberOrGroupByFormationKey', 'GET', data)
      .then((response: any) => response);
  }
  getgeologicMaplabelandcodefilter(key: any) {
    const data = {
      formationKey: key,
    };
    return this.apiService
      .fetchData('formationCode/getMapLabelFrmnCodeByFormationKey', 'GET', data)
      .then((response: any) => response);
  }
  getSpecimenTypeDropdown() {
    return this.apiService
      .fetchData('specimenTypeCode/getIdName', 'GET')
      .then((response: any) => response);
  }
  getgeologicTimeFilter() {
    return this.apiService
      .fetchData('formationCode/getGeologicalTime', 'GET')
      .then((response: any) => response);
  }
  getFormationCodes() {
    return this.apiService
      .fetchData('formationCode/getIdName', 'GET')
      .then((response) => response);
  }

  getformationgroupfilter(GeologicalTime) {
    const data = {
      geologicalTimeUnitText: GeologicalTime,
    };
    return this.apiService
      .fetchData('formationCode/getFormationGroupByGeologicalTime', 'GET', data)
      .then((response: any) => response);
  }

  getFossilAssocs(key) {
    return this.apiService.fetchData(
      'IndexFossilAssoc/getByVerMsIndexKey',
      'GET',
      {
        verMsIndexKey: key,
        pageNumber: 1,
        orderBy: 'asc',
        orderByItem: undefined,
        recordPerPage: -1,
      }
    );
  }
  getFossilAssocsStg(key) {
    return this.apiService.fetchData(
      'IndexFossilAssoc/getByStgMsIndexKey',
      'GET',
      {
        stgMsIndexKey: key,
      }
    );
  }
  getMsGeneralDetail(verifiedMsIndexKey, screenName) {
    this.stgMsIndexKeyReal = verifiedMsIndexKey;
    //return this.apiService.fetchData('VerifiedBhIndexe/getBoreholeSummeryDetailsByVerifiedBhIndexKey', 'GET', data).then((response: any) => {
    if (screenName == 'vhIndex') {
      let data: any = {
        //	verifiedBhIndexKey: wellTypeId
        verifiedMsIndexKey: verifiedMsIndexKey,
      };

      const apisToCall = [
        this.apiService.fetchData(
          'VerifiedMsIndexe/getByVerifiedMsIndexe',
          'GET',
          data
        ),
        this.apiService.fetchData(
          'BhPublicationAssoc/getByVerMsIndexKey',
          'GET',
          {
            verMsIndexKey: verifiedMsIndexKey,
            pageNumber: 1,
            orderBy: 'asc',
            orderByItem: undefined,
            recordPerPage: 15,
          }
        ),
        this.apiService.fetchData(
          'IndexFossilAssoc/getByVerMsIndexKey',
          'GET',
          {
            verMsIndexKey: verifiedMsIndexKey,
            pageNumber: 1,
            orderBy: 'asc',
            orderByItem: undefined,
            recordPerPage: 15,
          }
        ),
      ];

      return this.fetchAllApi(apisToCall);

      // return this.apiService
      //   .fetchData('VerifiedMsIndexe/getByVerifiedMsIndexe', 'GET', data)
      //   .then((response: any) => {
      //     return response;
      //   });
    } else {
      let data: any = {
        //	verifiedBhIndexKey: wellTypeId
        stgMsIndexKey: verifiedMsIndexKey,
      };

      const apisToCall = [
        this.apiService.fetchData('StgMsIndexe/getByStgMsIndexe', 'GET', data),
        this.apiService.fetchData(
          'BhPublicationAssoc/getByStgMsIndexKey',
          'GET',
          {
            stgMsIndexKey: verifiedMsIndexKey,
            pageNumber: 1,
            orderBy: 'asc',
            orderByItem: undefined,
            recordPerPage: 15,
          }
        ),
        this.apiService.fetchData(
          'IndexFossilAssoc/getByStgMsIndexKey',
          'GET',
          {
            stgMsIndexKey: verifiedMsIndexKey,
          }
        ),
      ];

      return this.fetchAllData(apisToCall);

      // return this.apiService
      //   .fetchData('StgMsIndexe/getByStgMsIndexe', 'GET', data)
      //   .then((response: any) => {
      //     return response;
      //   });
    }
  }

  fetchAllData(apisToCall) {
    return Promise.all(apisToCall)
      .then(([result1, result2, result3]) => {
        return [result1, result2, result3];
      })
      .then(([result1, result2, result3]) => {
        if (result1) {
          result1['internalPublicationKey'] = result2['contents'];
          result1['fossilTypeDisplayString'] = result3['contents'];
          return result1;
        } else if (result2) {
          return { internalPublicationKey: result2['contents'] };
        } else {
          return { internalPublicationKey: [] };
        }
      });
  }

  fetchAllApi(apisToCall) {
    return Promise.all(apisToCall)
      .then(([result1, result2, result3]) => {
        return [result1, result2, result3];
      })
      .then(([result1, result2, result3]) => {
        result1['internalPublicationKey'] = result2['contents'];
        result1['fossilTypeDisplayString'] = result3['contents'];
        return result1;
      });
  }
  getSedimentaryStructure() {
    return this.apiService
      .fetchData('sedStructureCode/getIdName', 'GET')
      .then((response: any) => response);
  }
  getOtherFeatures() {
    return this.apiService
      .fetchData('featureCode/getIdName', 'GET')
      .then((response: any) => response);
  }
  getGeneralFossils() {
    return this.apiService
      .fetchData('fossilCode/getIdName', 'GET')
      .then((response: any) => response);
  }

  saveMSeriesDescriptionDetails(data: any) {
    return this.apiService
      .fetchData('VerifiedMsDescrip/customSave', 'POST', data)
      .then((response: any) => response);
  }

  saveMSeriesDescriptionDetailsStg(data: any) {
    return this.apiService
      .fetchData('StgMsDescription/customSave', 'POST', data)
      .then((response: any) => response);
  }

  updateMSeriesDescriptionDetails(data: any) {
    return this.apiService
      .fetchData('VerifiedMsDescrip/customSave', 'POST', data)
      .then((response: any) => response);
  }

  saveMseriesInformation(data: any, screenName: any) {
    if (screenName == 'stgIndex') {
      if (data.stgMsIndexe.stgMsIndexKey) {
        return this.apiService
          .fetchData('StgMsIndexe/customUpdate', 'POST', data)
          .then((response: any) => response);
      } else {
        return this.apiService
          .fetchData('StgMsIndexe/customSave', 'POST', data)
          .then((response: any) => response);
      }
    } else {
      return this.apiService
        .fetchData('VerifiedMsIndexe/customSave', 'POST', data)
        .then((response: any) => response);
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
        verifiedMsIndexKey: wellTypeId,
        pageNumber: pageNumber,
        orderBy: orderBy,
        orderByItem: orderByItem,
        recordPerPage: recordPerPage,
      };
      return this.apiService
        .fetchData('msVerificationHs/getByVerifiedMsIndexKey', 'GET', data)
        .then((response: any) => {
          return response;
        });
    }
  }

  getVerificationTabDetailsEditList(msVerificationId) {
    let data: any = {
      msVerificationId: msVerificationId,
    };
    return this.apiService
      .fetchData('msVerificationHs/getByMsVerificationId', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }

  saveVerificationDetails(data: any) {
    return this.apiService
      .fetchData('msVerificationHs/customSave', 'POST', data)
      .then((response: any) => response);
  }

  updateVerificationDetails(data: any) {
    return this.apiService
      .fetchData('msVerificationHs/update', 'POST', data)
      .then((response: any) => response);
  }

  deleteVerificationDetails(msVerificationId: any) {
    let data: any = {
      msVerificationId: msVerificationId,
      modifyUserName: localStorage.getItem('userID'),
    };
    return this.apiService
      .fetchData('msVerificationHs/delete', 'POST', data)
      .then((response: any) => response);
  }

  getSysCreateTs(): string {
    var now = new Date();
    var datetime =
      now.getMonth() + 1 + '/' + now.getDate() + '/' + now.getFullYear();
    datetime +=
      ' ' + now.getHours() + ':' + now.getMinutes() + ':' + now.getSeconds();
    return datetime;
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

  getMSeriesProcessingLog(data: any) {
    return this.apiService
      .fetchData('MsAccession/getMSeriesProcessingLog', 'POST', data)
      .then((response: any) => response);
  }

  getSortLevelMSeriesDropDown() {
    return this.apiService
      .fetchData('util/getSortLevelListForMSeriesProcessingLog', 'GET')
      .then((response: any) => response);
  }

  // M-series Sample Processing - Start
  MSeriesSampleProcessingSummaryInformation(data) {
    return this.apiService
      .fetchData(
        'VerifiedMsIndexe/getMSeriesSampleDeliverInformationByVerifiedMsIndexKey',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }

  getMSeriesSampleByVerifiedMsIndexKey(
    verifiedMsIndexKey,
    pageNumber,
    recordPerPage
  ) {
    const data = {
      verifiedMsIndexKey: verifiedMsIndexKey,
      pageNumber: pageNumber,
      recordPerPage: recordPerPage,
    };
    return this.apiService
      .fetchData(
        'MsAccession/getMSeriesSampleInformationByVerifiedMsIndexKey',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }

  saveMSeriesProcessingDetails(data: any) {
    return this.apiService
      .fetchData('MsAccession/save', 'POST', data)
      .then((response: any) => response);
  }

  getDataforMseriesDeliverySampleUpdate(data: any) {
    return this.apiService
      .fetchData('MsAccession/getByMsAccessionKey', 'GET', data)
      .then((response: any) => response);
  }

  // M-series Sample Processing - End

  getMseriesSampleInfromationByMSeriesNbr(mseriesNbr: string) {
    const data = {
      mSeriesNbr: mseriesNbr,
    };
    return this.apiService
      .fetchData(
        'VerifiedMsIndexe/getMSeriesSampleDeliverInformationByMSeriesNbr',
        'GET',
        data
      )
      .then((response: any) => {
        return response;
      });
  }

  exportToExcel(data: any) {
    return this.apiService.fetchData(
      'MsAccession/exportExcelOfMSeriesProcessingLog',
      'GET',
      data
    );
  }

  exportToPDF(data: any) {
    return this.apiService.fetchData(
      'MsAccession/exportPdfOfMSeriesProcessingLog',
      'POST',
      data
    );
  }

  getRecentMseriesEntry(data) {
    return this.apiService
      .fetchData(
        'VerifiedMsDescrip/getMSeriesSampleDescriptionByVerifiedMsIndexeKey',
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

  exposureIdExist(exposureNbr) {
    const data = {
      exposureNbr: exposureNbr,
    };
    return this.apiService
      .fetchData(
        'GeologicExposIndexe/getMSeriesSampleDescriptionByVerifiedMsIndexeKey',
        'GET',
        data
      )
      .then((response: any) => response);
  }

  exposureExist(exposureId) {
    const data = {
      geologicExposureId: exposureId,
    };
    return this.apiService
      .fetchData(
        'GeologicExposIndexe/getGeologicExposureSummaryByGeologicExposureId',
        'GET',
        data
      )
      .then((response: any) => response);
  }

  exposureExist2(exposureId) {
    const data = {
      exposureNbr: exposureId,
    };
    return this.apiService
      .fetchData(
        'GeologicExposIndexe/getGeologicExposIndexKeyByExposureNbr',
        'GET',
        data
      )
      .then((response: any) => response);
  }
  getColorCodeData(
    searchText,
    pageNumber,
    orderByItem,
    orderBy,
    recordPerPage
  ) {
    let data: any = {
      pageNumber: pageNumber,
      orderByItem: orderByItem,
      orderBy: 'DESC',
      longName: searchText,
      recordPerPage: recordPerPage,
    };
    return this.apiService
      .fetchData('ColorCode/search', 'GET', data)
      .then((response: any) => response);
  }
}
