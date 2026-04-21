import { Injectable } from '@angular/core';
import { ApiFetchService } from '@app/Modules/api-fetch.service';
import { Constants } from '@constant/app.constants';

@Injectable()
export class BoreholeDescriptionService {
  verifiedBhIndexKey: number;
  public verifiedMsDescriptionKey: number = -1;
  public MSeriesSampleIDText: string = '';
  public PickupKey: number = -1;
  editPick;
  public DiscriptionKey: number = -1;
  public isFromVerified: boolean = false;
  public fetchDescriptionTrigger: boolean = false;
  editDesc;
  constructor(private apiService: ApiFetchService) {}

  saveDescriptionEntry(objdata) {
    return this.apiService
      .fetchData('BhDirectory/save', 'POST', objdata)
      .then((response: any) => response);
  }

  saveformationData(objdata) {
    return this.apiService
      .fetchData('VerifiedBhPick/customSave', 'POST', objdata)
      .then((response: any) => response);
  }

  saveformationDataStg(objdata) {
    return this.apiService
      .fetchData('StgBhPick/customSave', 'POST', objdata)
      .then((response: any) => response);
  }
  getHeader(verifiedBhIndexKey: number) {
    return this.apiService
      .fetchData(
        'VerifiedBhIndexe/getHeaderDetails?verifiedBhIndexKey=' +
          verifiedBhIndexKey,
        'GET'
      )
      .then((response: any) => response);
  }
  getHeaderQueue(verifiedBhQueueKey: number) {
    return this.apiService
      .fetchData(
        'VerifiedBhQueue/getHeaderDetails?verifiedBhQueueKey=' +
          verifiedBhQueueKey,
        'GET'
      )
      .then((response: any) => response);
  }
  getDataById(msVerificationId: number) {
    return this.apiService
      .fetchData(
        'VerifiedBhPick/getByVerifiedBhPickKey?verifiedBhPickKey=' +
          msVerificationId,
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
  getDataByIdStg(key: number) {
    return this.apiService
      .fetchData('StgBhPick/getByStgBhPickKey?stgBhPick=' + key, 'GET')
      .then((response: any) => response);
  }

  getGeologistDropdown() {
    return this.apiService
      .fetchData('geologist/getIdName', 'GET')
      .then((response: any) => response);
  }

  getTypeDropdown() {
    return this.apiService
      .fetchData('altCoordSysCode/getIdName', 'GET')
      .then((response: any) => response);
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

  getPorosityType() {
    return this.apiService
      .fetchData('porosityCode/getIdName', 'GET')
      .then((response: any) => response);
  }

  getCementType() {
    return this.apiService
      .fetchData('cementCode/getIdName', 'GET')
      .then((response: any) => response);
  }

  getAccessoryCodeDropdown() {
    return this.apiService
      .fetchData('accessoryCode/getIdName', 'GET')
      .then((response: any) => response);
  }

  getBoreholeDescription(bhDirectoryKey: number) {
    return this.apiService
      .fetchData(
        'BhDirectory/getByBhDirectoryKey?bhDirectoryKey=' + bhDirectoryKey,
        'GET'
      )
      .then((response: any) => response);
  }

  getBoreholeDescription2(bhDirectoryKey: number) {
    return this.apiService
      .fetchData(
        'BhDirectory/getByBhDirectoryKeyByQueueKey?bhDirectoryKey=' +
          bhDirectoryKey,
        'GET'
      )
      .then((response: any) => response);
  }

  getFormationPickList(
    msVerificationId: number,
    pageNumber: number,
    recordPerPage: number,
    orderByItem: string,
    orderBy: string
  ) {
    const data = {
      bhDirectoryKey: msVerificationId,
      pageNumber: pageNumber,
      orderByItem: orderByItem,
      orderBy: orderBy,
      recordPerPage: recordPerPage,
    };
    return this.apiService
      .fetchData(
        'VerifiedBhPick/getVerifiedBhPickDetailsByBhDirectoryKey',
        'GET',
        data
      )
      .then((response: any) => response);
  }

  getFormationPickListStg(
    msVerificationId: number,
    pageNumber: number,
    recordPerPage: number,
    orderByItem: string,
    orderBy: string
  ) {
    const data = {
      bhDirectoryKey: msVerificationId,
      pageNumber: pageNumber,
      orderByItem: '',
      orderBy: '',
      recordPerPage: recordPerPage,
    };
    return this.apiService
      .fetchData(
        'StgBhPick/getVerifiedBhPickDetailsByBhDirectoryKey',
        'GET',
        data
      )
      .then((response: any) => response);
  }

  //getDescriptionIntervalList(msVerificationId: string, pageNumber: number, recordPerPage: number, orderByItem: string, orderBy: string) {
  //  return this.apiService.fetchData('VerifiedBhDescrip/getBoreholeDescriptionByVerifiedBhIndexKey?verifiedBhIndexKey='
  //    + msVerificationId + '&pageNumber=' + pageNumber + '&orderByItem=' + orderByItem + '&orderBy=' + orderBy +
  //    '&recordPerPage=' + recordPerPage, 'GET').then((response: any) => response);
  //}

  getDescriptionIntervalList(
    msVerificationId: number,
    pageNumber: number,
    recordPerPage: number,
    orderByItem: string,
    orderBy: string
  ) {
    return this.apiService
      .fetchData(
        'VerifiedBhDescrip/getBoreholeDescriptionByBhDirectoryKey?bhDirectoryKey=' +
          msVerificationId +
          '&pageNumber=' +
          pageNumber +
          '&orderByItem=' +
          orderByItem +
          '&orderBy=' +
          orderBy +
          '&recordPerPage=10',
        'GET'
      )
      .then((response: any) => response);
  }

  getDescriptionIntervalListStg(
    msVerificationId: number,
    pageNumber: number,
    recordPerPage: number,
    orderByItem: string,
    orderBy: string
  ) {
    return this.apiService
      .fetchData(
        'StgBhDescrip/getBoreholeDescriptionByBhDirectoryKey?bhDirectoryKey=' +
          msVerificationId +
          '&pageNumber=' +
          pageNumber +
          '&orderByItem=' +
          orderByItem +
          '&orderBy=' +
          orderBy +
          '&recordPerPage=10',
        'GET'
      )
      .then((response: any) => response);
  }

  getLithologicEntryCorrectionsList(
    msVerificationId: number,
    pageNumber: number,
    recordPerPage: number,
    orderByItem: string,
    orderBy: string
  ) {
    const data = {
      bhDirectoryKey: msVerificationId,
      pageNumber: pageNumber,
      orderByItem: '',
      orderBy: '',
      recordPerPage: recordPerPage,
    };
    return this.apiService
      .fetchData(
        'BhDescrCorrection/getBhDescrCorrectionDetailsByBhDirectoryKey',
        'GET',
        data
      )
      .then((response: any) => response);
  }

  getLinkDocumentList(
    msVerificationId: number,
    pageNumber: number,
    recordPerPage: number,
    orderByItem: string,
    orderBy: string
  ) {
    return this.apiService
      .fetchData(
        'fileStoreAssoc/getAllLinkedDocumentsByBhDirectoryKey?bhDirectorykey=' +
          msVerificationId +
          '&pageNumber=' +
          pageNumber +
          '&orderBy=' +
          orderBy +
          '&orderByItem=' +
          orderByItem +
          '&recordPerPage=' +
          recordPerPage,
        'GET'
      )
      .then((response: any) => response);
  }

  getLithologicEntryCorrections(descKey) {
    return this.apiService
      .fetchData(
        '/BhDescrCorrection/getByBhDescrCorrectionKey?bhDescrCorrectionKey=' +
          descKey,
        'GET'
      )
      .then((response: any) => response);
  }

  saveLithologicEntryCorrections(data) {
    return this.apiService
      .fetchData('BhDescrCorrection/customSave', 'POST', data)
      .then((response: any) => response);
  }

  saveLinkDocument(data) {
    return this.apiService
      .fetchData('fileStoreAssoc/save', 'POST', data)
      .then((response: any) => response);
  }

  saveBHDescriptionDetails(data: any) {
    return this.apiService
      .fetchData('VerifiedBhDescrip/customSave', 'POST', data)
      .then((response: any) => response);
  }

  saveBHDescriptionDetailsStg(data: any) {
    return this.apiService
      .fetchData('StgBhDescription/customSave', 'POST', data)
      .then((response: any) => response);
  }

  UpdateBHDescriptionDetails(data: any) {
    return this.apiService
      .fetchData('VerifiedBhDescrip/customUpdate', 'POST', data)
      .then((response: any) => response);
  }

  UpdateBHDescriptionDetailsStg(data: any) {
    return this.apiService
      .fetchData('StgBhDescrip/customUpdate', 'POST', data)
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

  getAllFormationCodes() {
    return this.apiService
      .fetchData('formationCode/getIdName', 'GET')
      .then((response) => response);
  }

  deletePickupDetails(verificationId, modifyUserName) {
    let data = {
      verifiedBhPickKey: verificationId,
      modifyUserName: modifyUserName,
    };
    return this.apiService
      .fetchData('VerifiedBhPick/delete', 'POST', data)
      .then((response: any) => {
        return response;
      });
  }

  deletePickupDetailsStg(verificationId, modifyUserName) {
    let data = {
      stgBhPickKey: verificationId,
      modifyUserName: modifyUserName,
    };
    return this.apiService
      .fetchData('StgBhPick/delete', 'POST', data)
      .then((response: any) => {
        return response;
      });
  }

  deleteDescriptionDetails(verificationId, modifyUserName) {
    let data = {
      verifiedBhDescripKey: verificationId,
      modifyUserName: modifyUserName,
    };
    return this.apiService
      .fetchData('VerifiedBhDescrip/customDelete', 'POST', data)
      .then((response: any) => {
        return response;
      });
  }

  deleteDescriptionDetailsStg(verificationId, modifyUserName) {
    let data = {
      stgBhDescriptionKey: verificationId,
      modifyUserName: modifyUserName,
    };
    return this.apiService
      .fetchData('StgBhDescription/customDelete', 'POST', data)
      .then((response: any) => {
        return response;
      });
  }

  getFormationGroupByGeologicalTimeConfig(Timetext) {
    // return this.apiService
    //   .fetchData(
    //     'formationCode/getFormationGroupByGeologicalTime?geologicalTimeUnitText=' +
    //       Timetext,
    //     'GET'
    //   )
    //   .then((response: any) => response);
    return this.apiService
      .fetchData(
        'GeologicTimeFormAssoc/getGeologicTimeFormAssocByTimeKey?geologicTimeUnitKey=' +
          Timetext +
          '&pageNumber=-1&orderBy=asc&orderByItem=test&recordPerPage=-1',
        'GET'
      )
      .then((response: any) => response);
  }

  FormationToGeologicOnChangesDetails(FormationID) {
    return this.apiService
      .fetchData(
        'formationCode/getFormationGroupGeologicalTimeByFormationKey?formationKey=' +
          FormationID,
        'GET'
      )
      .then((response: any) => response);
  }

  getDataforBHSummarydescriptionUpdate(data: any) {
    return this.apiService
      .fetchData('VerifiedBhDescrip/getByverifiedBhDescripKey', 'GET', data)
      .then((response: any) => response);
  }

  getDataforBHSummarydescriptionUpdateStg(data: any) {
    return this.apiService
      .fetchData('StgBhDescription/getByStgBhDescripKey', 'GET', data)
      .then((response: any) => response);
  }

  verifyDescriptionEntry(data) {
    return this.apiService
      .fetchData(
        'StgBhPick/transferDataStgBhToVerifiedBh?bhDirectory=' +
          data +
          '&createUserName=' +
          localStorage.getItem('userID'),
        'GET'
      )
      .then((response) => response);
  }

  getRecentBoreholeDescrptionEntry(bhDirectoryKey: any) {
    const data = {
      bhDirectoryKey: bhDirectoryKey,
      pageNumber: '1',
      orderBy: 'ASC',
      orderByItem: '',
      recordPerPage: '10',
    };
    return this.apiService
      .fetchData(
        'VerifiedBhDescrip/getBoreholeDescriptionByBhDirectoryKey',
        'GET',
        data
      )
      .then((response: any) => response);
  }

  getRecentBoreholeDescrptionEntryStg(bhDirectoryKey: any) {
    const data = {
      bhDirectoryKey: bhDirectoryKey,
      pageNumber: '1',
      orderBy: 'ASC',
      orderByItem: '',
      recordPerPage: '10',
    };
    return this.apiService
      .fetchData(
        'StgBhDescrip/getBoreholeDescriptionByBhDirectoryKey',
        'GET',
        data
      )
      .then((response: any) => response);
  }

  getRecentBoreholeDescrptionReducedEntry(
    bhDirectoryKey: any,
    orderBy?,
    orderByItem?,
    page?
  ) {
    const data = {
      bhDirectoryKey: bhDirectoryKey,
      pageNumber: page ? page : '1',
      orderBy: orderBy ? orderBy : 'asc',
      orderByItem: orderByItem ? orderByItem : '',
      recordPerPage: '5',
    };
    return this.apiService
      .fetchData(
        'VerifiedBhDescrip/getBoreholeDescriptionByBhDirectoryKey',
        'GET',
        data
      )
      .then((response: any) => response);
  }

  getRecentBoreholeDescrptionReducedEntryStg(bhDirectoryKey: any) {
    const data = {
      bhDirectoryKey: bhDirectoryKey,
      pageNumber: '1',
      orderBy: 'ASC',
      orderByItem: 'interval',
      recordPerPage: '5',
    };
    return this.apiService
      .fetchData(
        'StgBhDescrip/getBoreholeDescriptionByBhDirectoryKey',
        'GET',
        data
      )
      .then((response: any) => response);
  }
  getTable(bhDirectoryKey: any) {
    const data = {
      bhDirectoryKey: bhDirectoryKey,
    };
    return this.apiService
      .fetchData('VerifiedBhDescrip/getScreenView', 'GET', data)
      .then((response: any) => response);
  }

  getTableStg(bhDirectoryKey: any) {
    const data = {
      bhDirectoryKey: bhDirectoryKey,
    };
    return this.apiService
      .fetchData('StgBhDescrip/getScreenView', 'GET', data)
      .then((response: any) => response);
  }

  deleteEntryCorrectionData(data) {
    return this.apiService
      .fetchData('BhDescrCorrection/customDelete', 'POST', data)
      .then((response: any) => {
        return response;
      });
  }

  deleteLinkDocDetails(data) {
    return this.apiService
      .fetchData('fileStoreAssoc/delete', 'POST', data)
      .then((response: any) => {
        return response;
      });
  }

  BindforUpdateLinkDocument(fileStorePathCodeKey) {
    return this.apiService
      .fetchData(
        'fileStoreAssoc/getByFileStoreAssocKey?fileStoreAssocKey=' +
          fileStorePathCodeKey,
        'GET'
      )
      .then((response: any) => response);
  }

  UpdateLinkDetails(data) {
    return this.apiService
      .fetchData('BhDirectory/update', 'POST', data)
      .then((response: any) => response);
  }

  exportToPDF(data: any) {
    return this.apiService.fetchData(
      'VerifiedBhDescrip/exportCodeReport',
      'GET',
      data
    );
  }

  exportToPDFStg(data: any) {
    return this.apiService.fetchData(
      'StgBhDescrip/exportCodeReport',
      'GET',
      data
    );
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

  reassignDirectory(directoryKey, wellKey, type) {
    if (type == 'inventory') {
      return this.apiService
        .fetchData(
          'BhDirectory/reassign?bhDirectoryKey=' +
            directoryKey +
            '&verifiedBhIndexKey=' +
            wellKey +
            '&verifiedBhQueueKey=0',
          'GET'
        )
        .then((response) => response);
    } else if (type == 'additional') {
      return this.apiService
        .fetchData(
          'BhDirectory/reassign?bhDirectoryKey=' +
            directoryKey +
            '&verifiedBhIndexKey=0&verifiedBhQueueKey=' +
            wellKey,
          'GET'
        )
        .then((response) => response);
    }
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
