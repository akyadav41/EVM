import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { AuthServiceService } from '../../../services/auth-service.service';

interface VoterRequest {
  requestId: number;
  userId: number;
  aadhaarNumber: string;
  state: string;
  district: string;
  constituency: string;
  status: string; // PENDING, APPROVED, REJECTED
  voterId: string;
  requestDate: string | null;
}
@Component({
  selector: 'app-view-voter-request',
  standalone: false,
  templateUrl: './view-voter-request.component.html',
  styleUrl: './view-voter-request.component.css'
})
export class ViewVoterRequestComponent implements OnInit{
  requests: VoterRequest[] = [];
  error: string | null = null;

  constructor(private http: HttpClient, private auth: AuthServiceService) {}

ngOnInit(): void {
    this.fetchRequests();
  }
  fetchRequests() {
    const token = this.auth.getToken();
    this.http.get<VoterRequest[]>(
      'http://localhost:8088/api/evs/voter/requests',
      { headers: { Authorization: 'Bearer ' + token } }
    ).subscribe({
      next: data => this.requests = data,
      error: err => this.error = err.error?.message || 'Could not fetch requests'
    });
  }
  changeStatus(userId: number, status: 'APPROVED' | 'REJECTED' | 'PENDING') {
    const token = this.auth.getToken();
    this.http.put(
      `http://localhost:8088/api/evs/voter/changeVoterStatus/${userId}/${status}`,
      {},
      { headers: { Authorization: 'Bearer ' + token } }
    ).subscribe({
      next: () => {
        alert(`Request ${status.toLowerCase()}!`);
        this.fetchRequests();
      },
      error: err => alert(err.error?.message || 'Could not update status')
    });
  }
}
