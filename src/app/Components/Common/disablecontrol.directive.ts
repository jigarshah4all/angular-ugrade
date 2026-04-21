import {
  Directive,
  Input,
  OnInit,
  ElementRef,
  Renderer2,
  TemplateRef,
  ViewContainerRef,
} from '@angular/core';
//import { CacheService } from 'ng2-cache';
import { CommonService } from '@components/Common/common.service';

@Directive({
    selector: '[disableControl]',
    standalone: false
})
export class DisableControlDirective {
  constructor(
    private element: ElementRef,
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
    //private cache: CacheService,
    private service: CommonService
  ) {}

  @Input()
  set disableControl(val) {
    // const userRole = this.cache.get("userRoles");
    // const allRoles = this.cache.get("allRoles");
    // if (userRole && allRoles) {
    //   let userRoleName = userRole[0];
    //   const userSpecificRole = allRoles[userRoleName];
    //   const isRoleExist = this.service.getRoleExist(val);
    //   if (isRoleExist.length>0) {
    this.viewContainer.createEmbeddedView(this.templateRef);
    //   } else {
    //     this.viewContainer.clear();
    //   }
    // }
  }
}
