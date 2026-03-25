import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-template-form',
  templateUrl: './template-form.component.html',
  styleUrls: ['./template-form.component.css']
})
export class TemplateFormComponent implements OnInit{

  gender = 'male';
  about = '';
  submitted = false;
  user = {
    username: '',
    email: '',
    gender: '',
    about: ''

  }


  @ViewChild('f') signUpForm !: NgForm;
  constructor() {

  }

  ngOnInit(): void {
    
  }

  // onFormSubmit(f: NgForm) {
  //   // console.log('submit the form');
  //   console.log(f);

  // }
  checkData() {
    console.log(this.signUpForm)
  }

  onFormSubmit() {
    console.log(this.signUpForm);
    this.submitted = true;
    this.user.username  = this.signUpForm.value.userData.username;
    this.user.email = this.signUpForm.value.userData.email;
    this.user.gender = this.signUpForm.value.gender;
    this.user.about = this.signUpForm.value.about;
    this.signUpForm.reset()
 

  }

  fillValues() {
    // this.signUpForm.form.setValue({
    //   userData: {
    //     email: 'alameensodiq@yahoo.com',
    //     username: 'Sodiq'
    //   },
    //   gender: 'male',
    //   about: 'About Us'
    // })
    this.signUpForm.form.patchValue({
      userData: {
        email: 'alameensodiq@yahoo.com',
        username: 'Sodiq'
      },
      gender: 'male',
      about: 'About Us'
    })
  }

}
