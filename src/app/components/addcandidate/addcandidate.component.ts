import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-addcandidate',
  standalone: false,
  templateUrl: './addcandidate.component.html',
  styleUrl: './addcandidate.component.css'
})
export class AddcandidateComponent implements OnInit{

  partyNames: string[] = [];
  electionNames: string[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    // Fetch party names
    this.http.get<any[]>('http://localhost:8088/api/evs/party/getall').subscribe({
      next: data => this.partyNames = data.map(p => p.name),
      error: err => console.error('Could not fetch parties', err)
    });

    // Fetch election names
    this.http.get<any[]>('http://localhost:8088/api/evs/election/getall').subscribe({
      next: data => this.electionNames = data.map(e => e.name),
      error: err => console.error('Could not fetch elections', err)
    });
  }
submitCandidate(form: NgForm) {
    if (form.valid) {
      const payload = {
        name: form.value.name,
        address: form.value.address,
        age: form.value.age,
        phoneNumber: form.value.phoneNumber,
        aadhaarNumber: form.value.aadhaarNumber,
        partyName: form.value.partyName,
        electionName: form.value.electionName
      };
      this.http.post(
        'http://localhost:8088/api/candidates/addcandidate',
        payload
      ).subscribe({
        next: () => alert('Candidate Added Successfully'),
        error: err => alert(err.error?.message || 'Not able to add candidate')
      });
    }
  }


}


