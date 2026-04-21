import {Component, OnInit} from '@angular/core';
import {Util} from '@util/app.util';
import {Router, ActivatedRoute, ActivationStart} from '@angular/router';
//import {MyDatePickerModule} from 'mydatepicker';
import {Constants} from '../../../Constants/app.constants';
import {AdminCodesService} from './admin-codes.service';
import {AdminCodesConfig} from './admin-codes.config';
import {ToastrService} from 'ngx-toastr';
import {PageChangedEvent} from 'ngx-bootstrap/pagination';
import { NgxSpinnerService } from 'ngx-spinner';
import moment from 'moment';

declare var $: any;

@Component({
    selector: 'admin-codes',
    templateUrl: './admin-codes.component.html',
    styles: [],
    standalone: false
})
export class AdminCodesComponent implements OnInit {
  constructor(
    private activatedRoute: ActivatedRoute,
    private adminCodesService: AdminCodesService,
    public adminCodesConfig: AdminCodesConfig,
    public toastrService: ToastrService,
    public spinnerService: NgxSpinnerService
  ) {
  }

  public tempCurrentPage: any;
  public tempTotalRecords: any;
  public enablePagingation: boolean = false;
  public selectedCode: any;
  public selectedCodeConfig;
  public newCodeMode: boolean;
  public appConstant = new Constants();
  public newRecord: any;
  public records: any;
  public allRecords: any;
  public returnedArray: any;
  public recordToEdit: any;
  public backupRecord: any;
  public orderByItem;
  public orderBy;
  public searchTxt = '';
  public pages: boolean = true;
  public errorMessage: string;
  public checkedUniqueness = false;
  public today = moment();
  public multirecords = [];
  public tempDelRecord: any;
  public tempCountyDelRecord: any;
  geologicalTimeOptions = [];
  totalItems = 0;
  currentPage = 1;
  pageNumber = 1;
  hasApplyFilter = false;
  detailFieldTitle = '';
  detailFieldText = '';
  quadMapList: any;
  stateList: any;
  public CountyList: any;
  public selectedItems = [];
  dropdownSettings = {};
  countyRecToUpdate: any;
  public countyRecords: any;
  totalCounty: number = 0;

  clientTotal = 0;
  clientPage = 1;
  clientItemsPerPage = 10;
  // public dropdownList = [];
  // public dropdownSettings = {};
  // public beginDatePickerConfig = {
  //   disableUntil: {
  //     year: this.today.year(),
  //     month: this.today.month() + 1,
  //     day: this.today.date(),
  //   },
  //   dateFormat: 'mm/dd/yyyy',
  // };

  // public genericDatePickerConfig = {
  //   dateFormat: 'mm/dd/yyyy',
  // };

  ngOnInit() {
    this.newCodeMode = false;
    this.selectedCode = 0;
    this.newRecord = {};
    this.errorMessage = '';
    this.recordToEdit = {};
    this.countyRecToUpdate = {};
    this.tempDelRecord = {};
    this.geologicalTimeOptions = [];
    this.enablePagingation = true;
    this.dropdownSettings = {
      singleSelection: false,
      idField: 'id',
      textField: 'displayName',
      selectAllText: 'Select All',
      unSelectAllText: 'UnSelect All',
      itemsShowLimit: 3,
      allowSearchFilter: true,
    };
  }

  pageChanged(event: any) {
    this.pageNumber = event.page;
    this.currentPage = event.page;
    this.hasApplyFilter = false;
    // call getter here
    this.handleSelectCode();
  }

  clientPageChanged(event: any) {
    this.tempCurrentPage = event.page;
    this.tempTotalRecords = event.itemsPerPage;
    const startItem = (event.page - 1) * event.itemsPerPage;
    const endItem = event.page * event.itemsPerPage;
    this.records = this.returnedArray.slice(startItem, endItem);
  }

  searchRecord(event) {
    if (
      this.selectedCodeConfig['id'] != 45 &&
      this.selectedCodeConfig['id'] != 17
    ) {
      if (event && event != '') {
        let filteredArr = [];
        this.allRecords.forEach((obj) => {
          const keys = Object.keys(obj);
          keys.forEach((key) => {
            if (key !== 'createUserName' && key !== 'modifyUserName') {
              if (obj[key] && typeof obj[key][0] === 'object') {
                obj[key].forEach((element) => {
                  const subkeys = Object.keys(element);
                  subkeys.forEach((subkey) => {
                    if (
                      element[subkey]
                        .toString()
                        .toUpperCase()
                        .includes(event.toUpperCase())
                    ) {
                      filteredArr.push(obj);
                      return;
                    }
                  });
                });
              } else if (
                obj[key] &&
                obj[key].toString().toUpperCase().includes(event.toUpperCase())
              ) {
                filteredArr.push(obj);
                return;
              }
            }
          });
        });
        const uniqueFilterArray = Array.from(new Set(filteredArr));
        this.returnedArray = uniqueFilterArray;
        this.clientTotal = uniqueFilterArray.length;
        this.clientPageChanged({page: 1, itemsPerPage: 10});
      }
    } else {
      this.handleSelectCode();
    }
    //  else if (this.selectedCodeConfig['id'] == 27) {
    //   if (event && event != '') {
    //     const filteredArr = [];
    //     this.allRecords.forEach((obj) => {
    //       const keys = [
    //         'formationUnitCode',
    //         'formationDsc',
    //         'legacyFormationCodeText',
    //         'formationGroupText',
    //       ];
    //       keys.forEach((key) => {
    //         if (obj[key] && typeof obj[key][0] === 'object') {
    //           obj[key].forEach((element) => {
    //             const subkeys = Object.keys(element);
    //             subkeys.forEach((subkey) => {
    //               if (
    //                 element[subkey].toString().toUpperCase() ===
    //                 event.toUpperCase()
    //               ) {
    //                 filteredArr.push(obj);
    //                 return;
    //               }
    //             });
    //           });
    //         } else if (
    //           obj[key] &&
    //           obj[key].toString().toUpperCase() === event.toUpperCase()
    //         ) {
    //           filteredArr.push(obj);
    //           return;
    //         }
    //       });
    //     });
    //     const uniqueFilterArray = Array.from(new Set(filteredArr));
    //     this.returnedArray = uniqueFilterArray;
    //     this.clientTotal = uniqueFilterArray.length;
    //     this.clientPageChanged({ page: 1, itemsPerPage: 10 });
    //   }
    // }
  }

