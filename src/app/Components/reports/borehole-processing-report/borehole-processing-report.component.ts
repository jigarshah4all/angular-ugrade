import { Component, OnInit } from '@angular/core';
import { ReportsService } from '@components/reports/reports.service';
import { PageChangedEvent } from 'ngx-bootstrap/pagination';
import { Constants } from '@constant/app.constants';
import { Util } from '@util/app.util';
@Component({
    selector: 'app-borehole-processing-report',
    templateUrl: './borehole-processing-report.component.html',
    standalone: false
})
export class BoreholeProcessingReportComponent implements OnInit {
  documentlist: any;
  totalItems;
  pageNumber = Constants.initialPageNumber;
  appConstant = new Constants();
  constructor(public service: ReportsService) { }

  ngOnInit() {
    this.getdocumentprocessinglog();
  }
  getdocumentprocessinglog() {
    const data = this.getfilerData();
    this.service.getBoreholeProcessingLogreport(data).then(response => {
      if (response) {
        this.documentlist = response;
        this.totalItems = response.totalItems;
      }
    });
  }
  getfilerData() {
    //if (this.hasApplyFilter) {
    //  this.pageNumber = Constants.initialPageNumber;
    //  this.currentPage = Constants.initialPageNumber;
    //}
    const data = {
      county: -1,
      wellName: '',
      selectLevel1: '',
      selectLevel2: '',
      pageNumber:  this.pageNumber,
      orderByItem: Util.getBlankIfIsNull('designation'),
      orderBy: Util.getBlankIfIsNull('DESC'),
      recordPerPage: this.appConstant.recordsPerPage
    }
    return data;
  }


  pageChanged(event: any) {
    this.pageNumber = event.page;
   // this.hasApplyFilter = false;
    this.getdocumentprocessinglog();
  }
}
