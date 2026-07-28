package com.clinicalportal.controller;

import com.clinicalportal.dto.DocumentResponse;
import com.clinicalportal.dto.WorkflowActionRequest;
import com.clinicalportal.service.WorkflowService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/documents")
public class WorkflowController {

    private final WorkflowService workflowService;

    public WorkflowController(WorkflowService workflowService) {
        this.workflowService = workflowService;
    }

    @PostMapping("/{id}/submit")
    public ResponseEntity<DocumentResponse> submit(
            @PathVariable Long id,
            @RequestBody WorkflowActionRequest request,
            Authentication authentication) {

        return ResponseEntity.ok(
                workflowService.submit(
                        id,
                        request,
                        authentication.getName()
                )
        );
    }

    @PostMapping("/{id}/approve")
    public ResponseEntity<DocumentResponse> approve(
            @PathVariable Long id,
            @RequestBody WorkflowActionRequest request,
            Authentication authentication) {

        return ResponseEntity.ok(
                workflowService.approve(
                        id,
                        request,
                        authentication.getName()
                )
        );
    }

    @PostMapping("/{id}/reject")
    public ResponseEntity<DocumentResponse> reject(
            @PathVariable Long id,
            @RequestBody WorkflowActionRequest request,
            Authentication authentication) {

        return ResponseEntity.ok(
                workflowService.reject(
                        id,
                        request,
                        authentication.getName()
                )
        );
    }
}
