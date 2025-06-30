import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { AuthServiceService } from '../../../services/auth-service.service';

@Component({
  selector: 'app-cast-vote',
  standalone: false,
  templateUrl: './cast-vote.component.html',
  styleUrl: './cast-vote.component.css'
})
export class CastVoteComponent {
  constructor(private http: HttpClient, private auth: AuthServiceService) {}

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
        next: () => alert('Vote Cast Successfully!'),
        error: err => alert('You are not eligible to vote')
      });
    }
  }
}
