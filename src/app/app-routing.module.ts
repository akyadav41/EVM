import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { AddcandidateComponent } from './components/addcandidate/addcandidate.component';
const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'admin-dashboard', loadChildren: () => import('./components/admin-dashboard/admin-dashboard.module').then(m => m.AdminDashboardModule) },
  { path: 'electoral-officer-dashboard', loadChildren: () => import('./components/electoral-officer-dashboard/electoral-officer-dashboard.module').then(m => m.ElectoralOfficerDashboardModule) },
  { path: 'voter-dashboard', loadChildren: () => import('./components/voter-dashboard/voter-dashboard.module').then(m => m.VoterDashboardRoutingModule) },
  {path: 'addcandidate', component: AddcandidateComponent},
  { path: '**', redirectTo: '/login' },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
