package com.clinicalportal.service;

import com.clinicalportal.dto.ComplianceReportRow;
import com.clinicalportal.entity.Document;
import com.clinicalportal.repository.DocumentRepository;
import net.sf.jasperreports.engine.*;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;

import java.io.InputStream;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class ReportService {

    private final DocumentRepository documentRepository;

    public ReportService(DocumentRepository documentRepository) {
        this.documentRepository = documentRepository;
    }

    public byte[] generateComplianceReport(String generatedBy) {

        try {

            List<Document> documents = documentRepository.findAll();

            List<ComplianceReportRow> rows = documents.stream()
                    .map(document -> new ComplianceReportRow(
                            document.getDocumentCode(),
                            document.getTitle(),
                            document.getDocumentType(),
                            document.getStatus().name(),
                            document.getCreatedBy(),
                            document.getReviewedBy(),
                            document.getCreatedAt() != null
                                    ? document.getCreatedAt().toString()
                                    : null,
                            document.getReviewedAt() != null
                                    ? document.getReviewedAt().toString()
                                    : null
                    ))
                    .toList();

            JRBeanCollectionDataSource dataSource =
                    new JRBeanCollectionDataSource(rows);

            Map<String, Object> parameters = new HashMap<>();

            parameters.put("generatedBy", generatedBy);
            parameters.put(
                    "generatedAt",
                    LocalDateTime.now().toString()
            );

            ClassPathResource resource =
                    new ClassPathResource(
                            "reports/compliance-report.jrxml"
                    );

            try (InputStream inputStream = resource.getInputStream()) {

                JasperReport jasperReport =
                        JasperCompileManager.compileReport(inputStream);

                JasperPrint jasperPrint =
                        JasperFillManager.fillReport(
                                jasperReport,
                                parameters,
                                dataSource
                        );

                return JasperExportManager
                        .exportReportToPdf(jasperPrint);
            }

        } catch (Exception ex) {
            throw new RuntimeException(
                    "Failed to generate compliance report",
                    ex
            );
        }
    }
}
