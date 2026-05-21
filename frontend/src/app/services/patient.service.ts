import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, PageResponse, Patient } from '../models/patient.model';

@Injectable({ providedIn: 'root' })
export class PatientService {
  constructor(private http: HttpClient) {}

  getPatients(page: number, size: number): Observable<ApiResponse<PageResponse<Patient>>> {
    return this.http.get<ApiResponse<PageResponse<Patient>>>(`/api/patients?page=${page}&size=${size}`);
  }

  getPatient(id: number): Observable<ApiResponse<Patient>> {
    return this.http.get<ApiResponse<Patient>>(`/api/patients/${id}`);
  }

  createPatient(patient: Patient): Observable<ApiResponse<Patient>> {
    return this.http.post<ApiResponse<Patient>>('/api/patients', patient);
  }

  updatePatient(id: number, patient: Patient): Observable<ApiResponse<Patient>> {
    return this.http.put<ApiResponse<Patient>>(`/api/patients/${id}`, patient);
  }

  deletePatient(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`/api/patients/${id}`);
  }
}
