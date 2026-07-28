package com.clinicalportal.exception;

public class DuplicateDocumentCodeException extends RuntimeException {

    public DuplicateDocumentCodeException(String documentCode) {
        super("Document code already exists: " + documentCode);
    }
}
