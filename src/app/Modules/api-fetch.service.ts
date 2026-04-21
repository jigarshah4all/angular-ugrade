import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';
// import { ToastsManager } from 'ng2-toastr';
import{ NgxSpinnerService } from 'ngx-spinner';

@Injectable()
export class ApiFetchService {
  constructor(
    private http: HttpClient,
    private spinnerService: NgxSpinnerService /* , private toastr: ToastsManager */
  ) {}

  public fetchData(service, method = 'GET', data = {}, showSpinner = true) {
    if (showSpinner) {
      this.spinnerService.show();
    }
    const body: any = data;
    let headers = new HttpHeaders();

    switch (method) {
      case 'GET':
        const url = Object.keys(data)
          .map(function(k) {
            return encodeURIComponent(k) + '=' + encodeURIComponent(data[k]);
          })
          .join('&');
        return this.http
          .get(environment.apiUrl + service + (url !== '' ? '?' + url : url))
          .toPromise()
          .then((response) => {
            if (showSpinner) {
              this.spinnerService.hide();
            }
            return response;
          })
          .catch((error: any) => {
            if (error.status == 404) {
              if (showSpinner) {
                this.spinnerService.hide();
              }
              return error;
            }
          });
      /* .catch((error: any) => {
                    if (error.status > 0) {
                        this.toastr.error(error.error.message);
                    }
                    else {
                        this.toastr.error("Something went wrong. Please try again in few moments.");
                    }
                    // return (error.message || error) ;
                }); */

      case 'POST':
        headers = headers.set('Content-Type', 'application/json');

        return this.http
          .post(environment.apiUrl + service, body, {
            headers: headers,
          })
          .toPromise()
          .then((response) => {
            if (showSpinner) {
              this.spinnerService.hide();
            }
            return response;
          }); /* .catch((error: any) => {
                        //this.toastr.error(error.message);
                        return error;
                    }); */

      case 'POSTDELETE':
        body.modifyUserName = localStorage.getItem('userID');
        headers = headers.set('Content-Type', 'application/json');

        return this.http
          .post(environment.apiUrl + service, body, {
            headers: headers,
          })
          .toPromise()
          .then((response) => {
            if (showSpinner) {
              this.spinnerService.hide();
            }
            return response;
          }); /* .catch((error: any) => {
                        //this.toastr.error(error.message);
                        return error;
                    }); */

      case 'DELETE':
        return this.http
          .delete(environment.apiUrl + service + data)
          .toPromise()
          .then((response) => {
            if (showSpinner) {
              this.spinnerService.hide();
            }
            return response;
          }); /* .catch(error => {
                        this.toastr.error(error.message);
                    }); */

      default:
        return null;
    }
  }

  public fetchDownload(service, data) {
    let httpOptions = {
      headers: new HttpHeaders(),
      responseType: 'blob' as 'text',
    };

    const url = Object.keys(data)
      .map(function(k) {
        return encodeURIComponent(k) + '=' + encodeURIComponent(data[k]);
      })
      .join('&');

    return this.http
      .get(environment.apiUrl + service + '?' + url, httpOptions)
      .toPromise()
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error;
      });
  }

  public fileUploadData(service, method = 'POST', data: any = {}) {
    // let formData: FormData = new FormData();

    return this.http
      .post(environment.apiUrl + service, data)
      .toPromise()
      .then((response) => {
        return response;
      })
      .catch((error: any) => {
        // this.toastr.error(error.message);
        return error;
      });
  }

  public fetchExcel(service, method = 'GET', data = {}, showSpinner = true) {
    if (showSpinner) {
      this.spinnerService.show();
    }
    const body: any = data;
    let httpOptions = {
      headers: new HttpHeaders(),
      responseType: 'blob' as 'text',
    };
    switch (method) {
      case 'GET':
        const url = Object.keys(data)
          .map(function(k) {
            return encodeURIComponent(k) + '=' + encodeURIComponent(data[k]);
          })
          .join('&');
        return this.http
          .get(
            environment.apiUrl + service + (url !== '' ? '?' + url : url),
            httpOptions
          )
          .toPromise()
          .then((response) => {
            if (showSpinner) {
              this.spinnerService.hide();
            }
            let blob = new Blob([response]);

            return blob;
          }); /* .catch((error: any) => {
                    if (error.status > 0) {
                        this.toastr.error(error.error.message);
                    }
                    else {
                        this.toastr.error("Something went wrong. Please try again in few moments.");
                    }
                    // return (error.message || error) ;
                }); */
      case 'POST':
        return this.http
          .post(environment.apiUrl + service, data, httpOptions)
          .toPromise()
          .then((response: any) => {
            this.spinnerService.hide();
            if (response) {
              let blob = new Blob([response]);
              return blob;
            }
          });
      default:
        return null;
    }
  }
}
