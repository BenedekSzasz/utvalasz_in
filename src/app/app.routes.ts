import { Routes } from '@angular/router';

import { HomeComponent } from './home/home.component';
import { EmployeeComponent } from './employee/employee.component';
import { AboutComponent } from './about/about.component';

export const routes: Routes = [
    { path: 'about', component: AboutComponent },
    { path: 'employee', component: EmployeeComponent },
    { path: 'home', component: HomeComponent },
    { path: '', component: HomeComponent }

];
