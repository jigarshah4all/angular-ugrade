import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { Util } from '@util/app.util';
import { environment } from 'environments/environment';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders, HttpResponse, HttpParams } from '@angular/common/http';
@Component({
    selector: 'app-header',
    templateUrl: './header.component.html',
    styles: [],
    standalone: false
})
export class HeaderComponent implements OnInit {
  @Output() changeSignal = new EventEmitter();
  public idealTimeoutMins = '';
  public timeoutInterval;
  public redirectURL = environment.redirectURL;
  constructor(
    public Util: Util,
    public http: HttpClient,
    public router: Router /* , public cache: CacheService */
  ) {}

  ngOnInit() {
    if (localStorage.getItem('jwt')) {
      let currTime = new Date().getTime();
      this.idealTimeoutMins = Math.round(
        (parseInt(localStorage.getItem('idealTime')) - currTime) / 60000
      )
        .toString()
        .slice(-3);
      this.timeoutInterval = setInterval(() => {
        let currTime = new Date().getTime();
        this.idealTimeoutMins = Math.round(
          (parseInt(localStorage.getItem('idealTime')) - currTime) / 60000
        )
          .toString()
          .slice(-3);
      }, 1000);
    }
  }

  /* ngDoCheck(){
      let currTime = new Date().getTime();
      this.idealTimeoutMins = ("00" + Math.round((parseInt(localStorage.getItem("idealTime")) - currTime) / 60000).toString()).slice(-3);
  } */

  async logout() {
    localStorage.clear();
    // this.cache.removeAll();
    clearInterval(this.timeoutInterval);
    this.changeSignal.emit();
    window.location.href = environment.depLogoutLink;
    // this.http
    //   .get(environment.depLogoutLink)
    //   .toPromise()
    //   .then((res) => {
    //     this.router.navigate(['/']);
    //   });
  }
}
