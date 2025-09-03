import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TeacherComponent } from './teacher.component';
import { TeacherListComponent } from './components/teacher-list/teacher-list.component';
import { TeacherDetailsComponent } from './components/teacher-details/teacher-details.component';
import { TeacherNavComponent } from './components/teacher-nav/teacher-nav.component';

const routes: Routes = [
  { path: '', component: TeacherNavComponent },
  { path: 'list', component: TeacherListComponent },
  { path: 'details', component: TeacherDetailsComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TeacherRoutingModule { }
