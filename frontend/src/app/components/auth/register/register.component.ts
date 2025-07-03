import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="auth-container">
      <div class="auth-background"></div>
      <div class="container">
        <div class="row justify-content-center align-items-center min-vh-100">
          <div class="col-md-6 col-lg-5 col-xl-4">
            <div class="auth-card">
              <div class="auth-header">
                <div class="auth-icon">
                  <i class="fas fa-user-plus"></i>
                </div>
                <h2 class="auth-title">Join CVMatcher</h2>
                <p class="auth-subtitle">Create your account and start building your career</p>
              </div>

              <form [formGroup]="registerForm" (ngSubmit)="onSubmit()" class="auth-form">
                <div class="form-group">
                  <label class="form-label">Full Name</label>
                  <div class="input-container">
                    <i class="fas fa-user input-icon"></i>
                    <input 
                      type="text" 
                      class="form-control" 
                      formControlName="name"
                      [class.is-invalid]="isFieldInvalid('name')"
                      placeholder="Enter your full name">
                  </div>
                  <div class="invalid-feedback" *ngIf="isFieldInvalid('name')">
                    Full name is required
                  </div>
                </div>

                <div class="form-group">
                  <label class="form-label">Email Address</label>
                  <div class="input-container">
                    <i class="fas fa-envelope input-icon"></i>
                    <input 
                      type="email" 
                      class="form-control" 
                      formControlName="email"
                      [class.is-invalid]="isFieldInvalid('email')"
                      placeholder="Enter your email">
                  </div>
                  <div class="invalid-feedback" *ngIf="isFieldInvalid('email')">
                    Please enter a valid email address
                  </div>
                </div>

                <div class="form-group">
                  <label class="form-label">Password</label>
                  <div class="input-container">
                    <i class="fas fa-lock input-icon"></i>
                    <input 
                      type="password" 
                      class="form-control" 
                      formControlName="password"
                      [class.is-invalid]="isFieldInvalid('password')"
                      placeholder="Create a password">
                  </div>
                  <div class="invalid-feedback" *ngIf="isFieldInvalid('password')">
                    Password must be at least 6 characters
                  </div>
                </div>

                <div class="form-group">
                  <label class="form-label">Confirm Password</label>
                  <div class="input-container">
                    <i class="fas fa-shield-alt input-icon"></i>
                    <input 
                      type="password" 
                      class="form-control" 
                      formControlName="confirmPassword"
                      [class.is-invalid]="isFieldInvalid('confirmPassword')"
                      placeholder="Confirm your password">
                  </div>
                  <div class="invalid-feedback" *ngIf="isFieldInvalid('confirmPassword')">
                    Passwords do not match
                  </div>
                </div>

                <button 
                  type="submit" 
                  class="btn btn-primary btn-auth"
                  [disabled]="registerForm.invalid || isLoading">
                  <span *ngIf="isLoading" class="loading-spinner"></span>
                  <i *ngIf="!isLoading" class="fas fa-user-plus me-2"></i>
                  {{ isLoading ? 'Creating Account...' : 'Create Account' }}
                </button>

                <div class="auth-divider">
                  <span>or</span>
                </div>

                <div class="auth-footer">
                  <p>
                    Already have an account? 
                    <a routerLink="/login" class="auth-link">Sign in here</a>
                  </p>
                </div>
              </form>

              <div *ngIf="errorMessage" class="alert alert-danger">
                <i class="fas fa-exclamation-triangle me-2"></i>
                {{ errorMessage }}
              </div>

              <div *ngIf="successMessage" class="alert alert-success">
                <i class="fas fa-check-circle me-2"></i>
                {{ successMessage }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-container {
      min-height: 100vh;
      position: relative;
      overflow: hidden;
    }

    .auth-background {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(135deg, #f0fdf9 0%, #dcfce7 25%, #bbf7d0 50%, #a7f3d0 75%, #dcfce7 100%);
      z-index: -2;
    }

    .auth-background::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: 
        url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2312d388' fill-opacity='0.05'%3E%3Cpath d='m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E") repeat;
      z-index: -1;
    }

    .auth-card {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(187, 247, 208, 0.3);
      border-radius: var(--radius-2xl);
      padding: 3rem 2.5rem;
      box-shadow: 0 20px 40px rgba(18, 211, 136, 0.1);
      position: relative;
      overflow: hidden;
    }

    .auth-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, var(--success-500), var(--primary-500));
      border-radius: var(--radius-2xl) var(--radius-2xl) 0 0;
    }

    .auth-header {
      text-align: center;
      margin-bottom: 2.5rem;
    }

    .auth-icon {
      width: 80px;
      height: 80px;
      background: linear-gradient(135deg, var(--success-500), var(--success-600));
      border-radius: var(--radius-full);
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 1.5rem;
      color: white;
      font-size: 2rem;
      box-shadow: 0 8px 25px rgba(0,0,0,0.1);
    }

    .auth-title {
      font-size: 2rem;
      font-weight: 800;
      color: var(--text-primary);
      margin-bottom: 0.5rem;
    }

    .auth-subtitle {
      color: var(--text-secondary);
      font-size: 1.1rem;
      margin-bottom: 0;
    }

    .auth-form {
      margin-bottom: 2rem;
    }

    .form-group {
      margin-bottom: 1.5rem;
    }

    .form-label {
      font-weight: 600;
      color: var(--text-primary);
      margin-bottom: 0.5rem;
      display: block;
    }

    .input-container {
      position: relative;
    }

    .input-icon {
      position: absolute;
      left: 1rem;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-tertiary);
      z-index: 1;
    }

    .form-control {
      padding-left: 3rem;
      height: 3.5rem;
      border: 2px solid var(--border-light);
      border-radius: var(--radius-lg);
      font-size: 1rem;
      transition: all 0.3s ease;
      background: var(--surface-primary);
    }

    .form-control:focus {
      border-color: var(--primary-500);
      box-shadow: 0 0 0 0.2rem rgba(var(--primary-500-rgb), 0.25);
      background: white;
    }

    .form-control::placeholder {
      color: var(--text-tertiary);
    }

    .btn-auth {
      width: 100%;
      height: 3.5rem;
      font-size: 1.1rem;
      font-weight: 600;
      border-radius: var(--radius-lg);
      margin-bottom: 1.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      transition: all 0.3s ease;
    }

    .btn-auth:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(0,0,0,0.2);
    }

    .loading-spinner {
      width: 20px;
      height: 20px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-left: 2px solid white;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .auth-divider {
      text-align: center;
      margin: 2rem 0;
      position: relative;
    }

    .auth-divider::before {
      content: '';
      position: absolute;
      top: 50%;
      left: 0;
      right: 0;
      height: 1px;
      background: var(--border-light);
    }

    .auth-divider span {
      background: rgba(255, 255, 255, 0.95);
      padding: 0 1rem;
      color: var(--text-tertiary);
      font-size: 0.9rem;
    }

    .auth-footer {
      text-align: center;
    }

    .auth-footer p {
      color: var(--text-secondary);
      margin-bottom: 0;
    }

    .auth-link {
      color: var(--primary-600);
      text-decoration: none;
      font-weight: 600;
      transition: color 0.3s ease;
    }

    .auth-link:hover {
      color: var(--primary-700);
    }

    .alert {
      border-radius: var(--radius-lg);
      border: none;
      padding: 1rem 1.5rem;
      margin-top: 1rem;
    }

    .alert-danger {
      background: rgba(var(--danger-500-rgb), 0.1);
      color: var(--danger-700);
    }

    .alert-success {
      background: rgba(var(--success-500-rgb), 0.1);
      color: var(--success-700);
    }

    @media (max-width: 768px) {
      .auth-card {
        padding: 2rem 1.5rem;
        margin: 1rem;
      }
      
      .auth-title {
        font-size: 1.75rem;
      }
    }
  `]
})
export class RegisterComponent {
  registerForm: FormGroup;
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ passwordMismatch: true });
    } else {
      if (confirmPassword?.errors?.['passwordMismatch']) {
        delete confirmPassword.errors['passwordMismatch'];
        if (Object.keys(confirmPassword.errors).length === 0) {
          confirmPassword.setErrors(null);
        }
      }
    }
    return null;
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.registerForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  onSubmit() {
    if (this.registerForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';
      this.successMessage = '';
      
      const { confirmPassword, ...userData } = this.registerForm.value;
      
      this.authService.register(userData).subscribe({
        next: (response) => {
          this.isLoading = false;
          this.successMessage = 'Account created successfully! You can now sign in.';
          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 2000);
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessage = 'Registration failed. Please try again.';
        }
      });
    }
  }
}