  clearFilter() {
    this.searchTxt = '';
    this.currentPage = 1;
    this.pageNumber = 1;
    this.tempCurrentPage = null;
    this.tempTotalRecords = null;
    this.enablePagingation = false;
    this.handleSelectCode();
    setTimeout(() => {
      this.enablePagingation = true;
    }, 200);
  }

  sortGridItems(event: any) {
    if (
      this.selectedCodeConfig['id'] != 45 &&
      this.selectedCodeConfig['id'] != 17
    ) {
      this.returnedArray = this.returnedArray.sort(
        this.compareValues(this.orderByItem, this.orderBy)
      );
      this.clientPageChanged({page: 1, itemsPerPage: 10});
    } else {
      this.handleSelectCode();
    }
  }

  compareValues(key, order = 'asc') {
    return function (a, b) {
      if (key == 'methodTypeOritentation') {
        key = 'horizontalInd';
      }
      if (!a.hasOwnProperty(key) || !b.hasOwnProperty(key)) {
        // property doesn't exist on either object
        return 0;
      }
      if (a[key] === '' || a[key] === null) {
        return 1;
      }
      if (b[key] === '' || b[key] === null) {
        return -1;
      }
      if (a[key] === b[key]) {
        return 0;
      }

      let varA;
      let varB;
      if (key == 'beginDate' || key == 'endDate') {
        varA = a[key] ? moment(a[key], 'MM/DD/YYYY').valueOf() : 0;
        varB = b[key] ? moment(b[key], 'MM/DD/YYYY').valueOf() : 0;
      } else {
        varA = typeof a[key] === 'string' ? a[key].toUpperCase() : a[key];
        varB = typeof b[key] === 'string' ? b[key].toUpperCase() : b[key];
      }
      let comparison = 0;
      if (varA > varB) {
        comparison = 1;
      } else if (varA < varB) {
        comparison = -1;
      }
      return order == 'desc' ? comparison * -1 : comparison;
    };
  }

  showViewFieldModal(record, field) {
    $('#viewFieldModal').modal({backdrop: 'static', keyboard: false});
    $('#viewFieldModal').modal('show');
    this.detailFieldTitle = field.displayName;
    this.detailFieldText = record[field.key];
  }

  closeViewFieldModal() {
    $('#viewFieldModal').modal('hide');
    this.detailFieldTitle = '';
    this.detailFieldText = '';
  }

  // convertDateToObject(stringDate) {
  //   if (!stringDate) {
  //     return {
  //       date: {
  //         year: 0,
  //         month: 0,
  //         day: 0,
  //       },
  //     };
  //   }
  //   return {
  //     date: {
  //       year: parseInt(stringDate.substring(6)),
  //       month: parseInt(stringDate.slice(0, 2)),
  //       day: parseInt(stringDate.slice(3, 5)),
  //     },
  //   };
  // }

  // convertDateToString(objectDate) {
  //   if (!objectDate || !objectDate.date) {
  //     return '';
  //   }
  //   return (
  //     (objectDate.date.month < 10
  //       ? '0' + objectDate.date.month
  //       : objectDate.date.month) +
  //     '/' +
  //     (objectDate.date.day < 10
  //       ? '0' + objectDate.date.day
  //       : objectDate.date.day) +
  //     '/' +
  //     objectDate.date.year
  //   );
  // }

  beginNewRecord() {
    $('#createModal').modal({backdrop: 'static', keyboard: false});
    $('#createModal').modal('show');
    this.newCodeMode = true;
    this.errorMessage = '';
    for (
      let i = 0;
      i <
      this.adminCodesConfig.getCodeConfigById(this.selectedCode)['extraFields']
        .length;
      i++
    ) {
      const key = this.adminCodesConfig.getCodeConfigById(this.selectedCode)[
        'extraFields'
        ][i]['key'];
      this.newRecord[key] = null;

      if (key == 'county') {
        this.newRecord[key] = -1;
        this.newRecord['state'] = -1;
      }
    }
  }

  updateCountyRecord() {
    $('#updateCountyModal').modal({backdrop: 'static', keyboard: false});
    $('#updateCountyModal').modal('show');
    this.newCodeMode = true;
    this.errorMessage = '';
    this.countyRecToUpdate['quadrangleMapKey'] = '';
    this.countyRecToUpdate['state'] = '';
    this.countyRecToUpdate['selectedItems'] = [];
    this.countyRecords = [];
    this.totalCounty = 0;
  }

  stopCountyRecord(record) {
    $('#updateCountyModal').modal('hide');
    record['quadrangleMapKey'] = '';
    record['state'] = '';
    record['selectedItems'] = [];
    this.newCodeMode = false;
    this.selectedItems = [];
    this.countyRecords = [];
  }

  stopNewRecord() {
    $('#createModal').modal('hide');
    this.newCodeMode = false;
    this.newRecord = {};
  }

  stopDelCountyRecord() {
    $('#deleteCountyModal').modal('hide');
    this.tempCountyDelRecord = {};
  }

  stopDelRecord() {
    $('#deleteModal').modal('hide');
    this.tempDelRecord = {};
  }

  beginDeleteRecord(deleteRecord: any) {
    this.tempDelRecord = deleteRecord;
    $('#deleteModal').modal({backdrop: 'static', keyboard: false});
    $('#deleteModal').modal('show');
  }

