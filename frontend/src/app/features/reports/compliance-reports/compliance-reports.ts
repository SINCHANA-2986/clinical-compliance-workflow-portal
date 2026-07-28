import {
  Component,
  OnInit,
  computed,
  inject,
  signal
} from '@angular/core';

import { Router } from '@angular/router';

import { AuthService } from '../../../core/services/auth.service';
import { DocumentService } from '../../../core/services/document.service';
import { ReportService } from '../../../core/services/report.service';

import {
  ClinicalDocument
} from '../../../core/models/document.model';

@Component({
  selector: 'app-compliance-reports',
  standalone: true,
  imports: [],
  templateUrl: './compliance-reports.html',
  styleUrl: './compliance-reports.scss'
})
export class ComplianceReportsComponent implements OnInit {

  private readonly authService = inject(AuthService);
  private readonly documentService = inject(DocumentService);
  private readonly reportService = inject(ReportService);
  private readonly router = inject(Router);

  readonly user = this.authService.currentUser;

  readonly documents = signal<ClinicalDocument[]>([]);

  readonly loading = signal(true);
  readonly generating = signal(false);

  readonly errorMessage = signal('');
  readonly successMessage = signal('');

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
            'Unable to load report data:',
            error
          );

          this.errorMessage.set(
            'Unable to load compliance report data.'
          );

          this.loading.set(false);
        }
      });
  }

  generateReport(): void {

    if (this.generating()) {
      return;
    }

    this.generating.set(true);

    this.errorMessage.set('');
    this.successMessage.set('');

    this.reportService
      .downloadComplianceReport()
      .subscribe({

        next: blob => {

          const url =
            window.URL.createObjectURL(blob);

          const link =
            document.createElement('a');

          link.href = url;

          link.download =
            'clinical-compliance-report.pdf';

          document.body.appendChild(link);

          link.click();

          document.body.removeChild(link);

          window.URL.revokeObjectURL(url);

          this.generating.set(false);

          this.successMessage.set(
            'Compliance report generated successfully.'
          );
        },

        error: error => {

          console.error(
            'Unable to generate compliance report:',
            error
          );

          this.generating.set(false);

          if (error.status === 403) {

            this.errorMessage.set(
              'You do not have permission to generate compliance reports.'
            );

            return;
          }

          this.errorMessage.set(
            'Unable to generate the compliance report.'
          );
        }
      });
  }

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  goToReviewQueue(): void {
    this.router.navigate(['/review']);
  }

  goToAuditTrail(): void {
    this.router.navigate(['/audit']);
  }

  logout(): void {

    this.authService.logout();

    this.router.navigate(['/login']);
  }
}