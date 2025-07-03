import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component } from '@angular/core';
import { AuthServiceService } from '../../../services/auth-service.service';

@Component({
  selector: 'app-add-voter-request',
  standalone: false,
  templateUrl: './add-voter-request.component.html',
  styleUrl: './add-voter-request.component.css'
})
export class AddVoterRequestComponent {


  constructor( private http: HttpClient , private authservice: AuthServiceService) {}

  submitRequest(form: any) {
    //form.value.userId = this.authservice.getUserId; // Ensure userId is included in the request
    if (form.valid) {
      const token  = this.authservice.getToken();
      const headers = new HttpHeaders({ Authorization: 'Bearer ' + token });
      this.http.post('http://localhost:8088/api/evs/voter/request-voter-id', form.value, { headers })
        .subscribe({
          next: () => alert('Voter request submitted successfully!'),
          error: err => alert('Submission failed: Already Issued Voter Id ' )//+ (err.message || 'Unknown error'))
        });
    }
  }
}
