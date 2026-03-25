import { NgModule } from "@angular/core";
import { UserComponent } from "./user/user.component";
import { UsersComponent } from "./users/users.component";
import { EditUserComponent } from "./edit-user/edit-user.component";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { CommonModule } from "@angular/common";
import { UserRoutingModule } from "./user-routing-module";
import { ShortenPipe } from "./Pipes/shorten.pipe";
import { SharedModule } from "./shared.module";
import { DummyService } from "./services/dummy.service";


@NgModule({
    declarations:[
        UserComponent,
        UsersComponent,
        EditUserComponent,
    ],
    imports: [
        // RouterModule,
        UserRoutingModule,
        SharedModule


    ],

    // exports: [
    //     UserComponent,
    //     UsersComponent,
    //     EditUserComponent

    // ]
    providers: [
        DummyService
    ]
})

export class UserModule {

}