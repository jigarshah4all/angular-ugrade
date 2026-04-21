import {Injectable} from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import {environment} from '../../../../environments/environment';
import { NgxSpinnerService } from 'ngx-spinner';
import {AdminCodesConfig} from './admin-codes.config';
import {ApiFetchService} from '@app/Modules/api-fetch.service';

@Injectable()
export class AdminCodesService {
  public selectedCode: number;
  public records: any;
  public apiUrl = environment.apiUrl;
  public id: any;
  constructor(
    public http: HttpClient,
    private spinnerService: NgxSpinnerService,
    public adminCodesconfig: AdminCodesConfig
  ) {}

  setSelectedCode(newSelectedCode: number): void {
    this.apiUrl = environment.apiUrl;
    this.selectedCode = newSelectedCode;
    this.apiUrl += this.getApiPathForCode(this.selectedCode);
  }

  getApiPathForCode(code) {
    if (code != 0) {
      this.id = code;
      return this.adminCodesconfig.getCodeConfigById(code)['apiPath'];
    } else {
      return '';
    }
  }

  checkUniqueness(key: string) {
    return this.http
      .post(this.apiUrl + '/checkPrimaryKey', {primaryKey: key})
      .toPromise()
      .then((res) => {
        return res;
      });
  }

  getCodeRecords(): any {
    this.spinnerService.show();
    return this.http
      .get(this.apiUrl)
      .toPromise()
      .then((res) => {
        this.spinnerService.hide();
        this.records = res;
        return res;
      });
  }

  getCodeRecordsPaginated(pageNumber): any {
    this.spinnerService.show();
    return this.http
      .get(
        this.apiUrl +
        'search?searchText&pageNumber=' +
        pageNumber +
        '&orderByItem&orderBy=asc&recordPerPage=15'
      )
      .toPromise()
      .then((res) => {
        this.spinnerService.hide();
        this.records = res;
        return res;
      });
  }

  getDrillCompanyRecordsPaginated(
    searchText,
    pageNumber,
    orderByItem = 'companyName',
    orderBy = 'asc'
  ): any {
    this.spinnerService.show();
    return this.http
      .get(
        this.apiUrl +
        'search?searchText=' +
        searchText +
        '&pageNumber=' +
        pageNumber +
        '&orderByItem=' +
        orderByItem +
        '&orderBy=' +
        orderBy +
        '&recordPerPage=15'
      )
      .toPromise()
      .then((res) => {
        this.spinnerService.hide();
        this.records = res;
        return res;
      });
  }

  getQuadrangleCodeRecords(
    searchText,
    page,
    orderByItem = 'quadrangleMapKey',
    orderBy = 'asc'
  ) {
    this.spinnerService.show();
    return this.http
      .get(
        environment.apiUrl +
        '/quadrangleMapCode/getByQuadrangleMapCode?searchText=' +
        searchText +
        '&pageNumber=' +
        page +
        '&orderBy=' +
        orderBy +
        '&orderByItem=' +
        orderByItem +
        '&recordPerPage=15'
      )
      .toPromise()
      .then((res) => {
        this.spinnerService.hide();
        this.records = res['contents'];
        return res;
      });
  }

  getQuadrangleCodeRecord(id) {
    return this.http
      .get(environment.apiUrl + 'getQuadrangleMapByMapKey?mapKey=' + id)
      .toPromise()
      .then((res) => {
        return res;
      });
  }

  getCodeRecordsForCode(code): any {
    this.spinnerService.show();
    this.apiUrl = environment.apiUrl;
    this.apiUrl += this.getApiPathForCode(code);
    return this.http
      .get(this.apiUrl)
      .toPromise()
      .then((res) => {
        this.spinnerService.hide();
        this.records = res;
        return res;
      });
  }

  getStateOptions() {
    return this.http
      .get(environment.apiUrl + 'apiStateCode/getIdName')
      .toPromise()
      .then((res) => {
        return res;
      });
  }

  getQuadMapCodeOptions() {
    return this.http
      .get(environment.apiUrl + '/quadrangleMapCode/getIdName')
      .toPromise()
      .then((res) => {
        return res;
      });
  }

  getQuadMapCounties(quadMapKey) {
    return this.http
      .get(
        environment.apiUrl +
        'QuadMapCounty/getQuadMapCountiesByQuadMapKey?quadMapKey=' +
        quadMapKey
      )
      .toPromise()
      .then((res) => {
        return res;
      });
  }

