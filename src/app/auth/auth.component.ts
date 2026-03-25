import { Component, ComponentFactoryResolver, OnDestroy, ViewChild } from "@angular/core";
import { FormControl, NgForm, NgModel } from "@angular/forms";
import { AuthResponseData, AuthService } from "../services/auth.service";
import { Observable, Subscription } from "rxjs";
import { Router } from "@angular/router";
import { AlertModalComponent } from "../shared/alert-modal/alert-modal.component";
import { PlaceholderDirective } from "../shared/Placeholder.directive";


@Component({
    selector: 'app-auth',
    templateUrl: './auth.component.html'
})


export class AuthComponent implements OnDestroy {

    isLoginMode = true;
    isLoading = false;
    error: string = '';
    closeSub!: Subscription;
    @ViewChild(PlaceholderDirective) alertHost!: PlaceholderDirective;


    constructor (private authService: AuthService, private router: Router,private ComponentFactoryResolver: ComponentFactoryResolver) {



    }

    onSwitchMode() {
        this.isLoginMode = !this.isLoginMode;
    }

    onFormSubmit (authForm: NgForm) {

        if(!authForm.valid) {
            return;
        }
        this.isLoading = true;
        // this.error : string = '';

        let authObs: Observable<AuthResponseData> = new Observable<AuthResponseData>();
         
        if(this.isLoginMode) {
            //Perform lofin call
            authObs = this.authService
            .login(authForm.value.email, authForm.value.password)
        } else {
            authObs = this.authService
            .signUp(authForm.value.email, authForm.value.password)
            

        }

        authObs.subscribe(
            (response: any) => {
                console.log(response) 
                this.isLoading = false
                this.router.navigate(['/'])
            },
            (errorMessage: any) => {
                // console.log(errorRes.error.error.errors[0].message)
                this.error = errorMessage; 
                this.showErrorAlert(errorMessage);
                this.isLoading = false;
                // this.error = 'Email Already Exists';
            }
        ); 

        // console.log(authForm)

    }

    showErrorAlert(message: string) {
        // const alertModal = new AlertModalComponent();
        const componentFactory = this.ComponentFactoryResolver.resolveComponentFactory(AlertModalComponent); 
        this.alertHost.ViewContainerRef.clear()
        const componentRef = this.alertHost.ViewContainerRef.createComponent(componentFactory)
        componentRef.instance.error = message
        this.closeSub = componentRef.instance.onClose.subscribe(() => {
            this.closeSub.unsubscribe();
            this.alertHost.ViewContainerRef.clear()

        })
    }

    ngOnDestroy(): void {
        if(this.closeSub){
            this.closeSub.unsubscribe()
        }
    }

    getPasswordErrors (password: NgModel): string {
        if (password.hasError('required')) {
            return 'Password is required';
        }
        if (password.hasError('minlength')) {
        return 'Password should be at least 6 characters long';
        }
        return '';

    }

}