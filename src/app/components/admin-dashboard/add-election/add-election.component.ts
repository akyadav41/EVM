import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { AuthServiceService } from '../../../services/auth-service.service';

@Component({
  selector: 'app-add-election',
  standalone: false,
  templateUrl: './add-election.component.html',
  styleUrl: './add-election.component.css'
})
export class AddElectionComponent {

  minDate: string = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  dateError:boolean= false;
  constructor(private http: HttpClient , private auth:AuthServiceService) {}

  submitElection(form: any) {
    this.dateError = false;
    if (form.valid) {
      const token = this.auth.getToken();
      const today = new Date();
      const scheduledDate = new Date(form.value.scheduledDate);
      if (scheduledDate <= today) {
        this.dateError = true;
        return;
      }
      this.http.post('http://localhost:8088/api/evs/election', form.value,
        { headers: { Authorization: 'Bearer ' + token } }
      )
        .subscribe({
          next: () => alert('Election Generated Successfully'),
          error: err => alert('Unable to Generate Election')//err.error?.message || JSON.stringify(err.error) || 'Unknown error')
        });
    }
  }
}
