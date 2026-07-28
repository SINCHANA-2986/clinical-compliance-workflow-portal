import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  ClinicalDocument,
  CreateDocumentRequest,
  WorkflowStatus
} from '../models/document.model';

export interface WorkflowActionRequest {
  comments: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class DocumentService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl =
    'http://localhost:8080/api/documents';

  getDocuments(
    status?: WorkflowStatus
  ): Observable<ClinicalDocument[]> {

    if (status) {
      return this.http.get<ClinicalDocument[]>(
        this.apiUrl,
        {
          params: {
            status
          }
        }
      );
    }

    return this.http.get<ClinicalDocument[]>(
      this.apiUrl
    );
  }

  getDocument(
    id: number
  ): Observable<ClinicalDocument> {

    return this.http.get<ClinicalDocument>(
      `${this.apiUrl}/${id}`
    );
  }

  createDocument(
    request: CreateDocumentRequest
  ): Observable<ClinicalDocument> {

    return this.http.post<ClinicalDocument>(
      this.apiUrl,
      request
    );
  }

  submitDocument(
    id: number,
    comments: string | null
  ): Observable<ClinicalDocument> {

    const request: WorkflowActionRequest = {
      comments
    };

    return this.http.post<ClinicalDocument>(
      `${this.apiUrl}/${id}/submit`,
      request
    );
  }

  approveDocument(
    id: number,
    comments: string | null
  ): Observable<ClinicalDocument> {

    const request: WorkflowActionRequest = {
      comments
    };

    return this.http.post<ClinicalDocument>(
      `${this.apiUrl}/${id}/approve`,
      request
    );
  }

  rejectDocument(
    id: number,
    comments: string | null
  ): Observable<ClinicalDocument> {

    const request: WorkflowActionRequest = {
      comments
    };

    return this.http.post<ClinicalDocument>(
      `${this.apiUrl}/${id}/reject`,
      request
    );
  }
}



















