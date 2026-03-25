import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject, Subject, catchError, tap, throwError } from "rxjs";
import { User } from "../auth/user.model";
import { Router } from "@angular/router";

export interface AuthResponseData {
    idToken: string;
    email: string;
    refreshToken: string;
    expiresIn: string;
    localId: string;
    registered?: boolean
}
@Injectable({providedIn: 'root'})
export class AuthService {

    isLoggedIn = false;
    userSub = new BehaviorSubject<User | null>(null);   
    clearTimeout: any


    constructor(private http: HttpClient, private router: Router) {

    }


    signUp(email: string, password: string) {
       return this.http.post<AuthResponseData>(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=AIzaSyASi_-Ea6ygtX9MSBhvqYMIS6MUyy3F3s0
        `, {
            email, password, returnSecureToken: true
        }).pipe(catchError( this.getErrorHandler), tap(this.handleUser.bind(this))
        );
        
    }


    login(email: string, password: string)  {
        // this.isLoggedIn = true;
        // console.log(this.isLoggedIn)   
        return this.http.post<AuthResponseData>(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=AIzaSyASi_-Ea6ygtX9MSBhvqYMIS6MUyy3F3s0
        `, 
        {
            email, password, returnSecureToken: true
        }).pipe(catchError(this.getErrorHandler), tap(this.handleUser.bind(this))); 
    }

    private handleUser(response: AuthResponseData) {
        const expireDate = new Date(new Date().getTime() + +response.expiresIn * 1000)
        const user = new User(
            response.email,
            response.localId,
            response.idToken,
            expireDate
        )

        this.userSub.next(user)
        localStorage.setItem('userData', JSON.stringify(user))
        this.authLogout(+response.expiresIn * 1000)

          
    }

    getErrorHandler(errorRes: HttpErrorResponse) {
        let errorMessage = 'An Error Occured'
            if(!errorRes.error || !errorRes.error.error) {
                return throwError(errorMessage)
            }
            switch(errorRes.error.error.errors[0].message){
                case 'API key not valid. Please pass a valid API key' :
                errorMessage = 'Email Already Exists';
                break;
                case 'EMAIL_NOT_FOUND':
                errorMessage = 'Email not Found';
                break;
                case 'INVALID_PASSWORD':
                errorMessage = 'Invalid Password';
                break;


            }

        return throwError(errorMessage)
        
    }

    
    authoLogin() {

        const userDataString = localStorage.getItem('userData');
        if(!userDataString) {
            return ;
        }
        
        let userData: {email: string;_token: string; expirationDate: string; localId: string} = JSON.parse(userDataString)

        if(!userData){
            return ;
        }

        let user = new User(userData.email, userData.localId, userData._token, new Date(userData.expirationDate))

        if(user.token) {
            this.userSub.next(user)
             
        }

        let date = new Date().getTime();
        let expirationDate = new Date(userData.expirationDate).getTime()

        this.authLogout(expirationDate - date)


    }


    authLogout(expirationDate: number) {

        this.clearTimeout = setTimeout(() => {
            this.logout();
       }, expirationDate)

    }


    logout() {
        // this.isLoggedIn = false;
        // console.log(this.isLoggedIn)
        this.userSub.next(null)
        this.router.navigate(['/auth'])
        localStorage.removeItem('userData')
        if(this.clearTimeout){
            clearTimeout(this.clearTimeout)
        }
    }

    isAuthenticated() {  
        // return this.isLoggedIn; 
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                resolve(this.isLoggedIn)
            }, 1000)
        })
    }

}