import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { AuthServiceService } from '../../../services/auth-service.service';

interface VoteEntity {
  voteId: number;
  voterId: string;
  electionId: number;
  candidateId: number;
  voteTime: string;
}

@Component({
  selector: 'app-view-result',
  standalone: false,
  templateUrl: './view-result.component.html',
  styleUrl: './view-result.component.css'
})
export class ViewResultComponent {
votes: VoteEntity[] = [];
  currentElectionId: number | null = null;

  constructor(private http: HttpClient, private auth: AuthServiceService) {}

  getResults(form: any) {
    if (form.valid) {
      const token = this.auth.getToken();
      const electionId = form.value.electionId;
      this.currentElectionId = electionId;
      this.http.get<VoteEntity[]>(
        `http://localhost:8088/api/evs/vote/results/${electionId}`,
        { headers: { Authorization: 'Bearer ' + token } }
      ).subscribe({
        next: data => this.votes = data,
        error: err => {
          this.votes = [];
          alert(err.error?.message || 'Could not fetch results');
        }
      });
    }
  }
}