  beginEditingRecord(record: any) {
    $('#editModal').modal({backdrop: 'static', keyboard: false});
    $('#editModal').modal('show');
    this.errorMessage = '';
    record.editing = true;
    this.recordToEdit = record;
    this.backupRecord = JSON.stringify(record);
    for (
      let i = 0;
      i <
      this.adminCodesConfig.getCodeConfigById(this.selectedCode)['extraFields']
        .length;
      i++
    ) {
      const field = this.adminCodesConfig.getCodeConfigById(this.selectedCode)[
        'extraFields'
        ][i];
      if (
        field['type'] &&
        field['type'] == 'date' &&
        this.recordToEdit[field['key']]
      ) {
        // this.recordToEdit[field['key']] = this.convertDateToObject(
        //   this.recordToEdit[field['key']]
        // );
      }

      if (field['displayName'] == 'Orientation Indicator') {
        if (
          this.recordToEdit['verticalInd'] == 'Y' &&
          this.recordToEdit['horizontalInd'] == 'N'
        ) {
          this.recordToEdit[field['key']] = 'vertical';
        }
        if (
          this.recordToEdit['verticalInd'] == 'N' &&
          this.recordToEdit['horizontalInd'] == 'Y'
        ) {
          this.recordToEdit[field['key']] = 'horizontal';
        }
        if (
          this.recordToEdit['verticalInd'] == 'Y' &&
          this.recordToEdit['horizontalInd'] == 'Y'
        ) {
          this.recordToEdit[field['key']] = 'both';
        }
      }
      if (field['key'] == 'geologicalTimeUnitText') {
      }
      if (field['type'] == 'state') {
        this.handleSelectState(this.recordToEdit[field.key], this.recordToEdit);
      }
    }
  }

  stopEditingRecord(record: any) {
    $('#editModal').modal('hide');
    this.errorMessage = '';
    const tmpRecord = JSON.parse(this.backupRecord);
    for (
      let i = 0;
      i <
      this.adminCodesConfig.getCodeConfigById(this.selectedCode)['extraFields']
        .length;
      i++
    ) {
      const key = this.adminCodesConfig.getCodeConfigById(this.selectedCode)[
        'extraFields'
        ][i].key;
      record[key] = tmpRecord[key];
    }
    record.editing = false;
  }

  getOptionToDisplay(value, field) {
    for (let i = 0; i < field.options.length; i++) {
      if (field.options[i].value == value) {
        return field.options[i].displayName;
      }
    }
    return 'no name';
  }


  //async handleSelectQuadMap() {
  handleSelectQuadMap(): any {
    this.spinnerService.show();
    this.adminCodesService
      .getQuadMapCounties(this.countyRecToUpdate['quadrangleMapKey'])
      .then((res) => {
        this.spinnerService.hide();
        this.selectedItems = [];
        this.countyRecords = res;
        this.totalCounty = this.countyRecords.length;
      });
  }

  async handleSelectStateNew() {
    await this.adminCodesService
      .getCountyOptions(this.countyRecToUpdate['state'])
      .then((response) => {
        this.CountyList = response;
      });
  }

  async handleSelectState(value, record) {
    for (
      let i = 0;
      i <
      this.adminCodesConfig.getCodeConfigById(this.selectedCode)['extraFields']
        .length;
      i++
    ) {
      const field = this.adminCodesConfig.getCodeConfigById(this.selectedCode)[
        'extraFields'
        ][i];
      if (field['type'] == 'state') {
        record[field['key']] = value;
      }
      if (field['type'] == 'county') {
        await this.adminCodesService
          .getCountyOptions(value)
          .then(function (res) {
            field['options'] = [{value: -1, displayName: 'Please Select'}];
            for (let j = 0; j < res['length']; j++) {
              field['options'].push({
                value: res[j]['id'],
                displayName: res[j]['displayName'],
              });
            }
          });
      }
    }
    if (record.county) {
      const display = this.adminCodesConfig
        .getCodeConfigById(this.selectedCode)
        ['extraFields'].filter((item) => item.type == 'county')[0]
        ['options'].filter((item) => item.value == record['county'])[0][
        'displayName'
        ];
      if (display) {
        record['countyDisplay'] = display;
      }
    }
  }

  handleSelectCounty(value, record) {
    for (
      let i = 0;
      i <
      this.adminCodesConfig.getCodeConfigById(this.selectedCode)['extraFields']
        .length;
      i++
    ) {
      const field = this.adminCodesConfig.getCodeConfigById(this.selectedCode)[
        'extraFields'
        ][i];
      if (field['type'] == 'county') {
        record[field['key']] = value;
      }
    }
  }

  async handleSelectCode() {
    this.errorMessage = '';
    this.newRecord = {};
    this.geologicalTimeOptions = [];
    this.selectedCodeConfig = this.adminCodesConfig.getCodeConfigById(
      this.selectedCode
    );
    for (let i = 0; i < this.selectedCodeConfig['extraFields'].length; i++) {
      const field = this.selectedCodeConfig['extraFields'][i];
      const codeConfig = this.selectedCodeConfig;
      // get our options for parent child relation dropdowns
      if (field['type'] == 'select' && field['parent']) {
        await this.adminCodesService
          .getCodeRecordsForCode(field['parent'].id)
          .then(function (res) {
            field['options'] = [];
            // if(res != null && res.length>0){
            //   field['options'].concat(res);
            // }
            for (let j = 0; j < res.length; j++) {
              if (field.parent.keyName && field.parent.displayKey) {
                res[j].value = res[j][field.parent.keyName];
                res[j].displayName = res[j][field.parent.displayKey];
              }
              field['options'].push(res[j]);
            }
          });
      }
      if (field['type'] == 'geologicalTimeUnitText') {
        await this.adminCodesService
          .getCodeRecordsForCode(field['parent'].id)
          .then(function (res) {
            field['options'] = [];
            // if(res != null && res.length>0){
            //   field['options'].concat(res);
            // }
            for (let j = 0; j < res.length; j++) {
              field['options'].push(res[j]);
            }
          });
      }
      if (field['type'] == 'state') {
        await this.adminCodesService.getStateOptions().then(function (res) {
          field['options'] = [{value: -1, displayName: 'Please Select'}];
          for (let j = 0; j < res['length']; j++) {
            field['options'].push({
              value: res[j]['id'],
              displayName: res[j]['displayName'],
            });
          }
        });
      }
    }
    if (this.selectedCode == 0) {
      return;
    }
    this.adminCodesService.setSelectedCode(this.selectedCode);

    if (this.selectedCodeConfig['id'] == 17) {
      // drill company codes needs pagination getCodeRecordsPaginated
      this.adminCodesService
        .getDrillCompanyRecordsPaginated(
          this.searchTxt,
          this.currentPage,
          this.orderByItem,
          this.orderBy
        )
        .then((res) => {
          this.records = res.contents;
          this.totalItems = res.totalItems;
        });
    } else if (this.selectedCodeConfig['id'] == 45) {
      this.getQuadMapCodeOptions();
      this.getStateOptions();
      this.adminCodesService
        .getQuadrangleCodeRecords(
          this.searchTxt,
          this.currentPage,
          this.orderByItem,
          this.orderBy
        )
        .then((res) => {
          this.records = res['contents'];
          this.totalItems = res['totalItems'];
          for (let i = 0; i < this.records.length; i++) {
            this.records[i]['state'] = this.records[i]['apiStateKey'];
            this.records[i]['county'] = this.records[i]['apiCountyKey'];
            this.handleSelectState(this.records[i]['state'], this.records[i]);
          }
        });
    } else {
      this.adminCodesService.getCodeRecords().then((res) => {
        this.records = res;
        this.returnedArray = res;
        this.allRecords = res;
        this.clientTotal = this.records.length;

        if (this.selectedCodeConfig['id'] == 9) {
          for (let i = 0; i < this.records.length; i++) {
            this.records[i]['bhTypeCodeKey'] = this.records[i][
              'typeCategoryText'
              ]['bhTypeKey'];
          }
        }
        if (this.selectedCodeConfig['id'] == 27) {
          for (let i = 0; i < this.records.length; i++) {
            this.records[i]['geoEditAssoc'] = [];
            for (
              let j = 0;
              j < this.records[i]['geologicTimeFormAssoc'].length;
              j++
            ) {
              this.records[i]['geoEditAssoc'].push({
                geologicTimeUnitKey: this.records[i]['geologicTimeFormAssoc'][
                  j
                  ]['geologicTimeUnitCode']['geologicTimeUnitKey'],
                geologicUnitName: this.records[i]['geologicTimeFormAssoc'][j][
                  'geologicTimeUnitCode'
                  ]['geologicUnitName'],
              });
            }
          }
        }
        if (this.tempCurrentPage && this.tempTotalRecords) {
          this.clientPageChanged({page: this.tempCurrentPage, itemsPerPage: this.tempTotalRecords});
        } else {
          this.clientPageChanged({page: 1, itemsPerPage: 10});
        }
      });
    }
  }

