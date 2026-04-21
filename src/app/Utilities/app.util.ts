import moment from 'moment';
import { Injectable } from "@angular/core";

// import moment from "moment";
@Injectable()
export class Util {
  public static getBlankIfIsNull(object) {
    return object == null ? '' : object;
  }

  public static hasValue(paramObject: any) {
    return paramObject != null && paramObject.length != 0 ? true : false;
  }

  public static isEmpty(paramObject) {
    return paramObject != null && paramObject != '' ? true : false;
  }

  public static isObjEmpty(obj) {
    for (var key in obj) {
      if (obj.hasOwnProperty(key)) return false;
    }
    return true;
  }

  public static booleanToYesOrNo(paramObject: any) {
    return paramObject == 1 ? 'Y' : 'N';
  }

  public static merge(obj, src) {
    for (var key in src) {
      obj[key] = src[key];
    }
    return obj;
  }

  public static StringToDatePicker(paramObject) {
    if (paramObject != null) {
      if (paramObject.value != null) {
        let date = new Date(paramObject.value);
        return {
          year: date.getFullYear(),
          month: date.getMonth() + 1,
          day: date.getDate(),
        };
      }
    }
    return null;
  }

  public localStorageItem(id) {
    return localStorage.getItem(id);
  }

  public removeSpace(text) {
    return text.replace(/\s/g, '');
  }

  public static StringToDatePickerFromValue(paramObject) {
    if (paramObject != null) {
      let date = new Date(paramObject);
      return {
        year: date.getFullYear(),
        month: date.getMonth() + 1,
        day: date.getDate(),
      };
    }
    return null;
  }

  public static StringToDatePickerMoment(paramObject) {
    if (paramObject != null) {
      if (typeof paramObject == 'string') {
        let date = moment(paramObject, 'MM/DD/YYYY');
        return {
          year: date.year(),
          month: date.month() + 1,
          day: date.date(),
        };
      }
      if (typeof paramObject == 'object') {
        let date = moment(paramObject);
        return {
          year: date.year(),
          month: date.month() + 1,
          day: date.date(),
        };
      }
    }
    return null;
  }

  public static datDiffBetweenDays(from, to) {
    var date1 = new Date(from);
    var date2 = new Date(to);
    var timeDiff = Math.abs(date1.getTime() - date2.getTime());
    var diffDays = Math.round(Math.abs(timeDiff / (1000 * 60 * 60 * 24)));
    return diffDays;
  }

  // public static globalDateFormatString(date) {
  //   if (date) {
  //     let newDate = new Date(date);
  //     return (
  //       newDate.getMonth() +
  //       1 +
  //       '/' +
  //       newDate.getDate() +
  //       '/' +
  //       newDate.getFullYear()
  //     );
  //   } else {
  //     return null;
  //   }
  // }
  public static globalDateFormatString(date) {
    if (date) {
      // let newDate = moment(date).format("L");
      // return newDate.month() + 1 + '/' + newDate.date() + '/' + newDate.year();
      return moment(date, 'MM/DD/YYYY').format('L');
    } else {
      return null;
    }
  }
  public static DatePickerMomentToString(date) {
    if (date) {
      return date.month + '/' + date.day + '/' + date.year;
    } else {
      return null;
    }
  }
  public static globalDateFormatWithTimeString(date) {
    if (date) {
      let newDate = moment(date, 'MM/DD/YYYY HH:mm:ss');
      var datetime =
        newDate.month() + 1 + '/' + newDate.date() + '/' + newDate.year();
      datetime +=
        ' ' + newDate.hour() + ':' + newDate.minute() + ':' + newDate.second();
      return datetime;
    } else {
      return null;
    }
  }
  public static DateFormatForDB(paramObject) {
    if (paramObject != null) {
      return (
        paramObject.year +
        '-' +
        ('0' + paramObject.month).slice(-2) +
        '-' +
        ('0' + paramObject.day).slice(-2)
      );
    } else {
      return null;
    }
  }

