package com.clinicalportal.service;

import com.clinicalportal.dto.DocumentResponse;
import com.clinicalportal.dto.WorkflowActionRequest;
import com.clinicalportal.entity.Document;
import com.clinicalportal.entity.WorkflowStatus;
import com.clinicalportal.exception.DocumentNotFoundException;
import com.clinicalportal.exception.InvalidWorkflowTransitionException;
import com.clinicalportal.repository.DocumentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
public class WorkflowService {

    private final DocumentRepository documentRepository;
    private final AuditService auditService;

    public WorkflowService(
            DocumentRepository documentRepository,
            AuditService auditService) {

        this.documentRepository = documentRepository;
        this.auditService = auditService;
    }

    @Transactional
    public DocumentResponse submit(
            Long documentId,
            WorkflowActionRequest request,
            String performedBy) {

        Document document = getDocument(documentId);

        validateStatus(
                document,
                WorkflowStatus.DRAFT,
                "Only DRAFT documents can be submitted for review"
        );

        WorkflowStatus previousStatus = document.getStatus();

        document.setStatus(WorkflowStatus.UNDER_REVIEW);

        Document saved = documentRepository.save(document);

        auditService.logTransition(
                documentId,
                performedBy,
                "DOCUMENT_SUBMITTED",
                previousStatus,
                WorkflowStatus.UNDER_REVIEW,
                request.getComments()
        );

        return mapToResponse(saved);
    }

    @Transactional
    public DocumentResponse approve(
            Long documentId,
            WorkflowActionRequest request,
            String performedBy) {

        Document document = getDocument(documentId);

        validateStatus(
                document,
                WorkflowStatus.UNDER_REVIEW,
                "Only documents UNDER_REVIEW can be approved"
        );

        WorkflowStatus previousStatus = document.getStatus();

        document.setStatus(WorkflowStatus.APPROVED);
        document.setReviewedBy(performedBy);
        document.setReviewedAt(LocalDateTime.now());

        Document saved = documentRepository.save(document);

        auditService.logTransition(
                documentId,
                performedBy,
                "DOCUMENT_APPROVED",
                previousStatus,
                WorkflowStatus.APPROVED,
                request.getComments()
        );

        return mapToResponse(saved);
    }

    @Transactional
    public DocumentResponse reject(
            Long documentId,
            WorkflowActionRequest request,
            String performedBy) {

        Document document = getDocument(documentId);

        validateStatus(
                document,
                WorkflowStatus.UNDER_REVIEW,
                "Only documents UNDER_REVIEW can be rejected"
        );

        WorkflowStatus previousStatus = document.getStatus();

        document.setStatus(WorkflowStatus.REJECTED);
        document.setReviewedBy(performedBy);
        document.setReviewedAt(LocalDateTime.now());

        Document saved = documentRepository.save(document);

        auditService.logTransition(
                documentId,
                performedBy,
                "DOCUMENT_REJECTED",
                previousStatus,
                WorkflowStatus.REJECTED,
                request.getComments()
        );

        return mapToResponse(saved);
    }

    private Document getDocument(Long documentId) {
        return documentRepository.findById(documentId)
                .orElseThrow(() ->
                        new DocumentNotFoundException(documentId)
                );
    }

    private void validateStatus(
            Document document,
            WorkflowStatus requiredStatus,
            String message) {

        if (document.getStatus() != requiredStatus) {
            throw new InvalidWorkflowTransitionException(message);
        }
    }

    private DocumentResponse mapToResponse(Document document) {

        return DocumentResponse.builder()
                .id(document.getId())
                .documentCode(document.getDocumentCode())
                .title(document.getTitle())
                .description(document.getDescription())
                .documentType(document.getDocumentType())
                .fileName(document.getFileName())
                .filePath(document.getFilePath())
                .status(document.getStatus())
                .createdBy(document.getCreatedBy())
                .reviewedBy(document.getReviewedBy())
                .createdAt(document.getCreatedAt())
                .updatedAt(document.getUpdatedAt())
                .reviewedAt(document.getReviewedAt())
                .build();
    }
}
