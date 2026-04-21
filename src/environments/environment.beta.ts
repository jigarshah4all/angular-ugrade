// The file contents for the current environment will overwrite these during build.
// The build system defaults to the dev environment which uses `environment.ts`, but if you do
// `ng build --env=prod` then `environment.prod.ts` will be used instead.
// The list of which env maps to which file can be found in `.angular-cli.json`.

export const environment = {
  production: true,

  apiUrl: 'https://beta-geodes.us-east-1.elasticbeanstalk.com/',

  // redirectURL: "https://kyrasolutions.info:8002/kyraloginsuite/login?redirectUrl=https://103.24.182.251:81/auth&tenantID=kyrageodes",
  // redirectURL: "https://kyrasolutions.info:8002/kyraloginsuite/login?redirectUrl=https://localhost:4200/auth&tenantID=kyrageodes",
  redirectURL:
    'https://betaenv.dep.state.fl.us/DepPortal/account/signin?useJWT=true&apiRequest=true&appName=FgsGeodes&redirect=https://dvgywrh6c8o6y.cloudfront.net/auth&tenantID=FgsGeodes',

  getTenantID: 'FgsGeodes',

  // getTokenURL: 'https://kyrasolutions.info:8002/kyraloginsuite/getUserToken',
  getTokenURL:
    'https://betaenv.dep.state.fl.us/DepPortal/api/authenticate/get-refresh?portal_access_token=',
  //getTokenURL:'https://tempsec-env.us-east-1.elasticbeanstalk.com/get-refresh?portal_access_token=',

  // getLoggedInUserDetailsURL: 'https://kyrasolutions.info:8003/rolemgr/getLoggedInUserDetails',
  getLoggedInUserDetailsURL:
    'https://betaenv.dep.state.fl.us/DepPortal/api/authenticate/user-details',
  //getLoggedInUserDetailsURL: 'https://tempsec-env.us-east-1.elasticbeanstalk.com/user-details',

  getAuthorizationTokenURL:
    'https://betaenv.dep.state.fl.us/DepSec/api/secure/generateAuthorizationToken?application=FgsGeodes',
  //getAuthorizationTokenURL: 'https://tempsec-env.us-east-1.elasticbeanstalk.com/authorization-token',

  getAllRoles: 'https://betaenv.dep.state.fl.us/DepSec/api/secure/getAppRoles',
  //getAllRoles: 'https://tempsec-env.us-east-1.elasticbeanstalk.com/app-roles',

  getMenuItems:
    'https://betaenv.dep.state.fl.us/DepSec/api/secure/getAppMenuItems',
  //getMenuItems: 'https://tempsec-env.us-east-1.elasticbeanstalk.com/app-menus',

  depLogoutLink: 'https://betaenv.dep.state.fl.us/DepPortal/account/signout',
  //depLogoutLink: '/',

  mapDirectUrl: 'https://ca.dep.state.fl.us/mapdirect/?focus=fgsgeologicwell',
};
