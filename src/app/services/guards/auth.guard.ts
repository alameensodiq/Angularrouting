import { Injectable } from "@angular/core";
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from "@angular/router";
import { Observable, map, take, tap } from "rxjs";
import { AuthService } from "../auth.service";

@Injectable({providedIn: 'root'})



export class AuthGuard implements CanActivate {

    constructor (private authService: AuthService, private router: Router) {
        
    }

    canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree | Observable<boolean | UrlTree> | Promise<boolean | UrlTree> {
        return this.authService.userSub.pipe( take(1) ,
        map(user => {
            if(!user) {
                return this.router.createUrlTree(['/auth'])
            }
            return true
            // return user ? true : false
        })
        // ,tap(auth => {

        //     if(!auth){
        //         this.router.navigate(['/auth'])
        //     }
 
        // }
        // )
        )
    }
    canActivateChild(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree | Observable<boolean | UrlTree> | Promise<boolean | UrlTree> {
        return this.canActivate(route, state)
    }
    
    
}