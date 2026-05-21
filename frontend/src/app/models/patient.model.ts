export interface Patient {
  id?: number;
  registrationNumber: string;
  patientName: string;
  age: number;
  bloodGroup: string;
  gender: string;
  wardNumber: string;
  doctorName: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface PageResponse<T> {
  content: T[];
  totalPages: number;
  number: number;
}