  public shouldCheckUniqueness = false;
  public newKeyIsUnique = false;

  handleNewNameChange() {
    if (!this.shouldCheckUniqueness) {
      setTimeout(() => {
        if (this.shouldCheckUniqueness) {
          this.shouldCheckUniqueness = false;
          this.adminCodesService
            .checkUniqueness(
              encodeURIComponent(
                this.newRecord[this.selectedCodeConfig['keyName']].toUpperCase()
              )
            )
            .then((res) => {
              if (res) {
                this.newKeyIsUnique = false;
                this.errorMessage =
                  this.adminCodesConfig.getCodeConfigById(this.selectedCode)[
                    'keyDisplayName'
                    ] + ' must be unique';
                this.checkedUniqueness = true;
              } else {
                this.newKeyIsUnique = true;
                this.errorMessage = '';
                this.checkedUniqueness = true;
              }
            });
        }
      }, 500);
    }
    this.shouldCheckUniqueness = true;
  }

  handleNewExtraChange() {
    if (!this.shouldCheckUniqueness) {
      setTimeout(() => {
        if (this.shouldCheckUniqueness && this.newRecord['companyName']) {
          this.shouldCheckUniqueness = false;
          this.adminCodesService
            .checkDrillCompany(
              encodeURIComponent(this.newRecord['companyName'].toUpperCase())
            )
            .then((res) => {
              if (res) {
                this.newKeyIsUnique = false;
                this.errorMessage = 'Company Name must be unique';
                this.checkedUniqueness = true;
              } else {
                this.newKeyIsUnique = true;
                this.errorMessage = '';
                this.checkedUniqueness = true;
              }
            });
        }
      }, 500);
    }
    this.shouldCheckUniqueness = true;
  }

  onItemSelect(options) {
    this.geologicalTimeOptions = options;
  }

  onSelectAll(options) {
    this.geologicalTimeOptions = options;
  }

  onItemSelect1(item: any) {
  }

  onSelectAll1(items: any) {
  }

  // validateBeginDate(beginDate, createTs) {
  //   let validDate = true;
  //   if (typeof beginDate.date !== 'undefined') {
  //     let createDate;
  //     if (createTs) {
  //       createDate = moment(createTs);
  //     } else {
  //       createDate = moment();
  //     }
  //     if (beginDate.date.year > createDate.year()) {
  //       validDate = true;
  //       return validDate;
  //     } else if (beginDate.date.year < createDate.year()) {
  //       validDate = false;
  //       return validDate;
  //     } else if (beginDate.date.year == createDate.year()) {
  //       if (beginDate.date.month > createDate.month() + 1) {
  //         validDate = true;
  //         return validDate;
  //       } else if (beginDate.date.month < createDate.month() + 1) {
  //         validDate = false;
  //         return validDate;
  //       } else if (beginDate.date.month == createDate.month() + 1) {
  //         if (beginDate.date.day >= createDate.date()) {
  //           validDate = true;
  //           return validDate;
  //         } else if (beginDate.date.day < createDate.date()) {
  //           validDate = false;
  //           return validDate;
  //         }
  //       }
  //     }
  //   } else {
  //     validDate = false;
  //   }
  //   return validDate;
  // }

  validateBeginDate(beginDate: string, createTs: any): boolean {
    if (!beginDate) return false;

    const begin = moment(beginDate, ['YYYY-MM-DD', 'MM/DD/YYYY'], true);
    const create = createTs ? moment(createTs) : moment();
    return begin.isSameOrAfter(create, 'day');
  }

  // validateDates(beginDate, endDate) {
  //   let validDates = true;
  //   if (
  //     typeof beginDate.date !== 'undefined' &&
  //     typeof endDate.date !== 'undefined'
  //   ) {
  //     validDates = false;
  //     if (endDate.date.year > beginDate.date.year) {
  //       // valid
  //       validDates = true;
  //     } else if (endDate.date.year < beginDate.date.year) {
  //       // invalid
  //       validDates = false;
  //       this.errorMessage +=
  //         'End Date must be greater than or equal to Begin Date\n';
  //     } else if (endDate.date.year == beginDate.date.year) {
  //       // more checks
  //       if (endDate.date.month > beginDate.date.month) {
  //         // valid
  //         validDates = true;
  //       } else if (endDate.date.month < beginDate.date.month) {
  //         // invalid
  //         validDates = false;
  //       } else if (endDate.date.month == beginDate.date.month) {
  //         // more checks
  //         if (endDate.date.day < beginDate.date.day) {
  //           // invalid
  //           validDates = false;
  //         } else {
  //           // valid
  //           validDates = true;
  //         }
  //       }
  //     }
  //   } else {
  //     validDates = false;
  //   }
  //   return validDates;
  // }

