import {
  Component,
  OnInit,
  computed,
  inject,
  signal
} from '@angular/core';

import { DatePipe } from '@angular/common';

import { Router } from '@angular/router';

import { AuthService } from '../../../core/services/auth.service';
import { DocumentService } from '../../../core/services/document.service';

import {
  ClinicalDocument
} from '../../../core/models/document.model';

@Component({
  selector: 'app-document-list',
  standalone: true,
  imports: [
    DatePipe
  ],
  templateUrl: './document-list.html',

  // If you're using Angular 17+, you can use:
  // styleUrl: './document-list.scss'

  styleUrls: [
    './document-list.scss'
  ]
})
export class DocumentListComponent implements OnInit {

  private readonly authService = inject(AuthService);
  private readonly documentService = inject(DocumentService);
  private readonly router = inject(Router);

  readonly user = this.authService.currentUser;

  readonly documents = signal<ClinicalDocument[]>([]);

  readonly loading = signal(true);
  readonly errorMessage = signal('');

  readonly totalDocuments = computed(
    () => this.documents().length
  );

  ngOnInit(): void {
    this.loadDocuments();
  }

  loadDocuments(): void {

    this.loading.set(true);
    this.errorMessage.set('');

    this.documentService
      .getDocuments()
      .subscribe({

        next: documents => {

          this.documents.set(documents);

          this.loading.set(false);

        },

        error: error => {

          console.error(
            'Unable to load documents:',
            error
          );

          this.errorMessage.set(
            'Unable to load documents.'
          );

          this.loading.set(false);

        }

      });

  }

  openDocument(id: number): void {
    this.router.navigate(['/documents', id]);
  }

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  goToNewDocument(): void {
    this.router.navigate(['/documents/new']);
  }

  goToReviewQueue(): void {
    this.router.navigate(['/review']);
  }

  goToAuditTrail(): void {
    this.router.navigate(['/audit']);
  }

  goToReports(): void {
    this.router.navigate(['/reports']);
  }

  logout(): void {

    this.authService.logout();

    this.router.navigate(['/login']);

  }

}