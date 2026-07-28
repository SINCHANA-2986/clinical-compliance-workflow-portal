package com.clinicalportal.dto;

import com.clinicalportal.entity.WorkflowStatus;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class DocumentResponse {

    private Long id;
    private String documentCode;
    private String title;
    private String description;
    private String documentType;
    private String fileName;
    private String filePath;

    private WorkflowStatus status;

    private String createdBy;
    private String reviewedBy;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime reviewedAt;
}
