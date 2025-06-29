import { Token } from '@angular/compiler';
import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthLoginService } from 'src/app/Services/auth-login.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  constructor(private authloginservice:AuthLoginService,private _router:Router) { }
   public loginform: FormGroup = new FormGroup({
    email:new FormControl(),
    password:new FormControl()
   });
   login() {
    console.log(this.loginform.value);
    this.authloginservice.dologin(this.loginform.value).subscribe((logindata:any)=>{
      sessionStorage.setItem("token",logindata.token);
      alert('Login Seccessful');
      this._router.navigateByUrl('/dashbord');
    },(err:any)=>{
alert('Login Failed Internal Server Error');
    })

   }
}
