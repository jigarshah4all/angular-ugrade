import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Util } from '@util/app.util';
//import { CacheService } from 'ng2-cache';
import { CacheService } from '@services/cache.service';
//import { isObject } from 'util';
import { Globals } from '@util/globals';
import { environment } from '@env/environment';

@Component({
    selector: 'app-menu',
    templateUrl: './menu.component.html',
    styles: [],
    standalone: false
})
export class MenuComponent implements OnInit {
  @Input() public changeSignal = false;
  @Input() public resetMenu;
  @Output() public changesAppliedSignal = new EventEmitter();

  loggedInStatus = localStorage.getItem('userID') != null;

  public menu = {};

  constructor(
    public Util: Util,
    public cache: CacheService,
    public global: Globals
  ) {
    this.global.emitMenuList.subscribe((menuList) => {
      this.menu = menuList;
    });
  }

  ngOnInit() {
    this.menu = this.cache.get('menu');
  }

  private isObject(value: any): boolean {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
  }
  ngOnChanges(newData) {
    if (newData.changeSignal.currentValue) {
      this.menu = this.cache.get('menu');
      setTimeout(() => {
        this.changesAppliedSignal.emit();
      }, 1500);
    }
    if (newData.resetMenu && newData.resetMenu.currentValue) {
      this.loggedInStatus = false;
    }
  }

  setMenu() {
    this.menu = this.cache.get('menu');
  }

  openMapDirect() {
    var win = window.open(environment.mapDirectUrl, '_blank');
    win.focus();
  }

  toArray(object: any) {
    if (this.isObject(object)) {
      return Object.keys(object) || [];
    } else {
      return [];
    }
  }
}
