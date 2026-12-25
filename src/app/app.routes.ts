
import { Routes } from '@angular/router';
import { EmployeeList } from './employee/employee-list/employee-list';

export const routes: Routes = [
 {
    path: 'employee',
    component: EmployeeList
  },

  {
    path: 'signal',
    loadComponent: () =>
      import('./signal/signal-test/signal-test')
        .then(m => m.SignalTest)
  },
  {
    path: 'forms', loadComponent: ()=> 
      import('./forms/reactive-form/reactive-form')
      .then(m=> m.ReactiveForm)
  },

   { path: '', redirectTo: 'employee', pathMatch: 'full' }
];
