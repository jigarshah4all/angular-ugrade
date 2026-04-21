import { Injectable } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from './auth.service';
//import { CacheService } from 'ng2-cache';
import { CacheService } from '@services/cache.service';

@Injectable()
export class RoleGuardService implements CanActivate {
  constructor(
    public auth: AuthService,
    public router: Router,
    private cache: CacheService
  ) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const expectedRole = route.data.expectedRole;
    const userRole = this.cache.get('userRoles');
    const allRoles = this.cache.get('allRoles');
    if (allRoles) {
      let userRoleName = userRole[0];
      const userSpecificRole = allRoles[userRoleName];
      const isRoleExist = userSpecificRole.filter(
        (x) => x.name == expectedRole
      );
      if (isRoleExist.length > 0) {
        return true;
      } else {
        this.router.navigate(['/']);
        return false;
      }
    }
  }
}
