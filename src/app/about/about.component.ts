import { Component } from '@angular/core';
import { EmployeeComponent } from "../employee/employee.component";

@Component({
  selector: 'app-about',
  imports: [EmployeeComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {

}
