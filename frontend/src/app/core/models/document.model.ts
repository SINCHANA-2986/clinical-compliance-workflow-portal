export type WorkflowStatus =
  | 'DRAFT'
  | 'UNDER_REVIEW'
  | 'APPROVED'
  | 'REJECTED';

export interface ClinicalDocument {
  id: number;
  documentCode: string;
  title: string;
  description: string | null;
  documentType: string;
  fileName: string | null;
  filePath: string | null;
  status: WorkflowStatus;
  createdBy: string;
  reviewedBy: string | null;
  createdAt: string;
  updatedAt: string | null;
  reviewedAt: string | null;
}

export interface CreateDocumentRequest {
  documentCode: string;
  title: string;
  description: string | null;
  documentType: string;
  fileName: string | null;
  filePath: string | null;
}
