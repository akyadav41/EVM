import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { ElectoralOfficerDashboardComponent } from './components/electoral-officer-dashboard/electoral-officer-dashboard.component';
import { VoterDashboardComponent } from './components/voter-dashboard/voter-dashboard.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'admin-dashboard', component: AdminDashboardComponent },
  { path: 'electoral-officer-dashboard', component: ElectoralOfficerDashboardComponent },
  { path: 'voter-dashboard', loadChildren: () => import('./components/voter-dashboard/voter-dashboard.module').then(m => m.VoterDashboardRoutingModule) },
  { path: '**', redirectTo: '/login' },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
