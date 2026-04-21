// The file contents for the current environment will overwrite these during build.
// The build system defaults to the dev environment which uses `environment.ts`, but if you do
// `ng build --env=prod` then `environment.prod.ts` will be used instead.
// The list of which env maps to which file can be found in `.angular-cli.json`.

export const environment = {
  production: true,

    apiUrl: 'https://geodesprodec2.kyrasolutions.com/rocstarserv-20250221165111/',
 // apiUrl: 'https://geodessrv.kyrasolutions.com/',

  redirectURL:
    'https://prodenv.dep.state.fl.us/DepPortal/account/signin?useJWT=true&apiRequest=true&appName=FgsGeodes&redirect=https://geodes.kyrasolutions.com/auth&tenantID=FgsGeodes',

  getTenantID: 'FgsGeodes',

  getTokenURL:
    'https://prodenv.dep.state.fl.us/DepPortal/api/authenticate/get-refresh?portal_access_token=',

  getLoggedInUserDetailsURL:
    'https://prodenv.dep.state.fl.us/DepPortal/api/authenticate/user-details',

  getAuthorizationTokenURL:
    'https://prodenv.dep.state.fl.us/DepSec/api/secure/generateAuthorizationToken?application=FgsGeodes',

  getAllRoles: 'https://prodenv.dep.state.fl.us/DepSec/api/secure/getAppRoles',

  getMenuItems:
    'https://prodenv.dep.state.fl.us/DepSec/api/secure/getAppMenuItems',

  depLogoutLink: 'https://prodenv.dep.state.fl.us/DepPortal/account/signout',
  //depLogoutLink: '/',

  mapDirectUrl: 'https://ca.dep.state.fl.us/mapdirect/?focus=fgsgeologicwell',
};
