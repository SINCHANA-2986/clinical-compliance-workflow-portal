package com.clinicalportal.controller;

import com.clinicalportal.dto.AuditLogResponse;
import com.clinicalportal.service.AuditService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/audit")
public class AuditTrailController {

    private final AuditService auditService;

    public AuditTrailController(
            AuditService auditService) {

        this.auditService = auditService;
    }

    @GetMapping
    public ResponseEntity<List<AuditLogResponse>>
    getAllAuditLogs() {

        return ResponseEntity.ok(
                auditService.getAllAuditLogs()
        );
    }
}
