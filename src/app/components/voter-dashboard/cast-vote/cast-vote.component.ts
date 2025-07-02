import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { AuthServiceService } from '../../../services/auth-service.service';

@Component({
  selector: 'app-cast-vote',
  standalone: false,
  templateUrl: './cast-vote.component.html',
  styleUrl: './cast-vote.component.css'
})
export class CastVoteComponent implements OnInit {
  
  elections: any[] = [];
  candidates: any[] = [];

  constructor(private http: HttpClient, private auth: AuthServiceService) {}

ngOnInit(): void {
    // Fetch all elections
    this.http.get<any[]>('http://localhost:8088/api/evs/election/getall').subscribe({
      next: data => this.elections = data,
      error: err => console.error('Could not fetch elections', err)
    });
      this.http.get<any[]>('http://localhost:8088/api/evs/party/getall').subscribe({
      next: data => {
        // Flatten all candidates from all parties
        this.candidates = data.flatMap(party => party.candidates);
      },
      error: err => console.error('Could not fetch candidates', err)
    });
  }

  castVote(form: any) {
    if (form.valid) {
      const token = this.auth.getToken();
      // Build payload to match DTO (voterId as string)
      const payload = {
        voterId: String(form.value.voterId),
        electionId: form.value.electionId,
        candidateId: form.value.candidateId
      };
      this.http.post(
        'http://localhost:8088/api/evs/vote/cast',
        payload,
        { headers: { Authorization: 'Bearer ' + token } }
      ).subscribe({
        next: (response) => alert('Vote Cast Successfully!\nResponse: '),
        error: err => {
          // alert('You are not eligible to vote');
          alert(JSON.stringify(err.error));
        }
      });
    }
  }
}
