import {
  Component,
  OnInit,
  computed,
  inject,
  signal
} from '@angular/core';

import { DatePipe } from '@angular/common';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import {
  FormBuilder,
  ReactiveFormsModule
} from '@angular/forms';

import { AuthService } from '../../../core/services/auth.service';
import { DocumentService } from '../../../core/services/document.service';
import { ClinicalDocument } from '../../../core/models/document.model';

@Component({
  selector: 'app-document-details',
  standalone: true,
  imports: [
    DatePipe,
    ReactiveFormsModule
  ],
  templateUrl: './document-details.html',
  styleUrl: './document-details.scss'
})
export class DocumentDetailsComponent implements OnInit {

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly formBuilder = inject(FormBuilder);

  private readonly authService = inject(AuthService);
  private readonly documentService = inject(DocumentService);

  readonly user = this.authService.currentUser;

  readonly document = signal<ClinicalDocument | null>(null);

  readonly loading = signal(true);
  readonly submitting = signal(false);

  readonly errorMessage = signal('');
  readonly successMessage = signal('');

  readonly commentsForm = this.formBuilder.nonNullable.group({
    comments: ['']
  });


  /*
   * STAFF / ADMIN can submit a DRAFT document.
   */
  readonly canSubmit = computed(() => {

    const currentDocument = this.document();
    const currentUser = this.user();

    if (!currentDocument || !currentUser) {
      return false;
    }

    return (
      currentDocument.status === 'DRAFT' &&
      (
        currentUser.role === 'STAFF' ||
        currentUser.role === 'ADMIN'
      )
    );
  });


  /*
   * Only ADMIN can approve/reject a document
   * that is currently UNDER_REVIEW.
   */
  readonly canReview = computed(() => {

    const currentDocument = this.document();
    const currentUser = this.user();

    if (!currentDocument || !currentUser) {
      return false;
    }

    return (
      currentDocument.status === 'UNDER_REVIEW' &&
      currentUser.role === 'ADMIN'
    );
  });


  ngOnInit(): void {

    const id =
      Number(this.route.snapshot.paramMap.get('id'));

    if (!id || Number.isNaN(id)) {

      this.errorMessage.set(
        'Invalid document identifier.'
      );

      this.loading.set(false);
      return;
    }

    this.loadDocument(id);
  }


  loadDocument(id: number): void {

    this.loading.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.documentService
      .getDocument(id)
      .subscribe({

        next: document => {

          this.document.set(document);
          this.loading.set(false);
        },

        error: error => {

          console.error(
            'Unable to load document:',
            error
          );

          if (error.status === 404) {

            this.errorMessage.set(
              'Document not found.'
            );

          } else if (error.status === 403) {

            this.errorMessage.set(
              'You do not have permission to view this document.'
            );

          } else {

            this.errorMessage.set(
              'Unable to load the document.'
            );

          }

          this.loading.set(false);
        }
      });
  }


  /*
   * DRAFT -> UNDER_REVIEW
   */
  submitForReview(): void {

    const currentDocument = this.document();

    if (
      !currentDocument ||
      !this.canSubmit() ||
      this.submitting()
    ) {
      return;
    }

    this.errorMessage.set('');
    this.successMessage.set('');
    this.submitting.set(true);

    const comments =
      this.commentsForm.controls.comments.value
        .trim() || null;

    this.documentService
      .submitDocument(
        currentDocument.id,
        comments
      )
      .subscribe({

        next: updatedDocument => {

          this.document.set(updatedDocument);

          this.commentsForm.reset();

          this.submitting.set(false);

          this.successMessage.set(
            'Document submitted for review successfully.'
          );
        },

        error: error => {

          console.error(
            'Unable to submit document:',
            error
          );

          this.submitting.set(false);

          if (error.status === 400) {

            this.errorMessage.set(
              'This document cannot be submitted in its current status.'
            );

            return;
          }

          if (error.status === 403) {

            this.errorMessage.set(
              'You do not have permission to submit this document.'
            );

            return;
          }

          this.errorMessage.set(
            'Unable to submit the document for review.'
          );
        }
      });
  }


  /*
   * UNDER_REVIEW -> APPROVED
   */
  approveDocument(): void {

    const currentDocument = this.document();

    if (
      !currentDocument ||
      !this.canReview() ||
      this.submitting()
    ) {
      return;
    }

    this.errorMessage.set('');
    this.successMessage.set('');
    this.submitting.set(true);

    const comments =
      this.commentsForm.controls.comments.value
        .trim() || null;

    this.documentService
      .approveDocument(
        currentDocument.id,
        comments
      )
      .subscribe({

        next: updatedDocument => {

          this.document.set(updatedDocument);

          this.commentsForm.reset();

          this.submitting.set(false);

          this.successMessage.set(
            'Document approved successfully.'
          );
        },

        error: error => {

          console.error(
            'Unable to approve document:',
            error
          );

          this.submitting.set(false);

          if (error.status === 400) {

            this.errorMessage.set(
              'This document cannot be approved in its current status.'
            );

            return;
          }

          if (error.status === 403) {

            this.errorMessage.set(
              'You do not have permission to approve this document.'
            );

            return;
          }

          this.errorMessage.set(
            'Unable to approve the document.'
          );
        }
      });
  }


  /*
   * UNDER_REVIEW -> REJECTED
   */
  rejectDocument(): void {

    const currentDocument = this.document();

    if (
      !currentDocument ||
      !this.canReview() ||
      this.submitting()
    ) {
      return;
    }

    this.errorMessage.set('');
    this.successMessage.set('');
    this.submitting.set(true);

    const comments =
      this.commentsForm.controls.comments.value
        .trim() || null;

    this.documentService
      .rejectDocument(
        currentDocument.id,
        comments
      )
      .subscribe({

        next: updatedDocument => {

          this.document.set(updatedDocument);

          this.commentsForm.reset();

          this.submitting.set(false);

          this.successMessage.set(
            'Document rejected successfully.'
          );
        },

        error: error => {

          console.error(
            'Unable to reject document:',
            error
          );

          this.submitting.set(false);

          if (error.status === 400) {

            this.errorMessage.set(
              'This document cannot be rejected in its current status.'
            );

            return;
          }

          if (error.status === 403) {

            this.errorMessage.set(
              'You do not have permission to reject this document.'
            );

            return;
          }

          this.errorMessage.set(
            'Unable to reject the document.'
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


  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}