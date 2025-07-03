import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CV } from '../models/interfaces';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class CvService {
  private apiUrl = 'http://localhost:8080/api/v1/cv';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  createCV(cv: CV): Observable<any> {
    return this.http.post(this.apiUrl, cv, {
      headers: this.authService.getAuthHeaders()
    });
  }

  updateCV(id: string, cv: CV): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, cv, {
      headers: this.authService.getAuthHeaders()
    });
  }

  getCV(id: string): Observable<CV> {
    return this.http.get<CV>(`${this.apiUrl}/${id}`, {
      headers: this.authService.getAuthHeaders()
    });
  }

  getCVById(id: string): Observable<CV> {
    return this.getCV(id);
  }

  getUserCVs(): Observable<CV[]> {
    return this.http.get<CV[]>(`${this.apiUrl}/user`, {
      headers: this.authService.getAuthHeaders()
    });
  }

  exportToPDF(id: string): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/${id}/export/pdf`, {
      headers: this.authService.getAuthHeaders(),
      responseType: 'blob'
    });
  }

  deleteCV(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, {
      headers: this.authService.getAuthHeaders()
    });
  }
}
