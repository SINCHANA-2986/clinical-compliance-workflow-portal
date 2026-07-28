# 🏥 Clinical Compliance Workflow Portal

<div align="center">

### Enterprise Clinical Document Management & Compliance Workflow System

A full-stack enterprise application for managing clinical documents, compliance reviews, approval workflows, audit trails, and PDF reporting.

![Java](https://img.shields.io/badge/Java-21-orange?style=for-the-badge&logo=openjdk)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.x-6DB33F?style=for-the-badge&logo=springboot)
![Angular](https://img.shields.io/badge/Angular-19-DD0031?style=for-the-badge&logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Spring Security](https://img.shields.io/badge/Spring_Security-6DB33F?style=for-the-badge&logo=springsecurity)
![Hibernate](https://img.shields.io/badge/Hibernate-59666C?style=for-the-badge&logo=hibernate)
![JasperReports](https://img.shields.io/badge/JasperReports-PDF_Report-blue?style=for-the-badge)

</div>

---

# 📌 Overview

Clinical organizations require secure workflows for document creation, compliance review, approval tracking, and audit reporting.

The **Clinical Compliance Workflow Portal** is an enterprise-grade web application that streamlines the complete lifecycle of clinical documentation—from document creation to review, approval, auditing, and report generation.

The system implements secure authentication, role-based authorization, workflow management, audit logging, and PDF reporting using a modern full-stack architecture.

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Application Screenshots](#-application-screenshots)
- [Technology Stack](#-technology-stack)
- [System Architecture](#-system-architecture)
- [Application Architecture](#-application-architecture)
- [Project Structure](#-project-structure)
- [Document Workflow](#-document-workflow)
- [Security Features](#-security-features)
- [REST API Endpoints](#-rest-api-endpoints)
- [Database Entities](#-database-entities)
- [Getting Started](#-getting-started)
- [Future Enhancements](#-future-enhancements)
- [Learning Outcomes](#-learning-outcomes)
- [Author](#-author)

# ✨ Key Features

## 🔐 Authentication & Security

- Spring Security authentication
- Role-Based Access Control (Admin, Staff & Auditor)
- Protected REST APIs
- Route Guards (Angular)
- HTTP Authentication Interceptor

---

## 📄 Document Management

- Create clinical documents
- View document details
- Update document metadata
- Document lifecycle tracking
- Document status management

---

## 🔄 Workflow Engine

- Draft workflow
- Submit for review
- Under Review
- Approval workflow
- Rejection handling
- Workflow validation

---

## 📊 Dashboard Analytics

- Total Documents
- Draft Documents
- Under Review
- Approved Documents
- Rejected Documents
- Recent Documents Table

---

## 📋 Audit Trail

- Complete workflow history
- Previous & current status
- Timestamp tracking
- User activity logs
- Review comments
- Chronological audit events

---

## 📑 Reporting

- Generate Compliance PDF Reports
- JasperReports Integration
- Downloadable reports
- Workflow summary
- Document statistics

---

## 🎨 Modern User Interface

- Responsive Angular UI
- Enterprise dashboard
- Professional sidebar navigation
- Status badges
- Data tables
- Form validation
- Clean design system

---

# 📷 Application Screenshots

| Login | Dashboard |
|-------|-----------|
| ![](screenshots/login-page.png) | ![](screenshots/dashboard-admin.png) |

| Documents | Document Details |
|-----------|------------------|
| ![](screenshots/documents-page.png) | ![](screenshots/document-details.png) |

| New Document | Review Queue |
|-------------|--------------|
| ![](screenshots/new-document.png) | ![](screenshots/review-queue.png) |

| Audit Trail | Reports |
|------------|---------|
| ![](screenshots/audit-trail.png) | ![](screenshots/compliance-reports.png) |

| Staff Dashboard | Generated PDF |
|----------------|---------------|
| ![](screenshots/dashboard-staff.png) | ![](screenshots/generated-pdf-report.png) |

# 🛠 Technology Stack

| Category | Technologies |
|-----------|--------------|
| **Frontend** | Angular 19, TypeScript, HTML5, SCSS |
| **Backend** | Java 21, Spring Boot |
| **Security** | Spring Security |
| **ORM** | Hibernate, Spring Data JPA |
| **Database** | PostgreSQL |
| **Reporting** | JasperReports |
| **API** | REST APIs |
| **Build Tools** | Maven, npm |
| **Version Control** | Git & GitHub |

---
# 🏗️ System Architecture

```text
                        ┌─────────────────────────────┐
                        │        Angular 19 UI        │
                        │                             │
                        │ Dashboard                   │
                        │ Documents                   │
                        │ Review Queue                │
                        │ Audit Trail                 │
                        │ Reports                     │
                        └──────────────┬──────────────┘
                                       │
                           HTTP / REST API Calls
                                       │
                        ┌──────────────▼──────────────┐
                        │     Spring Boot Backend     │
                        │                            │
                        │ Authentication             │
                        │ Document Management        │
                        │ Workflow Engine            │
                        │ Audit Service             │
                        │ Report Service            │
                        └──────────────┬──────────────┘
                                       │
                        Spring Data JPA / Hibernate
                                       │
                        ┌──────────────▼──────────────┐
                        │         PostgreSQL             │
                        │                            │
                        │ Users                      │
                        │ Documents                  │
                        │ Audit Logs                 │
                        └─────────────────────────────┘
```

---

# 🏛 Application Architecture

The project follows a layered enterprise architecture that separates responsibilities across the presentation, business, and persistence layers.

```
Angular Frontend
        │
        ▼
REST Controllers
        │
        ▼
Service Layer
        │
        ▼
Repository Layer
        │
        ▼
PostgreSQL Database
```

### Frontend

- Angular 19
- Standalone Components
- Route Guards
- HTTP Interceptors
- Reactive Forms
- SCSS
- TypeScript

### Backend

- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate ORM
- REST Controllers
- Service Layer
- Repository Layer
- Exception Handling

---

# 📁 Project Structure

```text
clinical-compliance-workflow-portal
│
├── backend
│   ├── src
│   │   ├── main
│   │   │   ├── java
│   │   │   │   └── com.clinicalportal
│   │   │   │       ├── config
│   │   │   │       ├── controller
│   │   │   │       ├── dto
│   │   │   │       ├── entity
│   │   │   │       ├── exception
│   │   │   │       ├── repository
│   │   │   │       ├── security
│   │   │   │       └── service
│   │   │   │
│   │   │   └── resources
│   │   │       ├── application.properties
│   │   │       └── reports
│   │   │           └── compliance-report.jrxml
│   │   │
│   │   └── test
│   │
│   └── pom.xml
│
├── frontend
│   ├── src
│   │   └── app
│   │       ├── core
│   │       │   ├── guards
│   │       │   ├── interceptors
│   │       │   ├── models
│   │       │   └── services
│   │       │
│   │       └── features
│   │           ├── auth
│   │           ├── dashboard
│   │           ├── documents
│   │           ├── review
│   │           ├── audit
│   │           └── reports
│   │
│   └── package.json
│
├── screenshots
│
└── README.md
```

---

# 🔄 Document Workflow

```text
                 Create Document
                        │
                        ▼
                    DRAFT
                        │
        Submit for Review
                        │
                        ▼
               UNDER REVIEW
                  │       │
          Approve │       │ Reject
                  ▼       ▼
             APPROVED   REJECTED
```

Every workflow transition is validated by the backend and recorded in the audit trail.

---

# 🔒 Security Features

- Spring Security Authentication
- Role-Based Authorization
- Admin, Staff & Auditor Roles
- Route Protection (Angular Guards)
- HTTP Authentication Interceptor
- Global Exception Handling
- Validation for Workflow Transitions
- Protected REST Endpoints

---

# 🌐 REST API Endpoints

## Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/auth/me` |  Get currently authenticated user |

---

## Documents

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/documents` | Get all documents |
| GET | `/api/documents/{id}` | Get document by ID |
| POST | `/api/documents` | Create document |
| PUT | `/api/documents/{id}` | Update document |
| DELETE | `/api/documents/{id}` | Delete document |

---

## Workflow

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/documents/{id}/submit` | Submit document |
| POST | `/api/documents/{id}/approve` | Approve document |
| POST | `/api/documents/{id}/reject` | Reject document |

---

## Audit

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/audit` | Retrieve audit logs |
| GET | `/api/documents/{id}/audit` | Get audit history for a specific document |

---

## Reports

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/reports/compliance` | Generate Compliance PDF |

---

# 💾 Database Entities

The application uses a relational PostgreSQL database consisting of the following core entities:

| Entity | Purpose |
|---------|---------|
| User | Stores authenticated users and roles |
| Document | Clinical compliance documents |
| AuditLog | Workflow history and audit trail |

---

# 🎯 Enterprise Design Principles

- Layered Architecture
- RESTful API Design
- Separation of Concerns
- Dependency Injection
- Repository Pattern
- DTO Pattern
- Exception Handling
- Role-Based Access Control
- Service-Oriented Business Logic
- Responsive UI Design

# 🚀 Getting Started

## Prerequisites

Before running the application, ensure the following tools are installed:

| Software | Version |
|-----------|----------|
| Java | 21+ |
| Maven | 3.9+ |
| Node.js | 20+ |
| Angular CLI | 19+ |
| PostgreSQL | 16+  |
| Git | Latest |

---

# ⚙️ Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Configure your database in:

```text
src/main/resources/application.properties
```

Example configuration:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/clinical_compliance_db
spring.datasource.username=your_username
spring.datasource.password=your_password

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

Run the Spring Boot application:

```bash
./mvnw spring-boot:run
```

The backend will start at:

```
http://localhost:8080
```

---

# 💻 Frontend Setup

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run the Angular application:

```bash
ng serve
```

The frontend will start at:

```
http://localhost:4200
```

---

# 🔑 Demo Credentials

## Administrator

| Username | Password |
|----------|----------|
| admin01 | admin123 |

---

## Staff

| Username | Password |
|----------|----------|
| staff01 | staff123 |

> **Note:** These are sample credentials created for demonstration purposes.

---

# 📈 Future Enhancements

The project can be extended with enterprise features such as:

- JWT Authentication
- Refresh Token Support
- File Upload & Storage
- Email Notifications
- Document Version Control
- Advanced Search & Filtering
- Pagination
- Dashboard Charts & Analytics
- Multi-Level Approval Workflow
- Digital Signature Integration
- Role & Permission Management
- Docker Deployment
- Kubernetes Support
- CI/CD Pipeline
- Cloud Deployment (AWS / Azure / GCP)

---

# 🎯 Learning Outcomes

Through this project, I gained hands-on experience with:

- Full-Stack Enterprise Application Development
- REST API Design
- Spring Boot & Spring Security
- Angular Standalone Components
- Hibernate & Spring Data JPA
- PostgreSQL Database Design
- Authentication & Authorization
- Workflow Engine Design
- Audit Logging
- JasperReports PDF Generation
- Exception Handling
- Layered Software Architecture
- Responsive UI Development
- Git & GitHub Version Control

---

# ⭐ Project Highlights

- Enterprise-style clinical document management portal
- Secure role-based authentication using Spring Security
- End-to-end document workflow management
- Comprehensive audit trail for compliance monitoring
- PDF report generation using JasperReports
- Clean, responsive Angular 19 interface
- Layered architecture following enterprise design principles
- RESTful backend with separation of concerns
- Professional dashboard with workflow analytics

---

# 🏆 Key Achievements

- Built a complete full-stack enterprise application
- Developed 10+ REST API endpoints
- Implemented secure role-based authentication
- Designed a complete clinical document workflow
- Generated compliance reports using JasperReports
- Created a responsive Angular 19 dashboard
- Implemented audit logging for every workflow transition
- Applied layered architecture and SOLID design principles

# 💡 Why This Project?

This project was built to demonstrate the design and implementation of an enterprise-grade document management system with secure workflows and compliance tracking.

It showcases practical experience with:

- Designing RESTful APIs using Spring Boot
- Building responsive Angular applications
- Implementing role-based authentication and authorization
- Managing workflow-driven business processes
- Recording audit trails for compliance
- Generating professional PDF reports with JasperReports
- Applying layered architecture and software engineering best practices

The project reflects the type of full-stack application commonly used in healthcare, pharmaceutical, and regulated enterprise environments.


# 👩‍💻 Author

**Sinchana Shekhar**

Computer Science Engineering Graduate passionate about building scalable, secure, and enterprise-grade software solutions.

- GitHub: https://github.com/SINCHANA-2986

---

# 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push the branch.
5. Open a Pull Request.

---

# 📄 License

This project is intended for educational and portfolio purposes.

---

<div align="center">

### ⭐ If you found this project interesting, consider giving it a Star!

---

<div align="center">

### Built with ❤️ using Java, Spring Boot, Angular & PostgreSQL

If you found this project useful, consider giving it a ⭐ on GitHub.


</div>
