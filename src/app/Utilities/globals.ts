import { Injectable, EventEmitter, Output } from '@angular/core';
//import { CacheService } from 'ng2-cache';
import { CacheService } from '@services/cache.service';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { environment } from '@env/environment';
//import { Observable } from 'rxjs/Rx';
//import 'rxjs/add/observable/fromEvent';
import { Observable, fromEvent } from 'rxjs';
@Injectable()
export class Globals {
  public userPermission = [];
  public authToken = '';
  @Output() public emitMenuList: EventEmitter<any> = new EventEmitter();

  constructor(public cache: CacheService, public http: HttpClient) {}

  public async fetchMenuItems(): Promise<any[]> {
    console.log("loading menu items fetchMenuItems...." + this.authToken);
    let headers = new HttpHeaders();
    headers = headers.set('Authorization', `Bearer ${this.authToken}`);
    return this.http
      .get(environment.getMenuItems, { headers })
      .toPromise()
      .then((response) => response as any[]);
  }

  getUserAuthorizationToken(refreshToken) {
    let headers = new HttpHeaders();
    headers = headers.set('Authorization', `Bearer ${refreshToken}`);
    return this.http
      .get(environment.getAuthorizationTokenURL, {
        headers,
        responseType: 'text',
      })
      .toPromise()
      .then((response) => response);
  }

  public async setUserPermission() {
    const menuList = {};
    this.authToken = localStorage.getItem('jwt');
    if (this.authToken) {
      console.log("loading menu items setUserPermission ....");
      const menuItems = await this.fetchMenuItems();
      const sortedMenuItems = menuItems.sort(
        (a, b) => a.displayOrder - b.displayOrder
      );

      sortedMenuItems.forEach(({ block, menuGroup, menuItem, menuUrl }) => {
        if (menuList[block]) {
          if (menuList[block][menuGroup]) {
            menuList[block][menuGroup][menuItem] = { path: menuUrl };
          } else {
            menuList[block][menuGroup] = {};
            menuList[block][menuGroup][menuItem] = { path: menuUrl };
          }
        } else {
          menuList[block] = {};
          menuList[block][menuGroup] = {};
          menuList[block][menuGroup][menuItem] = { path: menuUrl };
        }
      });
      this.cache.set('menu', menuList);
      this.emitMenuList.emit(menuList);
    }
  }

  public chkPermission(control) {
    if (this.userPermission.indexOf(control) != -1) return true;
    else return false;
  }
}
