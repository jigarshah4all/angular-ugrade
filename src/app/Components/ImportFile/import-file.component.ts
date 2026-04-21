import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { ImportFileService } from '@components/ImportFile/import-file.service';
import { PageChangedEvent } from 'ngx-bootstrap/pagination';
import { Constants } from '@constant/app.constants';
import { Util } from '@util/app.util';
import { HttpClient, HttpHeaders, HttpResponse, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { ToastrService } from 'ngx-toastr';
//import { error } from 'util';
import{ NgxSpinnerService } from 'ngx-spinner';
//import { ResponseContentType } from '@angular/http';
// import {IMyDateModel, MyDatePickerModule} from 'mydatepicker';
import { TemporaryBoreholeInformationService } from '@components/BoreholeAccession/Temporary-Borehole-Information/temporary-borehole-information.service';

declare var $: any;
@Component({
    selector: 'app-ImportFile',
    templateUrl: './import-file.component.html',
    styleUrls: [],
    standalone: false
})
export class ImportFileComponent implements OnInit {
  fileName: any;
  file: any;
  fileExtension: any;
  Type: number = 0;
  filName: string;
  // date: Date;
  data: any;
  verifiedOn: any;
  readerdata: any;
  url: string = '';
  TypeList: any[];
  Excel: File;
  public appConstant = new Constants();
  @ViewChild('fileInput', { static: false }) inputEl: ElementRef;
  formSubmit: boolean = false;
  formMessage: string;
  selectType: string;
  isImport = false;
  isSave = false;
  isVerified = 'no';
  tomorrow = new Date();
  // geoDateOptions: any;
  lithoImport: any = {
    geologist: '',
    date: '',
  };

  geologistSuggestionList = ['foo', 'bar', 'bat', 'baaaaz'];
  filteredValues = [];
  autoSuggestCursorIndex = 0;
  MAX_AUTOSUGGEST_RESULTS = 6;
  lastMouseX = 0;
  lastMouseY = 0;

  constructor(
    public service: ImportFileService,
    public geoService: TemporaryBoreholeInformationService,
    public http: HttpClient,
    public toastrService: ToastrService,
    public spinnerService: NgxSpinnerService
  ) {}

  ngOnInit() {
    this.getImportTypeDropdown();
    // this.geoDateOptions = {
    //   dateFormat: 'mm/dd/yyyy',
    //   height: '30px',
    //   disableSince: {
    //     year: this.tomorrow.getFullYear(),
    //     month: this.tomorrow.getMonth() + 1,
    //     day: this.tomorrow.getDate()+1,
    //   },
    //   disableUntil: {
    //     year: 1799,
    //     month: 12,
    //     day: 31,
    //   },
    // };
    this.geoService.getGeologistsHasPgNbr().then((res: any) => {
      this.geologistSuggestionList = res.contents.map((item) => item.name);
    });
  }

  async closeModal() {
    $('#lithoModal1').modal('hide');
    $('#lithoModal2').modal('hide');
  }

  yesClick() {
    $('#lithoModal1').modal('hide');
    $('#lithoModal2').modal('show');
    this.lithoImport.geologist = '';
    this.isVerified = 'yes';
  }

  noClick() {
    $('#lithoModal1').modal('hide');
    this.isVerified = 'no';
    this.getImportFile();
  }

  importClick() {
    this.isSave = true;
    if (this.lithoImport.geologist && this.lithoImport.date) {
      $('#lithoModal2').modal('hide');
      this.getImportFile();
    } else {
      $('#lithoModal2').modal('show');
    }
  }

  // onDateChanged(event: IMyDateModel) {
  //   this.verifiedOn = '';
  //   if (event.formatted) {
  //     this.verifiedOn = this.DateFormatFromUI(event);
  //   } else {
  //     this.verifiedOn = '';
  //   }
  // }

  // DateFormatFromUI(paramObject) {
  //   if (paramObject != null) {
  //     paramObject = paramObject.date;
  //     return paramObject.month + '/' + paramObject.day + '/' + paramObject.year;
  //   } else {
  //     return null;
  //   }
  // }

  onDateChanged(date: Date) {
    if (date) {
      this.lithoImport.date = date;
      this.verifiedOn = Util.DateFormatForDBWithSlash(date);
    } else {
      this.lithoImport.date = null;
      this.verifiedOn = '';
    }
  }

  getImportTypeDropdown() {
    // this.service.getImportTypeDropdown().then((response) => {
    //   if (response) {
    //     this.TypeList = response;
    //   }
    // });
    this.TypeList = [
      { displayName: 'Well Litho Entry', id: '2' },
      { displayName: 'M Series Litho Entry', id: '3' },
      { displayName: 'M Series Index Data', id: '4' },
      { displayName: 'Box Sample Entry', id: '5' },
    ];
  }

  onImport() {
    this.isImport = true;
    if (this.Excel) {
      if (this.Type == 2 || this.Type == 3) {
        $('#lithoModal1').modal('show');
      } else {
        this.getImportFile();
      }
    }
  }

  getImportFile() {
    if (this.Type != 0) {
      if (this.fileName) {
        if (this.fileExtension == 'xlsx' || this.fileExtension == 'xls') {
          let formData: FormData = new FormData();
          formData.append('file', this.file);
          formData.append('userName', localStorage.getItem('userID'));
          formData.append('stgVerifiedRecord', this.isVerified);
          formData.append('geologist', this.lithoImport.geologist);
          formData.append('verifiedDate', this.verifiedOn);
          this.formSubmit = false;
          if (this.Type == 1) {
            // this.url = this.url =
            //   environment.apiUrl +
            //   "VerifiedBhDescrip/importExcelofBoreholeDescriptionSummaryWithUpdate";
            this.url = this.url =
              environment.apiUrl +
              'VerifiedBhDescrip/importExcelofWellIndexData';
          } else if (this.Type == 2) {
            this.url = this.url =
              environment.apiUrl +
              'VerifiedBhDescrip/importExcelofBoreholeDescriptionSummary';
          } else if (this.Type == 3) {
            this.url = this.url =
              // environment.apiUrl +
              // 'VerifiedMsIndexe/importExcelOfMSeriesSampleSumary';
              this.url =
                environment.apiUrl +
                'StgMsIndexe/importExcelofStgPicksDescription';
          } else if (this.Type == 4) {
            this.url =
              environment.apiUrl +
              'VerifiedMsIndexe/importExcelOfMSeriesSampleSumary';
          } else if (this.Type == 5) {
            this.url =
              environment.apiUrl +
              'bhSampleProcessing/importExcelofBhSamples';
          }

          this.spinnerService.show();

          let httpOptions = {
            headers: new HttpHeaders(),
            responseType: 'blob' as 'text',
          };

          this.http
            .post(this.url, formData, httpOptions)
            .toPromise()
            .then(
              (response: any) => {
                this.spinnerService.hide();
                if (response) {
                  this.toastrService.success(
                    'Data imported. Check LithoResults.xlsx for details.'
                  );
                  let blob = new Blob([response]);
                  var a = document.createElement('a');
                  a.href = URL.createObjectURL(blob);

                  if (this.Type == 2) {
                    a.download = 'LithoResults.xlsx';
                  } else if (this.Type == 3) {
                    a.download = 'Mseriesresults.xlsx';
                  } else if (this.Type == 4) {
                    a.download = 'Mseriesresults.xlsx';
                  } else if (this.Type == 5) {
                    a.download = 'SampleResults.xlsx';
                  }
                  document.body.appendChild(a);
                  a.click();
                  this.clear();
                }
              },
              (error) => {
                this.toastrService.error('Data failed to upload, Please check the validity of the uploaded file.');
                this.spinnerService.hide();
              }
            );
        } else {
          this.formSubmit = true;
          this.formMessage = 'Please Select a Valid File';
          //this.toastrService.show("Please Select Valid File")
        }
      }
    } else {
      this.formSubmit = true;
      this.selectType = 'Please Select Type';
      //this.toastrService.show("Please Select Type")
    }
  }

  downloadInventoryWellData() {
    var a = document.createElement('a');
    ////a.href = URL.createObjectURL(blob);
    a.download = 'file:///D:/ImportExcelofBoreholeDescriptionSummary.xlsx';
    document.body.appendChild(a);
    a.click();
    //document.body.removeChild(a);

    //var downloadUrl = URL.createObjectURL('a');
    window.open(a.download);
  }

  clear() {
    this.fileName = '';
    this.Type = 0;
    this.Excel = null;
  }

  setProcessedBy(item) {
    this.lithoImport.geologist = item;
    this.filteredValues = [];
    this.autoSuggestCursorIndex = 0;
  }

  handleAutosuggestKeypress(e) {
    if (e.keyCode == 40) {
      if (this.autoSuggestCursorIndex < this.MAX_AUTOSUGGEST_RESULTS - 1)
        this.autoSuggestCursorIndex++;
    } else if (e.keyCode == 38) {
      if (this.autoSuggestCursorIndex > 0) this.autoSuggestCursorIndex--;
    } else if (e.keyCode == 13) {
      let item = this.filteredValues[this.autoSuggestCursorIndex];
      if (item) {
        this.setProcessedBy(item);
      }
    }
  }

  handleMouseMove(e) {
    this.lastMouseX = e.clientX;
    this.lastMouseY = e.clientY;
  }

  handleAutosuggestMouseover(e, index) {
    if (e.clientX == this.lastMouseX && e.clientY == this.lastMouseY) {
      return;
    } else {
      this.autoSuggestCursorIndex = index;
    }
  }

  filterValues(search) {
    if (!search) {
      this.filteredValues = [];
      return [];
    }

    this.filteredValues = this.geologistSuggestionList.filter(     
      value => value.toUpperCase().indexOf(search.toUpperCase()) !== -1
    );
    return this.geologistSuggestionList.filter(
      value => value.toUpperCase().indexOf(search.toUpperCase()) !== -1
    );
  }

  fileEvent(fileInput: any) {
    this.file = fileInput.target.files[0];
    this.fileName = this.file.name;
    this.fileExtension = this.fileName.substr(
      this.fileName.lastIndexOf('.') + 1
    );
  }
}
