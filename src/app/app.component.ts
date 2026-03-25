import { Component, OnDestroy, OnInit } from '@angular/core';
import { AuthService } from './services/auth.service';
import { UserService } from './services/user.service';
import { Subscription } from 'rxjs';
import { DummyService } from './services/dummy.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'angularrouting';
  userAdded = false;
  userAddedSubscription: Subscription = new Subscription;
  constructor(private authService: AuthService, private userService: UserService, private dummyService: DummyService) {


  }

  ngOnInit(): void {
    // this.userAddedSubscription = this.userService.userAddedEvent.subscribe(data => {
    //   this.userAdded = data
    // })
    this.authService.authoLogin()
    this.dummyService.printLog('Hello from App Component')
  }

  onLoginClick() {
    // this.authService.login()

  }

  onLogoutClick (){
    this.authService.logout()

  }

  ngOnDestroy(): void {
    this.userAddedSubscription.unsubscribe()
  }
}
