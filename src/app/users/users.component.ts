import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../services/user.service';
import { DummyService } from '../services/dummy.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {

  userData = ['Rama', 'Krishna', 'Leela']

  constructor (private router: Router, private userService: UserService, private DummyService: DummyService){

  }

  ngOnInit(): void {
    this.DummyService.printLog('Hello from Users Component')

    
  }

  onCategoriesClick() {
     //perform some logic
     //navigate to page

    //  this.router.navigateByUrl('/categories')
    this.router.navigate(['/categories'])
  }

  onUserAddedClick() {
    this.userService.addUser()

  }

}
