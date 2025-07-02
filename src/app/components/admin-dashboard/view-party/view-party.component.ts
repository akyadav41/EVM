import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { AuthServiceService } from '../../../services/auth-service.service';

interface Party {
  id: number;
  name: string;
  leader: string;
  symbolUrl: string;
  candidates: any[] | null;
  members: any[] | null;
}
@Component({
  selector: 'app-view-party',
  standalone: false,
  templateUrl: './view-party.component.html',
  styleUrl: './view-party.component.css'
})
export class ViewPartyComponent {
parties: Party[] = [];
  error: string | null = null;

  constructor(private http: HttpClient, private auth: AuthServiceService) {}

  ngOnInit(): void {
    const token = this.auth.getToken();
    this.http.get<Party[]>(
      'http://localhost:8088/api/evs/party/getall',
      { headers: { Authorization: 'Bearer ' + token } }
    ).subscribe({
      next: data => this.parties = data,
      error: err => this.error = err.error?.message || 'Could not fetch parties'
    });
  }

  deleteParty(id: number) {
    if (confirm('Are you sure you want to delete this party?')) {
      const token = this.auth.getToken();
      this.http.delete(
        `http://localhost:8088/api/evs/party/${id}`,
        { headers: { Authorization: 'Bearer ' + token } }
      ).subscribe({
        next: () => {
          this.parties = this.parties.filter(p => p.id !== id);
          alert('Party deleted successfully.');
        },
        error: err => alert(err.error?.message || 'Could not delete party')
      });
    }
  }
}
