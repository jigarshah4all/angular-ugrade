import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { AuthService } from '@components/auth/auth.service';
//import { CacheService } from 'ng2-cache';
import { CacheService } from '@services/cache.service';
// //'@services/cache.service';
import { environment } from '@env/environment';
import { Globals } from '@util/globals';

@Component({
    selector: 'app-auth',
    template: '<div class="text-center"><span class="text-center fa fa-spinner fa-5x fa-pulse p-5"></span></div>' /* "<div class='w-100 d-flex justify-content-center' style='height: 100vh;'><img style='width:40%' src='../../assets/img/spinner.gif'/></div>" */,
    standalone: false
})
export class Auth implements OnInit {
  constructor(
    public global: Globals,
    public activatedRoute: ActivatedRoute,
    public service: AuthService,
    public cache: CacheService,
    public router: Router
  ) {}

  ngOnInit() {
    this.activatedRoute.queryParams.subscribe((params: Params) => {
      this.service.getUserToken(params.portal_access_token).then((response) => {
        if (response) {
          this.global
            .getUserAuthorizationToken(response)
            .then((response) => {
              localStorage.setItem('authToken', response);
              localStorage.setItem('jwt', response);
            })
            .then(() => {
                this.service.getUserDetail(response).then((response) => {
                  if (response) {
                    localStorage.setItem('userEmail', response.email);
                    localStorage.setItem('userFirstName', response.firstName);
                    localStorage.setItem('userLastName', response.lastName);
                    localStorage.setItem(
                      'userName',
                      response.firstName + ' ' + response.lastName
                    );
                    localStorage.setItem('userID', response.userID);
                    localStorage.setItem(
                      'idealTime',
                      (new Date().getTime() + 3600000).toString()
                    );
                  }
                });
            })
            .then(() => this.service.getUserRoles())
            .then((response) => {
              if (response) {
                var appRoles = [];
                Object.keys(response).forEach(function(key) {
                  if (key === 'AGM Oversight') return; // Not a APP role.
                  appRoles.push({ key: key, val: response[key] });
                });
                if (appRoles && appRoles.length > 0) {
                  var sortedRoles = appRoles.sort(function(a, b) {
                    return parseInt(a.val) - parseInt(b.val);
                  });
                  localStorage.setItem('role', sortedRoles.slice(-1)[0]['key']);
                }
                localStorage.setItem(
                  'hasPGRole',
                  'Professional Geologist' in response ? 'TRUE' : 'FALSE'
                );
                this.cache.set('allRoles', response);
                this.router.navigate(['/']);
              }
            });
        } else {
          localStorage.clear();
          this.cache.removeAll();
          window.location.href = environment.redirectURL;
        }
      });
    });
  }
}
