import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
// import { UsersComponent } from './users/users.component';
// import { UserComponent } from './user/user.component';
// import { EditUserComponent } from './edit-user/edit-user.component';
import { CategoriesComponent } from './categories/categories.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
// import {  AuthGuardService } from './services/guards/auth-guard.service';
// import { DeactivateGuardService } from './services/guards/deactivate.guard.service';
// import { UserResolveService } from './services/resolves/user-resolve.service';
import { TemplateFormComponent } from './template-form/template-form.component';
import { ReactiveFormsComponent } from './reactive-forms/reactive-forms.component';
// import { FilterPipesComponent } from './filter-pipes/filter-pipes.component';
// import { PostsComponent } from './posts/posts.component';
// import { AuthComponent } from './auth/auth.component';
// import { AuthGuard } from './services/guards/auth.guard';


const appRoutes: Routes = [
  {path: '', component: HomeComponent, data: {page: 1, search: 'Leela'}}, //localhost:4200/
  {path: 'users', loadChildren: () => import('./user.module').then(m => m.UserModule)},
  {path: 'posts', loadChildren: () => import('./post.module').then(m => m.PostModule)},
  // {path: 'users', canActivateChild: [AuthGuardService], component: UsersComponent, children:   [{path: ':id/:name', component: UserComponent}, {path: ':id/:name/edit', component: EditUserComponent, canDeactivate: [DeactivateGuardService], resolve: {user: UserResolveService} }]},
  // {path: 'users', canActivate: [AuthGuard], component: UsersComponent, children:   [{path: ':id/:name', component: UserComponent}, {path: ':id/:name/edit', component: EditUserComponent, canDeactivate: [DeactivateGuardService], resolve: {user: UserResolveService} }]},
  // {path: 'users/:id/:name', component: UserComponent},
  {path: 'categories', component: CategoriesComponent},
  {path: 'templateform', component: TemplateFormComponent},
  {path: 'reactiveform', component: ReactiveFormsComponent},
  // {path: 'filterpipes', component: FilterPipesComponent},
  // {path: 'posts', component: PostsComponent, canActivate:[AuthGuard]},
  // {path: 'auth', component: AuthComponent},
  {path: 'not-found', component: PageNotFoundComponent},
  {path: '**', redirectTo:'not-found'}
]

@NgModule({
  // imports: [RouterModule.forRoot(appRoutes, {useHash: true})],
  imports: [RouterModule.forRoot(appRoutes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
