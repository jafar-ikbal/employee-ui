import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-reactive-form',
  styleUrl: './reactive-form.css',
  templateUrl: './reactive-form.html',
})
export class ReactiveForm {

  employeeForm:FormGroup = new FormGroup({
    Name: new FormControl('',[Validators.required, Validators.maxLength(20)]),
    Salary: new FormControl(0, [Validators.required, Validators.max(99999)])
  });

  onSubmit(){
    if(this.employeeForm.valid){
      console.log(this.employeeForm.value);
    }
  }

}
