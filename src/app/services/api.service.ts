import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = 'http://localhost:8081/api';

  constructor(private http: HttpClient) { }

  // Data Generation
  generateData(count: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/data/generate`, { count });
  }

  // Data Processing (Excel -> CSV)
  processData(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${this.baseUrl}/data/process`, formData);
  }

  // Data Upload (CSV -> DB)
  uploadData(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${this.baseUrl}/data/upload`, formData);
  }

  // Report
  getReport(page: number, size: number, studentId?: number, studentClass?: string): Observable<any> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    
    if (studentId) params = params.set('studentId', studentId.toString());
    if (studentClass) params = params.set('studentClass', studentClass);

    return this.http.get(`${this.baseUrl}/report`, { params });
  }

  exportReport(format: string, studentId?: number, studentClass?: string): Observable<Blob> {
    let params = new HttpParams().set('format', format);
    if (studentId) params = params.set('studentId', studentId.toString());
    if (studentClass) params = params.set('studentClass', studentClass);

    return this.http.get(`${this.baseUrl}/report/export`, { params, responseType: 'blob' });
  }
}
