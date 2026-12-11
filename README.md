<div align="center">

# Clinical Compliance Workflow Portal

**Draft → review → approve, with every decision on the record.**

A full-stack portal for regulated document workflows. Staff draft clinical documents, admins approve or reject them, auditors read the trail, and anyone with the right role can export a compliance PDF. The backend enforces a four-state workflow, and each status change and its audit entry are saved together in a single transaction, so a document can't change state without a record of who changed it.

![Java](https://img.shields.io/badge/Java-17%2B-ED8B00?logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.1-6DB33F?logo=springboot&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-21-DD0031?logo=angular&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)
![JasperReports](https://img.shields.io/badge/JasperReports-7.0.3-1f2428)

</div>

## At a glance

| Property | What the code does | Where to check |
|---|---|---|
| **Workflow** | 4 states: `DRAFT → UNDER_REVIEW → APPROVED / REJECTED`. Any other move returns `409 Conflict` | `WorkflowService.java`, `WorkflowStatus.java` |
| **Audit trail** | Each transition writes actor, action, previous/new status, comment and timestamp in the same `@Transactional` call as the status change | `WorkflowService.java`, `AuditService.java`, `AuditLog.java` |
| **Access control** | 3 roles (`ADMIN`, `STAFF`, `AUDITOR`) enforced per endpoint on the server, and mirrored in the UI | `SecurityConfig.java`, `dashboard.html` |
| **Authentication** | HTTP Basic against users in PostgreSQL, passwords hashed with BCrypt | `SecurityConfig.java`, `CustomUserDetailsService.java` |
| **Edit rules** | Only `DRAFT` documents can be edited or deleted, and only by their author or an admin | `DocumentService.java` |
| **API** | 12 REST endpoints, consistent JSON errors (`400 / 403 / 404 / 409`) | `controller/`, `GlobalExceptionHandler.java` |
| **Reporting** | One-click compliance PDF compiled from a JasperReports template | `ReportService.java`, `compliance-report.jrxml` |

<div align="center">

<img src="screenshots/dashboard-admin.png" alt="Admin dashboard showing document counts by status and recent documents" width="100%">

<sub>Admin dashboard: document counts by status, recent activity, and role-aware actions.</sub>

</div>

---

## How it works

```mermaid
flowchart LR
  subgraph Browser["Angular 21 SPA · :4200"]
    UI["Dashboard · Documents · Review queue<br/>Audit trail · Reports"]
    G["authGuard + authInterceptor<br/>Basic header on every call"]
  end
  subgraph API["Spring Boot · :8080"]
    SEC["Spring Security<br/>role rules per endpoint"]
    C["Controllers<br/>documents · workflow · audit · reports · auth"]
    S["Services<br/>DocumentService · WorkflowService<br/>AuditService · ReportService"]
    J["JasperReports<br/>compliance-report.jrxml → PDF"]
  end
  DB[("PostgreSQL<br/>app_users · documents · audit_logs")]
  UI --> G -->|"REST + HTTP Basic"| SEC --> C --> S
  S -->|"Spring Data JPA"| DB
  S --> J
```

- **The server decides the workflow.** The UI hides buttons a role can't use, but the rules live in `SecurityConfig` (who) and `WorkflowService` (when). Calling the API directly still can't skip review: only an admin can approve, and only from `UNDER_REVIEW`.
- **Status and audit entry are saved together.** `submit`, `approve` and `reject` each change the status and write the `AuditLog` row inside one transaction. If either write fails, both roll back.
- **Locked after submission.** Once a document leaves `DRAFT`, edits and deletes return `409`. An approved record stays as it was approved.
- **Layered on purpose.** Controllers → services → repositories, with DTOs at the edge so entities never leave the API.

## Workflow and roles

```mermaid
stateDiagram-v2
  [*] --> DRAFT: create (STAFF / ADMIN)
  DRAFT --> DRAFT: edit or delete (author / ADMIN)
  DRAFT --> UNDER_REVIEW: submit (STAFF / ADMIN)
  UNDER_REVIEW --> APPROVED: approve (ADMIN)
  UNDER_REVIEW --> REJECTED: reject (ADMIN)
  APPROVED --> [*]
  REJECTED --> [*]
```

| Action | STAFF | ADMIN | AUDITOR |
|---|:---:|:---:|:---:|
| View documents | ✓ | ✓ | ✓ |
| Create document | ✓ | ✓ | |
| Edit / delete a `DRAFT` | own only | any | |
| Submit for review | ✓ | ✓ | |
| Approve / reject | | ✓ | |
| View audit trail | | ✓ | ✓ |
| Download compliance PDF | | ✓ | ✓ |

## Quick start

You need Java 17+, Node 20.19+ and PostgreSQL running locally.

**1. Create the database**

```bash
createdb clinical_compliance_db
```

**2. Start the backend** (tables are created on first run, and three demo users are seeded)

```bash
cd backend
SPRING_DATASOURCE_USERNAME=<your_pg_user> \
SPRING_DATASOURCE_PASSWORD=<your_pg_password> \
./mvnw spring-boot:run
```

The API runs at <http://localhost:8080>.

**3. Start the frontend**

```bash
cd frontend
npm install
npm start
```

Open <http://localhost:4200> and sign in with one of the demo accounts.

| Role | Username | Password |
|---|---|---|
| Admin | `admin01` | `Admin@123` |
| Staff | `staff01` | `Staff@123` |
| Auditor | `auditor01` | `Auditor@123` |

> [!TIP]
> To see the whole workflow, log in as `staff01`, create a document and submit it. Then log in as `admin01` and approve it from the review queue. Finally, log in as `auditor01` to read the trail and download the PDF.

> [!WARNING]
> These accounts are seeded by `DataInitializer.java` for local demos only. Change or remove them before deploying anywhere.

## API

All endpoints are under `/api` and require HTTP Basic auth.

| Method | Endpoint | Roles | Notes |
|---|---|---|---|
| `GET` | `/auth/me` | all | Current user and role |
| `GET` | `/documents?status=` | all | Optional filter: `DRAFT`, `UNDER_REVIEW`, `APPROVED`, `REJECTED` |
| `GET` | `/documents/{id}` | all | |
| `POST` | `/documents` | STAFF, ADMIN | Created as `DRAFT`; `documentCode` must be unique (`409` if not) |
| `PUT` | `/documents/{id}` | author, ADMIN | `DRAFT` only |
| `DELETE` | `/documents/{id}` | author, ADMIN | `DRAFT` only; returns `204` |
| `POST` | `/documents/{id}/submit` | STAFF, ADMIN | Body: `{"comments": "..."}` |
| `POST` | `/documents/{id}/approve` | ADMIN | Body: `{"comments": "..."}` |
| `POST` | `/documents/{id}/reject` | ADMIN | Body: `{"comments": "..."}` |
| `GET` | `/documents/{id}/audit` | ADMIN, AUDITOR | Oldest first |
| `GET` | `/audit` | ADMIN, AUDITOR | All events, newest first |
| `GET` | `/reports/compliance` | ADMIN, AUDITOR | Returns `clinical-compliance-report.pdf` |

Errors share one shape:

```json
{ "timestamp": "...", "status": 409, "error": "Conflict",
  "message": "Only DRAFT documents can be submitted for review", "path": "/api/documents/4/submit" }
```

## Screens

| Documents | Document details |
|---|---|
| ![Document list](screenshots/documents-page.png) | ![Document details](screenshots/document-details.png) |
| **Review queue** | **Audit trail** |
| ![Review queue](screenshots/review-queue.png) | ![Audit trail](screenshots/audit-trail.png) |
| **Compliance reports** | **Generated PDF** |
| ![Compliance reports](screenshots/compliance-reports.png) | ![Generated PDF report](screenshots/generated-pdf-report.png) |

More in [`screenshots/`](screenshots/): login, new document, staff dashboard.

## Status and known limits

| Area | Status |
|---|---|
| Workflow, roles, audit trail, PDF report | Working end to end (see screenshots) |
| Frontend production build | `ng build` passes, with 4 SCSS files over the 4 kB style budget (warnings only) |
| Automated tests | Not yet meaningful: the backend has only the default context test, and 6 of 7 frontend specs still import the old generated class names (`ReviewQueue` instead of `ReviewQueueComponent`), so `ng test` fails to compile |
| File attachments | Metadata only: `fileName` and `filePath` are stored as text, and there is no upload or storage yet |

What's next, in priority order:

1. **Fix and extend the tests.** Rename the spec imports first. Then add `WorkflowService` tests that try every illegal transition and check that each one returns `409` without writing an audit row.
2. **Record the full lifecycle.** Create, edit and delete aren't audited yet, only workflow transitions are.
3. **Harden auth.** Replace Basic credentials kept in `sessionStorage` with token or session auth, and move the hard-coded API URL and CORS origin (`localhost`) into config.
4. **Separation of duties.** Stop admins from approving documents they wrote, and check ownership on `submit`, which today lets any staff member submit any draft.
5. **Production setup.** Use migrations (Flyway) instead of `ddl-auto=update`, add pagination, add real file storage, and add Docker Compose and CI.

## Repository layout

```text
backend/                      Spring Boot API (Maven)
  src/main/java/com/clinicalportal/
    config/                   Security rules, CORS, demo-user seeding
    controller/               REST endpoints
    service/                  Document, workflow, audit and report logic
    entity/ repository/       JPA entities (User, Document, AuditLog) and repositories
    dto/ exception/           Request/response models, global error handling
  src/main/resources/
    application.properties    Database and server config
    reports/compliance-report.jrxml   PDF template
frontend/                     Angular 21 SPA (standalone components, signals)
  src/app/core/               Auth service, guard, interceptor, API services, models
  src/app/features/           auth · dashboard · documents · review · audit · reports
screenshots/                  UI captures used in this README
```

## Author

Built by **Sinchana Shekhar** ([@SINCHANA-2986](https://github.com/SINCHANA-2986)).

Issues and pull requests are welcome. Please say in a PR which role(s) you tested the change with.

## License

This project is for educational and portfolio use. No open-source license has been chosen yet, so please ask the author before reusing the code.
