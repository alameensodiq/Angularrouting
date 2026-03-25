import { NgModule } from "@angular/core";
import { AuthGuardService } from "./services/guards/auth-guard.service";
import { DeactivateGuardService } from "./services/guards/deactivate.guard.service";
import { UserResolveService } from "./services/resolves/user-resolve.service";
import { UserService } from "./services/user.service";
import { HTTP_INTERCEPTORS } from "@angular/common/http";
import { AuthInterceptorService } from "./services/auth-interceptor.service";
import { LoginInterceptorService } from "./services/logging-interceptor.service";
import { AuthTokenInterceptorService } from "./services/auth-token-interceptor.service";
import { DummyService } from "./services/dummy.service";


@NgModule({
    providers: [
        AuthGuardService, DeactivateGuardService, UserResolveService, UserService, {provide: HTTP_INTERCEPTORS, useClass: AuthInterceptorService, multi: true},
    {provide: HTTP_INTERCEPTORS, useClass: LoginInterceptorService, multi: true},
    {provide: HTTP_INTERCEPTORS, useClass: AuthTokenInterceptorService, multi: true},
    // DummyService
    ]

})
export class CoreModule {

}