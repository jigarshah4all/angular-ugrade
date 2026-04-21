import { Component, OnInit, EventEmitter, Output } from '@angular/core';
import { Constants } from '@constant/app.constants';
import { DropdownOptionConfig } from '@components/Common/dropdown/dropdown';
import { Util } from '@util/app.util';
//import { IMyDpOptions } from 'mydatepicker';
import { HomeService } from '@components/home/home.service';

@Component({
    selector: 'app-filters',
    templateUrl: './filters.component.html',
    styles: [],
    standalone: false
})
export class FiltersComponent implements OnInit {
  //#region Properties

  @Output() filterObject = new EventEmitter();
  @Output() isExport = new EventEmitter();

  public fromDate: Date = null;
  public toDate: Date = null;
  public minToDate: Date = null;
  
  public selectedCounty = '-1';
  public selectedQuadrangle = '-1';
  public selectedFormation = '';

  public todayDate = new Date();
  public appConstant = new Constants();
  // public fromDatePickerOptions: IMyDpOptions = this.appConstant
  //   .GobalDatePickerConfig;
  // public ToDatePickerOptions: IMyDpOptions = this.appConstant
  //   .GobalDatePickerConfig;
  public quadConfig = this.appConstant.quadConfig;

  countyOptions;
  quadOptions;

  //#endregion

  constructor(public service: HomeService) {}

  ngOnInit() {
    // this.fromDatePickerOptions = {
    //   disableSince: {
    //     year: this.todayDate.getFullYear(),
    //     month: this.todayDate.getMonth() + 1,
    //     day: this.todayDate.getDate() + 1,
    //   },
    //   height: '30px',
    //   disableUntil: {
    //     year: 1799,
    //     month: 12,
    //     day: 31,
    //   },
    // };
    // this.ToDatePickerOptions = {
    //   disableSince: {
    //     year: this.todayDate.getFullYear(),
    //     month: this.todayDate.getMonth() + 1,
    //     day: this.todayDate.getDate() + 1,
    //   },
    //   height: '30px',
    //   disableUntil: {
    //     year: 1799,
    //     month: 12,
    //     day: 31,
    //   },
    // };
    this.getCountyDropdown();
    this.getQuadDropdown();
  }

  getCountyDropdown() {
    this.service.getCounty().then((res) => {
      this.countyOptions = res;
    });
  }

  getQuadDropdown() {
    this.service.getQuad(this.selectedCounty).then((res) => {
      this.quadOptions = res;
    });
  }

  handleCountySelect() {
    this.getQuadDropdown();
  }

  clearFilter() {
    this.selectedCounty = this.selectedFormation = this.selectedQuadrangle =
      '-1';
    this.selectedCounty = '-1';
    this.selectedQuadrangle = '-1';
    this.selectedFormation = '';
    this.fromDate = this.toDate = null;
    this.filterValueChange();
  }

  applyFilter() {
    this.filterValueChange();
  }

  filterValueChange() {
    this.filterObject.emit({
      County:
        this.selectedCounty == '0' || this.selectedCounty == '-1'
          ? ''
          : this.selectedCounty,
      Quadrangle:
        this.selectedQuadrangle == '0' || this.selectedQuadrangle == '-1'
          ? ''
          : this.selectedQuadrangle,
      // DrillFrom: this.fromDate ? Util.DateFormatForDBWithSlash(this.fromDate.date) : '',
      // DrillTo: this.toDate ? Util.DateFormatForDBWithSlash(this.toDate.date) : '',
      
      DrillFrom: this.fromDate ? Util.DateFormatForDBWithSlash(this.fromDate) : '',
      DrillTo: this.toDate ? Util.DateFormatForDBWithSlash(this.toDate) : '',
      
      Formation: this.selectedFormation,
    });
  }

  exportExcel() {
    this.filterValueChange();
    this.isExport.emit('excel');
  }

  viewReport() {
    this.filterValueChange();
    this.isExport.emit('pdf');
  }

  //toDateValidate() {
    // if (this.fromDate) {
    //   this.ToDatePickerOptions = {
    //     disableUntil: {
    //       year: this.fromDate.date.year,
    //       month: this.fromDate.date.month,
    //       day: this.fromDate.date.day,
    //     },
    //   };
    // }
  //}
  toDateValidate() {
    if (this.fromDate) {
      this.minToDate = this.fromDate;
    }
  }
  fetchUSGSQuad() {
    this.quadConfig.optionalParameterFlag = false;
    this.quadConfig = Object.assign({}, this.quadConfig, {
      optionalParameter: {
        apiCountyKey: this.selectedCounty,
      },
    });
  }
//   onFromDateChanged(event: any) {
//   this.fromDate = event;
//   this.toDateValidate();
// }

// onToDateChanged(event: any) {
//   this.toDate = event;
// }

  onFromDateChanged(date: Date) {
    this.fromDate = date;
    this.toDateValidate();
  }

  onToDateChanged(date: Date) {
    this.toDate = date;
  }
}