  public static DateFormatForDBWithSlash(paramObject) {
    if (paramObject != null) {
      return (
        ('0' + paramObject.month).slice(-2) +
        '/' +
        ('0' + paramObject.day).slice(-2) +
        '/' +
        paramObject.year
      );
    } else {
      return null;
    }
  }

  public static DateFormatFromUI(paramObject) {
    console.log(paramObject);
    if (paramObject != null) {
      paramObject = paramObject.date;
      return paramObject.month + '/' + paramObject.day + '/' + paramObject.year;
    } else {
      return null;
    }
  }

  public static checkWarrantyExpires(date, input, unit) {
    let warranty;
    let today = new Date(date);
    let dd = today.getDate();
    let mm = today.getMonth();
    let yyyy = today.getFullYear();
    if (unit == 1) {
      today.setDate(dd + parseInt(input));
    } else if (unit == 2) {
      today.setMonth(mm + parseInt(input));
    } else if (unit == 3) {
      today.setFullYear(yyyy + parseInt(input));
    }
    return (
      ('0' + (today.getMonth() + 1)).slice(-2) +
      '/' +
      ('0' + today.getDate()).slice(-2) +
      '/' +
      today.getFullYear()
    );
  }

  public static TransferStandardCheck(monitorFlowRate, assessFlowRate) {
    return (
      ((monitorFlowRate - assessFlowRate) / assessFlowRate) *
      100
    ).toFixed(2);
  }

  public static TransferStandardCheckForAnalysis(
    assessFlowRate,
    samplerFlowRate
  ) {
    return (
      ((assessFlowRate - samplerFlowRate) / assessFlowRate) *
      100
    ).toFixed(2);
  }
  public static calcActualDiff(monitor, assess) {
    return monitor - assess;
  }

  public static compareDates(firstDate, secondDate) {
    return (
      new Date(firstDate).setHours(0, 0, 0, 0) ==
      new Date(secondDate).setHours(0, 0, 0, 0)
    );
  }

  public static assessDtLimitFromQuarterAndYear(quarter, year) {
    year = parseInt(year);
    let assessDtLimitList = {
      '1st Quarter': {
        disableUntil: { year: year - 1, month: 12, day: 31 },
        disableSince: { year: year, month: 4, day: 1 },
        defaultMonth: { defMonth: '01/' + year },
      },
      '2nd Quarter': {
        disableUntil: { year: year, month: 3, day: 31 },
        disableSince: { year: year, month: 7, day: 1 },
        defaultMonth: { defMonth: '04/' + year },
      },
      '3rd Quarter': {
        disableUntil: { year: year, month: 6, day: 31 },
        disableSince: { year: year, month: 10, day: 1 },
        defaultMonth: { defMonth: '07/' + year },
      },
      '4th Quarter': {
        disableUntil: { year: year, month: 9, day: 31 },
        disableSince: { year: year + 1, month: 1, day: 1 },
        defaultMonth: { defMonth: '10/' + year },
      },
      Year: {
        disableUntil: { year: year - 1, month: 12, day: 31 },
        disableSince: { year: year + 1, month: 1, day: 1 },
        defaultMonth: { defMonth: '01/' + year },
      },
      January: {
        disableUntil: { year: year - 1, month: 12, day: 31 },
        disableSince: { year: year, month: 2, day: 1 },
        defaultMonth: { defMonth: '01/' + year },
      },
      February: {
        disableUntil: { year: year, month: 1, day: 31 },
        disableSince: { year: year, month: 3, day: 1 },
        defaultMonth: { defMonth: '02/' + year },
      },
      March: {
        disableUntil: { year: year, month: 2, day: 31 },
        disableSince: { year: year, month: 4, day: 1 },
        defaultMonth: { defMonth: '03/' + year },
      },
      April: {
        disableUntil: { year: year, month: 3, day: 31 },
        disableSince: { year: year, month: 5, day: 1 },
        defaultMonth: { defMonth: '04/' + year },
      },
      May: {
        disableUntil: { year: year, month: 4, day: 31 },
        disableSince: { year: year, month: 6, day: 1 },
        defaultMonth: { defMonth: '05/' + year },
      },
      June: {
        disableUntil: { year: year, month: 5, day: 31 },
        disableSince: { year: year, month: 7, day: 1 },
        defaultMonth: { defMonth: '06/' + year },
      },
      July: {
        disableUntil: { year: year, month: 6, day: 31 },
        disableSince: { year: year, month: 8, day: 1 },
        defaultMonth: { defMonth: '07/' + year },
      },
      August: {
        disableUntil: { year: year, month: 7, day: 31 },
        disableSince: { year: year, month: 9, day: 1 },
        defaultMonth: { defMonth: '08/' + year },
      },
      September: {
        disableUntil: { year: year, month: 8, day: 31 },
        disableSince: { year: year, month: 10, day: 1 },
        defaultMonth: { defMonth: '09/' + year },
      },
      October: {
        disableUntil: { year: year, month: 9, day: 31 },
        disableSince: { year: year, month: 11, day: 1 },
        defaultMonth: { defMonth: '10/' + year },
      },
      November: {
        disableUntil: { year: year, month: 10, day: 31 },
        disableSince: { year: year, month: 12, day: 1 },
        defaultMonth: { defMonth: '11/' + year },
      },
      December: {
        disableUntil: { year: year, month: 11, day: 31 },
        disableSince: { year: year + 1, month: 1, day: 1 },
        defaultMonth: { defMonth: '12/' + year },
      },
    };
    return assessDtLimitList[quarter];
  }

