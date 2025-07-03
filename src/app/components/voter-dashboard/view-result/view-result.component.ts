import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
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
export class ViewResultComponent implements OnInit {
  votes: CandidateVoteCountDTO[] = [];
  candidateDetails: { [id: number]: { name: string, party: string } } = {};
  currentElectionId: number | null = null;
  error: string | null = null;
  elections: any[] = [];
  selectedElectionId: number | null = null;

  constructor(private http: HttpClient, private auth: AuthServiceService) {}

  ngOnInit(): void {
    this.http.get<any[]>('http://localhost:8088/api/evs/election/getall').subscribe({
      next: data => this.elections = data,
      error: err => console.error('Could not fetch elections', err)
    });
  }

  getResults(form: any) {
    const token = this.auth.getToken();
    if (!token) {
      this.error = 'Authentication token is missing.';
      this.votes = [];
      return;
    }
    if (!this.selectedElectionId) {
      this.error = 'Please select an election.';
      this.votes = [];
      return;
    }
    this.currentElectionId = this.selectedElectionId;
    this.http.get<CandidateVoteCountDTO[]>(
      `http://localhost:8088/api/evs/vote/election/${this.selectedElectionId}/results`,
      { headers: { Authorization: 'Bearer ' + token } }
    ).subscribe({
      next: data => {
        this.votes = data.sort((a, b) => b.voteCount - a.voteCount);
        this.error = null;
        this.candidateDetails = {};
        data.forEach(vote => this.fetchCandidateDetails(vote.candidateId, token));
      },
      error: err => {
        this.votes = [];
        this.error = err.error?.message || 'Could not fetch results';
      }
    });
  }

  fetchCandidateDetails(candidateId: number, token: string) {
    this.http.get<any>(
      `http://localhost:8088/api/candidates/${candidateId}`,
      { headers: { Authorization: 'Bearer ' + token } }
    ).subscribe({
      next: candidate => {
        this.candidateDetails[candidateId] = {
          name: candidate.name,
          party: candidate.party?.name || 'N/A'
        };
      },
      error: () => {
        this.candidateDetails[candidateId] = { name: 'Unknown', party: 'Unknown' };
      }
    });
  }
}