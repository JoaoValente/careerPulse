import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { CvService } from '../../../services/cv.service';
import { CV } from '../../../models/interfaces';

@Component({
  selector: 'app-cv-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="container py-4">
      <div class="row">
        <div class="col-lg-8 mx-auto">
          <div class="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h1 class="fw-bold mb-0">{{ isEditMode ? 'Edit CV' : 'Create New CV' }}</h1>
              <p class="text-muted">Build your professional CV</p>
            </div>
            <a routerLink="/cv" class="btn btn-outline-secondary">
              <i class="fas fa-arrow-left me-2"></i>Back to CVs
            </a>
          </div>

          <form [formGroup]="cvForm" (ngSubmit)="onSubmit()">
            <!-- Personal Information -->
            <div class="card mb-4">
              <div class="card-header">
                <h5 class="mb-0">
                  <i class="fas fa-user me-2"></i>Personal Information
                </h5>
              </div>
              <div class="card-body">
                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Full Name *</label>
                    <input type="text" class="form-control" formControlName="fullName" required>
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Email *</label>
                    <input type="email" class="form-control" formControlName="email" required>
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Phone</label>
                    <input type="tel" class="form-control" formControlName="phone">
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Location</label>
                    <input type="text" class="form-control" formControlName="location" placeholder="City, Country">
                  </div>
                  <div class="col-12 mb-3">
                    <label class="form-label">Professional Summary</label>
                    <textarea class="form-control" rows="4" formControlName="summary" 
                      placeholder="Brief overview of your professional background and goals"></textarea>
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">LinkedIn</label>
                    <input type="url" class="form-control" formControlName="linkedin" placeholder="https://linkedin.com/in/yourprofile">
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Website/Portfolio</label>
                    <input type="url" class="form-control" formControlName="website" placeholder="https://yourwebsite.com">
                  </div>
                </div>
              </div>
            </div>

            <!-- Work Experience -->
            <div class="card mb-4">
              <div class="card-header d-flex justify-content-between align-items-center">
                <h5 class="mb-0">
                  <i class="fas fa-briefcase me-2"></i>Work Experience
                </h5>
                <button type="button" class="btn btn-sm btn-primary" (click)="addExperience()">
                  <i class="fas fa-plus me-1"></i>Add Experience
                </button>
              </div>
              <div class="card-body">
                <div formArrayName="experience">
                  <div *ngFor="let exp of experienceArray.controls; let i = index" [formGroupName]="i" class="border p-3 mb-3 rounded">
                    <div class="d-flex justify-content-between align-items-start mb-3">
                      <h6 class="mb-0">Experience {{ i + 1 }}</h6>
                      <button type="button" class="btn btn-sm btn-outline-danger" (click)="removeExperience(i)">
                        <i class="fas fa-trash"></i>
                      </button>
                    </div>
                    <div class="row">
                      <div class="col-md-6 mb-3">
                        <label class="form-label">Job Title</label>
                        <input type="text" class="form-control" formControlName="jobTitle">
                      </div>
                      <div class="col-md-6 mb-3">
                        <label class="form-label">Company</label>
                        <input type="text" class="form-control" formControlName="company">
                      </div>
                      <div class="col-md-6 mb-3">
                        <label class="form-label">Start Date</label>
                        <input type="month" class="form-control" formControlName="startDate">
                      </div>
                      <div class="col-md-6 mb-3">
                        <label class="form-label">End Date</label>
                        <input type="month" class="form-control" formControlName="endDate">
                        <div class="form-check mt-2">
                          <input class="form-check-input" type="checkbox" formControlName="current">
                          <label class="form-check-label">Current Position</label>
                        </div>
                      </div>
                      <div class="col-12 mb-3">
                        <label class="form-label">Description</label>
                        <textarea class="form-control" rows="3" formControlName="description" 
                          placeholder="Describe your responsibilities and achievements"></textarea>
                      </div>
                    </div>
                  </div>
                </div>
                <div *ngIf="experienceArray.length === 0" class="text-center text-muted py-4">
                  <i class="fas fa-briefcase fa-2x mb-3"></i>
                  <p>No work experience added yet. Click "Add Experience" to get started.</p>
                </div>
              </div>
            </div>

            <!-- Education -->
            <div class="card mb-4">
              <div class="card-header d-flex justify-content-between align-items-center">
                <h5 class="mb-0">
                  <i class="fas fa-graduation-cap me-2"></i>Education
                </h5>
                <button type="button" class="btn btn-sm btn-primary" (click)="addEducation()">
                  <i class="fas fa-plus me-1"></i>Add Education
                </button>
              </div>
              <div class="card-body">
                <div formArrayName="education">
                  <div *ngFor="let edu of educationArray.controls; let i = index" [formGroupName]="i" class="border p-3 mb-3 rounded">
                    <div class="d-flex justify-content-between align-items-start mb-3">
                      <h6 class="mb-0">Education {{ i + 1 }}</h6>
                      <button type="button" class="btn btn-sm btn-outline-danger" (click)="removeEducation(i)">
                        <i class="fas fa-trash"></i>
                      </button>
                    </div>
                    <div class="row">
                      <div class="col-md-6 mb-3">
                        <label class="form-label">Degree</label>
                        <input type="text" class="form-control" formControlName="degree" placeholder="Bachelor of Science">
                      </div>
                      <div class="col-md-6 mb-3">
                        <label class="form-label">Field of Study</label>
                        <input type="text" class="form-control" formControlName="fieldOfStudy" placeholder="Computer Science">
                      </div>
                      <div class="col-md-6 mb-3">
                        <label class="form-label">Institution</label>
                        <input type="text" class="form-control" formControlName="institution">
                      </div>
                      <div class="col-md-6 mb-3">
                        <label class="form-label">Graduation Year</label>
                        <input type="number" class="form-control" formControlName="graduationYear" min="1950" max="2030">
                      </div>
                    </div>
                  </div>
                </div>
                <div *ngIf="educationArray.length === 0" class="text-center text-muted py-4">
                  <i class="fas fa-graduation-cap fa-2x mb-3"></i>
                  <p>No education added yet. Click "Add Education" to get started.</p>
                </div>
              </div>
            </div>

            <!-- Skills -->
            <div class="card mb-4">
              <div class="card-header">
                <h5 class="mb-0">
                  <i class="fas fa-cog me-2"></i>Skills
                </h5>
              </div>
              <div class="card-body">
                <div class="mb-3">
                  <label class="form-label">Skills (separate with commas)</label>
                  <textarea class="form-control" rows="3" formControlName="skills" 
                    placeholder="JavaScript, React, Node.js, Python, SQL, Project Management"></textarea>
                  <small class="text-muted">List your technical and soft skills separated by commas</small>
                </div>
              </div>
            </div>

            <!-- Form Actions -->
            <div class="d-flex justify-content-between">
              <button type="button" class="btn btn-outline-secondary" routerLink="/cv">
                Cancel
              </button>
              <button type="submit" class="btn btn-primary" [disabled]="cvForm.invalid || isSubmitting">
                <span *ngIf="isSubmitting" class="spinner-border spinner-border-sm me-2"></span>
                {{ isEditMode ? 'Update CV' : 'Create CV' }}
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
    
    .border {
      border-color: #dee2e6 !important;
    }
  `]
})
export class CvFormComponent implements OnInit {
  cvForm!: FormGroup;
  isEditMode = false;
  isSubmitting = false;
  cvId?: string;

  constructor(
    private fb: FormBuilder,
    private cvService: CvService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.initForm();
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.cvId = params['id'];
        if (this.cvId) {
          this.loadCV(this.cvId);
        }
      }
    });
  }

  initForm() {
    this.cvForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      location: [''],
      summary: [''],
      linkedin: [''],
      website: [''],
      experience: this.fb.array([]),
      education: this.fb.array([]),
      skills: ['']
    });
  }

  get experienceArray() {
    return this.cvForm.get('experience') as FormArray;
  }

  get educationArray() {
    return this.cvForm.get('education') as FormArray;
  }

  addExperience() {
    const experienceGroup = this.fb.group({
      jobTitle: [''],
      company: [''],
      startDate: [''],
      endDate: [''],
      current: [false],
      description: ['']
    });
    this.experienceArray.push(experienceGroup);
  }

  removeExperience(index: number) {
    this.experienceArray.removeAt(index);
  }

  addEducation() {
    const educationGroup = this.fb.group({
      degree: [''],
      fieldOfStudy: [''],
      institution: [''],
      graduationYear: ['']
    });
    this.educationArray.push(educationGroup);
  }

  removeEducation(index: number) {
    this.educationArray.removeAt(index);
  }

  loadCV(id: string) {
    this.cvService.getCVById(id).subscribe({
      next: (cv) => {
        this.populateForm(cv);
      },
      error: (error) => {
        console.error('Error loading CV:', error);
        alert('Error loading CV. Please try again.');
      }
    });
  }

  populateForm(cv: CV) {
    this.cvForm.patchValue({
      fullName: cv.personalInfo.fullName,
      email: cv.personalInfo.email,
      phone: cv.personalInfo.phone,
      location: cv.personalInfo.location,
      summary: cv.personalInfo.summary,
      linkedin: cv.personalInfo.linkedin,
      website: cv.personalInfo.website,
      skills: cv.skills?.join(', ')
    });

    // Populate experience
    cv.experience?.forEach(exp => {
      const experienceGroup = this.fb.group({
        jobTitle: [exp.jobTitle],
        company: [exp.company],
        startDate: [exp.startDate],
        endDate: [exp.endDate],
        current: [exp.current],
        description: [exp.description]
      });
      this.experienceArray.push(experienceGroup);
    });

    // Populate education
    cv.education?.forEach(edu => {
      const educationGroup = this.fb.group({
        degree: [edu.degree],
        fieldOfStudy: [edu.fieldOfStudy],
        institution: [edu.institution],
        graduationYear: [edu.graduationYear]
      });
      this.educationArray.push(educationGroup);
    });
  }

  onSubmit() {
    if (this.cvForm.valid) {
      this.isSubmitting = true;
      const formValue = this.cvForm.value;
      
      const cv: CV = {
        personalInfo: {
          fullName: formValue.fullName,
          email: formValue.email,
          phone: formValue.phone,
          location: formValue.location,
          summary: formValue.summary,
          linkedin: formValue.linkedin,
          website: formValue.website
        },
        experience: formValue.experience,
        education: formValue.education,
        skills: formValue.skills ? formValue.skills.split(',').map((s: string) => s.trim()).filter((s: string) => s) : [],
        createdAt: new Date(),
        updatedAt: new Date()
      };

      const operation = this.isEditMode && this.cvId ? 
        this.cvService.updateCV(this.cvId, cv) : 
        this.cvService.createCV(cv);

      operation.subscribe({
        next: () => {
          this.isSubmitting = false;
          alert(this.isEditMode ? 'CV updated successfully!' : 'CV created successfully!');
          this.router.navigate(['/cv']);
        },
        error: (error) => {
          this.isSubmitting = false;
          console.error('Error saving CV:', error);
          alert('Error saving CV. Please try again.');
        }
      });
    }
  }
}
