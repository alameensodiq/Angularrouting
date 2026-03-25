import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule, Routes } from '@angular/router';
import {HTTP_INTERCEPTORS, HttpClientModule} from '@angular/common/http'

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
// import { UsersComponent } from './users/users.component';
import { CategoriesComponent } from './categories/categories.component';
// import { UserComponent } from './user/user.component';
// import { EditUserComponent } from './edit-user/edit-user.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { AuthGuardService} from './services/guards/auth-guard.service';
import { AuthService } from './services/auth.service';
import { DeactivateGuardService } from './services/guards/deactivate.guard.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UserResolveService } from './services/resolves/user-resolve.service';
import { UserService } from './services/user.service';
import { TemplateFormComponent } from './template-form/template-form.component';
import { ReactiveFormsComponent } from './reactive-forms/reactive-forms.component';
import { FilterPipesComponent } from './filter-pipes/filter-pipes.component';
import { ShortenPipe } from './Pipes/shorten.pipe';
import { FilterPipe } from './Pipes/filter.pipe';
import { PostsComponent } from './posts/posts.component';
import { AuthInterceptorService } from './services/auth-interceptor.service';
import { LoginInterceptorService } from './services/logging-interceptor.service';
import { AuthComponent } from './auth/auth.component';
import { LoadingSpinnerComponent } from './shade/loading-spinner/loading-spinner.component';
import { NavigationComponent } from './navigation/navigation.component';
import { AuthTokenInterceptorService } from './services/auth-token-interceptor.service';
import { AlertModalComponent } from './shared/alert-modal/alert-modal.component';
import { PlaceholderDirective } from './shared/Placeholder.directive';
import { UserModule } from './user.module';
import { PostModule } from './post.module';
import { AuthModule } from './auth.module';
import { FilterModule } from './filter.module';
import { CoreModule } from './core.module';
import { DummyService } from './services/dummy.service';







@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    // UsersComponent,
    CategoriesComponent,
    // UserComponent,
    // EditUserComponent,
    PageNotFoundComponent,
    TemplateFormComponent,
    ReactiveFormsComponent,
    // FilterPipesComponent,
    // ShortenPipe,
    // FilterPipe,
    // PostsComponent,
    // AuthComponent,
    LoadingSpinnerComponent,
    NavigationComponent,
    AlertModalComponent,
    PlaceholderDirective
  ],
  imports: [
    BrowserModule,
    CoreModule,
    UserModule,
    PostModule,
    AuthModule,
    FilterModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule, 
  ],
  // entryComponents: [AlertModalComponent]
  // ,
  // providers: [
  //   DummyService
  // ],
  bootstrap: [AppComponent]
})
export class AppModule { }
