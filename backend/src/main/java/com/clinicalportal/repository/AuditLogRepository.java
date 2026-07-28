package com.clinicalportal.repository;

import com.clinicalportal.entity.AuditLog;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AuditLogRepository
        extends JpaRepository<AuditLog, Long> {

    List<AuditLog>
    findByDocumentIdOrderByTimestampAsc(Long documentId);

    List<AuditLog>
    findAllByOrderByTimestampDesc();
}