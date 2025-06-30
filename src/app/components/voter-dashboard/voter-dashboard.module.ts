import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { VoterDashboardComponent } from './voter-dashboard.component';
import { AddVoterRequestComponent } from './add-voter-request/add-voter-request.component';
import { ViewVoterIdComponent } from './view-voter-id/view-voter-id.component';
import { ViewScheduleComponent } from './view-schedule/view-schedule.component';
import { ViewCandidateComponent } from './view-candidate/view-candidate.component';
import { CastVoteComponent } from './cast-vote/cast-vote.component';
import { ViewResultComponent } from './view-result/view-result.component';
const routes: Routes = [
  {
    path: '',
    component: VoterDashboardComponent,
    children: [
      { path: 'add-voter-request', component: AddVoterRequestComponent },
      { path: 'view-voter-id', component: ViewVoterIdComponent },
      { path: 'view-schedule', component: ViewScheduleComponent },
      { path: 'view-candidate', component: ViewCandidateComponent },
      { path: 'cast-vote', component: CastVoteComponent },
      { path: 'view-result', component: ViewResultComponent },
      { path: '', redirectTo: 'view-voter-id', pathMatch: 'full' }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  declarations: [
  ]
})
export class VoterDashboardRoutingModule {}