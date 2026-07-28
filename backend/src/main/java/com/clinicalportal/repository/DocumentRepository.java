package com.clinicalportal.repository;

import com.clinicalportal.entity.Document;
import com.clinicalportal.entity.WorkflowStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface DocumentRepository extends JpaRepository<Document, Long> {

    Optional<Document> findByDocumentCode(String documentCode);

    boolean existsByDocumentCode(String documentCode);

    List<Document> findByStatus(WorkflowStatus status);
}
