import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ElectoralOfficerDashboardRoutingModule } from './electoral-officer-dashboard-routing.module';
import { FormsModule } from '@angular/forms';
import { ElectoralOfficerDashboardComponent } from './electoral-officer-dashboard.component';
import { VoterRequestsComponent } from './voter-requests/voter-requests.component';


@NgModule({
  declarations: [
    VoterRequestsComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ElectoralOfficerDashboardRoutingModule
  ]
})
export class ElectoralOfficerDashboardModule { }
