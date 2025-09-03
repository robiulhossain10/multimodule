import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StudentsComponent } from './students.component';
import { StudentListComponent } from './components/student-list/student-list.component';
import { StudentDetailsComponent } from './components/student-details/student-details.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { StudentsHomeComponent } from './components/students-home/students-home.component';

const routes: Routes = [
  { path: '', component: StudentsHomeComponent },
  { path: 'list', component: StudentListComponent },
  { path: 'details', component: StudentDetailsComponent },
  { path: 'home', component: StudentsHomeComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class StudentsRoutingModule { }
