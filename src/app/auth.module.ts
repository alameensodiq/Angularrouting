import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { AuthComponent } from "./auth/auth.component";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";


@NgModule({
    declarations: [
        AuthComponent,
    ],
    imports: [
        CommonModule,
        FormsModule,
        RouterModule.forChild([
            {path: 'auth', component: AuthComponent},
        ])
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
})

export class AuthModule {

}