// The file contents for the current environment will overwrite these during build.
// The build system defaults to the dev environment which uses `environment.ts`, but if you do
// `ng build --env=prod` then `environment.prod.ts` will be used instead.
// The list of which env maps to which file can be found in `.angular-cli.json`.

export const environment = {
  production: true,

  apiUrl: 'http://geodes-alpha.us-east-1.elasticbeanstalk.com/',

  redirectURL:
    'https://alphaenv.dep.state.fl.us/DepPortal/account/signin?useJWT=true&apiRequest=true&appName=FgsGeodes&redirect=http://dhvyiieay7j1i.cloudfront.net/auth&tenantID=FgsGeodes',

  getTenantID: 'FgsGeodes',

  getTokenURL:
    'https://alphaenv.dep.state.fl.us/DepPortal/api/authenticate/get-refresh?portal_access_token=',

  getLoggedInUserDetailsURL:
    'https://alphaenv.dep.state.fl.us/DepPortal/api/authenticate/user-details',

  getAuthorizationTokenURL:
    'https://alphaenv.dep.state.fl.us/DepSec/api/secure/generateAuthorizationToken?application=FgsGeodes',

  getAllRoles: 'https://alphaenv.dep.state.fl.us/DepSec/api/secure/getAppRoles',

  getMenuItems:
    'https://alphaenv.dep.state.fl.us/DepSec/api/secure/getAppMenuItems',

  depLogoutLink: 'https://alphaenv.dep.state.fl.us/DepPortal/account/signout',

  mapDirectUrl: 'https://ca.dep.state.fl.us/mapdirect/?focus=fgsgeologicwell',
};
