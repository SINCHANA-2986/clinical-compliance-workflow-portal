import {
  Component,
  OnInit,
  inject,
  signal
} from '@angular/core';

import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';

import { AuthService } from '../../../core/services/auth.service';
import { DocumentService } from '../../../core/services/document.service';
import { ClinicalDocument } from '../../../core/models/document.model';

@Component({
  selector: 'app-review-queue',
  standalone: true,
  imports: [
    DatePipe
  ],
  templateUrl: './review-queue.html',
  styleUrl: './review-queue.scss'
})
export class ReviewQueueComponent implements OnInit {

  private readonly authService = inject(AuthService);
  private readonly documentService = inject(DocumentService);
  private readonly router = inject(Router);

  readonly user = this.authService.currentUser;

  readonly documents = signal<ClinicalDocument[]>([]);
  readonly loading = signal(true);
  readonly errorMessage = signal('');

  ngOnInit(): void {
    this.loadReviewQueue();
  }

  loadReviewQueue(): void {

    this.loading.set(true);
    this.errorMessage.set('');

    this.documentService
      .getDocuments('UNDER_REVIEW')
      .subscribe({

        next: documents => {

          this.documents.set(documents);
          this.loading.set(false);
        },

        error: error => {

          console.error(
            'Unable to load review queue:',
            error
          );

          this.errorMessage.set(
            'Unable to load documents awaiting review.'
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

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}