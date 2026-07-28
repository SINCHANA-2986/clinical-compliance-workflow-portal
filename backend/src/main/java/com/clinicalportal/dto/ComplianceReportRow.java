package com.clinicalportal.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class ComplianceReportRow {

    private String documentCode;
    private String title;
    private String documentType;
    private String status;
    private String createdBy;
    private String reviewedBy;
    private String createdAt;
    private String reviewedAt;
}
