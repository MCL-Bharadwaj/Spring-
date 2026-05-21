import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Patient } from '../../models/patient.model';
import { PatientService } from '../../services/patient.service';

@Component({
    selector: 'app-patient-delete',
    templateUrl: './patient-delete.component.html',
    styleUrls: ['./patient-delete.component.css'],
    standalone: false
})
export class PatientDeleteComponent implements OnInit {
  patient?: Patient;
  message = '';
  isError = false;
  id = 0;

  constructor(private route: ActivatedRoute, private router: Router, private patientService: PatientService) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.patientService.getPatient(this.id).subscribe({
      next: response => {
        this.patient = response.data;
      },
      error: err => {
        this.isError = true;
        this.message = err?.error?.message || 'Failed to load patient details';
      }
    });
  }

  confirmDelete(): void {
    this.patientService.deletePatient(this.id).subscribe({
      next: response => {
        this.isError = !response.success;
        this.message = response.message;
        if (response.success) {
          setTimeout(() => this.router.navigate(['/patients']), 2000);
        }
      },
      error: err => {
        this.isError = true;
        this.message = err?.error?.message || 'Delete failed';
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/patients']);
  }
}
