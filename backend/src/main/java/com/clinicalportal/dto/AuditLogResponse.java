package com.clinicalportal.dto;

import com.clinicalportal.entity.WorkflowStatus;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class AuditLogResponse {

    private Long id;
    private Long documentId;
    private String performedBy;
    private String action;
    private WorkflowStatus previousStatus;
    private WorkflowStatus newStatus;
    private String comments;
    private LocalDateTime timestamp;
}
