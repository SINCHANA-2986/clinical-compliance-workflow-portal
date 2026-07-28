import {
  Injectable,
  inject
} from '@angular/core';

import {
  HttpClient
} from '@angular/common/http';

import {
  Observable
} from 'rxjs';

import {
  AuditLog
} from '../models/audit.model';


@Injectable({
  providedIn: 'root'
})
export class AuditService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    'http://localhost:8080/api/audit';


  getAuditLogs(): Observable<AuditLog[]> {

    return this.http.get<AuditLog[]>(
      this.apiUrl
    );
  }
}
