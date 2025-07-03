import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CvService } from '../../../services/cv.service';
import { CV } from '../../../models/interfaces';

@Component({
  selector: 'app-cv-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="page-container">
      <div class="container py-5">
        <!-- Header Section -->
        <div class="page-header mb-5">
          <div class="d-flex justify-content-between align-items-start">
            <div class="header-content">
              <h1 class="page-title">My CVs</h1>
              <p class="page-subtitle">Manage and organize your professional CVs</p>
            </div>
            <a routerLink="/cv/create" class="btn btn-primary btn-create">
              <i class="fas fa-plus me-2"></i>Create New CV
            </a>
          </div>
        </div>

        <!-- CVs Grid -->
        <div class="cvs-grid" *ngIf="cvs.length > 0; else noCvs">
          <div class="cv-card" *ngFor="let cv of cvs">
            <div class="cv-card-header">
              <div class="cv-avatar">
                <i class="fas fa-file-alt"></i>
              </div>
              <div class="cv-status">
                <span class="status-badge status-active">Active</span>
              </div>
            </div>
            
            <div class="cv-card-body">
              <h5 class="cv-title">{{ cv.personalInfo.fullName || 'Untitled CV' }}</h5>
              <p class="cv-summary">
                {{ cv.personalInfo.summary || 'No summary available' | slice:0:120 }}
                <span *ngIf="cv.personalInfo.summary && cv.personalInfo.summary.length > 120">...</span>
              </p>
              
              <div class="cv-meta">
                <div class="meta-item">
                  <i class="fas fa-clock"></i>
                  <span>Updated {{ cv.updatedAt | date:'MMM d, y' }}</span>
                </div>
              </div>
            </div>
            
            <div class="cv-card-footer">
              <div class="cv-actions">
                <a [routerLink]="['/cv/view', cv.id]" class="btn btn-ghost btn-sm" title="View CV">
                  <i class="fas fa-eye"></i>
                </a>
                <a [routerLink]="['/cv/edit', cv.id]" class="btn btn-ghost btn-sm" title="Edit CV">
                  <i class="fas fa-edit"></i>
                </a>
                <button class="btn btn-ghost btn-sm" (click)="exportToPDF(cv.id!)" title="Export PDF">
                  <i class="fas fa-download"></i>
                </button>
                <div class="action-divider"></div>
                <button class="btn btn-ghost btn-sm text-danger" title="Delete CV">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <ng-template #noCvs>
          <div class="empty-state">
            <div class="empty-icon">
              <i class="fas fa-file-alt"></i>
            </div>
            <h3 class="empty-title">No CVs yet</h3>
            <p class="empty-description">
              Create your first professional CV to get started on your career journey
            </p>
            <a routerLink="/cv/create" class="btn btn-primary btn-lg btn-create-first">
              <i class="fas fa-plus me-2"></i>Create Your First CV
            </a>
          </div>
        </ng-template>

        <!-- Loading State -->
        <div class="loading-state" *ngIf="isLoading">
          <div class="loading-spinner-lg"></div>
          <p>Loading your CVs...</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-container {
      min-height: 100vh;
      background: var(--surface-primary);
      position: relative;
    }

    .page-container::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: 
        radial-gradient(circle at 20% 20%, rgba(139, 92, 246, 0.02) 0%, transparent 50%),
        radial-gradient(circle at 80% 80%, rgba(6, 182, 212, 0.02) 0%, transparent 50%);
      pointer-events: none;
      z-index: -1;
    }

    .page-header {
      padding: 2rem 0;
    }

    .header-content {
      flex: 1;
    }

    .page-title {
      font-size: 2.5rem;
      font-weight: 800;
      color: var(--text-primary);
      margin-bottom: 0.5rem;
      background: linear-gradient(135deg, var(--primary-600), var(--accent-500));
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .page-subtitle {
      font-size: 1.2rem;
      color: var(--text-secondary);
      margin-bottom: 0;
    }

    .btn-create {
      padding: 0.75rem 2rem;
      font-weight: 600;
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-lg);
      transition: all 0.3s ease;
    }

    .btn-create:hover {
      transform: translateY(-2px);
      box-shadow: var(--shadow-xl);
    }

    .cvs-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 2rem;
    }

    .cv-card {
      background: var(--surface-primary);
      border: 1px solid var(--border-light);
      border-radius: var(--radius-xl);
      overflow: hidden;
      transition: all 0.4s ease;
      position: relative;
    }

    .cv-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, var(--primary-500), var(--accent-500));
      transform: scaleX(0);
      transition: transform 0.3s ease;
    }

    .cv-card:hover::before {
      transform: scaleX(1);
    }

    .cv-card:hover {
      transform: translateY(-8px);
      box-shadow: var(--shadow-xl);
      border-color: var(--border-focus);
    }

    .cv-card-header {
      padding: 1.5rem 1.5rem 0;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }

    .cv-avatar {
      width: 60px;
      height: 60px;
      background: linear-gradient(135deg, var(--primary-500), var(--primary-600));
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 1.5rem;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }

    .cv-status {
      margin-top: 0.25rem;
    }

    .status-badge {
      padding: 0.25rem 0.75rem;
      border-radius: var(--radius-full);
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.025em;
    }

    .status-active {
      background: rgba(var(--success-500-rgb), 0.1);
      color: var(--success-700);
    }

    .cv-card-body {
      padding: 1rem 1.5rem;
    }

    .cv-title {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 0.75rem;
      line-height: 1.3;
    }

    .cv-summary {
      color: var(--text-secondary);
      line-height: 1.5;
      margin-bottom: 1rem;
      font-size: 0.95rem;
    }

    .cv-meta {
      display: flex;
      gap: 1rem;
    }

    .meta-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--text-tertiary);
      font-size: 0.875rem;
    }

    .meta-item i {
      font-size: 0.75rem;
    }

    .cv-card-footer {
      padding: 0 1.5rem 1.5rem;
      border-top: 1px solid var(--border-light);
      margin-top: 1rem;
      padding-top: 1rem;
    }

    .cv-actions {
      display: flex;
      gap: 0.5rem;
      align-items: center;
    }

    .cv-actions .btn {
      width: 40px;
      height: 40px;
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;
    }

    .cv-actions .btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }

    .action-divider {
      width: 1px;
      height: 20px;
      background: var(--border-light);
      margin: 0 0.5rem;
    }

    .empty-state {
      text-align: center;
      padding: 4rem 2rem;
      max-width: 500px;
      margin: 0 auto;
    }

    .empty-icon {
      width: 120px;
      height: 120px;
      background: linear-gradient(135deg, var(--surface-secondary), var(--surface-tertiary));
      border-radius: var(--radius-full);
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 2rem;
      color: var(--text-tertiary);
      font-size: 3rem;
    }

    .empty-title {
      font-size: 2rem;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 1rem;
    }

    .empty-description {
      font-size: 1.1rem;
      color: var(--text-secondary);
      line-height: 1.6;
      margin-bottom: 2.5rem;
    }

    .btn-create-first {
      padding: 1rem 2.5rem;
      font-size: 1.1rem;
      font-weight: 600;
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-lg);
    }

    .btn-create-first:hover {
      transform: translateY(-3px);
      box-shadow: var(--shadow-xl);
    }

    .loading-state {
      text-align: center;
      padding: 4rem 2rem;
      color: var(--text-secondary);
    }

    .loading-spinner-lg {
      width: 60px;
      height: 60px;
      border: 4px solid var(--border-light);
      border-left: 4px solid var(--primary-500);
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 1.5rem;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    @media (max-width: 768px) {
      .page-header {
        padding: 1rem 0;
      }
      
      .page-header > div {
        flex-direction: column;
        gap: 1.5rem;
        align-items: stretch !important;
      }
      
      .page-title {
        font-size: 2rem;
      }
      
      .cvs-grid {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }
      
      .btn-create {
        width: 100%;
        justify-content: center;
      }
    }
  `]
})
export class CvListComponent implements OnInit {
  cvs: CV[] = [];
  isLoading = false;

  constructor(private cvService: CvService) {}

  ngOnInit() {
    this.loadCVs();
  }

  loadCVs() {
    this.isLoading = true;
    this.cvService.getUserCVs().subscribe({
      next: (cvs) => {
        this.cvs = cvs;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading CVs:', error);
        this.isLoading = false;
      }
    });
  }

  exportToPDF(cvId: string) {
    this.cvService.exportToPDF(cvId).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `CV_${cvId}.pdf`;
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: (error) => {
        console.error('Error exporting PDF:', error);
      }
    });
  }
}
