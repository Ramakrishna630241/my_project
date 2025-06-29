import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './Components/login/login.component';
import { DashbordComponent } from './Components/dashbord/dashbord.component';
import { AuthGuard } from './Services/Guards/auth.guard';
import { CreatestudentComponent } from './Components/createstudent/createstudent.component';
import { AllstudentsComponent } from './Components/allstudents/allstudents.component';
import { ViewstudentComponent } from './Components/viewstudent/viewstudent.component';
import { ErrorComponent } from './Components/error/error.component';
import { HomeComponent } from './Components/home/home.component';
const routes: Routes = [
  {path:'',component:LoginComponent},
  {path:'dashbord',component:DashbordComponent,canActivate:[AuthGuard],children:[
    {path:'createstudent',component:CreatestudentComponent},
    {path:'allstudents',component:AllstudentsComponent},
    {path:'viewstudent/:id',component:ViewstudentComponent},
    {path:'editestudent/:id',component:CreatestudentComponent},
    {path:'',component:HomeComponent}


  ]},
  {path:'**',component:ErrorComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
