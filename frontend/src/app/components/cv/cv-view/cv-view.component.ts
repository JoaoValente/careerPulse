import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CvService } from '../../../services/cv.service';
import { CV } from '../../../models/interfaces';

@Component({
  selector: 'app-cv-view',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container py-4">
      <!-- Loading -->
      <div *ngIf="isLoading" class="text-center py-5">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
        <p class="mt-3 text-muted">Loading CV...</p>
      </div>

      <!-- CV Content -->
      <div *ngIf="!isLoading && cv" class="row">
        <!-- Actions Bar -->
        <div class="col-12 mb-4">
          <div class="d-flex justify-content-between align-items-center">
            <div>
              <h1 class="fw-bold mb-0">{{ cv.personalInfo.fullName }}'s CV</h1>
              <p class="text-muted">Last updated: {{ cv.updatedAt | date:'medium' }}</p>
            </div>
            <div class="btn-group">
              <a routerLink="/cv" class="btn btn-outline-secondary">
                <i class="fas fa-arrow-left me-2"></i>Back to CVs
              </a>
              <a [routerLink]="['/cv/edit', cv.id]" class="btn btn-outline-primary">
                <i class="fas fa-edit me-2"></i>Edit
              </a>
              <button class="btn btn-primary" (click)="exportToPDF()">
                <i class="fas fa-file-pdf me-2"></i>Download PDF
              </button>
            </div>
          </div>
        </div>

        <!-- CV Preview -->
        <div class="col-lg-8 mx-auto">
          <div class="cv-preview">
            <!-- Header Section -->
            <div class="cv-header text-center mb-4">
              <h1 class="display-5 fw-bold text-primary">{{ cv.personalInfo.fullName }}</h1>
              <div class="contact-info">
                <span class="me-3" *ngIf="cv.personalInfo.email">
                  <i class="fas fa-envelope me-1"></i>{{ cv.personalInfo.email }}
                </span>
                <span class="me-3" *ngIf="cv.personalInfo.phone">
                  <i class="fas fa-phone me-1"></i>{{ cv.personalInfo.phone }}
                </span>
                <span class="me-3" *ngIf="cv.personalInfo.location">
                  <i class="fas fa-map-marker-alt me-1"></i>{{ cv.personalInfo.location }}
                </span>
              </div>
              <div class="social-links mt-2">
                <a *ngIf="cv.personalInfo.linkedin" [href]="cv.personalInfo.linkedin" target="_blank" class="btn btn-sm btn-outline-primary me-2">
                  <i class="fab fa-linkedin me-1"></i>LinkedIn
                </a>
                <a *ngIf="cv.personalInfo.website" [href]="cv.personalInfo.website" target="_blank" class="btn btn-sm btn-outline-primary">
                  <i class="fas fa-globe me-1"></i>Website
                </a>
              </div>
            </div>

            <!-- Professional Summary -->
            <div class="cv-section mb-4" *ngIf="cv.personalInfo.summary">
              <h3 class="section-title">Professional Summary</h3>
              <p class="summary-text">{{ cv.personalInfo.summary }}</p>
            </div>

            <!-- Experience Section -->
            <div class="cv-section mb-4" *ngIf="cv.experience && cv.experience.length > 0">
              <h3 class="section-title">Professional Experience</h3>
              <div class="experience-item" *ngFor="let exp of cv.experience">
                <div class="d-flex justify-content-between align-items-start mb-2">
                  <div>
                    <h5 class="mb-1 fw-bold">{{ exp.jobTitle || exp.position }}</h5>
                    <h6 class="text-primary mb-1">{{ exp.company }}</h6>
                  </div>
                  <div class="text-end">
                    <span class="badge bg-secondary text-light">
                      {{ formatDate(exp.startDate) }} - 
                      {{ exp.current ? 'Present' : formatDate(exp.endDate) }}
                    </span>
                  </div>
                </div>
                <p class="experience-description">{{ exp.description }}</p>
                <hr class="my-3" *ngIf="!isLastExperience(exp)">
              </div>
            </div>

            <!-- Education Section -->
            <div class="cv-section mb-4" *ngIf="cv.education && cv.education.length > 0">
              <h3 class="section-title">Education</h3>
              <div class="education-item" *ngFor="let edu of cv.education; let last = last">
                <div class="d-flex justify-content-between align-items-start mb-2">
                  <div>
                    <h5 class="mb-1 fw-bold">{{ edu.degree }}</h5>
                    <h6 class="text-primary mb-1">{{ edu.institution }}</h6>
                    <p class="text-muted mb-0" *ngIf="edu.fieldOfStudy || edu.field">
                      {{ edu.fieldOfStudy || edu.field }}
                    </p>
                  </div>
                  <div class="text-end">
                    <span class="badge bg-secondary text-light" *ngIf="edu.graduationYear">
                      {{ edu.graduationYear }}
                    </span>
                    <span class="badge bg-secondary text-light" *ngIf="!edu.graduationYear && edu.endDate">
                      {{ formatDate(edu.endDate) }}
                    </span>
                  </div>
                </div>
                <p *ngIf="edu.gpa" class="text-muted small">GPA: {{ edu.gpa }}</p>
                <hr class="my-3" *ngIf="!isLastEducation(edu)">
              </div>
            </div>

            <!-- Skills Section -->
            <div class="cv-section mb-4" *ngIf="cv.skills && cv.skills.length > 0">
              <h3 class="section-title">Skills</h3>
              <div class="skills-container">
                <span class="skill-badge me-2 mb-2" *ngFor="let skill of cv.skills">
                  {{ skill }}
                </span>
              </div>
            </div>

            <!-- Languages Section -->
            <div class="cv-section mb-4" *ngIf="cv.languages && cv.languages.length > 0">
              <h3 class="section-title">Languages</h3>
              <div class="languages-container">
                <div class="language-item" *ngFor="let lang of cv.languages">
                  <span class="fw-medium">{{ lang.name }}</span>
                  <span class="text-muted"> - {{ lang.level }}</span>
                </div>
              </div>
            </div>

            <!-- Certifications Section -->
            <div class="cv-section mb-4" *ngIf="cv.certifications && cv.certifications.length > 0">
              <h3 class="section-title">Certifications</h3>
              <div class="certification-item" *ngFor="let cert of cv.certifications; let last = last">
                <div class="d-flex justify-content-between align-items-start mb-2">
                  <div>
                    <h6 class="mb-1 fw-bold">{{ cert.name }}</h6>
                    <p class="text-primary mb-0">{{ cert.issuer }}</p>
                  </div>
                  <div class="text-end">
                    <span class="badge bg-light text-dark">
                      {{ formatDate(cert.issueDate) }}
                      <span *ngIf="cert.expiryDate"> - {{ formatDate(cert.expiryDate) }}</span>
                    </span>
                  </div>
                </div>
                <p class="text-muted small" *ngIf="cert.credentialId">
                  Credential ID: {{ cert.credentialId }}
                </p>
                <hr class="my-3" *ngIf="!isLastCertification(cert)">
              </div>
            </div>

            <!-- Projects Section -->
            <div class="cv-section mb-4" *ngIf="cv.projects && cv.projects.length > 0">
              <h3 class="section-title">Projects</h3>
              <div class="project-item" *ngFor="let project of cv.projects; let last = last">
                <div class="d-flex justify-content-between align-items-start mb-2">
                  <div>
                    <h6 class="mb-1 fw-bold">
                      <span *ngIf="project.url; else noLink">
                        <a [href]="project.url" target="_blank" class="text-decoration-none">
                          {{ project.name }} <i class="fas fa-external-link-alt fa-sm"></i>
                        </a>
                      </span>
                      <ng-template #noLink>{{ project.name }}</ng-template>
                    </h6>
                  </div>
                  <div class="text-end">
                    <span class="badge bg-light text-dark">
                      {{ formatDate(project.startDate) }} - 
                      {{ project.endDate ? formatDate(project.endDate) : 'Ongoing' }}
                    </span>
                  </div>
                </div>
                <p class="project-description mb-2">{{ project.description }}</p>
                <div class="technologies mb-2" *ngIf="project.technologies && project.technologies.length > 0">
                  <small class="text-muted">Technologies: </small>
                  <span class="tech-tag me-1" *ngFor="let tech of project.technologies; let last = last">
                    {{ tech }}<span *ngIf="!isLastTech(tech, project.technologies)">,</span>
                  </span>
                </div>
                <hr class="my-3" *ngIf="!isLastProject(project)">
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Error State -->
      <div *ngIf="!isLoading && !cv" class="text-center py-5">
        <i class="fas fa-exclamation-triangle fa-3x text-warning mb-3"></i>
        <h3>CV Not Found</h3>
        <p class="text-muted">The CV you're looking for doesn't exist or has been removed.</p>
        <a routerLink="/cv" class="btn btn-primary">
          <i class="fas fa-arrow-left me-2"></i>Back to CVs
        </a>
      </div>
    </div>
  `,
  styles: [`
    .cv-preview {
      background: white;
      padding: 2rem;
      border-radius: 12px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      min-height: 800px;
    }
    
    .cv-header {
      border-bottom: 2px solid #e9ecef;
      padding-bottom: 1.5rem;
      margin-bottom: 1.5rem;
    }
    
    .contact-info {
      color: #6c757d;
      font-size: 0.9rem;
    }
    
    .section-title {
      color: #2c3e50;
      border-bottom: 2px solid #3498db;
      padding-bottom: 0.5rem;
      margin-bottom: 1rem;
      font-weight: 600;
    }
    
    .experience-item,
    .education-item,
    .certification-item,
    .project-item {
      margin-bottom: 1.5rem;
    }
    
    .experience-description,
    .project-description {
      line-height: 1.6;
      color: #495057;
    }
    
    .skill-badge {
      display: inline-block;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-size: 0.9rem;
      font-weight: 500;
    }
    
    .tech-tag {
      font-weight: 500;
      color: #2c3e50;
    }
    
    .summary-text {
      font-size: 1.1rem;
      line-height: 1.7;
      color: #495057;
      font-style: italic;
    }
    
    .languages-container {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
    }
    
    .language-item {
      background: #f8f9fa;
      padding: 0.5rem 1rem;
      border-radius: 8px;
      border-left: 3px solid #007bff;
    }
    
    @media print {
      .btn-group,
      .container .row .col-12:first-child {
        display: none !important;
      }
      
      .cv-preview {
        box-shadow: none;
        padding: 0;
      }
    }
  `]
})
export class CvViewComponent implements OnInit {
  cv: CV | null = null;
  isLoading = false;
  cvId?: string;

  constructor(
    private route: ActivatedRoute,
    private cvService: CvService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.cvId = params['id'];
      if (this.cvId) {
        this.loadCV(this.cvId);
      }
    });
  }

  loadCV(id: string) {
    this.isLoading = true;
    this.cvService.getCVById(id).subscribe({
      next: (cv: CV) => {
        this.cv = cv;
        this.isLoading = false;
      },
      error: (error: any) => {
        console.error('Error loading CV:', error);
        this.isLoading = false;
        // Show mock data for development
        this.loadMockCV();
      }
    });
  }

  loadMockCV() {
    // Mock CV data for development
    this.cv = {
      id: '1',
      personalInfo: {
        fullName: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+1 (555) 123-4567',
        location: 'San Francisco, CA',
        summary: 'Experienced software developer with 5+ years in full-stack web development. Passionate about creating scalable applications and leading development teams.',
        linkedin: 'https://linkedin.com/in/johndoe',
        website: 'https://johndoe.dev'
      },
      experience: [
        {
          jobTitle: 'Senior Frontend Developer',
          company: 'TechCorp Inc.',
          position: 'Senior Frontend Developer',
          startDate: '2022-01-01',
          endDate: '',
          current: true,
          description: 'Lead frontend development team in building scalable React applications. Implemented modern development practices and improved application performance by 40%.'
        },
        {
          jobTitle: 'Full Stack Developer',
          company: 'StartupXYZ',
          position: 'Full Stack Developer',
          startDate: '2020-06-01',
          endDate: '2021-12-31',
          current: false,
          description: 'Developed and maintained full-stack web applications using Node.js, React, and MongoDB. Collaborated with cross-functional teams to deliver high-quality products.'
        }
      ],
      education: [
        {
          degree: 'Bachelor of Science',
          fieldOfStudy: 'Computer Science',
          field: 'Computer Science',
          institution: 'University of California, Berkeley',
          graduationYear: 2020
        }
      ],
      skills: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'SQL', 'MongoDB', 'Docker', 'AWS'],
      languages: [
        { name: 'English', level: 'Native' },
        { name: 'Spanish', level: 'Conversational' }
      ],
      certifications: [
        {
          name: 'AWS Certified Developer',
          issuer: 'Amazon Web Services',
          issueDate: new Date('2023-03-15'),
          expiryDate: new Date('2026-03-15'),
          credentialId: 'AWS-12345'
        }
      ],
      projects: [
        {
          name: 'E-commerce Platform',
          description: 'Built a modern e-commerce platform with React, Node.js, and PostgreSQL. Features include user authentication, payment processing, and real-time inventory management.',
          technologies: ['React', 'Node.js', 'PostgreSQL', 'Stripe API'],
          url: 'https://github.com/johndoe/ecommerce-platform',
          startDate: new Date('2023-01-01'),
          endDate: new Date('2023-06-30')
        }
      ],
      createdAt: new Date('2023-01-01'),
      updatedAt: new Date('2024-01-15')
    };
  }

  formatDate(date: Date | string | undefined): string {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  }

  isLastExperience(exp: any): boolean {
    if (!this.cv?.experience) return true;
    return this.cv.experience.indexOf(exp) === this.cv.experience.length - 1;
  }

  isLastEducation(edu: any): boolean {
    if (!this.cv?.education) return true;
    return this.cv.education.indexOf(edu) === this.cv.education.length - 1;
  }

  isLastCertification(cert: any): boolean {
    if (!this.cv?.certifications) return true;
    return this.cv.certifications.indexOf(cert) === this.cv.certifications.length - 1;
  }

  isLastProject(project: any): boolean {
    if (!this.cv?.projects) return true;
    return this.cv.projects.indexOf(project) === this.cv.projects.length - 1;
  }

  isLastTech(tech: string, technologies: string[]): boolean {
    return technologies.indexOf(tech) === technologies.length - 1;
  }

  exportToPDF() {
    if (this.cvId) {
      this.cvService.exportToPDF(this.cvId).subscribe({
        next: (blob: Blob) => {
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = `${this.cv?.personalInfo.fullName || 'CV'}.pdf`;
          link.click();
          window.URL.revokeObjectURL(url);
        },
        error: (error: any) => {
          console.error('Error exporting PDF:', error);
          alert('PDF export is not available yet. You can use your browser\'s print function to save as PDF.');
        }
      });
    }
  }
}
