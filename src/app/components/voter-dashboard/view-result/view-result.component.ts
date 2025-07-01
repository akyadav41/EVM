import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { AuthServiceService } from '../../../services/auth-service.service';

interface CandidateVoteCountDTO {
  candidateId: number;
  voteCount: number;
}
@Component({
  selector: 'app-view-result',
  standalone: false,
  templateUrl: './view-result.component.html',
  styleUrl: './view-result.component.css'
})
export class ViewResultComponent {
votes: CandidateVoteCountDTO[] = [];
  currentElectionId: number | null = null;
  error: string | null = null;

  constructor(private http: HttpClient, private auth: AuthServiceService) {}

  getResults(form: any) {
    if (form.valid) {
      const token = this.auth.getToken();
      const electionId = form.value.electionId;
      this.currentElectionId = electionId;
      this.http.get<CandidateVoteCountDTO[]>(
         `http://localhost:8088/api/evs/vote/election/${electionId}/results`,
        { headers: { Authorization: 'Bearer ' + token } }
      ).subscribe({
        next: data => {
          this.votes = data;
          this.error = null;
        },
        error: err => {
          this.votes = [];
          this.error = err.error?.message || 'Could not fetch results';
        }
      });
    }
  }
}