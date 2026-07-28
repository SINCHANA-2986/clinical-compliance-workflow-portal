import {
  Component,
  inject,
  signal
} from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Router } from '@angular/router';

import { AuthService } from '../../../core/services/auth.service';
import { DocumentService } from '../../../core/services/document.service';
import { CreateDocumentRequest } from '../../../core/models/document.model';

@Component({
  selector: 'app-new-document',
  standalone: true,
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './new-document.html',
  styleUrl: './new-document.scss'
})
export class NewDocumentComponent {

  private readonly formBuilder = inject(FormBuilder);
  private readonly documentService = inject(DocumentService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly user = this.authService.currentUser;

  readonly submitting = signal(false);
  readonly errorMessage = signal('');

  readonly documentForm = this.formBuilder.nonNullable.group({

    documentCode: [
      '',
      [
        Validators.required,
        Validators.maxLength(50)
      ]
    ],

    title: [
      '',
      [
        Validators.required,
        Validators.maxLength(200)
      ]
    ],

    description: [''],

    documentType: [
      '',
      [
        Validators.required,
        Validators.maxLength(100)
      ]
    ],

    fileName: [''],

    filePath: ['']
  });

  createDocument(): void {

    this.errorMessage.set('');

    if (this.documentForm.invalid) {
      this.documentForm.markAllAsTouched();
      return;
    }

    const formValue = this.documentForm.getRawValue();

    const request: CreateDocumentRequest = {
      documentCode: formValue.documentCode.trim(),
      title: formValue.title.trim(),

      description:
        formValue.description.trim() || null,

      documentType:
        formValue.documentType.trim(),

      fileName:
        formValue.fileName.trim() || null,

      filePath:
        formValue.filePath.trim() || null
    };

    this.submitting.set(true);

    this.documentService
      .createDocument(request)
      .subscribe({

        next: document => {

          this.submitting.set(false);

          console.log(
            'Document created:',
            document
          );

          this.router.navigate(['/dashboard']);
        },

        error: error => {

          console.error(
            'Unable to create document:',
            error
          );

          this.submitting.set(false);

          if (error.status === 409) {
            this.errorMessage.set(
              'A document with this document code already exists.'
            );
            return;
          }

          if (error.status === 400) {
            this.errorMessage.set(
              'Please check the document information and try again.'
            );
            return;
          }

          if (error.status === 403) {
            this.errorMessage.set(
              'You do not have permission to create documents.'
            );
            return;
          }

          this.errorMessage.set(
            'Unable to create the document. Please try again.'
          );
        }
      });
  }

  cancel(): void {
    this.router.navigate(['/dashboard']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}