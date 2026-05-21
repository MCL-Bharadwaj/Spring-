import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Patient } from '../../models/patient.model';
import { AuthService } from '../../services/auth.service';
import { PatientService } from '../../services/patient.service';

@Component({
    selector: 'app-patient-list',
    templateUrl: './patient-list.component.html',
    styleUrls: ['./patient-list.component.css'],
    standalone: false
})
export class PatientListComponent implements OnInit {
  patients: Patient[] = [];
  message = '';
  isError = false;
  page = 0;
  size = 5;
  totalPages = 0;

  constructor(private patientService: PatientService, private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.loadPatients(0);
  }

  loadPatients(page: number): void {
    this.patientService.getPatients(page, this.size).subscribe({
      next: response => {
        this.isError = !response.success;
        this.message = response.message;
        this.patients = response.data.content;
        this.page = response.data.number;
        this.totalPages = response.data.totalPages;
      },
      error: err => {
        this.isError = true;
        this.message = err?.error?.message || 'Failed to load patients';
      }
    });
  }

  pageNumbers(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i);
  }

  addPatient(): void {
    this.router.navigate(['/patients/new']);
  }

  editPatient(id?: number): void {
    if (id) {
      this.router.navigate(['/patients/edit', id]);
    }
  }

  deletePatient(id?: number): void {
    if (id) {
      this.router.navigate(['/patients/delete', id]);
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
