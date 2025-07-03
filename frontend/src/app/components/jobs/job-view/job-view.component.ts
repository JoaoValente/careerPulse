import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { JobService } from '../../../services/job.service';
import { JobPosting } from '../../../models/interfaces';

@Component({
  selector: 'app-job-view',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container py-4">
      <!-- Loading -->
      <div *ngIf="isLoading" class="text-center py-5">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
        <p class="mt-3 text-muted">Loading job details...</p>
      </div>

      <!-- Job Content -->
      <div *ngIf="!isLoading && job" class="row">
        <!-- Back Button -->
        <div class="col-12 mb-4">
          <a routerLink="/jobs" class="btn btn-outline-secondary">
            <i class="fas fa-arrow-left me-2"></i>Back to Jobs
          </a>
        </div>

        <!-- Main Job Details -->
        <div class="col-lg-8">
          <div class="job-details-card">
            <!-- Job Header -->
            <div class="job-header mb-4">
              <h1 class="job-title">{{ job.title }}</h1>
              <h2 class="company-name text-primary">{{ job.company }}</h2>
              
              <!-- Job Meta Info -->
              <div class="job-meta mt-3">
                <span class="meta-item me-4">
                  <i class="fas fa-map-marker-alt text-muted me-2"></i>
                  {{ job.location }}
                </span>
                <span class="meta-item me-4">
                  <i class="fas fa-clock text-muted me-2"></i>
                  {{ job.type | titlecase }}
                </span>
                <span class="meta-item me-4" *ngIf="job.remote">
                  <i class="fas fa-home text-success me-2"></i>
                  Remote Work Available
                </span>
                <span class="meta-item">
                  <i class="fas fa-calendar text-muted me-2"></i>
                  Posted {{ getTimeAgo(job.postedAt) }}
                </span>
              </div>

              <!-- Salary Information -->
              <div class="salary-info mt-3" *ngIf="job.salary">
                <div class="salary-range">
                  <i class="fas fa-dollar-sign text-success me-2"></i>
                  <span class="fw-bold">
                    {{ job.salary.min | currency:job.salary.currency:'symbol':'1.0-0' }} - 
                    {{ job.salary.max | currency:job.salary.currency:'symbol':'1.0-0' }}
                  </span>
                  <span class="text-muted"> per year</span>
                </div>
              </div>
            </div>

            <!-- Job Description -->
            <div class="job-section mb-4">
              <h3 class="section-title">Job Description</h3>
              <div class="job-description">
                <p>{{ job.description }}</p>
              </div>
            </div>

            <!-- Requirements -->
            <div class="job-section mb-4" *ngIf="job.requirements && job.requirements.length > 0">
              <h3 class="section-title">Requirements</h3>
              <ul class="requirements-list">
                <li *ngFor="let requirement of job.requirements">{{ requirement }}</li>
              </ul>
            </div>

            <!-- Skills -->
            <div class="job-section mb-4" *ngIf="job.skills && job.skills.length > 0">
              <h3 class="section-title">Required Skills</h3>
              <div class="skills-container">
                <span class="skill-tag me-2 mb-2" *ngFor="let skill of job.skills">
                  {{ skill }}
                </span>
              </div>
            </div>

            <!-- Additional Information -->
            <div class="job-section mb-4">
              <h3 class="section-title">Additional Information</h3>
              <div class="row">
                <div class="col-md-6">
                  <div class="info-item">
                    <strong>Job Type:</strong> {{ job.type | titlecase }}
                  </div>
                  <div class="info-item">
                    <strong>Remote Work:</strong> {{ job.remote ? 'Available' : 'Not Available' }}
                  </div>
                  <div class="info-item" *ngIf="job.expiresAt">
                    <strong>Application Deadline:</strong> {{ job.expiresAt | date:'longDate' }}
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="info-item">
                    <strong>Posted:</strong> {{ job.postedAt | date:'longDate' }}
                  </div>
                  <div class="info-item">
                    <strong>Status:</strong> 
                    <span class="badge" [class]="job.active ? 'bg-success' : 'bg-secondary'">
                      {{ job.active ? 'Active' : 'Closed' }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="col-lg-4">
          <div class="sidebar">
            <!-- Apply Card -->
            <div class="apply-card mb-4">
              <h4 class="card-title">Interested in this role?</h4>
              <p class="text-muted">Join {{ getRandomApplicants() }} other applicants</p>
              
              <button 
                class="btn btn-primary btn-lg w-100 mb-3" 
                [disabled]="!job.active"
                (click)="applyToJob()">
                <i class="fas fa-paper-plane me-2"></i>
                {{ job.active ? 'Apply Now' : 'Applications Closed' }}
              </button>
              
              <div class="d-grid gap-2">
                <button class="btn btn-outline-primary" (click)="saveJob()">
                  <i class="fas fa-bookmark me-2"></i>Save Job
                </button>
                <button class="btn btn-outline-secondary" (click)="shareJob()">
                  <i class="fas fa-share me-2"></i>Share Job
                </button>
              </div>
            </div>

            <!-- Company Info Card -->
            <div class="company-card mb-4">
              <h5 class="card-title">About {{ job.company }}</h5>
              <div class="company-info">
                <div class="company-avatar">
                  <i class="fas fa-building fa-2x text-primary"></i>
                </div>
                <div class="company-details">
                  <p class="text-muted">
                    Learn more about this company and explore other opportunities they have available.
                  </p>
                  <button class="btn btn-outline-primary btn-sm">
                    <i class="fas fa-external-link-alt me-2"></i>View Company Profile
                  </button>
                </div>
              </div>
            </div>

            <!-- Similar Jobs Card -->
            <div class="similar-jobs-card">
              <h5 class="card-title">Similar Jobs</h5>
              <div class="similar-job" *ngFor="let similarJob of similarJobs">
                <h6 class="similar-job-title">{{ similarJob.title }}</h6>
                <p class="similar-job-company text-primary">{{ similarJob.company }}</p>
                <p class="similar-job-location text-muted">{{ similarJob.location }}</p>
                <a [routerLink]="['/jobs/view', similarJob.id]" class="btn btn-sm btn-outline-primary">
                  View Details
                </a>
                <hr class="my-3">
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Error State -->
      <div *ngIf="!isLoading && !job" class="text-center py-5">
        <i class="fas fa-exclamation-triangle fa-3x text-warning mb-3"></i>
        <h3>Job Not Found</h3>
        <p class="text-muted">The job posting you're looking for doesn't exist or has been removed.</p>
        <a routerLink="/jobs" class="btn btn-primary">
          <i class="fas fa-arrow-left me-2"></i>Back to Jobs
        </a>
      </div>
    </div>
  `,
  styles: [`
    .job-details-card {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
    
    .job-title {
      font-size: 2.5rem;
      font-weight: 700;
      color: #2c3e50;
      margin-bottom: 0.5rem;
    }
    
    .company-name {
      font-size: 1.5rem;
      font-weight: 600;
    }
    
    .job-meta {
      border-bottom: 1px solid #e9ecef;
      padding-bottom: 1rem;
    }
    
    .meta-item {
      display: inline-block;
      font-size: 0.95rem;
      color: #6c757d;
    }
    
    .salary-range {
      background: #e8f5e8;
      padding: 1rem;
      border-radius: 8px;
      border-left: 4px solid #28a745;
    }
    
    .section-title {
      color: #2c3e50;
      border-bottom: 2px solid #3498db;
      padding-bottom: 0.5rem;
      margin-bottom: 1rem;
      font-weight: 600;
    }
    
    .job-description {
      line-height: 1.7;
      color: #495057;
      font-size: 1.1rem;
    }
    
    .requirements-list {
      list-style: none;
      padding: 0;
    }
    
    .requirements-list li {
      padding: 0.5rem 0;
      padding-left: 1.5rem;
      position: relative;
    }
    
    .requirements-list li::before {
      content: "✓";
      position: absolute;
      left: 0;
      color: #28a745;
      font-weight: bold;
    }
    
    .skill-tag {
      display: inline-block;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-size: 0.9rem;
      font-weight: 500;
    }
    
    .info-item {
      margin-bottom: 0.75rem;
      font-size: 0.95rem;
    }
    
    .sidebar {
      position: sticky;
      top: 2rem;
    }
    
    .apply-card,
    .company-card,
    .similar-jobs-card {
      background: white;
      padding: 1.5rem;
      border-radius: 12px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
    
    .card-title {
      color: #2c3e50;
      font-weight: 600;
      margin-bottom: 1rem;
    }
    
    .company-info {
      display: flex;
      align-items: start;
      gap: 1rem;
    }
    
    .company-avatar {
      background: #f8f9fa;
      padding: 1rem;
      border-radius: 8px;
      text-align: center;
    }
    
    .similar-job {
      margin-bottom: 1rem;
    }
    
    .similar-job-title {
      font-size: 1rem;
      font-weight: 600;
      margin-bottom: 0.25rem;
    }
    
    .similar-job-company,
    .similar-job-location {
      font-size: 0.9rem;
      margin-bottom: 0.25rem;
    }
    
    @media (max-width: 768px) {
      .job-title {
        font-size: 2rem;
      }
      
      .meta-item {
        display: block;
        margin-bottom: 0.5rem;
      }
      
      .sidebar {
        position: static;
        margin-top: 2rem;
      }
    }
  `]
})
export class JobViewComponent implements OnInit {
  job: JobPosting | null = null;
  isLoading = false;
  jobId?: string;
  similarJobs: JobPosting[] = [];

  constructor(
    private route: ActivatedRoute,
    private jobService: JobService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.jobId = params['id'];
      if (this.jobId) {
        this.loadJob(this.jobId);
        this.loadSimilarJobs();
      }
    });
  }

  loadJob(id: string) {
    this.isLoading = true;
    this.jobService.getJobPosting(id).subscribe({
      next: (job: JobPosting) => {
        this.job = job;
        this.isLoading = false;
      },
      error: (error: any) => {
        console.error('Error loading job:', error);
        this.isLoading = false;
        // Show mock data for development
        this.loadMockJob();
      }
    });
  }

  loadMockJob() {
    // Mock job data for development
    this.job = {
      id: '1',
      title: 'Senior Frontend Developer',
      company: 'TechCorp Inc.',
      location: 'San Francisco, CA',
      description: `We are seeking a highly skilled Senior Frontend Developer to join our dynamic development team. In this role, you will be responsible for creating exceptional user experiences and building scalable, maintainable frontend applications.

You will work closely with our design team to translate mockups into responsive, interactive web applications using modern JavaScript frameworks. The ideal candidate will have a strong background in React, TypeScript, and modern frontend development practices.

This is an excellent opportunity to work on cutting-edge projects, mentor junior developers, and contribute to architectural decisions that will shape the future of our platform.`,
      requirements: [
        '5+ years of experience in frontend development',
        'Expert-level proficiency in React and TypeScript',
        'Strong understanding of modern CSS frameworks and preprocessors',
        'Experience with state management libraries (Redux, Zustand, etc.)',
        'Proficiency with build tools and bundlers (Webpack, Vite, etc.)',
        'Experience with testing frameworks (Jest, Cypress, etc.)',
        'Strong understanding of web performance optimization',
        'Experience with version control systems (Git)',
        'Excellent problem-solving and communication skills',
        'Bachelor\'s degree in Computer Science or equivalent experience'
      ],
      skills: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Redux', 'Node.js', 'Git', 'Webpack', 'Jest'],
      salary: { min: 120000, max: 160000, currency: 'USD' },
      type: 'full-time',
      remote: true,
      postedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      expiresAt: new Date(Date.now() + 27 * 24 * 60 * 60 * 1000), // 27 days from now
      active: true
    };
  }

  loadSimilarJobs() {
    // Mock similar jobs data
    this.similarJobs = [
      {
        id: '2',
        title: 'Frontend Developer',
        company: 'StartupABC',
        location: 'Remote',
        description: '',
        requirements: [],
        skills: [],
        salary: { min: 80000, max: 120000, currency: 'USD' },
        type: 'full-time',
        remote: true,
        active: true
      },
      {
        id: '3',
        title: 'React Developer',
        company: 'WebCorp',
        location: 'New York, NY',
        description: '',
        requirements: [],
        skills: [],
        salary: { min: 90000, max: 130000, currency: 'USD' },
        type: 'full-time',
        remote: false,
        active: true
      }
    ];
  }

  getTimeAgo(date?: Date): string {
    if (!date) return 'Recently';
    
    const now = new Date();
    const diffInMs = now.getTime() - new Date(date).getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) return 'today';
    if (diffInDays === 1) return '1 day ago';
    if (diffInDays < 7) return `${diffInDays} days ago`;
    if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
    return `${Math.floor(diffInDays / 30)} months ago`;
  }

  getRandomApplicants(): number {
    return Math.floor(Math.random() * 50) + 10;
  }

  applyToJob() {
    if (this.job && this.job.active) {
      alert('Application feature coming soon! This would open the job application form where you can select your CV and write a cover letter.');
    }
  }

  saveJob() {
    alert('Save job feature coming soon! This job would be added to your saved jobs list.');
  }

  shareJob() {
    if (navigator.share && this.job) {
      navigator.share({
        title: this.job.title,
        text: `Check out this job opportunity at ${this.job.company}`,
        url: window.location.href
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href).then(() => {
        alert('Job link copied to clipboard!');
      });
    }
  }
}
