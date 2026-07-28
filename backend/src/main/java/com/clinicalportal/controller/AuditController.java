package com.clinicalportal.controller;

import com.clinicalportal.dto.AuditLogResponse;
import com.clinicalportal.service.AuditService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/documents")
public class AuditController {

    private final AuditService auditService;

    public AuditController(AuditService auditService) {
        this.auditService = auditService;
    }

    @GetMapping("/{id}/audit")
    public ResponseEntity<List<AuditLogResponse>> getDocumentAuditHistory(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                auditService.getDocumentAuditHistory(id)
        );
    }
}