  validateDates(beginDate: string, endDate: string): boolean {
    if (!beginDate || !endDate) return false;

    const begin = moment(beginDate, ['YYYY-MM-DD', 'MM/DD/YYYY'], true);
    const end = moment(endDate, ['YYYY-MM-DD', 'MM/DD/YYYY'], true);

    return begin.isValid() && end.isValid() && end.isSameOrAfter(begin, 'day');
  }

  validateCountyForm(record) {
    let formIsValid = true;
    this.errorMessage = '';
    if (!record['quadrangleMapKey']) {
      this.errorMessage += 'USGS Quad Number is required \n';
      formIsValid = false;
    }

    if (!record['state']) {
      this.errorMessage += 'State is required \n';
      formIsValid = false;
    }
    if (record['selectedItems'] === undefined ||
      record['selectedItems'].length === 0) {
      this.errorMessage += 'County is required \n';
      formIsValid = false;
    } else {
      for (
        let i = 0;
        i <
        this.countyRecords.length;
        i++
      ) {
        if (this.countyRecords[i].apiCountyCode.apiStateCode.apiStateKey === record['state']) {
          for (
            let j = 0;
            j <
            record['selectedItems'].length;
            j++
          ) {
            if (this.countyRecords[i].apiCountyCode.apiCountyKey === record['selectedItems'][j].id) {
              this.errorMessage +=
                'State: ' + this.countyRecords[i].apiCountyCode.apiStateCode.apiStateKey +
                ', County: ' + this.countyRecords[i].apiCountyCode.countyName + ' already exists \n';
              formIsValid = false;
            }
          }
        }
      }
    }
    return formIsValid;
  }

  validateForm(record, Mode) {
    let formIsValid = true;
    this.errorMessage = '';
    // this.convertDatesToObjects(this.newRecord);
    if (
      this.checkedUniqueness &&
      this.selectedCodeConfig['keyIsString'] &&
      !this.newKeyIsUnique
    ) {
      this.errorMessage +=
        this.adminCodesConfig.getCodeConfigById(this.selectedCode)[
          'keyDisplayName'
          ] + ' must be unique\n';
    }

    let validBeginDate = true;
    if (record['beginDate'] && Mode == 'createRecord') {
      validBeginDate = this.validateBeginDate(
        record['beginDate'],
        record['createTs']
      );
    }

    let validDates = true;
    if (record['beginDate'] && record['endDate']) {
      validDates = this.validateDates(record['beginDate'], record['endDate']);
    }
    formIsValid = validBeginDate && validDates;
    this.newCodeMode = false;
    if (
      this.adminCodesConfig.getCodeConfigById(this.selectedCode)[
        'keyIsString'
        ] &&
      !record[
        this.adminCodesConfig.getCodeConfigById(this.selectedCode)['keyName']
        ]
    ) {
      this.errorMessage +=
        this.adminCodesConfig.getCodeConfigById(this.selectedCode)[
          'keyDisplayName'
          ] + ' is required \n';
      formIsValid = false;
    }

    for (
      let i = 0;
      i <
      this.adminCodesConfig.getCodeConfigById(this.selectedCode)['extraFields']
        .length;
      i++
    ) {
      const field = this.adminCodesConfig.getCodeConfigById(this.selectedCode)[
        'extraFields'
        ][i];
      if (
        field['required'] &&
        (record[field['key']] === '' || record[field['key']] === null)
      ) {
        this.errorMessage += field['displayName'] + ' is required \n';
        formIsValid = false;
      }
      if (
        field['required'] &&
        record[field['key']] &&
        record[field['key']].length === 0
      ) {
        this.errorMessage += field['displayName'] + ' is required \n';
        formIsValid = false;
      }
      if (field['required'] && record[field['key']] === undefined) {
        if (record['geoEditAssoc'] && record['geoEditAssoc'].length === 0) {
          this.errorMessage += field['displayName'] + ' is required \n';
          formIsValid = false;
        }
      }
      if (field.type == 'county' && record[field.key] == -1) {
        this.errorMessage += field['displayName'] + ' is required \n';
        formIsValid = false;
      }
      if (field.type == 'state' && record[field.key] == -1) {
        this.errorMessage += field['displayName'] + ' is required \n';
        formIsValid = false;
      }
      if (field['maxLength'] && record[field['key']]) {
        const len = record[field['key']].toString().length;
        const len2 = field['maxLength'].toString();
        if (len > field['maxLength']) {
          this.errorMessage +=
            field['displayName'] +
            ' must not be longer than ' +
            len2 +
            ' characters\n';
          formIsValid = false;
        }
      }
      if (field['numType'] && record[field['key']]) {
        const temp = record[field['key']].toString().split('.');
        const stringRep = record[field['key']].toString();
        let totalLen = record[field['key']].toString().length;
        if (stringRep.includes('.')) {
          totalLen -= 1;
        }
        if (field['numType'][1] == 0 && temp && temp.length > 1) {
          this.errorMessage +=
            field['displayName'] + ' must be a whole number, not decimal\n';
          formIsValid = false;
        }
        if (totalLen > field['numType'][0]) {
          this.errorMessage +=
            field['displayName'] +
            `, Only ${field['numType'][0]} digit numbers including ${field['numType'][1]} decimal places are allowed. \n`;
          formIsValid = false;
        }
        if (temp[1] && temp[1].length > field['numType'][1]) {
          this.errorMessage +=
            field['displayName'] +
            `, Only ${field['numType'][0]} digit numbers including ${field['numType'][1]} decimal places are allowed. \n`;
          formIsValid = false;
        }
        if (temp && temp.length > 2) {
          this.errorMessage +=
            field['displayName'] + ', too many decimal places.\n';
          formIsValid = false;
        }
      }
      if (field['valbetween'] && record[field['key']] >= 0) {
        const val = record[field['key']];
        if (val < field['valbetween'][0] || val > field['valbetween'][1]) {
          this.errorMessage +=
            field['displayName'] +
            ' fields should accept values from ' +
            field['valbetween'][0] +
            '-' +
            field['valbetween'][1] +
            '\n';
          formIsValid = false;
        }
      }
      if (field['higherthen'] && record[field['key']]) {
        const high = record[field['key']];
        const low = record[field['higherthen'][0]];
        if (low >= high) {
          this.errorMessage +=
            field['displayName'] +
            ' should always be Higher than ' +
            field['higherthen'][1] +
            '\n';
          formIsValid = false;
        }
      }
    }
    if (!validDates) {
      this.errorMessage +=
        'End Date must be greater than or equal to Begin Date \n';
      formIsValid = false;
    }
    if (!validBeginDate && Mode == 'createRecord') {
      this.errorMessage += 'Begin Date cannot be less than the Current Date \n';
      formIsValid = false;
    }

    return formIsValid;
  }