  public static getFontAwsomeClassFromName(name) {
    let fontAwsomeList = [
      { name: 'Dashboard', class: 'fa fa-tachometer' },
      { name: 'Data', class: 'fa fa-database' },
      { name: 'QA/QC Checks', class: 'fa fa-certificate' },
      { name: 'Site Information', class: 'fa fa-info-circle' },
      { name: 'Utilities', class: 'fa fa-code-fork' },
      { name: 'Inventory', class: 'fa fa-gear' },
      { name: 'Precision & Accuracy', class: 'fa fa-crosshairs' },
      { name: 'User Management', class: 'fa fa-user-circle' },
      { name: 'Documents', class: 'fa fa-file' },
    ];
    return fontAwsomeList.filter(function(obj) {
      return obj.name == name;
    });
  }

  public static getExportFileURL(content, fileType) {
    // 'application/vnd.ms-excel' / 'application/pdf'

    const byteCharacters = atob(content);

    const byteNumbers = new Array(byteCharacters.length);

    for (let i = 0; i < byteCharacters.length; i++)
      byteNumbers[i] = byteCharacters.charCodeAt(i);

    const byteArray = new Uint8Array(byteNumbers);

    const blob = new Blob([byteArray], { type: fileType });

    return window.URL.createObjectURL(blob);
  }

