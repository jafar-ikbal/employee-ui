import { Component, inject, signal } from '@angular/core'; // 1. Import signal
import { Employeeservice } from '../../services/employeeservice';
import { JsonPipe } from '@angular/common';

@Component({
  imports: [JsonPipe],
  selector: 'app-employee-list',
  styleUrl: './employee-list.css',
  templateUrl: './employee-list.html',
})
export class EmployeeList {
  employeeList = signal<any[]>([]);
  employeeService = inject(Employeeservice);

  ngOnInit() {
    this.employeeService.getAllEmployees().subscribe({
      next: (data) => {
        console.log('API response:', data);

        // 2. Use .set() instead of =
        // (If your API wraps the array like { data: [...] }, use data.data instead)
        this.employeeList.set(data);

        // 3. Call employeeList() with parentheses to read its value
        console.log('After assignment:', this.employeeList());
        console.log('Employee count:', this.employeeList().length);
      },
      error: (error) => {
        console.error('API Error:', error);
      }
    });
  }
}