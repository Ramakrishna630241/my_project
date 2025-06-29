import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AllstudentsService } from 'src/app/Services/allstudents.service';

@Component({
  selector: 'app-viewstudent',
  templateUrl: './viewstudent.component.html',
  styleUrls: ['./viewstudent.component.css']
})
export class ViewstudentComponent {

  id: any;
studentdetails: any;

constructor(private _actrouter:ActivatedRoute, private _viewStudents:AllstudentsService) {
  _actrouter.params.subscribe((studentdata:any)=>{
    console.log(studentdata);
    this.id = studentdata.id;
  },(err:any)=>{
    alert("Error in fetching student data")
  })

_viewStudents.getstudents(this.id).subscribe((studentdata:any)=>{
console.log(studentdata); 
this.studentdetails = studentdata;
},(err:any)=>{
  alert("Error in fetching student data")
})

}

}



