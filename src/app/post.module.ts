import { NgModule } from "@angular/core";
import { PostsComponent } from "./posts/posts.component";
import { RouterModule } from "@angular/router";
import { AuthGuard } from "./services/guards/auth.guard";
import { CommonModule } from "@angular/common";
import { ReactiveFormsModule } from "@angular/forms";

@NgModule({
    declarations: [
        PostsComponent,
    ],

    imports: [
        CommonModule,
        ReactiveFormsModule,
        RouterModule.forChild([
            {path: '', component: PostsComponent, canActivate:[AuthGuard]},
        ])

    ]
})

export class PostModule {

}