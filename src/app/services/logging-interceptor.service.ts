import { HttpEvent, HttpEventType, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { Observable, tap } from "rxjs";

export class LoginInterceptorService implements HttpInterceptor {
    intercept(req: HttpRequest<any>, next: HttpHandler) {
        console.log(req.headers)

        return next.handle(req).pipe(tap(event => {
            console.log(event)
            console.log('logging Response from Interceptor')
            if(event.type === HttpEventType.Response) {
                console.log(event.body)
            }
        }))
        
    }
}