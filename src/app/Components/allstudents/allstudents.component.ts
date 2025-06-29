import { Component } from '@angular/core';
import { AllstudentsService } from 'src/app/Services/allstudents.service';

@Component({
  selector: 'app-allstudents',
  templateUrl: './allstudents.component.html',
  styleUrls: ['./allstudents.component.css']
})
export class AllstudentsComponent {
getFullAddress(arg0: any) {
throw new Error('Method not implemented.');
}

Students:any;
  constructor(private _allStudents:AllstudentsService) {

  }

  ngOnInit() {
 this.fetchdata()
  }
fetchdata(){
   this._allStudents.getAllStudents().subscribe((studentdata:any)=>{
      console.log(studentdata);
      this.Students = studentdata;
      console.log(this.Students);
    },(error:any)=>{
      console.error('Error fetching students:', error);
    })
}
  // pagenaction
  lamite:number=0;
  page:number=1;
  updatePage(p:number){
    this.page = p;
    this.pagebutton();
  }
  previous(){
    this.page=this.page-1
    if(this.page<1){
      this.page=1;
    }
    this.pagebutton();

  }
  next(){
this.page=this.page+1
    if(this.page>4){
      this.page=4;
    }
    this.pagebutton();

  }
  pagebutton() {
    this._allStudents.pagenaction(this.lamite, this.page).subscribe((studentdata:any)=>{
      console.log(studentdata);
      this.Students = studentdata;
      console.log(this.Students);

    })

  }
  // filtering student
  keystudnt:any;
  searchstudent() {
this._allStudents.filterstudent(this.keystudnt).subscribe((studentdata:any)=>{
      console.log(studentdata);
      this.Students = studentdata;
      console.log(this.Students);
    }
    ,(error:any)=>{
      console.error('Error filtering students:', error);
})
  }

  // sorting student
  coloum:any;
  order:any;
  sortstudent() {
    this._allStudents.sortstudent(this.coloum, this.order).subscribe((studentdata:any)=>{
      console.log(studentdata);
      this.Students = studentdata;
      console.log(this.Students);
    })

  }
  // delete student
  delete(id:number) {
    if (confirm('Are you sure you want to delete this student?')) {
        this._allStudents.deletestudent(id).subscribe((studentdata:any)=>{
      console.log(studentdata);
      this.fetchdata();
        alert('Student deleted successfully');
    },(err:any)=>{
      console.error('Error deleting student:', err);
      alert('Failed to delete student');
    })
    }
  

  }
}
