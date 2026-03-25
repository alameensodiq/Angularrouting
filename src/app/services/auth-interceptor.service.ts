import {HttpEventType, HttpHandler, HttpInterceptor, HttpRequest} from '@angular/common/http'
import { Injectable } from '@angular/core';
import { tap } from 'rxjs';

export class AuthInterceptorService implements HttpInterceptor {

    intercept (req: HttpRequest<any>, next : HttpHandler) {
        let modifiedRequest = req.clone({
            // url: 'adashads', 
            // headers: req.headers.append('auth', 'abc'),
            // params: req.params.append('hai', 'hello world')
        })
        console.log('Request interceptor');
        return next.handle(modifiedRequest)
        // .pipe(tap(event => {
        //     console.log(event)
        //     if(event.type === HttpEventType.Response) {
        //         console.log(event.body)
        //     }
        // }))


    }

}