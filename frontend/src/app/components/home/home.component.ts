import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="revolutionary-hero">
      <div class="cosmic-gradient"></div>
      <div class="container position-relative">
        <div class="row align-items-center min-vh-100">
          <div class="col-lg-6">
            <div class="hero-content">
              <h1 class="hero-title mb-4">
                Accelerate Your <span class="cosmic-text">Career Pulse</span> & Connect with <span class="neon-text">Elite Opportunities</span>
              </h1>
              <p class="hero-subtitle mb-5">
                Transform your professional journey with CareerPulse - the intelligent platform that connects exceptional talent with premium career opportunities through AI-powered matching and comprehensive career development tools.
              </p>
              <div class="hero-actions">
                <a routerLink="/register" class="btn btn-primary btn-hero">
                  <i class="fas fa-rocket me-2"></i>Start Your Journey
                  <span class="btn-shimmer"></span>
                </a>
                <a routerLink="/jobs" class="btn btn-ghost btn-hero">
                  <i class="fas fa-search me-2"></i>Explore Opportunities
                  <span class="btn-shimmer"></span>
                </a>
              </div>
              <div class="hero-stats">
                <div class="stat-item">
                  <div class="stat-number">25K+</div>
                  <div class="stat-label">Professionals</div>
                </div>
                <div class="stat-item">
                  <div class="stat-number">5K+</div>
                  <div class="stat-label">Premium Jobs</div>
                </div>
                <div class="stat-item">
                  <div class="stat-number">95%</div>
                  <div class="stat-label">Match Rate</div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-lg-6">
            <div class="hero-visual">
              <div class="floating-elements">
                <div class="floating-card card-primary">
                  <div class="card-glow"></div>
                  <i class="fas fa-heartbeat"></i>
                  <span>Career Pulse</span>
                </div>
                <div class="floating-card card-secondary">
                  <div class="card-glow"></div>
                  <i class="fas fa-chart-line"></i>
                  <span>Growth Tracking</span>
                </div>
                <div class="floating-card card-tertiary">
                  <div class="card-glow"></div>
                  <i class="fas fa-users-cog"></i>
                  <span>Smart Matching</span>
                </div>
                <div class="floating-card card-quaternary">
                  <div class="card-glow"></div>
                  <i class="fas fa-crown"></i>
                  <span>Elite Network</span>
                </div>
              </div>
              <div class="hero-orbs">
                <div class="orb orb-1"></div>
                <div class="orb orb-2"></div>
                <div class="orb orb-3"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Enhanced Features Section -->
    <div class="features-section">
      <div class="container">
        <div class="row">
          <div class="col-12 text-center mb-5">
            <h2 class="section-title">Powerful Features for Career Acceleration</h2>
            <p class="section-subtitle">Everything you need to elevate your professional journey and connect with elite opportunities</p>
          </div>
        </div>
        
        <div class="row g-4">
          <!-- Professional Profile Management -->
          <div class="col-md-6 col-lg-4">
            <div class="feature-card cv-feature">
              <div class="feature-icon">
                <i class="fas fa-user-graduate"></i>
              </div>
              <div class="feature-content">
                <h5>Professional Profile</h5>
                <p>Build and maintain your comprehensive professional profile with AI-powered insights and recommendations</p>
                <div class="feature-actions">
                  <a routerLink="/cv/create" class="btn btn-primary btn-sm">
                    <i class="fas fa-plus me-2"></i>Create Profile
                  </a>
                  <a routerLink="/cv" class="btn btn-ghost btn-sm">
                    <i class="fas fa-folder me-2"></i>My Documents
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- Elite Job Matching -->
          <div class="col-md-6 col-lg-4">
            <div class="feature-card job-feature">
              <div class="feature-icon">
                <i class="fas fa-bullseye"></i>
              </div>
              <div class="feature-content">
                <h5>Elite Job Matching</h5>
                <p>Connect with premium opportunities through intelligent matching based on your career pulse and aspirations</p>
                <div class="feature-actions">
                  <a routerLink="/jobs" class="btn btn-success btn-sm">
                    <i class="fas fa-rocket me-2"></i>Find Opportunities
                  </a>
                  <a routerLink="/jobs/create" class="btn btn-ghost btn-sm">
                    <i class="fas fa-plus me-2"></i>Post Position
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- Career Analytics -->
          <div class="col-md-6 col-lg-4">
            <div class="feature-card profile-feature">
              <div class="feature-icon">
                <i class="fas fa-chart-bar"></i>
              </div>
              <div class="feature-content">
                <h5>Career Analytics</h5>
                <p>Track your professional growth and get actionable insights to accelerate your career trajectory</p>
                <div class="feature-actions">
                  <a routerLink="/profile" class="btn btn-info btn-sm">
                    <i class="fas fa-chart-line me-2"></i>View Analytics
                  </a>
                  <a routerLink="/login" class="btn btn-ghost btn-sm">
                    <i class="fas fa-sign-in-alt me-2"></i>Sign In
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="cta-section">
      <div class="container">
        <div class="row">
          <div class="col-12 text-center">
            <div class="cta-content">
              <h2 class="cta-title">Ready to Transform Your Career?</h2>
              <p class="cta-subtitle">Join thousands of professionals who have found their dream job with CVMatcher</p>
              <a routerLink="/register" class="btn btn-cta">
                <i class="fas fa-rocket me-2"></i>Start Building Your Future
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .hero-section {
      position: relative;
      min-height: 100vh;
      overflow: hidden;
      display: flex;
      align-items: center;
    }

    .hero-gradient {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(135deg, var(--primary-500) 0%, var(--primary-600) 35%, var(--accent-500) 70%, var(--primary-700) 100%);
      z-index: -2;
    }

    .hero-gradient::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: 
        linear-gradient(135deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.05) 50%, rgba(0,0,0,0.1) 100%),
        url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E") repeat;
      z-index: -1;
    }

    .hero-content {
      padding: 2rem 0;
      color: white;
    }

    .hero-title {
      font-size: clamp(2.5rem, 5vw, 4rem);
      font-weight: 800;
      line-height: 1.1;
      margin-bottom: 1.5rem;
      text-shadow: 0 2px 10px rgba(0,0,0,0.2);
      color: white;
    }

    .gradient-text {
      background: linear-gradient(135deg, #60d9ef, #00d4ff, #7dd3fc);
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
      filter: drop-shadow(0 2px 8px rgba(96, 217, 239, 0.5));
    }

    .hero-subtitle {
      font-size: 1.25rem;
      font-weight: 400;
      line-height: 1.6;
      opacity: 0.95;
      text-shadow: 0 1px 5px rgba(0,0,0,0.2);
      color: rgba(255, 255, 255, 0.95);
    }

    .hero-actions {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .btn-hero {
      padding: 1rem 2rem;
      font-size: 1.1rem;
      font-weight: 600;
      border-radius: var(--radius-lg);
      transition: all 0.3s ease;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      min-width: 200px;
      justify-content: center;
    }

    .btn-outline-glass {
      background: rgba(255, 255, 255, 0.1);
      border: 2px solid rgba(255, 255, 255, 0.2);
      color: white;
      backdrop-filter: blur(10px);
    }

    .btn-outline-glass:hover {
      background: rgba(255, 255, 255, 0.2);
      border-color: rgba(255, 255, 255, 0.3);
      color: white;
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(0,0,0,0.2);
    }

    .hero-visual {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100%;
      padding: 2rem;
      position: relative;
    }

    .floating-elements {
      position: relative;
      width: 100%;
      height: 400px;
    }

    .floating-card {
      position: absolute;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: var(--radius-xl);
      padding: 1.5rem;
      color: white;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      font-weight: 600;
      animation: float 6s ease-in-out infinite;
      box-shadow: 0 8px 32px rgba(0,0,0,0.2);
      min-width: 150px;
    }

    .floating-card i {
      font-size: 2rem;
      margin-bottom: 0.5rem;
    }

    .card-1 {
      top: 20%;
      left: 10%;
      animation-delay: 0s;
    }

    .card-2 {
      top: 10%;
      right: 20%;
      animation-delay: 2s;
    }

    .card-3 {
      bottom: 20%;
      left: 50%;
      transform: translateX(-50%);
      animation-delay: 4s;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      33% { transform: translateY(-20px) rotate(1deg); }
      66% { transform: translateY(10px) rotate(-1deg); }
    }

    .features-section {
      padding: 6rem 0;
      background: var(--surface-elevated);
      position: relative;
    }

    .section-title {
      font-size: 2.5rem;
      font-weight: 800;
      color: var(--text-primary);
      margin-bottom: 1rem;
    }

    .section-subtitle {
      font-size: 1.2rem;
      color: var(--text-secondary);
      max-width: 600px;
      margin: 0 auto;
    }

    .feature-card {
      background: var(--surface-primary);
      border: 1px solid var(--border-light);
      border-radius: var(--radius-xl);
      padding: 2.5rem 2rem;
      height: 100%;
      transition: all 0.4s ease;
      position: relative;
      overflow: hidden;
    }

    .feature-card::before {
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

    .feature-card:hover::before {
      transform: scaleX(1);
    }

    .feature-card:hover {
      transform: translateY(-8px);
      box-shadow: var(--shadow-xl);
      border-color: var(--border-focus);
    }

    .feature-icon {
      width: 80px;
      height: 80px;
      border-radius: var(--radius-full);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 1.5rem;
      font-size: 2rem;
      color: white;
      position: relative;
      overflow: hidden;
    }

    .cv-feature .feature-icon {
      background: linear-gradient(135deg, var(--primary-500), var(--primary-600));
    }

    .job-feature .feature-icon {
      background: linear-gradient(135deg, var(--success-500), var(--success-600));
    }

    .profile-feature .feature-icon {
      background: linear-gradient(135deg, var(--info-500), var(--info-600));
    }

    .feature-content h5 {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 1rem;
    }

    .feature-content p {
      color: var(--text-secondary);
      line-height: 1.6;
      margin-bottom: 2rem;
    }

    .feature-actions {
      display: flex;
      gap: 0.75rem;
      flex-wrap: wrap;
    }

    .cta-section {
      padding: 6rem 0;
      background: linear-gradient(135deg, var(--primary-500) 0%, var(--primary-600) 50%, var(--accent-500) 100%);
      position: relative;
      overflow: hidden;
    }

    .cta-section::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M20 20c0 11.046-8.954 20-20 20v20h40V20H20z'/%3E%3C/g%3E%3C/svg%3E");
      z-index: 0;
    }

    .cta-content {
      position: relative;
      z-index: 1;
      color: white;
      text-align: center;
    }

    .cta-title {
      font-size: 3rem;
      font-weight: 800;
      margin-bottom: 1.5rem;
      text-shadow: 0 2px 20px rgba(0,0,0,0.3);
    }

    .cta-subtitle {
      font-size: 1.25rem;
      margin-bottom: 3rem;
      opacity: 0.95;
      max-width: 600px;
      margin-left: auto;
      margin-right: auto;
    }

    .btn-cta {
      background: linear-gradient(135deg, var(--accent-500), var(--accent-400));
      border: none;
      color: white;
      padding: 1.25rem 3rem;
      font-size: 1.2rem;
      font-weight: 700;
      border-radius: var(--radius-full);
      transition: all 0.3s ease;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      box-shadow: 0 8px 25px rgba(0,0,0,0.2);
    }

    .btn-cta:hover {
      transform: translateY(-3px);
      box-shadow: 0 12px 35px rgba(0,0,0,0.3);
      background: linear-gradient(135deg, var(--accent-400), var(--accent-300));
      color: white;
    }

    @media (max-width: 768px) {
      .hero-title {
        font-size: 2.5rem;
      }
      
      .hero-actions {
        flex-direction: column;
      }
      
      .btn-hero {
        width: 100%;
      }
      
      .floating-elements {
        height: 300px;
      }
      
      .floating-card {
        min-width: 120px;
        padding: 1rem;
        font-size: 0.9rem;
      }
      
      .feature-card {
        margin-bottom: 2rem;
      }
      
      .cta-title {
        font-size: 2rem;
      }
    }
  `]
})
export class HomeComponent {
  
}
