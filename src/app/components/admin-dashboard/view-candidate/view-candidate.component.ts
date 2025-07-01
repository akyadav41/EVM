import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { AuthServiceService } from '../../../services/auth-service.service';
interface Party {
  id: number;
  name: string;
  leader: string,
  symbolUrl: string,
  members: []
}
interface Election {
  id: number;
  name: string;
  state: string;
  constituency: string;
  scheduledDate: Date;
  declaredDate: Date;
}
interface Candidate {
  id: number;
  name: string;
  address: string;
  age: number;
  phoneNumber: string;
  aadhaarNumber: string;
  party: Party;
  election: Election;
}
@Component({
  selector: 'app-view-candidate',
  standalone: false,
  templateUrl: './view-candidate.component.html',
  styleUrl: './view-candidate.component.css'
})
export class ViewCandidateComponent implements OnInit {
  candidates: Candidate[] = [];
  error: string | null = null;
  editingCandidate: Candidate | null = null;
  partyFilter: string = '';
  electionFilter: string = '';

  constructor(private http: HttpClient, private auth: AuthServiceService) {}

  ngOnInit(): void {
    this.fetchCandidates();
  }
  fetchCandidates() {
    const token = this.auth.getToken();
    this.http.get<Candidate[]>(
      'http://localhost:8088/api/candidates',
      { headers: { Authorization: 'Bearer ' + token } }
    ).subscribe({
      next: data => this.candidates = data,
      error: err => this.error = err.error?.message || 'Could not fetch candidates'
    });
  }
  editCandidate(candidate: Candidate) {
    this.editingCandidate = { ...candidate };
  }

  updateCandidate(form: any) {
    if (form.valid && this.editingCandidate) {
      const token = this.auth.getToken();
      this.http.put(
        `http://localhost:8088/api/candidates/${this.editingCandidate.id}`,
        this.editingCandidate,
        { headers: { Authorization: 'Bearer ' + token } }
      ).subscribe({
        next: () => {
          alert('Candidate updated successfully');
          this.editingCandidate = null;
          this.fetchCandidates();
          },
        error: err => alert(err.error?.message || 'Could not update candidate')
      });
    }
  }
  deleteCandidate(id: number) {
    const token = this.auth.getToken();
    if (confirm('Are you sure you want to delete this candidate?')) {
      this.http.delete(
        `http://localhost:8088/api/candidates/${id}`,
        { headers: { Authorization: 'Bearer ' + token } }
      ).subscribe({
        next: () => {
          this.candidates = this.candidates.filter(c => c.id !== id);
          alert('Candidate deleted successfully');
        },
        error: err => alert(err.error?.message || 'Could not delete candidate')
      });
    }
  }
  filteredCandidates() {
    return this.candidates.filter(c =>
      (!this.partyFilter || c.party?.name?.toLowerCase().includes(this.partyFilter.toLowerCase())) &&
      (!this.electionFilter || c.election?.name?.toLowerCase().includes(this.electionFilter.toLowerCase()))
    );
  }
}