  createTsFormat() {
    const now = moment();
    const year = '' + now.year();
    let month = '' + (now.month() + 1);
    if (month.length == 1) {
      month = '0' + month;
    }
    let day = '' + now.date();
    if (day.length == 1) {
      day = '0' + day;
    }
    let hour = '' + now.hours();
    if (hour.length == 1) {
      hour = '0' + hour;
    }
    let minute = '' + now.minutes();
    if (minute.length == 1) {
      minute = '0' + minute;
    }
    let second = '' + now.seconds();
    if (second.length == 1) {
      second = '0' + second;
    }
    return (
      year + '/' + month + '/' + day + ' ' + hour + ':' + minute + ':' + second
    );
  }

  convertBeforeRequest(record, config) {
    for (let i = 0; i < config['extraFields'].length; i++) {
      const field = config['extraFields'][i];
      const key = config['extraFields'][i].key;
      // if (
      //   config['extraFields'][i].type == 'date' &&
      //   record[key] &&
      //   record[key].date
      // ) {
      //   const dateObj = record[key];
      //   record[key] = this.convertDateToString(dateObj);
      // }
      if (field.type === 'date' && record[key]) {
          // already yyyy-MM-dd from HTML input
          record[key] = moment(record[key]).format('YYYY-MM-DD');
        }

      if (config['extraFields'][i].type == 'county') {
        record['quadMapCounties'] = [
          {
            apiCountyCode: {
              apiCountyKey: record[key],
            },
            quadrangleMapCode: {
              quadrangleMapKey: record['quadrangleMapKey'],
            },
            createUserName: record['createUserName'],
            createTs: record.createTs,
            quadMapCountyKey: record['quadMapCountyKey'],
          },
        ];
        if (record['quadMapCountyKey']) {
          delete record['quadMapCountyKey'];
        }
        delete record['county'];
        delete record['state'];
      }

      if (key == 'methodTypeOritentation') {
        if (record[key] == 'vertical') {
          record['verticalInd'] = 'Y';
          record['horizontalInd'] = 'N';
        } else if (record[key] == 'horizontal') {
          record['verticalInd'] = 'N';
          record['horizontalInd'] = 'Y';
        } else if (record[key] == 'both') {
          record['verticalInd'] = 'Y';
          record['horizontalInd'] = 'Y';
        }
      }

      if (key == 'bhTypeCodeKey') {
        record['typeCategoryText'] = {
          bhTypeKey: record['bhTypeCodeKey'],
        };
        delete record['bhTypeCodeKey'];
      }

      if (field['key'] == 'geologicalTimeUnitText') {
        record['geologicalTimeUnitCode'] = {
          geologicalTimeUnitKey: record[field['key']],
        };
        delete record[field['key']];
      }
    }
  }

  convertAfterRequest(record, config, res) {
    for (let i = 0; i < config['extraFields'].length; i++) {
      const field = config['extraFields'][i];
      if (field['type'] == 'date' && res[field['key']]) {
        record[field['key']] = res[field['key']];
      }
      if (field['key'] == 'methodTypeInd') {
        if (record[field['key']] == 'horizontal') {
          record['horizontalInd'] = 'Y';
          record['verticalInd'] = 'N';
        } else if (record[field['key']] == 'vertical') {
          record['horizontalInd'] = 'N';
          record['verticalInd'] = 'Y';
        } else if (record[field['key']] == 'both') {
          record['horizontalInd'] = 'Y';
          record['verticalInd'] = 'Y';
        }
      }

      if (field['key'] == 'geologicalTimeUnitText') {
        record['geologicalTimeUnitText'] = record['geologicTimeUnitKey'];
      }

      if (field['key'] == 'bhTypeCodeKey') {
        record['bhTypeCodeKey'] = record['typeCategoryText']['bhTypeKey'];
      }

      if (field['key'] == 'county') {
        record['county'] = record['apiCountyKey'];
        const display = field.options.filter(
          (item) => item.value == record['county']
        )[0].displayName;
        record['countyDisplay'] = display;
      }
      if (field['key'] == 'state') {
        record['state'] = record['apiStateKey'];
      }
    }
  }

  // convertDatesToObjects(record) {
  //   for (let i = 0; i < this.selectedCodeConfig['extraFields'].length; i++) {
  //     const field = this.selectedCodeConfig['extraFields'][i];
  //     const key = this.adminCodesConfig.getCodeConfigById(this.selectedCode)[
  //       'extraFields'
  //       ][i].key;

  //     if (field.type == 'date' && record[key] && record[key].length) {
  //       record[key] = this.convertDateToObject(record[key]);
  //     }
  //   }
  // }

  commitCreate() {
    this.adminCodesService
      .createCodeRecord(this.newRecord)
      .then((res) => {
        $('#createModal').modal('hide');
        const newRecord = res;
        if (
          newRecord &&
          newRecord['Status'] &&
          newRecord['Status'] == 'Error'
        ) {
          this.toastrService.error(this.appConstant.DataSaveFailureMsg);
        } else {
          newRecord['editing'] = false;

          this.convertAfterRequest(newRecord, this.selectedCodeConfig, res);

          this.toastrService.success(this.appConstant.DataSaveSucessMsg);
          this.records.push(newRecord);
          this.newRecord = {};
          this.handleSelectCode();
        }
      })
      .catch((err) => {
        this.toastrService.error(this.appConstant.DataSaveFailureMsg);
      });
  }


