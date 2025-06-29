import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AllstudentsService } from 'src/app/Services/allstudents.service';

@Component({
  selector: 'app-createstudent',
  templateUrl: './createstudent.component.html',
  styleUrls: ['./createstudent.component.css']
})
export class CreatestudentComponent {
id: any='';
  constructor(private _StudentService:AllstudentsService, private _router:Router,private _actrouter:ActivatedRoute) {
    _actrouter.params.subscribe((studentdata:any)=>{
      console.log(studentdata);
      this.id = studentdata.id;
      if(this.id) {
        _StudentService.getstudents(this.id).subscribe((studntid)=>{
          console.log(studntid);
          if(studntid.education) {
            studntid.education.map((data:any)=>{
               this.educationdetails.push(new FormGroup({
      qualification: new FormControl(data.qualification,[Validators.required,Validators.minLength(3),Validators.maxLength(12)]),
      year:new FormControl(data.year,Validators.required),
      percentage:new FormControl(data.percentage,Validators.required,),
    }))
            })
          }
        this.studentform.patchValue((studntid))
        })
      }
    })
    // dynamic forms
    this.studentform.get('soursType')?.valueChanges.subscribe((data:any)=>{
      if(data=='direct') {
        this.studentform.addControl('sourceform',new FormControl('',Validators.required))
        this.studentform.removeControl('referralname')

      }else{
        this.studentform.addControl('referralname',new FormControl('',Validators.required))
        this.studentform.removeControl('direct')
      }
    })
  }

// formGroup for student creation
  public studentform: FormGroup = new FormGroup({
    name:new FormControl('',[Validators.required,Validators.minLength(3),Validators.maxLength(20)]),
    email:new FormControl('',[Validators.required,Validators.minLength(20),Validators.maxLength(35)]),
    batch:new FormControl('',Validators.required),
    mobile:new FormControl('',[Validators.required,Validators.min(1000000000),Validators.max(9999999999)]),
    gender:new FormControl('',Validators.required),
    // Address Nestes forms
    address:new FormGroup({
      city:new FormControl('',[Validators.required,Validators.minLength(3),Validators.maxLength(20)]),
      state:new FormControl('',[Validators.required,Validators.minLength(3),Validators.maxLength(20)]),
      mandal:new FormControl('',[Validators.required,Validators.minLength(3),Validators.maxLength(10)]),
      district:new FormControl('',[Validators.required,Validators.minLength(3),Validators.maxLength(12)]),
      pincode:new FormControl('', [Validators.required,Validators.min(100000),Validators.max(999999)]),

    }),
      company:new FormGroup({
      name:new FormControl('',[Validators.required,Validators.minLength(5),Validators.maxLength(20)]),
      location:new FormControl('',[Validators.required,Validators.minLength(3),Validators.maxLength(15)]),
      package:new FormControl('',Validators.required,),
      offerDate:new FormControl('',Validators.required) 

    }),

    education:new FormArray([]),
    soursType:new FormControl('',Validators.required)
    

  });
  get educationdetails() {
    return this.studentform.get('education') as FormArray;
  }
  addEducation() {
    this.educationdetails.push(new FormGroup({
      qualification: new FormControl('',Validators.required,),
      year:new FormControl('',Validators.required,),
      percentage:new FormControl('',Validators.required,),
    }))

  }
  delete(i: number) {
    this.educationdetails.removeAt(i);

  }
  submit() {
    this.studentform.markAllAsTouched();

    console.log(this.studentform.value);
    if(this.studentform.invalid){
      alert('form invalid');
    }
    
    if (this.studentform.valid) {
      if(this.id) {
      this._StudentService.updatestudent(this.id,this.studentform.value).subscribe((studnetdata:any)=>{
      alert('Student Updated Successfully');
      this._router.navigateByUrl('/dashbord/allstudents');
     })
      }else {
         this._StudentService.sendapi(this.studentform.value).subscribe((studentdata:any)=>{
         alert('Student Created Successfully');
         console.log(studentdata);
         this._router.navigateByUrl('/dashbord/allstudents');
    },(err:any)=>{
      alert("Internal servicer error")
    })
    
    }
 
  }
  }

  back() {
    if(this.studentform.dirty) {
   if(confirm('Are you sour for close')){
 this._router.navigateByUrl('/dashbord/allstudents')
   }
    }
    else{
   this._router.navigateByUrl('/dashbord/allstudents')
    }
  }
}
