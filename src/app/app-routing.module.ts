import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { StudentsComponent } from './modules/students/students.component';
import { TeacherComponent } from './modules/teacher/teacher.component';

const routes: Routes = [
  { path: '',  component: NavbarComponent},
  { path: 'students', component: StudentsComponent, loadChildren: () => import('./modules/students/students.module').then(m => m.StudentsModule) }, { path: 'teacher', component: TeacherComponent, loadChildren: () => import('./modules/teacher/teacher.module').then(m => m.TeacherModule) }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
