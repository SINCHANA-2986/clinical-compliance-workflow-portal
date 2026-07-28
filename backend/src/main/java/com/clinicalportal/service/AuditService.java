package com.clinicalportal.service;

import com.clinicalportal.dto.AuditLogResponse;
import com.clinicalportal.entity.AuditLog;
import com.clinicalportal.entity.WorkflowStatus;
import com.clinicalportal.exception.DocumentNotFoundException;
import com.clinicalportal.repository.AuditLogRepository;
import com.clinicalportal.repository.DocumentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class AuditService {

    private final AuditLogRepository auditLogRepository;
    private final DocumentRepository documentRepository;

    public AuditService(
            AuditLogRepository auditLogRepository,
            DocumentRepository documentRepository) {

        this.auditLogRepository = auditLogRepository;
        this.documentRepository = documentRepository;
    }


    /*
     * Records a workflow transition.
     */
    public void logTransition(
            Long documentId,
            String performedBy,
            String action,
            WorkflowStatus previousStatus,
            WorkflowStatus newStatus,
            String comments) {

        AuditLog auditLog = new AuditLog();

        auditLog.setDocumentId(documentId);
        auditLog.setPerformedBy(performedBy);
        auditLog.setAction(action);
        auditLog.setPreviousStatus(previousStatus);
        auditLog.setNewStatus(newStatus);
        auditLog.setComments(comments);

        auditLogRepository.save(auditLog);
    }


    /*
     * Returns audit history for one document.
     * Oldest event first.
     */
    @Transactional(readOnly = true)
    public List<AuditLogResponse> getDocumentAuditHistory(
            Long documentId) {

        if (!documentRepository.existsById(documentId)) {
            throw new DocumentNotFoundException(documentId);
        }

        return auditLogRepository
                .findByDocumentIdOrderByTimestampAsc(documentId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }


    /*
     * Returns system-wide audit history.
     * Newest event first.
     */
    @Transactional(readOnly = true)
    public List<AuditLogResponse> getAllAuditLogs() {

        return auditLogRepository
                .findAllByOrderByTimestampDesc()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }


    /*
     * Converts AuditLog entity into API response.
     */
    private AuditLogResponse mapToResponse(
            AuditLog auditLog) {

        return AuditLogResponse.builder()
                .id(auditLog.getId())
                .documentId(auditLog.getDocumentId())
                .performedBy(auditLog.getPerformedBy())
                .action(auditLog.getAction())
                .previousStatus(auditLog.getPreviousStatus())
                .newStatus(auditLog.getNewStatus())
                .comments(auditLog.getComments())
                .timestamp(auditLog.getTimestamp())
                .build();
    }
}