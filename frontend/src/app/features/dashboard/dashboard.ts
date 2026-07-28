import {
  Component,
  OnInit,
 computed,
  inject,
  signal
} from '@angular/core';

import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';

import { AuthService } from '../../core/services/auth.service';
import { DocumentService } from '../../core/services/document.service';
import { ClinicalDocument } from '../../core/models/document.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class DashboardComponent implements OnInit {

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

  readonly draftDocuments = computed(
    () =>
      this.documents().filter(
        document => document.status === 'DRAFT'
      ).length
  );

  readonly reviewDocuments = computed(
    () =>
      this.documents().filter(
        document => document.status === 'UNDER_REVIEW'
      ).length
  );

  readonly approvedDocuments = computed(
    () =>
      this.documents().filter(
        document => document.status === 'APPROVED'
      ).length
  );

  readonly rejectedDocuments = computed(
    () =>
      this.documents().filter(
        document => document.status === 'REJECTED'
      ).length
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
            'Unable to load document data.'
          );

          this.loading.set(false);
        }
      });
  }

  /* ---------------- Navigation ---------------- */

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  goToDocuments(): void {
    this.router.navigate(['/documents']);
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

  openDocument(id: number): void {
    this.router.navigate(['/documents', id]);
  }

  /* ---------------- Logout ---------------- */

  logout(): void {

    this.authService.logout();

    this.router.navigate(['/login']);
  }

}