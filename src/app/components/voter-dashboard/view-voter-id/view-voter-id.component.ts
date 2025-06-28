import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { AuthServiceService } from '../../../services/auth-service.service';

interface VoterRequestEntity {
  requestId: number;
  userId: number;
  aadhaarNumber: string;
  state: string;
  district: string;
  constituency: string;
  status: string;
  voterId: string;
  requestDate: string;
}
@Component({
  selector: 'app-view-voter-id',
  standalone: false,
  templateUrl: './view-voter-id.component.html',
  styleUrl: './view-voter-id.component.css'
})
export class ViewVoterIdComponent {
voterRequests: VoterRequestEntity[] =[];
  error: string | null = null;

  constructor(private http: HttpClient, private authService: AuthServiceService) {}

  ngOnInit(): void {
    const userId = this.authService.getUserId ? this.authService.getUserId() : null;
    const token = this.authService.getToken();
    if (userId && token) {
      this.http.get<VoterRequestEntity[]>(
        `http://localhost:8088/api/evs/voter/getvoterid/${userId}`,
        { headers: { Authorization: 'Bearer ' + token } }
      ).subscribe({
        next: res => this.voterRequests = res,
        error: err => this.error = err.error?.message || 'Could not fetch voter details'
      });
    } else {
      this.error = 'User not logged in.';
    }
  }
}
