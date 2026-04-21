import { Injectable } from '@angular/core';
import { ApiFetchService } from '@app/Modules/api-fetch.service';

@Injectable()
export class OtherMenuItemsService {
  doubleEditBackupRecord;
  constructor(private apiService: ApiFetchService) {}

  getFGSProjectList(data: any) {
    return this.apiService
      .fetchData('InternalProject/getProjectInformation', 'GET', data)
      .then((response: any) => response);
  }

  exportToExcelFGSProjectList(data: any) {
    return this.apiService
      .fetchDownload('InternalProject/exportExcelInternalProject', data)
      .then((response) => response);
  }

  getFGSPublicationList(data: any) {
    return this.apiService
      .fetchData('InternalPublication/getPublicationsInformation', 'GET', data)
      .then((response: any) => response);
  }

  exporttoExcelPublicationList(data: any) {
    return this.apiService
      .fetchDownload('InternalPublication/exportExcelInternalPublication', data)
      .then((response) => response);
  }

  savepublicationDetails(data: any) {
    return this.apiService
      .fetchData('InternalPublication/customSave', 'POST', data)
      .then((response: any) => response);
  }
  getDataforPublicationUpdate(data: any) {
    return this.apiService
      .fetchData('InternalPublication/getByInternalPublicationKey', 'GET', data)
      .then((response: any) => response);
  }

  saveprojectDetails(data: any) {
    if (data.internalProject.internalProjectKey) {
      return this.apiService
        .fetchData('InternalProject/customUpdate', 'POST', data)
        .then((response: any) => response);
    } else {
      return this.apiService
        .fetchData('InternalProject/customSave', 'POST', data)
        .then((response: any) => response);
    }
  }

  getDataforProjectUpdate(data: any) {
    return this.apiService
      .fetchData('InternalProject/getByInternalProjectKey', 'GET', data)
      .then((response: any) => response);
  }

  getPublications(internalProjectKey) {
    return this.apiService.fetchData(
      'ProjectPubAssoc/getByInternalProjectKey',
      'GET',
      {
        internalProjectKey: internalProjectKey,
      }
    );
  }

  checkPublicationExistence(publicationId) {
    return this.apiService.fetchData(
      'InternalPublication/getPublicationsInformationByPublicationId',
      'GET',
      { publicationId: publicationId }
    );
  }

  deleteProjectInfo(projectId) {
    const data = {
      internalProjectKey: projectId,
      modifyUserName: 'RAJANNA_C',
    };

    return this.apiService
      .fetchData('InternalProject/customDelete', 'POST', data)
      .then((response: any) => response);
  }

  deletePublicationInfo(publicationId) {
    const data = {
      internalPublicationKey: publicationId,
      modifyUserName: localStorage.getItem('userID'),
    };

    return this.apiService
      .fetchData('InternalPublication/customDelete', 'POST', data)
      .then((response: any) => response);
  }
}
