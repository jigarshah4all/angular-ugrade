import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { environment } from '@env/environment';

@Injectable()
export class AuthService {
  constructor(public http: HttpClient) {}

  getUserToken(tempToken) {
    return this.http
      .get(`${environment.getTokenURL}${tempToken}`, { responseType: 'text' })
      .toPromise()
      .then((response) => {
        return response;
      })
      .catch((err) => {
        console.error(err);
      });
  }

  getUserDetail(tempToken) {
    const jwt = localStorage.getItem('jwt');
    if (jwt) {
      let headers = new HttpHeaders();
      headers = headers.set('Authorization', `Bearer ${tempToken}`);
      return this.http
        .get(environment.getLoggedInUserDetailsURL, { headers })
        .toPromise()
        .then((response: any) => {
          return response;
        });
    }
  }

  getUserRoles() {
    const jwt = localStorage.getItem('jwt');
    if (jwt) {
      let headers = new HttpHeaders();
      headers = headers.set('Content-Type', 'application/json');
      headers = headers.set('Authorization', `Bearer ${jwt}`);

      return this.http
        .get(environment.getAllRoles, { headers })
        .toPromise()
        .then((response) => response);
    }
  }
}
