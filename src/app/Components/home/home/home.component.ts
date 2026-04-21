import { Component, OnInit, ViewChild } from '@angular/core';
import { HomeService } from '@components/home/home.service';
import { Util } from '@util/app.util';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute } from '@angular/router';

import { HttpClient, HttpHeaders, HttpResponse, HttpParams } from '@angular/common/http';
import{ NgxSpinnerService } from 'ngx-spinner';
import { environment } from '../../../../environments/environment';

// import { InventoryWellsComponent } from '@components/home/inventory-wells/inventory-wells.component';
// import { AdditionalWellsComponent } from '@components/home/additional-wells/additional-wells.component';

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styles: [],
    standalone: false
})
export class HomeComponent implements OnInit {
  public filters = {
    County: '-1',
    Quadrangle: '',
    DrillFrom: '',
    DrillTo: '',
    Formation: '',
    TabName: '',
    serchKey: '',
    pageNo: 1,
    orderByItem: '',
    orderBy: '',
    recordPerPage: '',
  };
  public exportDataI: any;
  public exportDataA: any;
  public exportDataM: any;

  public expoCode = '';
  public mNumber = '';
  public wNumber = '';
  public userId = '';
  public authToken = '';
  public wellID = '';
  public goTo = false;

  public inventorySerchkey = '';
  public additionalSearchKey = '';
  public exposureSearchKey = '';
  public mSeriesSearchKey = '';
  public tabName = 'InventoryWell';
  public recordPerPage = -1;
  //activatedTab: string = 'inventory';

  latitude = 28.5383;
  longitude = -81.3792;
  mapType = 'roadmap';
  mapZoom = 6;
  public activetab: string;
  public activemenu: string;
  public activepage: string;
  //End Region
  constructor(
    public service: HomeService,
    public toastrService: ToastrService,
    public activatedRoute: ActivatedRoute,
    public http: HttpClient,
    public spinnerService: NgxSpinnerService
  ) {}

  ngOnInit() {
    if (
      !localStorage.getItem('activetab') ||
      localStorage.getItem('activetab') != localStorage.getItem('activemenu')
    ) {
      this.activetab = 'inventory';
      this.activemenu = 'inventory';
      this.activepage = '1';
      localStorage.setItem('activetab', this.activetab);
      localStorage.setItem('activemenu', this.activemenu);
      localStorage.setItem('activepage', this.activepage);
      localStorage.setItem('tabName', 'InventoryWell');
    } else {
      this.activetab = localStorage.getItem('activetab');
      if (localStorage.getItem('tabName')) {
        this.tabName = localStorage.getItem('tabName');
      }
    }
    /*this.activatedRoute.params.subscribe((param) => {
      if (param.type) {
        this.activatedTab = param.type;
      } else {
        this.activatedTab = 'inventory';
      }
    });*/
  }

  applyFilter(e) {
    this.filters = e;
  }

  getTabName(tabName) {
    this.tabName = tabName;
    localStorage.setItem('tabName', tabName);
    if (tabName == 'InventoryWell') {
      this.exportDataI.serchKey = this.inventorySerchkey;
      this.setActiveTab('inventory', 'inventory');
    }
    if (tabName == 'AdditionalWell') {
      this.exportDataA.serchKey = this.additionalSearchKey;
      this.setActiveTab('addtional', 'addtional');
    }
    if (tabName == 'MSeriesSample') {
      this.exportDataM.serchKey = this.mSeriesSearchKey;
      this.setActiveTab('mseries', 'mseries');
    }
    if (tabName == 'exposures') {
      // this.exportData.serchKey = this.exposureSearchKey;
      // this.service.hideDrillFromTo = false;
    } else {
      this.service.hideDrillFromTo = true;
    }
  }

  setActiveTab(activetab, activemenu) {
    localStorage.setItem('activetab', activetab);
    localStorage.setItem('activemenu', activemenu);
    localStorage.setItem('activepage', '1');
  }

  getDataofInventorywell(data, flag) {
    this.exportDataI = JSON.parse(JSON.stringify(data));
  }

  // getDataOfExposure(data) {
  //   this.exportData = JSON.parse(JSON.stringify(data));
  // }

