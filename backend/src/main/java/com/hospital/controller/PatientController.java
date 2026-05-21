package com.hospital.controller;

import com.hospital.dto.ApiResponse;
import com.hospital.entity.Patient;
import com.hospital.service.PatientService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/patients")
public class PatientController {

    private final PatientService patientService;

    public PatientController(PatientService patientService) {
        this.patientService = patientService;
    }

    @GetMapping
    public ResponseEntity<ApiResponse<Page<Patient>>> getAllPatients(@RequestParam(defaultValue = "0") int page,
                                                                      @RequestParam(defaultValue = "5") int size) {
        Page<Patient> patients = patientService.getAllPatients(PageRequest.of(page, size));
        return ResponseEntity.ok(new ApiResponse<>(true, "Patients retrieved successfully", patients));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Patient>> getPatient(@PathVariable Long id) {
        return patientService.getById(id)
                .map(patient -> ResponseEntity.ok(new ApiResponse<>(true, "Patient retrieved successfully", patient)))
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(new ApiResponse<>(false, "Patient not found", null)));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<Patient>> createPatient(@Valid @RequestBody Patient patient) {
        if (patientService.registrationNumberExists(patient.getRegistrationNumber())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new ApiResponse<>(false, "Registration number already exists", null));
        }
        Patient saved = patientService.create(patient);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponse<>(true, "Patient created successfully", saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<Patient>> updatePatient(@PathVariable Long id, @Valid @RequestBody Patient updatedPatient) {
        Patient existing = patientService.getById(id).orElse(null);
        if (existing == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ApiResponse<>(false, "Patient not found", null));
        }

        if (!existing.getRegistrationNumber().equals(updatedPatient.getRegistrationNumber())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new ApiResponse<>(false, "Registration number cannot be changed", null));
        }

        existing.setPatientName(updatedPatient.getPatientName());
        existing.setAge(updatedPatient.getAge());
        existing.setBloodGroup(updatedPatient.getBloodGroup());
        existing.setGender(updatedPatient.getGender());
        existing.setWardNumber(updatedPatient.getWardNumber());
        existing.setDoctorName(updatedPatient.getDoctorName());

        Patient saved = patientService.update(existing);
        return ResponseEntity.ok(new ApiResponse<>(true, "Patient updated successfully", saved));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deletePatient(@PathVariable Long id) {
        Patient patient = patientService.getById(id).orElse(null);
        if (patient == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(new ApiResponse<>(false, "Patient not found", null));
        }

        patientService.delete(patient);
        return ResponseEntity.ok(new ApiResponse<>(true, "Patient deleted successfully", null));
    }
}
