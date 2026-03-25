import { ActivatedRouteSnapshot, CanActivate, CanActivateChild, Router, RouterStateSnapshot, UrlTree } from "@angular/router";
import { Observable } from "rxjs";
import { AuthService } from "../auth.service";
import { Injectable, inject } from "@angular/core";

@Injectable()



export class AuthGuardService implements CanActivate , CanActivateChild{

    constructor (private authService: AuthService, private router: Router) {

    }

    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) : boolean | Promise<boolean> | Observable<boolean>  {
        
       return this.authService.isAuthenticated().then((data: any) => {
            if(data) {
                return true
            } else {
                this.router.navigate(['/'])
                return false 
            }    
       });

      

    }

    canActivateChild(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree | Observable<boolean | UrlTree> | Promise<boolean | UrlTree> {
        return this.canActivate(route, state)
    }

}
