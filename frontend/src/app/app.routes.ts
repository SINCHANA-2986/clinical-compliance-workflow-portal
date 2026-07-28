import {
  Routes
} from '@angular/router';

import {
  LoginComponent
} from './features/auth/login/login';

import {
  DashboardComponent
} from './features/dashboard/dashboard';

import {
  NewDocumentComponent
} from './features/documents/new-document/new-document';

import {
  DocumentListComponent
} from './features/documents/document-list/document-list';

import {
  DocumentDetailsComponent
} from './features/documents/document-details/document-details';

import {
  ReviewQueueComponent
} from './features/review/review-queue/review-queue';

import {
  AuditTrailComponent
} from './features/audit/audit-trail/audit-trail';

import {
  ComplianceReportsComponent
} from './features/reports/compliance-reports/compliance-reports';

import {
  authGuard
} from './core/guards/auth.guard';

export const routes: Routes = [

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard]
  },

  {
    path: 'documents',
    component: DocumentListComponent,
    canActivate: [authGuard]
  },

  {
    path: 'documents/new',
    component: NewDocumentComponent,
    canActivate: [authGuard]
  },

  {
    path: 'documents/:id',
    component: DocumentDetailsComponent,
    canActivate: [authGuard]
  },

  {
    path: 'review',
    component: ReviewQueueComponent,
    canActivate: [authGuard]
  },

  {
    path: 'audit',
    component: AuditTrailComponent,
    canActivate: [authGuard]
  },

  {
    path: 'reports',
    component: ComplianceReportsComponent,
    canActivate: [authGuard]
  },

  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },

  {
    path: '**',
    redirectTo: 'dashboard'
  }

];