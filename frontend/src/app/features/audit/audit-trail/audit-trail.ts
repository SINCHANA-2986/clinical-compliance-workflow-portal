import {
  Component,
  OnInit,
  computed,
  inject,
  signal
} from '@angular/core';

import {
  DatePipe
} from '@angular/common';

import {
  Router
} from '@angular/router';

import {
  AuthService
} from '../../../core/services/auth.service';

import {
  AuditService
} from '../../../core/services/audit.service';

import {
  AuditLog
} from '../../../core/models/audit.model';


@Component({
  selector: 'app-audit-trail',
  standalone: true,
  imports: [
    DatePipe
  ],
  templateUrl: './audit-trail.html',
  styleUrl: './audit-trail.scss'
})
export class AuditTrailComponent implements OnInit {

  private readonly authService =
    inject(AuthService);

  private readonly auditService =
    inject(AuditService);

  private readonly router =
    inject(Router);


  readonly user =
    this.authService.currentUser;


  readonly auditLogs =
    signal<AuditLog[]>([]);

  readonly loading =
    signal(true);

  readonly errorMessage =
    signal('');


  readonly totalEvents = computed(
    () => this.auditLogs().length
  );


  readonly submissionEvents = computed(
    () =>
      this.auditLogs().filter(
        log =>
          log.action ===
          'DOCUMENT_SUBMITTED'
      ).length
  );


  readonly approvalEvents = computed(
    () =>
      this.auditLogs().filter(
        log =>
          log.action ===
          'DOCUMENT_APPROVED'
      ).length
  );


  readonly rejectionEvents = computed(
    () =>
      this.auditLogs().filter(
        log =>
          log.action ===
          'DOCUMENT_REJECTED'
      ).length
  );


  ngOnInit(): void {

    const currentUser = this.user();

    /*
     * Backend security already protects /api/audit,
     * but this prevents STAFF users from seeing
     * the Audit Trail page in the UI.
     */
    if (
      currentUser &&
      currentUser.role !== 'ADMIN' &&
      currentUser.role !== 'AUDITOR'
    ) {

      this.router.navigate(['/dashboard']);
      return;
    }

    this.loadAuditLogs();
  }


  loadAuditLogs(): void {

    this.loading.set(true);
    this.errorMessage.set('');

    this.auditService
      .getAuditLogs()
      .subscribe({

        next: logs => {

          this.auditLogs.set(logs);
          this.loading.set(false);
        },

        error: error => {

          console.error(
            'Unable to load audit trail:',
            error
          );

          if (error.status === 403) {

            this.errorMessage.set(
              'You do not have permission to view the audit trail.'
            );

          } else {

            this.errorMessage.set(
              'Unable to load audit trail data.'
            );
          }

          this.loading.set(false);
        }
      });
  }


  openDocument(
    documentId: number
  ): void {

    this.router.navigate([
      '/documents',
      documentId
    ]);
  }


  goToDashboard(): void {

    this.router.navigate([
      '/dashboard'
    ]);
  }


  goToReviewQueue(): void {

    this.router.navigate([
      '/review'
    ]);
  }


  goToAuditTrail(): void {

    this.router.navigate([
      '/audit'
    ]);
  }


  logout(): void {

    this.authService.logout();

    this.router.navigate([
      '/login'
    ]);
  }
}


