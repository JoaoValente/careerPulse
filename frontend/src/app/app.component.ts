import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterModule, Router, NavigationEnd, NavigationStart } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from './services/auth.service';
import { User } from './models/interfaces';
import { Subject, takeUntil, filter } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, RouterModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'CVMatcher';
  currentUser: User | null = null;
  currentPageTitle = '';
  showBreadcrumb = false;
  searchQuery = '';
  notificationCount = 3;
  isNavbarCollapsed = true;
  isDarkMode = false;
  isLoading = false;
  
  private destroy$ = new Subject<void>();

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    // Initialize theme
    this.initializeTheme();
  }

  ngOnInit() {
    this.authService.currentUser$.pipe(
      takeUntil(this.destroy$)
    ).subscribe(user => {
      this.currentUser = user;
    });

    // Update breadcrumb based on current route
    this.router.events.pipe(
      takeUntil(this.destroy$)
    ).subscribe((event) => {
      if (event instanceof NavigationStart) {
        this.isLoading = true;
      } else if (event instanceof NavigationEnd) {
        this.isLoading = false;
        this.updateBreadcrumb(event.url);
      }
    });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  updateBreadcrumb(url: string) {
    const routeMap: { [key: string]: string } = {
      '/home': 'Dashboard',
      '/jobs': 'Browse Jobs',
      '/jobs/create': 'Post a Job',
      '/cv': 'My CVs',
      '/cv/create': 'Create CV',
      '/profile': 'My Profile',
      '/login': 'Sign In',
      '/register': 'Sign Up'
    };

    this.currentPageTitle = routeMap[url] || 'Page';
    this.showBreadcrumb = url !== '/' && url !== '/home';
  }

  logout() {
    this.authService.logout();
  }

  toggleNavbar() {
    this.isNavbarCollapsed = !this.isNavbarCollapsed;
  }

  performSearch() {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/jobs'], { 
        queryParams: { search: this.searchQuery } 
      });
    }
  }

  setSearchQuery(query: string) {
    this.searchQuery = query;
    this.performSearch();
  }

  markNotificationsAsRead() {
    this.notificationCount = 0;
  }

  initializeTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      this.isDarkMode = savedTheme === 'dark';
    } else {
      // Check system preference
      this.isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    this.applyTheme();
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    this.applyTheme();
    localStorage.setItem('theme', this.isDarkMode ? 'dark' : 'light');
  }

  private applyTheme() {
    const body = document.body;
    if (this.isDarkMode) {
      body.classList.add('dark-mode');
    } else {
      body.classList.remove('dark-mode');
    }
  }
}
