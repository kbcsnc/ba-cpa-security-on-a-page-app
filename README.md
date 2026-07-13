# 🛡️ Security Testing Management

A ServiceNow application that digitizes and automates the end-to-end lifecycle of security testing requests — from employee submission through vendor assignment, testing execution, findings remediation, and final closure.

**Scope:** `x_snc_security_t_1`  
**Platform:** ServiceNow (Now SDK / Fluent DSL)  
**SDK Version:** 4.6.0

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Data Model](#data-model)
- [User Interfaces](#user-interfaces)
- [Request Lifecycle](#request-lifecycle)
- [Security & Roles](#security--roles)
- [Business Rules](#business-rules)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Development](#development)

---

## Overview

Security Testing Management (STM) provides a structured workflow for organizations to manage penetration tests, vulnerability assessments, code reviews, and other security testing engagements. It bridges the gap between employees who need security testing and the security team that fulfils those requests.

### Two-Interface Design

| Interface | Audience | Purpose |
|-----------|----------|---------|
| **Employee Portal** | All employees (Requestors) | Submit requests via a guided wizard, track status |
| **Security Team Workspace** | Security analysts & leads | Triage, assign, manage, and close requests |

---

## Features

- ✅ **Multi-step Wizard** — Guided request submission (Project → Environment → Documents)
- ✅ **Lifecycle State Machine** — 12-state workflow from Draft to Closed
- ✅ **Findings Management** — Track vulnerabilities with severity, remediation status, and retesting
- ✅ **Document Collection** — Phased document gathering (prerequisites → scoping)
- ✅ **Vendor Management** — Assign external testing vendors with reference tracking
- ✅ **Role-Based Access** — Three-tier RBAC (Requestor, Team Member, Team Lead)
- ✅ **Automated Notifications** — Business rules trigger alerts on key state transitions
- ✅ **Workspace Dashboard** — At-a-glance queue management with categorized lists
- ✅ **Related Lists** — Request record shows linked Findings and Documents as tabs
- ✅ **Seed Data** — Sample requests, findings, and documents for demo/testing

---

## Architecture

```mermaid
graph TB
    subgraph "Employee Portal"
        A[Wizard Form] --> B[Step: Project Details]
        A --> C[Step: Environment Info]
        A --> D[Step: Documents]
        A --> E[Confirmation]
        F[Request Tracker] --> G[Request Detail View]
    end

    subgraph "Security Team Workspace"
        H[Dashboard / Queue] --> I[Intake Form]
        H --> J[Fulfil Form]
        K[Record View] --> L[Details Tab]
        K --> M[Findings Tab]
        K --> N[Documents Tab]
    end

    subgraph "Backend"
        O[Business Rules] --> P[State Transitions]
        O --> Q[Notifications]
        O --> R[Auto-population]
        S[ACLs] --> T[Role Enforcement]
    end

    A -->|REST API| O
    H -->|REST API| O
```

---

## Data Model

### Tables

```mermaid
erDiagram
    SECURITY_TESTING_REQUEST ||--o{ SECURITY_FINDING : "has findings"
    SECURITY_TESTING_REQUEST ||--o{ SECURITY_TESTING_DOCUMENT : "has documents"
    SECURITY_TESTING_REQUEST }o--|| SYS_USER : "requestor"
    SECURITY_TESTING_REQUEST }o--o| CORE_COMPANY : "vendor"
    SECURITY_FINDING }o--o| SYS_USER : "remediation owner"

    SECURITY_TESTING_REQUEST {
        string number PK "SECTEST prefix"
        reference u_requestor "sys_user (mandatory)"
        string u_project_name "mandatory"
        choice u_testing_category "pentest, vuln assess, etc."
        choice u_environment "prod, uat, dev, cloud"
        string u_environment_detail "URL / IP range"
        choice u_app_type "web, mobile, api, etc."
        choice u_data_classification "public → highly confidential"
        date u_requested_start_date
        string u_business_justification
        choice u_compliance_driver "ISO, SOC2, PCI, etc."
        reference u_vendor "core_company"
        string u_vendor_ref "external ticket #"
        date u_actual_start_date
        date u_actual_end_date
        choice state "12 custom states"
    }

    SECURITY_FINDING {
        string u_finding_title "mandatory"
        reference u_parent_request "mandatory"
        choice u_severity "critical → informational"
        string u_finding_description
        string u_affected_component
        string u_recommendation
        reference u_remediation_owner "sys_user"
        string u_remediation_notes
        choice u_remediation_status "open → closed"
        choice u_retest_result "pass, fail, partial"
        date u_due_date
    }

    SECURITY_TESTING_DOCUMENT {
        string u_document_name "mandatory"
        reference u_parent_request "mandatory"
        choice u_document_type "architecture, NDA, etc."
        choice u_collection_phase "phase 1 or 2"
        choice u_status "pending, received, not required"
        string u_notes
    }
```

### Request Table Details

| Field | Type | Notes |
|-------|------|-------|
| `number` | Auto-number | Prefix `SECTEST`, 7 digits |
| `u_requestor` | Reference → `sys_user` | Mandatory, defaults to current user |
| `u_project_name` | String (200) | Mandatory |
| `u_testing_category` | Choice | Penetration Test, Vulnerability Assessment, Code Review, Cloud Security Review, Third-Party Assessment |
| `u_environment` | Choice | Production, UAT, Development, Cloud |
| `u_data_classification` | Choice | Public, Internal, Confidential, Highly Confidential |
| `u_compliance_driver` | Choice | ISO 27001, SOC2, PCI-DSS, GDPR, Internal Policy, Project Gate |
| `u_vendor` | Reference → `core_company` | Assigned testing vendor |

---

## User Interfaces

### Employee Portal

Accessed at: `/x_snc_security_t_1_portal.do`

A React-based single-page application with:
- **Wizard Form** — 3-step guided submission (Project → Environment → Documents)
- **Request Tracker** — View all your submitted requests with status indicators
- **Request Detail** — Deep-dive into a specific request's progress

### Security Team Workspace

Accessed at: `/now/security-testing`

A Next Experience Workspace with:
- **Categorized Lists** — Open, Assigned to you, All (for Requests, Findings, Documents)
- **Record Pages** — Full record view with related tabs (Findings, Documents)
- **Rich Columns** — Lists show project name, category, environment, state, assignee, and more

---

## Request Lifecycle

```mermaid
stateDiagram-v2
    [*] --> Draft
    Draft --> Submitted : Employee submits
    Submitted --> Under_Review : Team picks up
    Under_Review --> Scoping : Approved
    Under_Review --> Closed_Rejected : Rejected
    Scoping --> Awaiting_Documents : Docs needed
    Awaiting_Documents --> Vendor_Assigned : Docs received
    Scoping --> Vendor_Assigned : No docs needed
    Vendor_Assigned --> Testing_In_Progress : Vendor starts
    Testing_In_Progress --> Findings_Under_Remediation : Findings logged
    Findings_Under_Remediation --> Retest : Remediation done
    Retest --> Findings_Under_Remediation : Retest fails
    Retest --> Final_Review : Retest passes
    Findings_Under_Remediation --> Final_Review : All remediated
    Final_Review --> Closed_Complete : Approved
    Testing_In_Progress --> Final_Review : No findings
```

### State Values

| Value | Label | Description |
|-------|-------|-------------|
| 1 | Draft | Initial creation, not yet submitted |
| 2 | Submitted | Employee has submitted the request |
| 3 | Under Review | Security team is evaluating |
| 4 | Scoping | Approved, defining test scope |
| 5 | Awaiting Documents | Waiting for prerequisite docs |
| 6 | Vendor Assigned | External tester assigned |
| 7 | Testing In Progress | Active security testing |
| 8 | Findings Under Remediation | Vulnerabilities being fixed |
| 9 | Re-test | Verifying remediation |
| 10 | Final Review | All clear, pending closure |
| 100 | Closed - Complete | Successfully completed |
| 200 | Closed - Rejected | Request was rejected |

---

## Security & Roles

### Roles

| Role | Scope Name | Permissions |
|------|------------|-------------|
| **Requestor** | `x_snc_security_t_1.requestor` | Submit requests, upload documents, view own requests & findings |
| **Security Team Member** | `x_snc_security_t_1.security_team` | Full CRUD on requests/findings/documents, workspace access |
| **Security Team Lead** | `x_snc_security_t_1.security_lead` | All team member permissions + delete requests/findings |

### ACL Matrix

| Table | Create | Read | Write | Delete |
|-------|--------|------|-------|--------|
| **Request** | Requestor, Team | Requestor, Team | Team only | Lead only |
| **Finding** | Team only | Requestor, Team | Team only | Lead only |
| **Document** | Requestor, Team | Requestor, Team | Requestor, Team | — |

---

## Business Rules

### Request Rules

| Rule | Trigger | Action |
|------|---------|--------|
| Auto Populate Short Description | Before Insert | Generates `short_description` from category + project name |
| Default Requestor | Before Insert | Sets `u_requestor` to current user if blank |
| On Request Submitted | After Insert/Update (state→2) | Confirms to requestor, notifies team queue |
| On Request Approved | After Update (state→4) | Notifies requestor of approval |
| On Request Rejected | After Update (state→200) | Sends rejection with reason |
| On Vendor Assigned | Before Update (vendor changes) | Sets state to Testing In Progress |
| On Final Approval | After Update (state→100) | Generates completion summary |

### Finding Rules

| Rule | Trigger | Action |
|------|---------|--------|
| Alert on Critical/High Finding | After Insert (severity = critical/high) | Immediate alert to lead & assignee |
| Check All Findings Remediated | After Update (status→remediated/closed/accepted) | Auto-sets request to Final Review if all resolved |

---

## Project Structure

```
src/
├── client/                          # React UI components
│   ├── portal-app.tsx               # Employee Portal entry point
│   ├── portal.css                   # Portal styles
│   ├── portal.html                  # Portal HTML shell
│   ├── workspace-app.tsx            # Workspace custom UI entry
│   ├── workspace-main.tsx           # Workspace main layout
│   ├── workspace.css                # Workspace styles
│   ├── workspace.html               # Workspace HTML shell
│   ├── components/
│   │   ├── Confirmation.tsx         # Post-submission confirmation
│   │   ├── RequestDetail.tsx        # Single request detail view
│   │   ├── RequestTracker.tsx       # My requests list
│   │   ├── StepDocuments.tsx        # Wizard step 3
│   │   ├── StepEnvironment.tsx      # Wizard step 2
│   │   ├── StepProject.tsx          # Wizard step 1
│   │   ├── WizardForm.tsx           # Multi-step form container
│   │   └── workspace/
│   │       ├── Dashboard.tsx        # Team dashboard
│   │       ├── FulfilForm.tsx       # Fulfilment actions
│   │       ├── IntakeForm.tsx       # Quick intake
│   │       └── RequestQueue.tsx     # Queue management
│   ├── services/
│   │   └── api.ts                   # REST API service layer
│   └── utils/
│       ├── fields.ts                # Field configuration helpers
│       └── icons.tsx                # Icon components
├── fluent/                          # ServiceNow Fluent metadata (DSL)
│   ├── index.now.ts                 # Root barrel file
│   ├── business-rules/
│   │   ├── finding-rules.now.ts     # Finding lifecycle rules
│   │   └── request-rules.now.ts     # Request lifecycle rules
│   ├── data/
│   │   ├── seed-documents.now.ts    # Sample documents
│   │   ├── seed-findings.now.ts     # Sample findings
│   │   └── seed-requests.now.ts     # Sample requests
│   ├── navigation/
│   │   └── app-menu.now.ts          # Application navigator menu
│   ├── security/
│   │   └── roles-acls.now.ts        # Roles, ACLs, Applicabilities
│   ├── tables/
│   │   ├── document.now.ts          # Document table definition
│   │   ├── finding.now.ts           # Finding table definition
│   │   ├── list-layouts.now.ts      # List columns & related lists
│   │   ├── request.now.ts           # Request table definition
│   │   └── state-choices.now.ts     # Custom state value records
│   ├── ui-pages/
│   │   ├── employee-portal.now.ts   # Portal UI Page registration
│   │   └── security-workspace.now.ts# Workspace UI Page registration
│   └── workspaces/
│       └── security-testing/
│           ├── dashboard.now.ts     # Workspace dashboard config
│           ├── list-menu.now.ts     # Sidebar list categories
│           └── workspace.now.ts     # Workspace definition
└── server/
    ├── tsconfig.json                # Server-side TS config
    └── workflow-scripts.js          # Business rule script implementations
```

---

## Getting Started

### Prerequisites

- ServiceNow instance (Xanadu or later recommended)
- Now SDK CLI installed (`@servicenow/sdk`)
- Node.js 18+

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd security-testing-management

# Install dependencies
npm install

# Build the application
npm run build

# Deploy to your instance
npm run deploy
```

### Post-Install

1. **Assign Roles** — Grant `x_snc_security_t_1.requestor` to employees and `x_snc_security_t_1.security_team` to your security analysts
2. **Access the Portal** — Navigate to `/x_snc_security_t_1_portal.do`
3. **Access the Workspace** — Navigate to `/now/security-testing` (requires security_team role)

---

## Development

### Build Commands

```bash
npm run build        # Compile Fluent metadata + client bundles
npm run deploy       # Install to connected instance
npm run transform    # Transform legacy metadata to Fluent
npm run types        # Regenerate type definitions
```

### Tech Stack

| Layer | Technology |
|-------|-----------|
| Metadata DSL | ServiceNow Fluent (`.now.ts`) |
| Client UI | React 18, TypeScript, Lucide Icons |
| Components | `@servicenow/react-components` |
| Server Scripts | JavaScript (GlideRecord, gs API) |
| Workspace | Next Experience (UX Framework) |

### Key Design Decisions

- **Extends `task`** — Request table inherits task framework (assignment, SLA, work notes)
- **Custom states** — 12-state lifecycle instead of default task states
- **Two-phase documents** — Prerequisites collected separately from scoping documents
- **Severity-driven alerts** — Critical/High findings trigger immediate notifications
- **Auto-remediation check** — System automatically advances request when all findings resolved

---

## License

UNLICENSED — Internal use only.
