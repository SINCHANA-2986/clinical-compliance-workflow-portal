import { WorkflowStatus } from './document.model';

export interface AuditLog {
  id: number;
  documentId: number;
  performedBy: string;
  action: string;
  previousStatus: WorkflowStatus | null;
  newStatus: WorkflowStatus;
  comments: string | null;
  timestamp: string;
}
