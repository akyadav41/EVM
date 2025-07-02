import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { AuthServiceService } from '../../../services/auth-service.service';

interface Election {
  id: number;
  name: string;
  state: string;
  constituency: string;
  scheduledDate: string;
  declaredDate: string;
  candidates: any[];
}

@Component({
  selector: 'app-view-election',
  standalone: false,
  templateUrl: './view-election.component.html',
  styleUrl: './view-election.component.css'
})
export class ViewElectionComponent implements OnInit {

  elections: Election[] = [];
  error: string | null = null;

  constructor(private http: HttpClient , private auth:AuthServiceService) {}

  ngOnInit(): void {
    const token = this.auth.getToken();
    this.http.get<Election[]>('http://localhost:8088/api/evs/election/getall',
      { headers: { Authorization: 'Bearer ' + token } }
    )
      .subscribe({
        next: data => this.elections = data,
        error: err => this.error = err.error?.message || 'Could not fetch elections'
      });
  }

  deleteElection(id: number) {
    if (confirm('Are you sure you want to delete this election?')) {
      const token = this.auth.getToken();
      this.http.delete(
        `http://localhost:8088/api/evs/election/${id}`,
        { headers: { Authorization: 'Bearer ' + token } }
      ).subscribe({
        next: () => {
          this.elections = this.elections.filter(e => e.id !== id);
          alert('Election deleted successfully.');
        },
        error: err => alert(err.error?.message || 'Could not delete election')
      });
    }
  }
}
