import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReportService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    'http://localhost:8080/api/reports';

  downloadComplianceReport(): Observable<Blob> {

    return this.http.get(
      `${this.apiUrl}/compliance`,
      {
        responseType: 'blob'
      }
    );
  }
}