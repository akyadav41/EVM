import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RegisterComponent } from './components/register/register.component';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { ElectoralOfficerDashboardComponent } from './components/electoral-officer-dashboard/electoral-officer-dashboard.component';
import { VoterDashboardComponent } from './components/voter-dashboard/voter-dashboard.component';
import { HttpClientModule } from '@angular/common/http';
import { NavigationBarComponent } from './components/navigation-bar/navigation-bar.component';
import { AddVoterRequestComponent } from './components/voter-dashboard/add-voter-request/add-voter-request.component';
import { ViewVoterIdComponent } from './components/voter-dashboard/view-voter-id/view-voter-id.component';
import { ViewScheduleComponent } from './components/voter-dashboard/view-schedule/view-schedule.component';
import { ViewCandidateComponent } from './components/voter-dashboard/view-candidate/view-candidate.component';
import { CastVoteComponent } from './components/voter-dashboard/cast-vote/cast-vote.component';
import { ViewResultComponent } from './components/voter-dashboard/view-result/view-result.component';
import { AddcandidateComponent } from './components/addcandidate/addcandidate.component';
@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    AdminDashboardComponent,
    ElectoralOfficerDashboardComponent,
    VoterDashboardComponent,
    NavigationBarComponent,
    AddVoterRequestComponent,
    ViewVoterIdComponent,
    ViewScheduleComponent,
    ViewCandidateComponent,
    CastVoteComponent,
    ViewResultComponent,
    AddcandidateComponent
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