  public static getExportFileURLWithIESupport(data, fileType) {
    // 'application/vnd.ms-excel' / 'application/pdf'
    if (data) {
      const byteCharacters = atob(data.content);

      const byteNumbers = new Array(byteCharacters.length);

      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }

      const byteArray = new Uint8Array(byteNumbers);

      const blob = new Blob([byteArray], { type: fileType });

      const version = this.detectIE();

      if (version === false) {
        return window.URL.createObjectURL(blob);
      } else {
        (window.navigator as any).msSaveOrOpenBlob(blob, data.fileName + '.pdf');
      }
    }
  }

  public static detectIE() {
    let ua = window.navigator.userAgent;

    // Test values; Uncomment to check result …

    // IE 10
    // ua = 'Mozilla/5.0 (compatible; MSIE 10.0; Windows NT 6.2; Trident/6.0)';

    // IE 11
    // ua = 'Mozilla/5.0 (Windows NT 6.3; Trident/7.0; rv:11.0) like Gecko';

    // Edge 12 (Spartan)
    // ua = 'Mozilla/5.0 (Windows NT 10.0; WOW64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/39.0.2171.71 Safari/537.36 Edge/12.0';

    // Edge 13
    // ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/46.0.2486.0 Safari/537.36 Edge/13.10586';

    let msie = ua.indexOf('MSIE ');
    if (msie > 0) {
      // IE 10 or older => return version number
      return parseInt(ua.substring(msie + 5, ua.indexOf('.', msie)), 10);
    }

    let trident = ua.indexOf('Trident/');
    if (trident > 0) {
      // IE 11 => return version number
      const rv = ua.indexOf('rv:');
      return parseInt(ua.substring(rv + 3, ua.indexOf('.', rv)), 10);
    }

    const edge = ua.indexOf('Edge/');
    if (edge > 0) {
      // Edge (IE 12+) => return version number
      return parseInt(ua.substring(edge + 5, ua.indexOf('.', edge)), 10);
    }

    // other browser
    return false;
  }

  public static verifyIntergerList(list) {
    for (const item of list) {
      if (!Number.isInteger(parseInt(item))) {
        return false;
      }
    }
    return true;
  }

  public static isParamExist(data, dataList) {
    let isExist = false;
    dataList.forEach((item) => {
      if (item.displayName === data.displayName) {
        isExist = true;
        return true;
      }
    });
    return isExist;
  }

  public static isIntervalParamExist(data, dataList) {
    const isExist = -1;

    for (let index = 0; index < dataList.length; index++) {
      const item = dataList[index];

      if (data.year != '') {
        if (
          item.siteID == data.siteID &&
          item.parameterID[0] == data.parameterID[0] &&
          item.intervalKeys.sort().join(',') ==
            data.intervalKeys.sort().join(',') &&
          item.quaterMonth == data.quaterMonth &&
          item.year == data.year
        ) {
          return -2;
        } else if (
          item.siteID == data.siteID &&
          item.parameterID[0] == data.parameterID[0] &&
          item.quaterMonth == data.quaterMonth &&
          item.year == data.year &&
          item.intervalKeys.sort().join(',') !=
            data.intervalKeys.sort().join(',')
        ) {
          return index;
        }
      } else {
        if (
          item.siteID == data.siteID &&
          item.parameterID[0] == data.parameterID[0] &&
          item.intervalKeys.sort().join(',') ==
            data.intervalKeys.sort().join(',') &&
          item.startDate == data.startDate &&
          item.endDate == data.endDate
        ) {
          return -2;
        } else if (
          item.siteID == data.siteID &&
          item.parameterID[0] == data.parameterID[0] &&
          item.startDate == data.startDate &&
          item.endDate == data.endDate &&
          item.intervalKeys.sort().join(',') !=
            data.intervalKeys.sort().join(',')
        ) {
          return index;
        }
      }
    }
    return isExist;
  }

  public static isSiteParamListExist(data, dataList) {
    const isExist = -1;

    for (let index = 0; index < dataList.length; index++) {
      const item = dataList[index];

      if (data.year !== '') {
        if (
          item.siteID === data.siteID &&
          item.parameterID.sort().join(',') ===
            data.parameterID.sort().join(',') &&
          item.quaterMonth === data.quaterMonth &&
          item.year === data.year
        ) {
          return -2;
        } else if (
          item.siteID === data.siteID &&
          item.parameterID.sort().join(',') !==
            data.parameterID.sort().join(',') &&
          item.quaterMonth === data.quaterMonth &&
          item.year === data.year
        ) {
          return index;
        }
      } else {
        if (
          item.siteID === data.siteID &&
          item.parameterID.sort().join(',') ===
            data.parameterID.sort().join(',') &&
          item.startDate === data.startDate &&
          item.endDate === data.endDate
        ) {
          return -2;
        } else if (
          item.siteID === data.siteID &&
          item.parameterID.sort().join(',') !==
            data.parameterID.sort().join(',') &&
          item.startDate === data.startDate &&
          item.endDate === data.endDate
        ) {
          return index;
        }
      }
    }
    return isExist;
  }
  public static getFilesizeInMB(filesize) {
    return (filesize / 1048576).toFixed(2);
  }

  public static loadYearList() {
    const yearList = [];
    const currYear = new Date().getFullYear();

    for (let year = 1984; year <= currYear; year++) {
      yearList.push({ id: year, displayName: year });
    }

    return yearList;
  }

  /* public static getPreviousQauter()
  {

     let quarters = [ 1 ].map(i =>
      moment().subtract(i, 'Q').format('Q')
    )
    if(quarters.includes("1"))
      return"1st Quarter" ;
     else if(quarters.includes("2"))
      return"2nd Quarter" ;
      else if(quarters.includes("3"))
      return"3rd Quarter" ;
      else if(quarters.includes("4"))
      return"4th Quarter" ;


  } */

  public static Convert_LatLong(
    lat_dval,
    lat_mval,
    lat_sval,
    lat_direction,
    long_dval,
    long_mval,
    long_sval,
    long_direction
  ) {
    let lat = lat_dval + lat_mval / 60 + lat_sval / 3600;
    let long = long_dval + long_mval / 60 + long_sval / 3600;

    if (lat_direction == 'S') lat *= -1;
    if (long_direction == 'W') long *= -1;

    let g = lat.toFixed(6);
    let h = long.toFixed(6);

    return new Array(lat.toFixed(6), long.toFixed(6));
  }

  public static checkDeptToIsSmallerThenDepthFrom(depthTo, depthFrom) {
    return depthTo < depthFrom;
  }

  public static writeHyperLink(serverPath, folderName, fileName) {
    return serverPath + '/' + folderName + '/' + fileName;
  }
  public static NecronymRegex(data) {
    var regex = /^(?:[0-9]+[a-z]|[a-z]+[0-9])[a-z0-9]*$/i;
    if (regex.test(data)) {
      return '';
    } else {
      return 'This STATE ID should be necronym (i.e. combination of Letter and Numbers)';
    }
  }

  public static SiteURLRegex(data) {
    var regex = /(ftp|http|https):\/\/(\w+:{0,1}\w*@)?(\S+)(:[0-9]+)?(\/|\/([\w#!:.?+=&%@!\-\/]))?/;
    if (regex.test(data)) {
      return '';
    } else {
      return 'This should be site URL to USGS site location e.g. https://www.siteName.domain';
    }
  }

  public static getBlankIfIsZero(object) {
    return object == 0 || object == undefined ? '' : object;
  }

  public static isValid(object) {
    return object === null || object === undefined || object === ''
      ? false
      : true;
  }

  public static getMinusOneIfIsZero(object) {
    return object == 0 || object == undefined ? '-1' : object;
  }

  public static getZeroIfIsNull(object) {
    return object == null || object == undefined ? '0' : object;
  }

  public static getStatusOfUndefined(object) {
    if (typeof object != 'undefined') {
      return true;
    } else {
      return false;
    }
  }
  public static getFalseIfNot(object) {
    if (object === '' || object === null || object === undefined) {
      return false;
    } else {
      return true;
    }
  }

  public static getSysCreateTs() {
    var now = new Date();
    var datetime =
      now.getMonth() + 1 + '/' + now.getDate() + '/' + now.getFullYear();
    datetime +=
      ' ' + now.getHours() + ':' + now.getMinutes() + ':' + now.getSeconds();
    return datetime;
  }

  public static getSysCreateFromUI() {
    var now = new Date();
    var datetime =
      now.getMonth() + 1 + '/' + now.getDate() + '/' + now.getFullYear();
    return datetime;
  }

  public static downloadExportToExcel(fileName: string, url: string) {
    const a: any = document.createElement('a');
    document.body.appendChild(a);
    a.style = 'display: none';
    a.href = url;
    a.download = fileName + '.xls';
    a.click();
    window.URL.revokeObjectURL(url);
  }

  public static downloadExportToPdf(fileName: string, url: string) {
    const a: any = document.createElement('a');
    document.body.appendChild(a);
    a.style = 'display: none';
    a.href = url;
    a.download = fileName + '.pdf';
    a.click();
    window.URL.revokeObjectURL(url);
  }
}
