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
      // First, check voter status
      this.http.get<boolean>(
        `http://localhost:8088/api/evs/voter/getStatus/${form.value.voterId}`,
        { headers: { Authorization: 'Bearer ' + token } }
      ).subscribe({
        next: (isApproved: boolean) => {
          if (isApproved) {
            // If approved, cast the vote
            this.http.post(
              'http://localhost:8088/api/evs/vote/cast',
              form.value,
              { headers: { Authorization: 'Bearer ' + token } }
            ).subscribe({
              next: () => alert('Vote Cast Successfully!'),
              error: err => alert(err.error?.message || 'Unable to cast vote')
            });
          } else {
            alert('Your Voting Request Is still Pending or Rejected! Please Reapply');
          }
        },
        error: err => alert('Could not verify voter status')
      });
    }
  }
}
