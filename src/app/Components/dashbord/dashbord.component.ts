import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashbord',
  templateUrl: './dashbord.component.html',
  styleUrls: ['./dashbord.component.css']
})
export class DashbordComponent {
  constructor(private _routerlogout:Router){}

  logout() {
    if(confirm('Are you sure you want to logout?')==true) {
      sessionStorage.removeItem('token');
      alert('Logout Successful');
      this._routerlogout.navigateByUrl('/');
    }else {
      alert('Logout Cancelled');
    }
  }

}