  createCodeRecord() {
    let isValid = true;
    if (this.selectedCodeConfig['keyName'] == 'drillCompanyKey') {
      this.handleNewExtraChange();
    }
    if (this.selectedCodeConfig['keyIsString'] && !this.newKeyIsUnique) {
      isValid = false;
    }
    if (
      this.selectedCodeConfig['keyName'] == 'drillCompanyKey' &&
      !this.newKeyIsUnique
    ) {
      isValid = false;
    }
    const formValid = this.validateForm(this.newRecord, 'createRecord');
    if (!formValid) {
      isValid = false;
    }
    if (!isValid) {
      return;
    }

    this.convertBeforeRequest(this.newRecord, this.selectedCodeConfig);
    if (this.newRecord['quadMapCounties']) {
      this.newRecord[
        'quadMapCounties'
        ][0].createUserName = localStorage.getItem('userID');
      this.newRecord['quadMapCounties'][0].createTs = this.createTsFormat();
    }
    this.newRecord['createUserName'] = localStorage.getItem('userID');
    this.newRecord['createTs'] = this.createTsFormat();
    // check sort order uniqueness if it is one of the codes which has sort order
    if (
      this.selectedCode == 2 ||
      this.selectedCode == 3 ||
      this.selectedCode == 15 ||
      this.selectedCode == 34 ||
      this.selectedCode == 35 ||
      this.selectedCode == 37 ||
      this.selectedCode == 41 ||
      this.selectedCode == 43 ||
      this.selectedCode == 47 ||
      this.selectedCode == 49 ||
      this.selectedCode == 50 ||
      this.selectedCode == 54
    ) {
      this.adminCodesService
        .checkSortOrder(encodeURIComponent(this.newRecord['sortOrderNbr']))
        .then((res) => {
          if (res) {
            this.errorMessage += 'Sort Order must be unique \n';
            // this.convertDatesToObjects(this.newRecord);
          } else {
            this.commitCreate();
          }
        });
    } else if (this.selectedCode == 27) {
      this.geologicalTimeOptions = [];
      let field = this.selectedCodeConfig.extraFields.filter(
        (item) => item.key == 'geologicalTimeUnitText'
      );
      if (field.length > 0) {
        field = field[0];
      }
      this.newRecord['geologicalTimeUnitCode']['geologicalTimeUnitKey'].map(
        (item) => {
          let match = field.options.filter(
            (option) => option.geologicTimeUnitKey == item.geologicTimeUnitKey
          );
          if (match.length > 0) {
            match = match[0];
          }
          if (match && match.geologicTimeUnitKey) {
            const singleMatch = {
              geologicTimeUnitCode: {
                geologicTimeUnitKey: match.geologicTimeUnitKey,
              },
              createUserName: match.createUserName,
              createTs: match.createTs,
            };
            this.geologicalTimeOptions.push(singleMatch);
          }
        }
      );
      delete this.newRecord['geologicalTimeUnitCode'];
      delete this.newRecord['geologicalTimeUnitText'];
      this.newRecord['geologicTimeFormAssoc'] = this.geologicalTimeOptions;
      this.commitCreate();
    } else {
      this.commitCreate();
    }
  }

  handleSelectChange(value, field, record) {
    record[field['key']] = value;
  }

  commitCountyUpdate(record) {
    this.adminCodesService
      .updateCountyRecord(record)
      .then((res) => {
        $('#updateCountyModal').modal('hide');
        const newRecord = res;
        record.editing = false;
        this.convertAfterRequest(newRecord, this.selectedCodeConfig, res);
        this.handleSelectCode();
        this.toastrService.success('Record Updated');
      })
      .catch((err) => {
        this.toastrService.error('Could not update record');
      });
  }

  commitUpdate(record) {
    this.adminCodesService
      .updateCodeRecord(record)
      .then((res) => {
        $('#editModal').modal('hide');
        record.editing = false;
        record[this.selectedCodeConfig['keyName']] =
          res[this.selectedCodeConfig['keyName']];

        this.convertAfterRequest(record, this.selectedCodeConfig, res);

        this.handleSelectCode();
        this.toastrService.success('Record Updated');
      })
      .catch((err) => {
        this.toastrService.error('Could not update record');
      });
  }

  createCountyRecord(recordToUpdate: any) {

    this.errorMessage = '';

    const formValid = this.validateCountyForm(recordToUpdate);
    if (!formValid) {
      return;
    }

    recordToUpdate['quadMapCounties'] = [];
    for (let i = 0; i < recordToUpdate['selectedItems'].length; i++) {
      recordToUpdate['quadMapCounties'].push(
        {
          apiCountyCode: {
            apiCountyKey: recordToUpdate['selectedItems'][i].id,
          },
          quadrangleMapCode: {
            quadrangleMapKey: recordToUpdate['quadrangleMapKey'],
          },
          createUserName: localStorage.getItem('userID'),
          createTs: this.createTsFormat(),
        }
      );
    }
    delete recordToUpdate['selectedItems'];
    this.commitCountyUpdate(recordToUpdate);
  }

