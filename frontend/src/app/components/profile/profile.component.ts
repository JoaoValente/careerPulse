import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/interfaces';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="container py-4">
      <div class="row">
        <div class="col-lg-8 mx-auto">
          <!-- Header -->
          <div class="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h1 class="fw-bold mb-0">My Profile</h1>
              <p class="text-muted">Manage your account information and preferences</p>
            </div>
            <div>
              <button class="btn btn-outline-primary me-2" routerLink="/cv">
                <i class="fas fa-file-alt me-2"></i>My CVs
              </button>
            </div>
          </div>

          <!-- Profile Overview Card -->
          <div class="card mb-4">
            <div class="card-body text-center p-5">
              <div class="profile-avatar mb-3">
                <i class="fas fa-user fa-4x text-primary"></i>
              </div>
              <h3 class="fw-bold">{{ currentUser?.name || 'User' }}</h3>
              <p class="text-muted">{{ currentUser?.email || 'No email' }}</p>
              <div class="row text-center mt-4">
                <div class="col-md-4">
                  <div class="stat-card">
                    <h4 class="text-primary mb-0">{{ userStats.cvCount }}</h4>
                    <small class="text-muted">CVs Created</small>
                  </div>
                </div>
                <div class="col-md-4">
                  <div class="stat-card">
                    <h4 class="text-success mb-0">{{ userStats.applicationsCount }}</h4>
                    <small class="text-muted">Applications Sent</small>
                  </div>
                </div>
                <div class="col-md-4">
                  <div class="stat-card">
                    <h4 class="text-info mb-0">{{ userStats.profileViews }}</h4>
                    <small class="text-muted">Profile Views</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Personal Information -->
          <div class="card mb-4">
            <div class="card-header d-flex justify-content-between align-items-center">
              <h5 class="mb-0">
                <i class="fas fa-user-edit me-2"></i>Personal Information
              </h5>
              <button 
                type="button" 
                class="btn btn-sm btn-outline-primary"
                (click)="toggleEditMode()"
                [disabled]="isUpdating">
                <i class="fas fa-edit me-1"></i>{{ isEditMode ? 'Cancel' : 'Edit' }}
              </button>
            </div>
            <div class="card-body">
              <form [formGroup]="profileForm" (ngSubmit)="onSubmit()" *ngIf="isEditMode; else viewMode">
                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Full Name *</label>
                    <input type="text" class="form-control" formControlName="name" required>
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Email Address *</label>
                    <input type="email" class="form-control" formControlName="email" required>
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Phone Number</label>
                    <input type="tel" class="form-control" formControlName="phone">
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Location</label>
                    <input type="text" class="form-control" formControlName="location" placeholder="City, Country">
                  </div>
                  <div class="col-12 mb-3">
                    <label class="form-label">Bio</label>
                    <textarea class="form-control" rows="3" formControlName="bio" 
                      placeholder="Tell us a bit about yourself"></textarea>
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">LinkedIn Profile</label>
                    <input type="url" class="form-control" formControlName="linkedin" placeholder="https://linkedin.com/in/yourprofile">
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">GitHub Profile</label>
                    <input type="url" class="form-control" formControlName="github" placeholder="https://github.com/yourusername">
                  </div>
                </div>
                <div class="d-flex justify-content-end">
                  <button type="button" class="btn btn-outline-secondary me-2" (click)="toggleEditMode()">
                    Cancel
                  </button>
                  <button type="submit" class="btn btn-primary" [disabled]="profileForm.invalid || isUpdating">
                    <span *ngIf="isUpdating" class="spinner-border spinner-border-sm me-2"></span>
                    Update Profile
                  </button>
                </div>
              </form>

              <ng-template #viewMode>
                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label class="form-label text-muted">Full Name</label>
                    <p class="fw-medium">{{ currentUser?.name || 'Not provided' }}</p>
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label text-muted">Email Address</label>
                    <p class="fw-medium">{{ currentUser?.email || 'Not provided' }}</p>
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label text-muted">Phone Number</label>
                    <p class="fw-medium">{{ profileData.phone || 'Not provided' }}</p>
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label text-muted">Location</label>
                    <p class="fw-medium">{{ profileData.location || 'Not provided' }}</p>
                  </div>
                  <div class="col-12 mb-3">
                    <label class="form-label text-muted">Bio</label>
                    <p class="fw-medium">{{ profileData.bio || 'No bio provided' }}</p>
                  </div>
                  <div class="col-md-6 mb-3" *ngIf="profileData.linkedin">
                    <label class="form-label text-muted">LinkedIn</label>
                    <p class="fw-medium">
                      <a [href]="profileData.linkedin" target="_blank" class="text-decoration-none">
                        <i class="fab fa-linkedin me-2"></i>View Profile
                      </a>
                    </p>
                  </div>
                  <div class="col-md-6 mb-3" *ngIf="profileData.github">
                    <label class="form-label text-muted">GitHub</label>
                    <p class="fw-medium">
                      <a [href]="profileData.github" target="_blank" class="text-decoration-none">
                        <i class="fab fa-github me-2"></i>View Profile
                      </a>
                    </p>
                  </div>
                </div>
              </ng-template>
            </div>
          </div>

          <!-- Account Settings -->
          <div class="card mb-4">
            <div class="card-header">
              <h5 class="mb-0">
                <i class="fas fa-cog me-2"></i>Account Settings
              </h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-12 mb-4">
                  <h6 class="fw-bold">Change Password</h6>
                  <p class="text-muted small">Update your password to keep your account secure</p>
                  <button class="btn btn-outline-primary" (click)="openChangePasswordModal()">
                    <i class="fas fa-key me-2"></i>Change Password
                  </button>
                </div>
                <div class="col-12 mb-4">
                  <h6 class="fw-bold">Email Notifications</h6>
                  <p class="text-muted small">Manage how you receive notifications</p>
                  <div class="form-check">
                    <input class="form-check-input" type="checkbox" [checked]="notifications.jobAlerts" 
                      (change)="updateNotificationSetting('jobAlerts', $event)">
                    <label class="form-check-label">Job alerts and recommendations</label>
                  </div>
                  <div class="form-check">
                    <input class="form-check-input" type="checkbox" [checked]="notifications.applicationUpdates"
                      (change)="updateNotificationSetting('applicationUpdates', $event)">
                    <label class="form-check-label">Application status updates</label>
                  </div>
                  <div class="form-check">
                    <input class="form-check-input" type="checkbox" [checked]="notifications.marketingEmails"
                      (change)="updateNotificationSetting('marketingEmails', $event)">
                    <label class="form-check-label">Marketing emails and newsletters</label>
                  </div>
                </div>
                <div class="col-12">
                  <h6 class="fw-bold text-danger">Danger Zone</h6>
                  <p class="text-muted small">Permanently delete your account and all associated data</p>
                  <button class="btn btn-outline-danger" (click)="openDeleteAccountModal()">
                    <i class="fas fa-trash me-2"></i>Delete Account
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Quick Actions -->
          <div class="card">
            <div class="card-header">
              <h5 class="mb-0">
                <i class="fas fa-bolt me-2"></i>Quick Actions
              </h5>
            </div>
            <div class="card-body">
              <div class="row g-3">
                <div class="col-md-6">
                  <a routerLink="/cv/create" class="btn btn-outline-primary w-100">
                    <i class="fas fa-plus me-2"></i>Create New CV
                  </a>
                </div>
                <div class="col-md-6">
                  <a routerLink="/jobs" class="btn btn-outline-success w-100">
                    <i class="fas fa-search me-2"></i>Browse Jobs
                  </a>
                </div>
                <div class="col-md-6">
                  <a routerLink="/cv" class="btn btn-outline-info w-100">
                    <i class="fas fa-folder me-2"></i>View My CVs
                  </a>
                </div>
                <div class="col-md-6">
                  <button class="btn btn-outline-secondary w-100" (click)="downloadData()">
                    <i class="fas fa-download me-2"></i>Export My Data
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .profile-avatar {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto;
      color: white;
    }
    
    .stat-card {
      padding: 1rem;
      border-radius: 8px;
      background: #f8f9fa;
      margin-bottom: 1rem;
    }
    
    .card {
      border: none;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      border-radius: 12px;
    }
    
    .card-header {
      background: #f8f9fa;
      border-bottom: 1px solid #dee2e6;
      border-radius: 12px 12px 0 0 !important;
    }
    
    .form-control:focus {
      border-color: #0d6efd;
      box-shadow: 0 0 0 0.2rem rgba(13, 110, 253, 0.25);
    }
  `]
})
export class ProfileComponent implements OnInit {
  profileForm!: FormGroup;
  currentUser: User | null = null;
  isEditMode = false;
  isUpdating = false;
  
  profileData = {
    phone: '',
    location: '',
    bio: '',
    linkedin: '',
    github: ''
  };
  
  userStats = {
    cvCount: 3,
    applicationsCount: 12,
    profileViews: 48
  };
  
  notifications = {
    jobAlerts: true,
    applicationUpdates: true,
    marketingEmails: false
  };

  constructor(
    private fb: FormBuilder,
    private authService: AuthService
  ) {
    this.initForm();
  }

  ngOnInit() {
    this.loadCurrentUser();
    this.loadProfileData();
  }

  initForm() {
    this.profileForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      location: [''],
      bio: [''],
      linkedin: [''],
      github: ['']
    });
  }

  loadCurrentUser() {
    this.currentUser = this.authService.getCurrentUser();
    if (this.currentUser) {
      this.profileForm.patchValue({
        name: this.currentUser.name,
        email: this.currentUser.email
      });
    }
  }

  loadProfileData() {
    // In a real app, this would load from the backend
    // For now, using mock data
    this.profileData = {
      phone: '+1 (555) 123-4567',
      location: 'San Francisco, CA',
      bio: 'Passionate software developer with expertise in full-stack web development.',
      linkedin: 'https://linkedin.com/in/johndoe',
      github: 'https://github.com/johndoe'
    };
    
    this.profileForm.patchValue(this.profileData);
  }

  toggleEditMode() {
    this.isEditMode = !this.isEditMode;
    if (!this.isEditMode) {
      // Reset form if canceling
      this.profileForm.patchValue({
        name: this.currentUser?.name,
        email: this.currentUser?.email,
        ...this.profileData
      });
    }
  }

  onSubmit() {
    if (this.profileForm.valid) {
      this.isUpdating = true;
      const formValue = this.profileForm.value;
      
      // Simulate API call
      setTimeout(() => {
        this.profileData = {
          phone: formValue.phone,
          location: formValue.location,
          bio: formValue.bio,
          linkedin: formValue.linkedin,
          github: formValue.github
        };
        
        this.isUpdating = false;
        this.isEditMode = false;
        alert('Profile updated successfully!');
      }, 1000);
    }
  }

  updateNotificationSetting(setting: string, event: any) {
    (this.notifications as any)[setting] = event.target.checked;
    // In a real app, this would save to the backend
    console.log('Notification settings updated:', this.notifications);
  }

  openChangePasswordModal() {
    alert('Change password functionality would open a modal here.');
  }

  openDeleteAccountModal() {
    const confirmed = confirm('Are you sure you want to delete your account? This action cannot be undone.');
    if (confirmed) {
      alert('Account deletion functionality would be implemented here.');
    }
  }

  downloadData() {
    alert('Export data functionality would generate and download a file with all user data.');
  }
}
