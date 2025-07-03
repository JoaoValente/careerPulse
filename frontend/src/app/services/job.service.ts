import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { JobPosting, Application } from '../models/interfaces';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class JobService {
  private apiUrl = 'http://localhost:8080/api/v1/jobs';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  getJobPostings(): Observable<JobPosting[]> {
    return this.http.get<JobPosting[]>(this.apiUrl);
  }

  getJobs(page: number = 1, limit: number = 10): Observable<JobPosting[]> {
    return this.http.get<JobPosting[]>(`${this.apiUrl}?page=${page}&limit=${limit}`);
  }

  getJobPosting(id: string): Observable<JobPosting> {
    return this.http.get<JobPosting>(`${this.apiUrl}/${id}`);
  }

  createJobPosting(job: JobPosting): Observable<any> {
    return this.http.post(this.apiUrl, job, {
      headers: this.authService.getAuthHeaders()
    });
  }

  updateJobPosting(id: string, job: JobPosting): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, job, {
      headers: this.authService.getAuthHeaders()
    });
  }

  deleteJobPosting(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, {
      headers: this.authService.getAuthHeaders()
    });
  }

  applyToJob(application: Application): Observable<any> {
    return this.http.post(`${this.apiUrl}/apply`, application, {
      headers: this.authService.getAuthHeaders()
    });
  }

  getUserApplications(): Observable<Application[]> {
    return this.http.get<Application[]>(`${this.apiUrl}/applications`, {
      headers: this.authService.getAuthHeaders()
    });
  }

  searchJobs(query: string, location?: string, type?: string): Observable<JobPosting[]> {
    let params = `?q=${encodeURIComponent(query)}`;
    if (location) params += `&location=${encodeURIComponent(location)}`;
    if (type) params += `&type=${encodeURIComponent(type)}`;
    
    return this.http.get<JobPosting[]>(`${this.apiUrl}/search${params}`);
  }
}
