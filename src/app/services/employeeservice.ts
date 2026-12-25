import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class Employeeservice {

    private baseApiUrl: string = 'https://employee-api-dev-g3b8a7f2gxfbabg0.southindia-01.azurewebsites.net/';
    private http = inject(HttpClient);
    
    getAllEmployees(){
        return this.http.get<any[]>(this.baseApiUrl + 'api/Employee');
    }

}
