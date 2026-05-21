import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css'],
    standalone: false
})
export class LoginComponent {
  message = '';
  isError = false;

  loginForm = this.fb.group({
    userId: ['', [Validators.required, Validators.minLength(8), Validators.pattern(/^[a-zA-Z0-9]+$/)]],
    password: ['', [Validators.required, Validators.minLength(10), Validators.pattern(/^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{10,}$/)]]
  });

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {}

  submit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { userId, password } = this.loginForm.value;
    this.authService.login(userId!, password!).subscribe({
      next: response => {
        this.isError = !response.success;
        this.message = response.message;
        if (response.success && response.userId) {
          this.authService.setSession(response.userId);
          this.router.navigate(['/patients']);
        }
      },
      error: err => {
        this.isError = true;
        this.message = err?.error?.message || 'Login failed. Please check your credentials.';
      }
    });
  }
}