  getCountyOptions(state) {
    return this.http
      .get(
        environment.apiUrl +
        'apiCountyCode/getIdNameByApiStateKey?apiStateKey=' +
        state
      )
      .toPromise()
      .then((res) => {
        return res;
      });
  }

  checkDrillCompany(name) {
    return this.http
      .get(
        environment.apiUrl +
        'DrillCompanyCode/findDrillCompany?drillCompany=' +
        name
      )
      .toPromise()
      .then((res) => {
        return res;
      });
  }

  checkSortOrder(sortOrder) {
    return this.http
      .get(this.apiUrl + 'findSortOrder?sortOrder=' + sortOrder)
      .toPromise()
      .then((res) => {
        return res;
      });
  }

  updateCountyRecord(recordToUpdate) {
    var reqBody = {};
    for (let key in recordToUpdate) {
      reqBody[key] = recordToUpdate[key];
    }
    delete reqBody['editing'];
    delete reqBody['createTs'];
    delete reqBody['modifyTs'];
    delete reqBody['analysisCategoryCode'];

    return this.http
      .put(this.apiUrl + 'customCountyUpdate/', reqBody)
      .toPromise()
      .then((res) => {
        this.spinnerService.hide();
        return res;
      });
  }

  updateCodeRecord(recordToUpdate) {
    this.spinnerService.show();
    var reqBody = {};
    for (let key in recordToUpdate) {
      reqBody[key] = recordToUpdate[key];
    }
    delete reqBody['editing'];
    delete reqBody['createTs'];
    delete reqBody['modifyTs'];
    delete reqBody['analysisCategoryCode'];

    if (this.selectedCode == 45) {
      return this.http
        .put(this.apiUrl + 'customUpdate/', reqBody)
        .toPromise()
        .then((res) => {
          this.spinnerService.hide();
          return res;
        });
    } else if (this.selectedCode == 27) {
      return this.http
        .put(this.apiUrl + 'customUpdate/', reqBody)
        .toPromise()
        .then((res) => {
          this.spinnerService.hide();
          return res;
        });
    } else if (this.selectedCode == 57) {
      reqBody['createTs'] = recordToUpdate.createTs;
      return this.http
        .post(this.apiUrl + 'update/', reqBody)
        .toPromise()
        .then((res) => {
          this.spinnerService.hide();
          return res;
        });
    } else {
      return this.http
        .put(this.apiUrl + 'update/', reqBody)
        .toPromise()
        .then((res) => {
          this.spinnerService.hide();
          return res;
        });
    }
  }

  createCodeRecord(object) {
    this.spinnerService.show();
    if (this.selectedCode == 45) {
      return this.http
        .post(this.apiUrl + 'customSave/', object)
        .toPromise()
        .then((res) => {
          this.spinnerService.hide();
          return res;
        });
    } else if (this.selectedCode == 27) {
      return this.http
        .post(this.apiUrl + 'customSave/', object)
        .toPromise()
        .then((res) => {
          this.spinnerService.hide();
          return res;
        });
    } else if (this.selectedCode == 57) {
      return this.http
        .post(this.apiUrl + 'save/', object)
        .toPromise()
        .then((res) => {
          this.spinnerService.hide();
          return res;
        });
    } else {
      return this.http
        .post(this.apiUrl + 'save2/', object)
        .toPromise()
        .then((res) => {
          this.spinnerService.hide();
          return res;
        });
    }
  }

  deleteCodeRecord(recordToDelete) {
    this.spinnerService.show();
    delete recordToDelete.editing;
    delete recordToDelete.createTs;
    delete recordToDelete.modifyTs;
    delete recordToDelete.modifyUserName;
    if (
      this.selectedCode == 45 ||
      this.selectedCode == 27 ||
      this.selectedCode == 11
    ) {
      return this.http
        .post(this.apiUrl + 'customDelete', recordToDelete)
        .toPromise()
        .then((res) => {
          this.spinnerService.hide();
          return res;
        });
    } else {
      return this.http
        .post(this.apiUrl + 'delete', recordToDelete)
        .toPromise()
        .then((res) => {
          this.spinnerService.hide();
          return res;
        });
    }
  }

  deleteCountyRecord(recordToDelete) {
    this.spinnerService.show();
    return this.http
      .post(environment.apiUrl + 'QuadMapCounty/customCountyDelete', recordToDelete)
      .toPromise()
      .then((res) => {
        this.spinnerService.hide();
        return res;
      });
  }
}
