import { Injectable } from '@angular/core';
import { ApiFetchService } from '@app/Modules/api-fetch.service';
//import { CacheService } from 'ng2-cache';
import { CacheService } from '@services/cache.service';

@Injectable()
export class CommonService {
  constructor(
    public apiService: ApiFetchService,
    private cache: CacheService
  ) {}

  getDropDownData(url, data) {
    if (url == 'WacsFacility') {
    }
    return this.apiService
      .fetchData(url, 'GET', data)
      .then((response: any) => response);
  }

  getInternalProjectList(
    searchText,
    pageNumber,
    orderByItem,
    orderBy,
    recordPerPage
  ) {
    const data = {
      searchText: searchText,
      pageNumber: pageNumber,
      orderByItem: orderByItem,
      orderBy: orderBy,
      recordPerPage: recordPerPage,
    };
    return this.apiService
      .fetchData('InternalProject/search', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }
  getInternalProjectListAll(data) {
    return this.apiService
      .fetchData('InternalProject/getProjectInformation', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }
  getBoresampleList(data) {
    return this.apiService
      .fetchData('bhAccession/getBoreholeProcessingLogDetails', 'POST', data)
      .then((response: any) => {
        return response;
      });
  }
  getInternalPublicationsList(
    searchText,
    pageNumber,
    orderByItem,
    orderBy,
    recordPerPage
  ) {
    const data = {
      searchText: searchText,
      pageNumber: pageNumber,
      orderByItem: orderByItem,
      orderBy: orderBy,
      recordPerPage: recordPerPage,
    };
    return this.apiService
      .fetchData('InternalPublication/search', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }

  getDrillCompanyDetailsList(
    searchText,
    pageNumber,
    orderByItem,
    orderBy,
    recordPerPage
  ) {
    const data = {
      searchText: searchText,
      pageNumber: pageNumber,
      orderByItem: orderByItem,
      orderBy: orderBy,
      recordPerPage: recordPerPage,
    };
    return this.apiService
      .fetchData('DrillCompanyCode/search', 'GET', data)
      .then((response: any) => {
        return response;
      });
  }

  filePathExist(fileStorePathKey, subFolderName, fileName) {
    let data: any = {
      subFolderName: subFolderName,
      fileName: fileName,
    };
    data.fileStorePathCode = {
      fileStorePathKey: fileStorePathKey,
    };

    return this.apiService
      .fetchData('util/fileExist', 'POST', data)
      .then((response: any) => {
        return response;
      });
  }

  getIndexFossilsData(searchtext, pagenumber, recordperpage) {
    let data: any = {
      pageNumber: pagenumber,
      orderByItem: '',
      orderBy: 'DESC',
      searchText: searchtext,
      recordPerPage: recordperpage,
    };
    return this.apiService
      .fetchData('indexFossilCode/search', 'GET', data)
      .then((response: any) => response);
  }

  getFormationCodeData(
    searchText,
    pageNumber,
    orderByItem,
    orderBy,
    recordPerPage
  ) {
    let data: any = {
      pageNumber: pageNumber,
      orderByItem: orderByItem,
      orderBy: orderBy,
      searchText: searchText,
      recordPerPage: recordPerPage,
    };
    return this.apiService
      .fetchData('formationCode/search', 'GET', data)
      .then((response: any) => response);
  }

  getGeologistData(
    searchText,
    pageNumber,
    orderByItem,
    orderBy,
    recordPerPage
  ) {
    let data: any = {
      pageNumber: pageNumber,
      orderByItem: orderByItem,
      orderBy: orderBy,
      searchText: searchText,
      recordPerPage: recordPerPage,
    };
    return this.apiService
      .fetchData('geologist/search', 'GET', data)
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

  getRoleExist(roleName: string) {
    const userRole = this.cache.get('userRoles');
    const allRoles = this.cache.get('allRoles');
    if (userRole && allRoles) {
      let userRoleName = userRole[0];
      const userSpecificRole = allRoles[userRoleName];
      const isRoleExist = userSpecificRole.filter((x) => x.name == roleName);
      return isRoleExist;
    }
  }
}