  updateCodeRecord(recordToUpdate: any) {
    this.errorMessage = '';
    const validBeginDate = true;

    const formValid = this.validateForm(recordToUpdate, 'updateRecord');
    if (!formValid) {
      return;
    }

    this.convertBeforeRequest(recordToUpdate, this.selectedCodeConfig);

    if (this.selectedCodeConfig['keyName'] == 'drillEquipmentKey') {
      delete recordToUpdate['beginDate'];
    }
    if (this.selectedCodeConfig['keyName'] == 'formationKey') {
      if (
        recordToUpdate['geologicOptions'] &&
        recordToUpdate['geologicOptions'].length > 0
      ) {
      }
    }

    recordToUpdate['modifyUserName'] = localStorage.getItem('userID');
    recordToUpdate['modifyTs'] = Util.getSysCreateTs();
    if (
      (this.selectedCode == 2 ||
        this.selectedCode == 3 ||
        this.selectedCode == 15 ||
        this.selectedCode == 34 ||
        this.selectedCode == 35 ||
        this.selectedCode == 37 ||
        this.selectedCode == 41 ||
        this.selectedCode == 43 ||
        this.selectedCode == 47 ||
        this.selectedCode == 49 ||
        this.selectedCode == 50 ||
        this.selectedCode == 54) &&
      recordToUpdate['sortOrderNbr'] !=
      JSON.parse(this.backupRecord).sortOrderNbr
    ) {
      this.adminCodesService
        .checkSortOrder(encodeURIComponent(recordToUpdate['sortOrderNbr']))
        .then((res) => {
          if (res) {
            this.errorMessage += 'Sort Order must be unique \n';
            // this.convertDatesToObjects(recordToUpdate);
          } else {
            this.commitUpdate(recordToUpdate);
          }
        });
    } else if (
      this.selectedCode == 17 &&
      recordToUpdate['companyName'] != JSON.parse(this.backupRecord).companyName
    ) {
      this.adminCodesService
        .checkDrillCompany(encodeURIComponent(recordToUpdate['companyName']))
        .then((res) => {
          if (res && res['companyName']) {
            this.errorMessage += 'Company Name must be unique \n';
            // this.convertDatesToObjects(recordToUpdate);
            return;
          } else {
            this.commitUpdate(recordToUpdate);
          }
        });
    } else if (this.selectedCode == 27) {
      this.geologicalTimeOptions = [];
      let field = this.selectedCodeConfig.extraFields.filter(
        (item) => item.key == 'geologicalTimeUnitText'
      );
      if (field.length > 0) {
        field = field[0];
      }
      if (
        recordToUpdate['geoEditAssoc'] &&
        recordToUpdate['geoEditAssoc'].length > 0
      ) {
        recordToUpdate['geoEditAssoc'].map((item) => {
          let match = field.options.filter(
            (option) => option.geologicTimeUnitKey == item.geologicTimeUnitKey
          );
          if (match.length > 0) {
            match = match[0];
          }
          if (match && match.geologicTimeUnitKey) {
            const singleMatch = {
              geologicTimeUnitCode: {
                geologicTimeUnitKey: match.geologicTimeUnitKey,
              },
              createUserName: match.createUserName,
              createTs: match.createTs,
            };
            this.geologicalTimeOptions.push(singleMatch);
          }
        });
      }
      delete recordToUpdate['geologicalTimeUnitCode'];
      delete recordToUpdate['geologicalTimeUnitText'];
      delete recordToUpdate['geoEditAssoc'];
      recordToUpdate['geologicTimeFormAssoc'] = this.geologicalTimeOptions;
      this.commitUpdate(recordToUpdate);
    } else {
      this.commitUpdate(recordToUpdate);
    }
  }

  deleteCounty(deleteCountyRecord: any) {
    this.tempCountyDelRecord = deleteCountyRecord;
    $('#deleteCountyModal').modal({backdrop: 'static', keyboard: false});
    $('#deleteCountyModal').modal('show');
  }

  deleteCountyRecord() {
    let countyRecToDelete = this.tempCountyDelRecord;
    this.errorMessage = '';
    $('#deleteCountyModal').modal('hide');
    const tmpRecord = JSON.stringify(countyRecToDelete);
    const deleteIndex = this.countyRecords.indexOf(countyRecToDelete);

    const response = this.adminCodesService
      .deleteCountyRecord(countyRecToDelete)
      .then((res) => {
        if (res['Status'] === 'Error') {
          this.toastrService.error(res['Message']);
        } else {
          if (res['Status'] === 'Success') {
            this.countyRecords.splice(deleteIndex, 1);
          } else {
            countyRecToDelete = JSON.parse(tmpRecord);
            this.countyRecords[deleteIndex] = countyRecToDelete;
          }
          this.toastrService.success('Record Deleted');
          this.handleSelectCode();
        }
      })
      .catch((err) => {
        this.toastrService.error(
          'Could not delete record'
        );
        this.countyRecords[deleteIndex] = countyRecToDelete;
        this.spinnerService.hide();
        return;
      });
  }

  deleteCodeRecord() {
    let recordToDelete = this.tempDelRecord;
    this.errorMessage = '';
    $('#deleteModal').modal('hide');
    if (Object.entries(this.tempDelRecord).length === 0) {
      return;
    }
    const deleteIndex = this.records.indexOf(recordToDelete);

    if (recordToDelete.county) {
      recordToDelete['quadMapCounties'] = [
        {
          quadMapCountyKey: recordToDelete['quadMapCountyKey'],
          apiCountyCode: {
            apiCountyKey: recordToDelete['county'],
          },
          quadrangleMapCode: {
            quadrangleMapKey: recordToDelete['quadrangleMapKey'],
          },
          createUserName: recordToDelete['createUserName'],
          createTs: recordToDelete.createTs,
        },
      ];
      delete recordToDelete['county'];
      delete recordToDelete['state'];
      delete recordToDelete['apiCountyKey'];
      delete recordToDelete['apiStateKey'];
      delete recordToDelete['countyDisplay'];
      delete recordToDelete['quadMapCountyKey'];
    }

    const tmpRecord = JSON.stringify(recordToDelete);
    const response = this.adminCodesService
      .deleteCodeRecord(recordToDelete)
      .then((res) => {
        if (res['Status'] == 'Error') {
          this.toastrService.error(res['Message']);
        } else {
          if (res['Status'] == 'Success') {
            this.records.splice(deleteIndex, 1);
          } else {
            recordToDelete = JSON.parse(tmpRecord);
            this.records[deleteIndex] = recordToDelete;
          }
          this.toastrService.success('Record Deleted');
          this.handleSelectCode();
        }
      })
      .catch((err) => {
        this.toastrService.error(
          'Could not delete record because it has a reference to a borehole or m series record'
        );
        this.records[deleteIndex] = recordToDelete;
        this.spinnerService.hide();
        return;

        // if (err.error.message.indexOf('ConstraintViolationException') != -1) {
        //   this.toastrService.error(
        //     'Could not delete record because it has a reference to a borehole or m series record'
        //   );
        // } else {
        //   recordToDelete = JSON.parse(tmpRecord);
        //   this.records[deleteIndex] = recordToDelete;
        //   this.toastrService.error('Could not delete record');
        // }
        // return;
      });
  }

  getQuadMapCodeOptions() {
    return this.adminCodesService.getQuadMapCodeOptions().then((response) => {
      if (response) {
        this.quadMapList = response;
      }
    });
  }

  getStateOptions() {
    return this.adminCodesService.getStateOptions().then((response) => {
      if (response) {
        this.stateList = response;
      }
    });
  }
}
