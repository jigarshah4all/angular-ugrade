import { Component, OnInit } from '@angular/core';
//import { CacheService } from 'ng2-cache';
import { CacheService } from '@services/cache.service';
import { Globals } from '@util/globals';
//import 'rxjs/add/observable/fromEvent';
//import { Observable } from 'rxjs/Rx';
import { Router } from '@angular/router';
import { Constants } from '@constant/app.constants';
//import 'rxjs/add/observable/fromEvent';
import { Observable, fromEvent } from 'rxjs';
@Component({
    selector: 'app-master',
    templateUrl: './master.component.html',
    styles: [],
    standalone: false
})
export class MasterComponent implements OnInit {
  // public global;
  public changeSignal = false;
  public refereshInterval;
  public resetMenu = false;
  Constants = new Constants();
  constructor(
    public global: Globals,
    public cache: CacheService,
    public router: Router
  ) {}

  ngOnInit() {
    this.resetMenu = false;
    // this.global = new Globals(this.cache);
    if (localStorage.getItem('idealTime')) {
      if (parseInt(localStorage.getItem('idealTime')) < new Date().getTime()) {
        this.resetMenu = true;
        localStorage.clear();
      } else {
        localStorage.setItem(
          'idealTime',
          (new Date().getTime() + Constants.oneHourMiliSeconds).toString()
        );
      }
    }

    //const clicks$ = Observable.fromEvent(document, 'click');
    const clicks$ = fromEvent(document, 'click');
    clicks$.subscribe((x) => {
      if (localStorage.getItem('jwt')) {
        localStorage.setItem(
          'idealTime',
          (new Date().getTime() + Constants.oneHourMiliSeconds).toString()
        );
      }
    });

    this.global.setUserPermission();
    this.changeSignal = true;
    if (localStorage.getItem('jwt')) {
      this.refereshInterval = setInterval(() => {
        let currTime = new Date();
        let idealTime = new Date(parseInt(localStorage.getItem('idealTime')));
        if (
          localStorage.getItem('idealTime') &&
          currTime.getTime() > idealTime.getTime()
        ) {
          this.resetRoles();
          this.resetMenu = true;
          alert('session Timeout');
        }
      }, 1000);
    }
    /* if(localStorage.getItem("jwt")){
        let allRoles = this.cache.get('allRoles');
        let userRoles = this.cache.get('userRoles');
        let userPermission : any[] = [];
        userPermission = allRoles[userRoles[0]].map(permission => permission.name);
        this.cache.set("userPermission",userPermission);
    } */
  }

  resetRoles() {
    localStorage.clear();
    clearInterval(this.refereshInterval);
    this.cache.removeAll();
    this.global.setUserPermission();
    this.changeSignal = true;
    this.router.navigate(['/']);
  }

  resetSignal() {
    this.changeSignal = false;
  }
  /* ngDoCheck(){

  } */
}
