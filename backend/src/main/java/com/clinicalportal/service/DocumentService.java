package com.clinicalportal.service;

import com.clinicalportal.dto.CreateDocumentRequest;
import com.clinicalportal.dto.DocumentResponse;
import com.clinicalportal.dto.UpdateDocumentRequest;
import com.clinicalportal.entity.Document;
import com.clinicalportal.entity.WorkflowStatus;
import com.clinicalportal.exception.DocumentNotFoundException;
import com.clinicalportal.exception.DuplicateDocumentCodeException;
import com.clinicalportal.exception.InvalidWorkflowTransitionException;
import com.clinicalportal.repository.DocumentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class DocumentService {

    private final DocumentRepository documentRepository;

    public DocumentService(DocumentRepository documentRepository) {
        this.documentRepository = documentRepository;
    }

    @Transactional
    public DocumentResponse createDocument(
            CreateDocumentRequest request,
            String createdBy) {

        if (documentRepository.existsByDocumentCode(request.getDocumentCode())) {
            throw new DuplicateDocumentCodeException(
                    request.getDocumentCode()
            );
        }

        Document document = new Document();

        document.setDocumentCode(request.getDocumentCode());
        document.setTitle(request.getTitle());
        document.setDescription(request.getDescription());
        document.setDocumentType(request.getDocumentType());
        document.setFileName(request.getFileName());
        document.setFilePath(request.getFilePath());
        document.setCreatedBy(createdBy);
        document.setStatus(WorkflowStatus.DRAFT);

        return mapToResponse(documentRepository.save(document));
    }

    @Transactional(readOnly = true)
    public List<DocumentResponse> getAllDocuments(
            WorkflowStatus status) {

        List<Document> documents;

        if (status == null) {
            documents = documentRepository.findAll();
        } else {
            documents = documentRepository.findByStatus(status);
        }

        return documents.stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public DocumentResponse getDocumentById(Long id) {

        return mapToResponse(getDocument(id));
    }

    @Transactional
    public DocumentResponse updateDocument(
            Long id,
            UpdateDocumentRequest request,
            String authenticatedUser,
            boolean isAdmin) {

        Document document = getDocument(id);

        if (document.getStatus() != WorkflowStatus.DRAFT) {
            throw new InvalidWorkflowTransitionException(
                    "Only DRAFT documents can be edited"
            );
        }

        if (!isAdmin &&
                !document.getCreatedBy().equals(authenticatedUser)) {

            throw new SecurityException(
                    "You can only edit documents created by you"
            );
        }

        document.setTitle(request.getTitle());
        document.setDescription(request.getDescription());
        document.setDocumentType(request.getDocumentType());
        document.setFileName(request.getFileName());
        document.setFilePath(request.getFilePath());

        return mapToResponse(documentRepository.save(document));
    }

    @Transactional
    public void deleteDocument(
            Long id,
            String authenticatedUser,
            boolean isAdmin) {

        Document document = getDocument(id);

        if (document.getStatus() != WorkflowStatus.DRAFT) {
            throw new InvalidWorkflowTransitionException(
                    "Only DRAFT documents can be deleted"
            );
        }

        if (!isAdmin &&
                !document.getCreatedBy().equals(authenticatedUser)) {

            throw new SecurityException(
                    "You can only delete documents created by you"
            );
        }

        documentRepository.delete(document);
    }

    private Document getDocument(Long id) {
        return documentRepository.findById(id)
                .orElseThrow(() ->
                        new DocumentNotFoundException(id)
                );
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
