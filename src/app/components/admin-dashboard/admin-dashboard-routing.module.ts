import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminDashboardComponent } from './admin-dashboard.component';
import { AddElectionComponent } from './add-election/add-election.component';
import { ViewElectionComponent } from './view-election/view-election.component';
import { AddPartyComponent } from './add-party/add-party.component';
import { ViewPartyComponent } from './view-party/view-party.component';
import { AddCandidateComponent } from './add-candidate/add-candidate.component';
import { ViewCandidateComponent } from './view-candidate/view-candidate.component';
import { ViewVoterRequestComponent } from './view-voter-request/view-voter-request.component';

const routes: Routes = [
  {
    path: '',
    component : AdminDashboardComponent,
    children: [
      { path: 'add-election', component: AddElectionComponent },
      { path: 'view-election', component: ViewElectionComponent },
      { path: 'add-party', component: AddPartyComponent },
      { path: 'view-party', component: ViewPartyComponent },
      { path: 'add-candidate', component: AddCandidateComponent },
      { path: 'view-candidate', component: ViewCandidateComponent },
      {path:'view-voter-request', component: ViewVoterRequestComponent},
      { path: '', redirectTo: 'view-election', pathMatch: 'full' }
    ]
      
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminDashboardRoutingModule { }
