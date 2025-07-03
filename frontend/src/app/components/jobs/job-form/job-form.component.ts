import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { JobService } from '../../../services/job.service';
import { JobPosting } from '../../../models/interfaces';

@Component({
  selector: 'app-job-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="container py-4">
      <div class="row">
        <div class="col-lg-8 mx-auto">
          <div class="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h1 class="fw-bold mb-0">{{ isEditMode ? 'Edit Job Posting' : 'Post a New Job' }}</h1>
              <p class="text-muted">Find the perfect candidate for your role</p>
            </div>
            <a routerLink="/jobs" class="btn btn-outline-secondary">
              <i class="fas fa-arrow-left me-2"></i>Back to Jobs
            </a>
          </div>

          <form [formGroup]="jobForm" (ngSubmit)="onSubmit()">
            <!-- Basic Information -->
            <div class="card mb-4">
              <div class="card-header">
                <h5 class="mb-0">
                  <i class="fas fa-info-circle me-2"></i>Basic Information
                </h5>
              </div>
              <div class="card-body">
                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Job Title *</label>
                    <input type="text" class="form-control" formControlName="title" 
                      placeholder="e.g. Senior Frontend Developer" required>
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Company *</label>
                    <input type="text" class="form-control" formControlName="company" 
                      placeholder="Your company name" required>
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Location *</label>
                    <input type="text" class="form-control" formControlName="location" 
                      placeholder="City, State/Country" required>
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Job Type *</label>
                    <select class="form-control" formControlName="type" required>
                      <option value="">Select job type</option>
                      <option value="full-time">Full Time</option>
                      <option value="part-time">Part Time</option>
                      <option value="contract">Contract</option>
                      <option value="internship">Internship</option>
                      <option value="freelance">Freelance</option>
                    </select>
                  </div>
                  <div class="col-12 mb-3">
                    <div class="form-check">
                      <input class="form-check-input" type="checkbox" formControlName="remote">
                      <label class="form-check-label">
                        This is a remote position
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Job Description -->
            <div class="card mb-4">
              <div class="card-header">
                <h5 class="mb-0">
                  <i class="fas fa-file-text me-2"></i>Job Description
                </h5>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label class="form-label">Job Description *</label>
                  <textarea class="form-control" rows="6" formControlName="description" 
                    placeholder="Describe the role, responsibilities, and what makes this opportunity exciting..." required></textarea>
                </div>
              </div>
            </div>

            <!-- Requirements -->
            <div class="card mb-4">
              <div class="card-header d-flex justify-content-between align-items-center">
                <h5 class="mb-0">
                  <i class="fas fa-list-check me-2"></i>Requirements
                </h5>
                <button type="button" class="btn btn-sm btn-primary" (click)="addRequirement()">
                  <i class="fas fa-plus me-1"></i>Add Requirement
                </button>
              </div>
              <div class="card-body">
                <div formArrayName="requirements">
                  <div *ngFor="let req of requirementsArray.controls; let i = index" class="mb-3">
                    <div class="input-group">
                      <span class="input-group-text">{{ i + 1 }}.</span>
                      <input type="text" class="form-control" [formControlName]="i" 
                        placeholder="Enter a requirement">
                      <button type="button" class="btn btn-outline-danger" (click)="removeRequirement(i)">
                        <i class="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
                <div *ngIf="requirementsArray.length === 0" class="text-center text-muted py-4">
                  <i class="fas fa-list-check fa-2x mb-3"></i>
                  <p>No requirements added yet. Click "Add Requirement" to get started.</p>
                </div>
              </div>
            </div>

            <!-- Skills -->
            <div class="card mb-4">
              <div class="card-header d-flex justify-content-between align-items-center">
                <h5 class="mb-0">
                  <i class="fas fa-tools me-2"></i>Required Skills
                </h5>
                <button type="button" class="btn btn-sm btn-primary" (click)="addSkill()">
                  <i class="fas fa-plus me-1"></i>Add Skill
                </button>
              </div>
              <div class="card-body">
                <div formArrayName="skills">
                  <div *ngFor="let skill of skillsArray.controls; let i = index" class="mb-3">
                    <div class="input-group">
                      <span class="input-group-text">
                        <i class="fas fa-cog"></i>
                      </span>
                      <input type="text" class="form-control" [formControlName]="i" 
                        placeholder="Enter a skill (e.g., JavaScript, React, Python)">
                      <button type="button" class="btn btn-outline-danger" (click)="removeSkill(i)">
                        <i class="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
                <div *ngIf="skillsArray.length === 0" class="text-center text-muted py-4">
                  <i class="fas fa-tools fa-2x mb-3"></i>
                  <p>No skills added yet. Click "Add Skill" to get started.</p>
                </div>
              </div>
            </div>

            <!-- Salary Information -->
            <div class="card mb-4">
              <div class="card-header">
                <h5 class="mb-0">
                  <i class="fas fa-dollar-sign me-2"></i>Salary Information
                </h5>
              </div>
              <div class="card-body">
                <div class="row">
                  <div class="col-md-4 mb-3">
                    <label class="form-label">Minimum Salary</label>
                    <input type="number" class="form-control" formControlName="minSalary" 
                      placeholder="50000" min="0">
                  </div>
                  <div class="col-md-4 mb-3">
                    <label class="form-label">Maximum Salary</label>
                    <input type="number" class="form-control" formControlName="maxSalary" 
                      placeholder="80000" min="0">
                  </div>
                  <div class="col-md-4 mb-3">
                    <label class="form-label">Currency</label>
                    <select class="form-control" formControlName="currency">
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="GBP">GBP (£)</option>
                      <option value="CAD">CAD ($)</option>
                      <option value="AUD">AUD ($)</option>
                    </select>
                  </div>
                </div>
                <small class="text-muted">Leave blank if you prefer not to disclose salary information</small>
              </div>
            </div>

            <!-- Job Posting Settings -->
            <div class="card mb-4">
              <div class="card-header">
                <h5 class="mb-0">
                  <i class="fas fa-calendar me-2"></i>Posting Settings
                </h5>
              </div>
              <div class="card-body">
                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Expires On</label>
                    <input type="date" class="form-control" formControlName="expiresAt">
                    <small class="text-muted">Leave blank for no expiration</small>
                  </div>
                  <div class="col-md-6 mb-3">
                    <div class="form-check mt-4">
                      <input class="form-check-input" type="checkbox" formControlName="active" checked>
                      <label class="form-check-label">
                        Publish immediately
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Form Actions -->
            <div class="d-flex justify-content-between">
              <button type="button" class="btn btn-outline-secondary" routerLink="/jobs">
                Cancel
              </button>
              <button type="submit" class="btn btn-primary" [disabled]="jobForm.invalid || isSubmitting">
                <span *ngIf="isSubmitting" class="spinner-border spinner-border-sm me-2"></span>
                {{ isEditMode ? 'Update Job Posting' : 'Post Job' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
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
    
    .input-group-text {
      background: #f8f9fa;
      border-color: #ced4da;
    }
  `]
})
export class JobFormComponent implements OnInit {
  jobForm!: FormGroup;
  isEditMode = false;
  isSubmitting = false;
  jobId?: string;

  constructor(
    private fb: FormBuilder,
    private jobService: JobService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.initForm();
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.jobId = params['id'];
        if (this.jobId) {
          this.loadJob(this.jobId);
        }
      }
    });
  }

  initForm() {
    this.jobForm = this.fb.group({
      title: ['', Validators.required],
      company: ['', Validators.required],
      location: ['', Validators.required],
      type: ['', Validators.required],
      remote: [false],
      description: ['', Validators.required],
      requirements: this.fb.array([]),
      skills: this.fb.array([]),
      minSalary: [''],
      maxSalary: [''],
      currency: ['USD'],
      expiresAt: [''],
      active: [true]
    });

    // Add at least one requirement and skill to start
    this.addRequirement();
    this.addSkill();
  }

  get requirementsArray() {
    return this.jobForm.get('requirements') as FormArray;
  }

  get skillsArray() {
    return this.jobForm.get('skills') as FormArray;
  }

  addRequirement() {
    this.requirementsArray.push(this.fb.control(''));
  }

  removeRequirement(index: number) {
    this.requirementsArray.removeAt(index);
  }

  addSkill() {
    this.skillsArray.push(this.fb.control(''));
  }

  removeSkill(index: number) {
    this.skillsArray.removeAt(index);
  }

  loadJob(id: string) {
    this.jobService.getJobPosting(id).subscribe({
      next: (job: JobPosting) => {
        this.populateForm(job);
      },
      error: (error: any) => {
        console.error('Error loading job:', error);
        alert('Error loading job posting. Please try again.');
      }
    });
  }

  populateForm(job: JobPosting) {
    this.jobForm.patchValue({
      title: job.title,
      company: job.company,
      location: job.location,
      type: job.type,
      remote: job.remote,
      description: job.description,
      minSalary: job.salary?.min,
      maxSalary: job.salary?.max,
      currency: job.salary?.currency || 'USD',
      expiresAt: job.expiresAt ? new Date(job.expiresAt).toISOString().split('T')[0] : '',
      active: job.active
    });

    // Clear existing arrays
    while (this.requirementsArray.length !== 0) {
      this.requirementsArray.removeAt(0);
    }
    while (this.skillsArray.length !== 0) {
      this.skillsArray.removeAt(0);
    }

    // Populate requirements
    job.requirements?.forEach(req => {
      this.requirementsArray.push(this.fb.control(req));
    });

    // Populate skills
    job.skills?.forEach(skill => {
      this.skillsArray.push(this.fb.control(skill));
    });
  }

  onSubmit() {
    if (this.jobForm.valid) {
      this.isSubmitting = true;
      const formValue = this.jobForm.value;
      
      const job: JobPosting = {
        title: formValue.title,
        company: formValue.company,
        location: formValue.location,
        type: formValue.type,
        remote: formValue.remote,
        description: formValue.description,
        requirements: formValue.requirements.filter((req: string) => req.trim()),
        skills: formValue.skills.filter((skill: string) => skill.trim()),
        salary: {
          min: formValue.minSalary || 0,
          max: formValue.maxSalary || 0,
          currency: formValue.currency
        },
        expiresAt: formValue.expiresAt ? new Date(formValue.expiresAt) : undefined,
        active: formValue.active,
        postedAt: new Date()
      };

      const operation = this.isEditMode && this.jobId ? 
        this.jobService.updateJobPosting(this.jobId, job) : 
        this.jobService.createJobPosting(job);

      operation.subscribe({
        next: () => {
          this.isSubmitting = false;
          alert(this.isEditMode ? 'Job posting updated successfully!' : 'Job posting created successfully!');
          this.router.navigate(['/jobs']);
        },
        error: (error: any) => {
          this.isSubmitting = false;
          console.error('Error saving job posting:', error);
          alert('Error saving job posting. Please try again.');
        }
      });
    }
  }
}
