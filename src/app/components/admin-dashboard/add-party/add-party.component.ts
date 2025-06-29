import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { AuthServiceService } from '../../../services/auth-service.service';

@Component({
  selector: 'app-add-party',
  standalone: false,
  templateUrl: './add-party.component.html',
  styleUrl: './add-party.component.css'
})
export class AddPartyComponent {
constructor(private http: HttpClient, private auth: AuthServiceService) {}

  submitParty(form: any) {
    if (form.valid) {
      const token = this.auth.getToken();
      this.http.post(
        'http://localhost:8088/api/evs/party',
        form.value,
        { headers: { Authorization: 'Bearer ' + token } }
      ).subscribe({
        next: () => alert('Party Added Successfully'),
        error: err => alert('Error while creating party')//err.error?.message || JSON.stringify(err.error) || 'Unknown error')
      });
    }
  }
}