  getDataOfMSeries(data, flag) {
    this.exportDataM = JSON.parse(JSON.stringify(data));
  }

  getDataOfAdditionalWell(data, flag) {
    this.exportDataA = JSON.parse(JSON.stringify(data));
  }

  exportType(exportType) {
    this.spinnerService.show();
    if (exportType == 'excel') {
      this.userId = localStorage.getItem('userID');
      this.authToken = localStorage.getItem('jwt');
      this.tabName = localStorage.getItem('tabName');
      if (this.tabName == 'InventoryWell') {
        this.wNumber = Util.getBlankIfIsNull(this.exportDataI.serchKey);
        let data;
        if (this.userId && this.authToken) {
          data = {
            wellID: this.wNumber,
            county:
              Util.getMinusOneIfIsZero(this.exportDataI.County) == ''
                ? '-1'
                : Util.getMinusOneIfIsZero(this.exportDataI.County),
            quad: this.exportDataI.Quadrangle,
            drillFrom: this.exportDataI.DrillFrom,
            drillTo: this.exportDataI.DrillTo,
            goTo: this.exportDataI.goTo,
            pageNumber: this.exportDataI.pageNo,
            orderByItem: this.exportDataI.orderByItem,
            orderBy: this.exportDataI.orderBy,
            recordPerPage: this.recordPerPage,
            publicView: false,
          };
        } else {
          data = {
            wellID: this.wNumber,
            county:
              Util.getMinusOneIfIsZero(this.exportDataI.County) == ''
                ? '-1'
                : Util.getMinusOneIfIsZero(this.exportDataI.County),
            quad: this.exportDataI.Quadrangle,
            drillFrom: this.exportDataI.DrillFrom,
            drillTo: this.exportDataI.DrillTo,
            goTo: this.exportDataI.goTo,
            pageNumber: this.exportDataI.pageNo,
            orderByItem: this.exportDataI.orderByItem,
            orderBy: this.exportDataI.orderBy,
            recordPerPage: this.recordPerPage,
            publicView: true,
          };
        }
        let httpOptions = {
          headers: new HttpHeaders(),
          responseType: 'blob' as 'text',
        };

        this.http
          .post(
            environment.apiUrl +
              'VerifiedBhIndexe/exportExcelOfInventoryWellDetails',
            data,
            httpOptions
          )
          .toPromise()
          .then(
            (response: any) => {
              if (response) {
                this.toastrService.success('Created excel file');
                let blob = new Blob([response]);
                var a = document.createElement('a');
                a.href = URL.createObjectURL(blob);

                //a.download = response.fileName;
                a.download = 'InventoryWells.xlsx';
                document.body.appendChild(a);
                a.click();
                this.spinnerService.hide();
              }
            },
            (error) => {
              this.toastrService.error('Failed to create excel file');
              this.spinnerService.hide();
            }
          );
      }
      if (this.tabName == 'AdditionalWell') {
        this.wellID = Util.getBlankIfIsNull(this.exportDataA.serchKey);

        const data = {
          wNumber: this.wNumber,
          expoCode: this.expoCode,
          mNumber: this.mNumber,
          wellID: this.wellID,
          county:
            Util.getMinusOneIfIsZero(this.exportDataA.County) == ''
              ? '-1'
              : Util.getMinusOneIfIsZero(this.exportDataA.County),
          quad: this.exportDataA.Quadrangle,
          drillFrom: this.exportDataA.DrillFrom,
          drillTo: this.exportDataA.DrillTo,
          formation: this.exportDataA.Formation,
          pageNumber: this.exportDataA.pageNo,
          orderByItem: this.exportDataA.orderByItem,
          orderBy: this.exportDataA.orderBy,
          recordPerPage: this.recordPerPage,
          authToken: this.authToken == null ? '' : this.authToken,
          userId: this.userId == null ? '' : this.userId,
          goTo: this.exportDataA.goTo,
        };

        let httpOptions = {
          headers: new HttpHeaders(),
          responseType: 'blob' as 'text',
        };

        this.http
          .post(
            environment.apiUrl +
              'VerifiedBhQueue/exportExcelSearchByAdditional',
            data,
            httpOptions
          )
          .toPromise()
          .then(
            (response: any) => {
              if (response) {
                this.toastrService.success('Created excel file');
                let blob = new Blob([response]);
                var a = document.createElement('a');
                a.href = URL.createObjectURL(blob);

                //a.download = response.fileName;
                a.download = 'AdditionalWells.xlsx';
                document.body.appendChild(a);
                a.click();
                this.spinnerService.hide();
              }
            },
            (error) => {
              this.toastrService.error('Failed to create excel file');
              this.spinnerService.hide();
            }
          );
      }
      if (this.tabName == 'MSeriesSample') {
        this.mNumber = Util.getBlankIfIsNull(this.exportDataM.serchKey);
        const data = {
          wNumber: this.wNumber,
          expoCode: this.expoCode,
          mNumber: this.mNumber,
          wellID: this.wellID,
          county:
            Util.getMinusOneIfIsZero(this.exportDataM.County) == ''
              ? '-1'
              : Util.getMinusOneIfIsZero(this.exportDataM.County),
          quad: this.exportDataM.Quadrangle,
          drillFrom: this.exportDataM.DrillFrom,
          drillTo: this.exportDataM.DrillTo,
          formation: this.exportDataM.Formation,
          pageNumber: this.exportDataM.pageNo,
          orderByItem: this.exportDataM.orderByItem,
          orderBy: this.exportDataM.orderBy,
          recordPerPage: this.recordPerPage,
          authToken: this.authToken == null ? '' : this.authToken,
          userId: this.userId == null ? '' : this.userId,
          goTo: this.exportDataM.goTo,
        };

        let httpOptions = {
          headers: new HttpHeaders(),
          responseType: 'blob' as 'text',
        };

        this.http
          .post(
            environment.apiUrl + 'VerifiedMsIndexe/exportExcelOfMSeriesDetails',
            data,
            httpOptions
          )
          .toPromise()
          .then(
            (response: any) => {
              if (response) {
                this.toastrService.success('Created excel file');
                let blob = new Blob([response]);
                var a = document.createElement('a');
                a.href = URL.createObjectURL(blob);

                //a.download = response.fileName;
                a.download = 'MSeries.xlsx';
                document.body.appendChild(a);
                a.click();
                this.spinnerService.hide();
              }
            },
            (error) => {
              this.toastrService.error('Failed to create excel file');
              this.spinnerService.hide();
            }
          );
      }
    }
    if (exportType == 'pdf') {
      var exportData;
      if (this.tabName == 'InventoryWell') {
        this.wNumber = Util.getBlankIfIsNull(this.exportDataI.serchKey);
        exportData = this.exportDataI;
      }
      if (this.tabName == 'AdditionalWell') {
        this.wellID = Util.getBlankIfIsNull(this.exportDataA.serchKey);
        exportData = this.exportDataA;
      }
      if (this.tabName == 'MSeriesSample') {
        this.mNumber = Util.getBlankIfIsNull(this.exportDataM.serchKey);
        exportData = this.exportDataM;
      }

      this.userId = localStorage.getItem('userID');
      this.authToken = localStorage.getItem('jwt');

      this.service
        .homeDeatilsExportToPDF(
          this.wNumber,
          this.expoCode,
          this.mNumber,
          this.wellID,
          Util.getMinusOneIfIsZero(exportData.County),
          exportData.Quadrangle,
          exportData.DrillFrom,
          exportData.DrillTo,
          exportData.Formation,
          exportData.pageNo,
          exportData.orderByItem,
          exportData.orderBy,
          this.recordPerPage,
          this.authToken,
          this.userId,
          exportData.goTo,
          this.tabName
        )
        .then((response) => {
          if (response) {
            if (response.content != null) {
              let url = Util.getExportFileURLWithIESupport(
                response,
                'application/octet-stream'
              );
              if (url) {
                Util.downloadExportToPdf(response.fileName, url);
              }
              ////this.spinnerService.hide();
            } else {
              this.toastrService.warning('No Data Found');
              ////this.spinnerService.hide();
            }
          }
        });
    }
  }
}
