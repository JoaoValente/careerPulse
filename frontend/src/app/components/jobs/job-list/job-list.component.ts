import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { JobService } from '../../../services/job.service';
import { JobPosting } from '../../../models/interfaces';

@Component({
  selector: 'app-job-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="container py-4">
      <!-- Header -->
      <div class="row mb-4">
        <div class="col-12">
          <div class="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h1 class="fw-bold mb-0">Job Opportunities</h1>
              <p class="text-muted">Discover your next career opportunity</p>
            </div>
            <a routerLink="/jobs/create" class="btn btn-primary">
              <i class="fas fa-plus me-2"></i>Post a Job
            </a>
          </div>
        </div>
      </div>

      <!-- Search and Filters -->
      <div class="row mb-4">
        <div class="col-12">
          <div class="card">
            <div class="card-body">
              <div class="row g-3">
                <div class="col-md-4">
                  <label class="form-label">Search Jobs</label>
                  <input 
                    type="text" 
                    class="form-control" 
                    [(ngModel)]="searchQuery"
                    (input)="onSearch()"
                    placeholder="Job title, company, keywords...">
                </div>
                <div class="col-md-3">
                  <label class="form-label">Location</label>
                  <input 
                    type="text" 
                    class="form-control" 
                    [(ngModel)]="locationFilter"
                    (input)="onSearch()"
                    placeholder="City, State, Country">
                </div>
                <div class="col-md-3">
                  <label class="form-label">Job Type</label>
                  <select 
                    class="form-control" 
                    [(ngModel)]="typeFilter"
                    (change)="onSearch()">
                    <option value="">All Types</option>
                    <option value="full-time">Full Time</option>
                    <option value="part-time">Part Time</option>
                    <option value="contract">Contract</option>
                    <option value="internship">Internship</option>
                  </select>
                </div>
                <div class="col-md-2">
                  <label class="form-label">Remote</label>
                  <select 
                    class="form-control" 
                    [(ngModel)]="remoteFilter"
                    (change)="onSearch()">
                    <option value="">All</option>
                    <option value="true">Remote</option>
                    <option value="false">On-site</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Loading -->
      <div *ngIf="isLoading" class="text-center py-5">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
        <p class="mt-3 text-muted">Loading job opportunities...</p>
      </div>

      <!-- Job Results -->
      <div *ngIf="!isLoading && jobs.length > 0" class="row">
        <div class="col-12 mb-3">
          <p class="text-muted">{{ jobs.length }} job{{ jobs.length !== 1 ? 's' : '' }} found</p>
        </div>
        <div class="col-12">
          <div class="job-card mb-3" *ngFor="let job of jobs">
            <div class="card h-100">
              <div class="card-body">
                <div class="d-flex justify-content-between align-items-start mb-3">
                  <div class="flex-grow-1">
                    <h5 class="card-title mb-1">{{ job.title }}</h5>
                    <h6 class="card-subtitle text-primary mb-2">{{ job.company }}</h6>
                    <div class="job-meta">
                      <span class="badge bg-secondary text-light me-2">
                        <i class="fas fa-map-marker-alt me-1"></i>{{ job.location }}
                      </span>
                      <span class="badge bg-success me-2" *ngIf="job.remote">
                        <i class="fas fa-home me-1"></i>Remote
                      </span>
                      <span class="badge bg-info me-2">
                        <i class="fas fa-clock me-1"></i>{{ job.type | titlecase }}
                      </span>
                      <span class="badge bg-warning text-dark" *ngIf="job.salary">
                        <i class="fas fa-dollar-sign me-1"></i>
                        {{ job.salary.min | currency:job.salary.currency:'symbol':'1.0-0' }} - 
                        {{ job.salary.max | currency:job.salary.currency:'symbol':'1.0-0' }}
                      </span>
                    </div>
                  </div>
                  <div class="text-end">
                    <small class="text-muted">{{ getTimeAgo(job.postedAt) }}</small>
                  </div>
                </div>
                
                <p class="card-text">{{ job.description | slice:0:200 }}{{ job.description.length > 200 ? '...' : '' }}</p>
                
                <div class="skills-container mb-3" *ngIf="job.skills && job.skills.length > 0">
                  <span class="skill-tag me-2 mb-2" *ngFor="let skill of job.skills.slice(0, 5)">
                    {{ skill }}
                  </span>
                  <span *ngIf="job.skills.length > 5" class="text-muted">+{{ job.skills.length - 5 }} more</span>
                </div>
                
                <div class="d-flex justify-content-between align-items-center">
                  <div>
                    <span class="text-muted small">
                      <i class="fas fa-users me-1"></i>{{ getRandomApplicants() }} applicants
                    </span>
                  </div>
                  <div>
                    <a [routerLink]="['/jobs/view', job.id]" class="btn btn-outline-primary btn-sm me-2">
                      <i class="fas fa-eye me-1"></i>View Details
                    </a>
                    <button class="btn btn-primary btn-sm" (click)="applyToJob(job.id!)">
                      <i class="fas fa-paper-plane me-1"></i>Apply Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- No Results -->
      <div *ngIf="!isLoading && jobs.length === 0" class="text-center py-5">
        <i class="fas fa-search fa-3x text-muted mb-3"></i>
        <h3>No Jobs Found</h3>
        <p class="text-muted">Try adjusting your search criteria or check back later for new opportunities.</p>
        <button class="btn btn-primary" (click)="clearFilters()">
          <i class="fas fa-refresh me-2"></i>Clear Filters
        </button>
      </div>

      <!-- Pagination -->
      <div *ngIf="!isLoading && jobs.length > 0" class="d-flex justify-content-center mt-4">
        <nav>
          <ul class="pagination">
            <li class="page-item" [class.disabled]="currentPage === 1">
              <button class="page-link" (click)="changePage(currentPage - 1)" [disabled]="currentPage === 1">
                Previous
              </button>
            </li>
            <li class="page-item" *ngFor="let page of getPages()" [class.active]="page === currentPage">
              <button class="page-link" (click)="changePage(page)">{{ page }}</button>
            </li>
            <li class="page-item" [class.disabled]="currentPage === totalPages">
              <button class="page-link" (click)="changePage(currentPage + 1)" [disabled]="currentPage === totalPages">
                Next
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  `,
  styles: [`
    .job-card {
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    
    .job-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    }
    
    .card {
      border: none;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      border-radius: 12px;
    }
    
    .skill-tag {
      display: inline-block;
      background: #e9ecef;
      color: #495057;
      padding: 0.25rem 0.5rem;
      border-radius: 12px;
      font-size: 0.75rem;
      font-weight: 500;
    }
    
    .job-meta .badge {
      font-size: 0.75rem;
    }
    
    .skills-container {
      max-height: 60px;
      overflow: hidden;
    }
  `]
})
export class JobListComponent implements OnInit {
  jobs: JobPosting[] = [];
  isLoading = false;
  searchQuery = '';
  locationFilter = '';
  typeFilter = '';
  remoteFilter = '';
  currentPage = 1;
  totalPages = 1;
  itemsPerPage = 10;

  constructor(
    private jobService: JobService
  ) {}

  ngOnInit() {
    this.loadJobs();
  }

  loadJobs() {
    this.isLoading = true;
    this.jobService.getJobs(this.currentPage, this.itemsPerPage).subscribe({
      next: (jobs: JobPosting[]) => {
        this.jobs = jobs;
        this.isLoading = false;
      },
      error: (error: any) => {
        console.error('Error loading jobs:', error);
        this.isLoading = false;
        // Show mock data for development
        this.loadMockJobs();
      }
    });
  }

  loadMockJobs() {
    // Mock data for development
    this.jobs = [
      {
        id: '1',
        title: 'Senior Frontend Developer',
        company: 'TechCorp Inc.',
        location: 'San Francisco, CA',
        description: 'We are looking for an experienced Frontend Developer to join our team. You will be responsible for developing user-facing features using modern JavaScript frameworks.',
        requirements: ['3+ years React experience', 'TypeScript proficiency', 'REST API integration'],
        skills: ['React', 'TypeScript', 'JavaScript', 'CSS3', 'HTML5', 'Git'],
        salary: { min: 90000, max: 130000, currency: 'USD' },
        type: 'full-time',
        remote: true,
        postedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        active: true
      },
      {
        id: '2',
        title: 'Full Stack Developer',
        company: 'StartupXYZ',
        location: 'New York, NY',
        description: 'Join our growing startup as a Full Stack Developer. Work on cutting-edge projects and help shape the future of our platform.',
        requirements: ['Node.js experience', 'Database design', 'Agile methodology'],
        skills: ['Node.js', 'Express', 'MongoDB', 'React', 'Docker'],
        salary: { min: 75000, max: 105000, currency: 'USD' },
        type: 'full-time',
        remote: false,
        postedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
        active: true
      },
      {
        id: '3',
        title: 'UI/UX Designer',
        company: 'Design Studio Pro',
        location: 'Remote',
        description: 'We are seeking a creative UI/UX Designer to create engaging and user-friendly designs for our web and mobile applications.',
        requirements: ['Figma proficiency', 'Design system experience', 'User research skills'],
        skills: ['Figma', 'Adobe Creative Suite', 'Prototyping', 'User Research', 'Wireframing'],
        salary: { min: 60000, max: 85000, currency: 'USD' },
        type: 'contract',
        remote: true,
        postedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
        active: true
      }
    ];
    this.isLoading = false;
  }

  onSearch() {
    this.currentPage = 1;
    this.loadJobs();
  }

  clearFilters() {
    this.searchQuery = '';
    this.locationFilter = '';
    this.typeFilter = '';
    this.remoteFilter = '';
    this.onSearch();
  }

  changePage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.loadJobs();
    }
  }

  getPages(): number[] {
    const pages = [];
    const maxPages = Math.min(5, this.totalPages);
    const startPage = Math.max(1, this.currentPage - 2);
    const endPage = Math.min(this.totalPages, startPage + maxPages - 1);
    
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  }

  getTimeAgo(date?: Date): string {
    if (!date) return 'Recently';
    
    const now = new Date();
    const diffInMs = now.getTime() - new Date(date).getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) return 'Today';
    if (diffInDays === 1) return '1 day ago';
    if (diffInDays < 7) return `${diffInDays} days ago`;
    if (diffInDays < 30) return `${Math.floor(diffInDays / 7)} weeks ago`;
    return `${Math.floor(diffInDays / 30)} months ago`;
  }

  getRandomApplicants(): number {
    return Math.floor(Math.random() * 50) + 1;
  }

  applyToJob(jobId: string) {
    // For now, just show an alert. In a real app, this would open an application modal
    alert('Application feature coming soon! This would open the job application form.');
  }
}
