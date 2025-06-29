import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminDashboardRoutingModule } from './admin-dashboard-routing.module';
import { AddElectionComponent } from './add-election/add-election.component';
import { ViewElectionComponent } from './view-election/view-election.component';
import { AddPartyComponent } from './add-party/add-party.component';
import { ViewPartyComponent } from './view-party/view-party.component';
import { AddCandidateComponent } from './add-candidate/add-candidate.component';
import { ViewCandidateComponent } from './view-candidate/view-candidate.component';
import { ViewVoterRequestComponent } from './view-voter-request/view-voter-request.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    AddElectionComponent,
    ViewElectionComponent,
    AddPartyComponent,
    ViewPartyComponent,
    AddCandidateComponent,
    ViewCandidateComponent,
    ViewVoterRequestComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    AdminDashboardRoutingModule
  ]
})
export class AdminDashboardModule { }
