import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { 
    path: 'home', 
    loadComponent: () => import('./components/home/home.component').then(m => m.HomeComponent) 
  },
  { 
    path: 'login', 
    loadComponent: () => import('./components/auth/login/login.component').then(m => m.LoginComponent) 
  },
  { 
    path: 'register', 
    loadComponent: () => import('./components/auth/register/register.component').then(m => m.RegisterComponent) 
  },
  { 
    path: 'cv', 
    //canActivate: [authGuard],
    children: [
      { 
        path: '', 
        loadComponent: () => import('./components/cv/cv-list/cv-list.component').then(m => m.CvListComponent) 
      },
      { 
        path: 'create', 
        loadComponent: () => import('./components/cv/cv-form/cv-form.component').then(m => m.CvFormComponent) 
      },
      { 
        path: 'edit/:id', 
        loadComponent: () => import('./components/cv/cv-form/cv-form.component').then(m => m.CvFormComponent) 
      },
      { 
        path: 'view/:id', 
        loadComponent: () => import('./components/cv/cv-view/cv-view.component').then(m => m.CvViewComponent) 
      }
    ]
  },
  { 
    path: 'jobs', 
    children: [
      { 
        path: '', 
        loadComponent: () => import('./components/jobs/job-list/job-list.component').then(m => m.JobListComponent) 
      },
      { 
        path: 'create', 
        //canActivate: [authGuard],
        loadComponent: () => import('./components/jobs/job-form/job-form.component').then(m => m.JobFormComponent) 
      },
      { 
        path: 'view/:id', 
        loadComponent: () => import('./components/jobs/job-view/job-view.component').then(m => m.JobViewComponent) 
      }
    ]
  },
  { 
    path: 'profile', 
    //canActivate: [authGuard],
    loadComponent: () => import('./components/profile/profile.component').then(m => m.ProfileComponent) 
  },
  { path: '**', redirectTo: '/home' }
];
