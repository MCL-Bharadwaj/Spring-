import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientService } from '../../services/patient.service';
import { Patient } from '../../models/patient.model';

@Component({
    selector: 'app-patient-form',
    templateUrl: './patient-form.component.html',
    styleUrls: ['./patient-form.component.css'],
    standalone: false
})
export class PatientFormComponent implements OnInit {
  isEdit = false;
  patientId?: number;
  message = '';
  isError = false;
  bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  genders = ['Male', 'Female', 'Other'];

  form = this.fb.group({
    registrationNumber: ['', Validators.required],
    patientName: ['', Validators.required],
    age: [null as number | null, [Validators.required, Validators.min(0)]],
    bloodGroup: ['', Validators.required],
    gender: ['', Validators.required],
    wardNumber: ['', Validators.required],
    doctorName: ['', Validators.required]
  });

  constructor(private fb: FormBuilder, private route: ActivatedRoute, private router: Router, private patientService: PatientService) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.patientId = Number(id);
      this.loadPatient(this.patientId);
    }
  }

  loadPatient(id: number): void {
    this.patientService.getPatient(id).subscribe({
      next: response => {
        if (response.success && response.data) {
          this.form.patchValue(response.data);
          this.form.controls.registrationNumber.disable();
        } else {
          this.isError = true;
          this.message = response.message;
        }
      },
      error: err => {
        this.isError = true;
        this.message = err?.error?.message || 'Failed to load patient';
      }
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.getRawValue() as Patient;

    if (this.isEdit && this.patientId) {
      this.patientService.updatePatient(this.patientId, payload).subscribe({
        next: response => {
          this.isError = !response.success;
          this.message = response.message;
          if (response.success) {
            setTimeout(() => this.router.navigate(['/patients']), 1000);
          }
        },
        error: err => {
          this.isError = true;
          this.message = err?.error?.message || 'Update failed';
        }
      });
    } else {
      this.patientService.createPatient(payload).subscribe({
        next: response => {
          this.isError = !response.success;
          this.message = response.message;
          if (response.success) {
            setTimeout(() => this.router.navigate(['/patients']), 1000);
          }
        },
        error: err => {
          this.isError = true;
          this.message = err?.error?.message || 'Creation failed';
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/patients']);
  }
}
