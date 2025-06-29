import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ElectoralOfficerDashboardComponent } from './electoral-officer-dashboard.component';
import { VoterRequestsComponent } from './voter-requests/voter-requests.component';


const routes: Routes = [
  {
    path: '',
    component: ElectoralOfficerDashboardComponent,
    children: [
      { path: 'voter-requests', component: VoterRequestsComponent },
      {path: 'view-voter-requests', component: VoterRequestsComponent},
      { path: '', redirectTo: 'voter-requests', pathMatch: 'full' }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ElectoralOfficerDashboardRoutingModule { }
