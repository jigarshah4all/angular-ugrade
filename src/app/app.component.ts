import { Component, OnInit, ViewContainerRef } from '@angular/core';
//import { ToastsManager } from 'ng2-toastr';
@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    standalone: false
})
export class AppComponent implements OnInit {
  public loggedInUser = '';
  constructor(vcr: ViewContainerRef) {
    //this.toastr.setRootViewContainerRef(vcr);
  }
  ngOnInit() {
    if (localStorage.getItem('jwt') && this.loggedInUser == '') {
      this.loggedInUser = localStorage.getItem('userName');
    }
  }

  title = 'app';
}
