import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { AuthServiceService } from '../../../services/auth-service.service';

@Component({
  selector: 'app-add-candidate',
  standalone: false,
  templateUrl: './add-candidate.component.html',
  styleUrls: ['./add-candidate.component.css']
})
export class AddCandidateComponent {
  constructor(private http: HttpClient, private auth: AuthServiceService) {}

  submitCandidate(form: any) {
    if (form.valid) {
      const token = this.auth.getToken();
      // Ensure party_id and election_id are numbers
      const payload = {
        name: form.value.name,
        address: form.value.address,
        age: form.value.age,
        phoneNumber: form.value.phoneNumber,
        aadhaarNumber: form.value.aadhaarNumber,
        party_id: Number(form.value.party_id),
        election_id: Number(form.value.election_id)
      };
      this.http.post(
        'http://localhost:8088/api/candidates',
        payload,
        { headers: { Authorization: 'Bearer ' + token } }
      ).subscribe({
        next: () => alert('Candidate Added Successfully'),
        error: err => alert('Not able to add ')
      });
    }
  }
}
