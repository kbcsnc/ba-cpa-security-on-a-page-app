import "@servicenow/sdk/global";
import { Record } from "@servicenow/sdk/core";
import { req4, req5, req6, req7, req9, req12, req14, req16 } from "./seed-requests.now";

const KB_CHEUNG = "26f171aecf37fe14fdebbb4e5d851cb7";

// --- REQUEST 4: Cloud Security Review (Testing In Progress) ---
Record({
  $id: Now.ID["find-4-1"],
  table: "x_snc_security_t_1_finding",
  data: {
    u_parent_request: req4,
    u_finding_title: "S3 Buckets with Public Read Access",
    u_severity: "critical",
    u_finding_description: "Three S3 buckets containing data warehouse exports are configured with public read access. Bucket policies allow unauthenticated access to sensitive business data.",
    u_affected_component: "s3://acme-dw-exports-prod, s3://acme-dw-staging, s3://acme-etl-temp",
    u_recommendation: "Remove public access immediately. Enable S3 Block Public Access at the account level. Implement bucket policies with least-privilege IAM roles.",
    u_remediation_status: "in_progress",
    u_remediation_owner: KB_CHEUNG,
    u_due_date: "2025-06-25"
  }
});

Record({
  $id: Now.ID["find-4-2"],
  table: "x_snc_security_t_1_finding",
  data: {
    u_parent_request: req4,
    u_finding_title: "Overly Permissive IAM Roles",
    u_severity: "high",
    u_finding_description: "Several IAM roles used by Lambda functions have AdministratorAccess policy instead of least-privilege permissions.",
    u_affected_component: "IAM Roles: dw-etl-lambda-role, dw-transform-role",
    u_recommendation: "Audit all IAM roles and replace AdministratorAccess with specific permissions for each function. Use IAM Access Analyzer.",
    u_remediation_status: "open",
    u_due_date: "2025-07-05"
  }
});

Record({
  $id: Now.ID["find-4-3"],
  table: "x_snc_security_t_1_finding",
  data: {
    u_parent_request: req4,
    u_finding_title: "Unencrypted RDS Instances",
    u_severity: "high",
    u_finding_description: "Two RDS PostgreSQL instances used for staging are not encrypted at rest, violating ISO 27001 encryption requirements.",
    u_affected_component: "RDS: acme-dw-staging-db, acme-dw-etl-db",
    u_recommendation: "Enable encryption at rest. Create encrypted snapshots and restore from them for existing unencrypted instances.",
    u_remediation_status: "open",
    u_due_date: "2025-07-01"
  }
});

Record({
  $id: Now.ID["find-4-4"],
  table: "x_snc_security_t_1_finding",
  data: {
    u_parent_request: req4,
    u_finding_title: "CloudTrail Not Enabled in eu-west-1",
    u_severity: "medium",
    u_finding_description: "AWS CloudTrail is not enabled in the eu-west-1 region despite workloads being deployed there. API activity is not logged.",
    u_affected_component: "AWS CloudTrail - eu-west-1 region",
    u_recommendation: "Enable multi-region CloudTrail with log file validation and centralised S3 log delivery.",
    u_remediation_status: "open",
    u_due_date: "2025-07-10"
  }
});

// --- REQUEST 5: Pentest HR Portal (Findings Under Remediation) ---
Record({
  $id: Now.ID["find-5-1"],
  table: "x_snc_security_t_1_finding",
  data: {
    u_parent_request: req5,
    u_finding_title: "Cross-Site Scripting (XSS) in Profile Update Form",
    u_severity: "high",
    u_finding_description: "Stored XSS vulnerability in the employee profile update form. Malicious scripts in the 'bio' field execute when other users view the profile.",
    u_affected_component: "/employee/profile/edit - Bio field",
    u_recommendation: "Implement output encoding on all user-generated content. Apply Content-Security-Policy headers.",
    u_remediation_status: "remediated",
    u_remediation_owner: KB_CHEUNG,
    u_remediation_notes: "Applied DOMPurify sanitisation on all user input. Added CSP headers to prevent inline script execution. Verified fix in staging.",
    u_due_date: "2025-06-15"
  }
});

Record({
  $id: Now.ID["find-5-2"],
  table: "x_snc_security_t_1_finding",
  data: {
    u_parent_request: req5,
    u_finding_title: "Insecure Direct Object Reference (IDOR) on Payslip Endpoint",
    u_severity: "critical",
    u_finding_description: "The /api/payslip/{id} endpoint does not verify the requesting user owns the payslip. Any authenticated user can download other employees' payslips.",
    u_affected_component: "/api/payslip/{id} endpoint",
    u_recommendation: "Implement authorization checks to verify user ownership. Add audit logging for payslip access.",
    u_remediation_status: "in_progress",
    u_remediation_owner: KB_CHEUNG,
    u_remediation_notes: "Authorization middleware drafted. Deploying to staging for testing this week.",
    u_due_date: "2025-06-20"
  }
});

Record({
  $id: Now.ID["find-5-3"],
  table: "x_snc_security_t_1_finding",
  data: {
    u_parent_request: req5,
    u_finding_title: "Missing Rate Limiting on Login Endpoint",
    u_severity: "medium",
    u_finding_description: "The login endpoint does not implement rate limiting, enabling brute force password attacks.",
    u_affected_component: "/auth/login endpoint",
    u_recommendation: "Implement progressive rate limiting (5 attempts/minute) with account lockout after 10 failed attempts.",
    u_remediation_status: "open",
    u_due_date: "2025-06-25"
  }
});

Record({
  $id: Now.ID["find-5-4"],
  table: "x_snc_security_t_1_finding",
  data: {
    u_parent_request: req5,
    u_finding_title: "Sensitive Data in URL Parameters",
    u_severity: "low",
    u_finding_description: "Employee ID and department codes appear as URL query parameters, potentially visible in server logs and browser history.",
    u_affected_component: "Multiple pages using URL-based employee identification",
    u_recommendation: "Use POST requests or session-based identifiers instead of URL parameters.",
    u_remediation_status: "accepted_risk",
    u_remediation_notes: "Risk accepted by CISO. URLs are HTTPS-only and server logs are rotated daily. Will address in next major refactor (Q1 2026).",
    u_due_date: "2025-07-01"
  }
});

// --- REQUEST 6: Third-Party Assessment (Final Review) ---
Record({
  $id: Now.ID["find-6-1"],
  table: "x_snc_security_t_1_finding",
  data: {
    u_parent_request: req6,
    u_finding_title: "Weak TLS Configuration on API Gateway",
    u_severity: "high",
    u_finding_description: "The vendor API gateway supports TLS 1.0 and 1.1 with weak cipher suites enabled.",
    u_affected_component: "API Gateway TLS configuration",
    u_recommendation: "Disable TLS 1.0/1.1. Only allow TLS 1.2+ with strong ciphers (AES-256-GCM, CHACHA20-POLY1305).",
    u_remediation_status: "remediated",
    u_retest_result: "pass",
    u_remediation_notes: "TLS 1.0/1.1 disabled. Configuration updated to TLS 1.3 preferred, 1.2 minimum. Weak ciphers removed.",
    u_due_date: "2025-05-25"
  }
});

Record({
  $id: Now.ID["find-6-2"],
  table: "x_snc_security_t_1_finding",
  data: {
    u_parent_request: req6,
    u_finding_title: "Insufficient Logging of Vendor API Calls",
    u_severity: "medium",
    u_finding_description: "API calls from vendor integrations lack detailed logging for forensic analysis.",
    u_affected_component: "Vendor API middleware logging module",
    u_recommendation: "Log full request metadata, caller identity, response codes, and sanitised request bodies. Integrate with SIEM.",
    u_remediation_status: "remediated",
    u_retest_result: "pass",
    u_remediation_notes: "Enhanced logging pipeline deployed. All vendor API calls now logged to Splunk with 90-day retention.",
    u_due_date: "2025-05-28"
  }
});

Record({
  $id: Now.ID["find-6-3"],
  table: "x_snc_security_t_1_finding",
  data: {
    u_parent_request: req6,
    u_finding_title: "Overly Permissive CORS Configuration",
    u_severity: "low",
    u_finding_description: "CORS headers allow requests from any origin using wildcard (*).",
    u_affected_component: "API Gateway CORS configuration",
    u_recommendation: "Restrict Access-Control-Allow-Origin to trusted vendor domains only.",
    u_remediation_status: "remediated",
    u_retest_result: "pass",
    u_remediation_notes: "CORS whitelist configured with 12 approved vendor domains. Wildcard removed.",
    u_due_date: "2025-05-22"
  }
});

// --- REQUEST 7: CRM Vuln Assessment (Closed - Complete) ---
Record({
  $id: Now.ID["find-7-1"],
  table: "x_snc_security_t_1_finding",
  data: {
    u_parent_request: req7,
    u_finding_title: "Outdated jQuery Library with Known CVEs",
    u_severity: "medium",
    u_finding_description: "CRM frontend uses jQuery 2.1.4 with known CVEs (CVE-2020-11022, CVE-2020-11023).",
    u_affected_component: "CRM Frontend - jQuery 2.1.4",
    u_recommendation: "Upgrade jQuery to latest 3.x version. Review deprecated API usage.",
    u_remediation_status: "closed",
    u_retest_result: "pass",
    u_remediation_notes: "Upgraded to jQuery 3.7.1. All deprecated calls refactored. Regression tests passed.",
    u_due_date: "2025-04-20"
  }
});

Record({
  $id: Now.ID["find-7-2"],
  table: "x_snc_security_t_1_finding",
  data: {
    u_parent_request: req7,
    u_finding_title: "Missing HTTP Security Headers",
    u_severity: "low",
    u_finding_description: "Recommended security headers missing: X-Frame-Options, X-Content-Type-Options, Strict-Transport-Security.",
    u_affected_component: "CRM Web Server configuration",
    u_recommendation: "Configure web server to include all recommended security headers.",
    u_remediation_status: "closed",
    u_retest_result: "pass",
    u_remediation_notes: "All security headers added via nginx config. HSTS max-age set to 1 year with includeSubDomains.",
    u_due_date: "2025-04-22"
  }
});

Record({
  $id: Now.ID["find-7-3"],
  table: "x_snc_security_t_1_finding",
  data: {
    u_parent_request: req7,
    u_finding_title: "Verbose Error Messages in Non-Prod",
    u_severity: "informational",
    u_finding_description: "Application returns detailed stack traces to end users. Not exploitable in production but represents configuration drift risk.",
    u_affected_component: "CRM Error Handler configuration",
    u_recommendation: "Ensure custom error pages for all environments. Validate error config in deployment pipeline.",
    u_remediation_status: "closed",
    u_retest_result: "pass",
    u_remediation_notes: "Custom error pages deployed. Added error-handling validation to CI/CD pipeline.",
    u_due_date: "2025-04-18"
  }
});

// --- REQUEST 9: Pentest Payment Gateway Re-test ---
Record({
  $id: Now.ID["find-9-1"],
  table: "x_snc_security_t_1_finding",
  data: {
    u_parent_request: req9,
    u_finding_title: "SQL Injection in Transaction Search API",
    u_severity: "critical",
    u_finding_description: "The /api/v2/transactions/search endpoint is vulnerable to SQL injection via the date_range parameter.",
    u_affected_component: "/api/v2/transactions/search",
    u_recommendation: "Use parameterised queries. Apply input validation on all date fields.",
    u_remediation_status: "retest_required",
    u_due_date: "2025-06-20"
  }
});

Record({
  $id: Now.ID["find-9-2"],
  table: "x_snc_security_t_1_finding",
  data: {
    u_parent_request: req9,
    u_finding_title: "Weak Session Token Entropy",
    u_severity: "medium",
    u_finding_description: "Session tokens are generated with insufficient entropy (64-bit vs recommended 128-bit), increasing brute-force risk.",
    u_affected_component: "Authentication module - session management",
    u_recommendation: "Upgrade session token generation to 128-bit minimum using cryptographically secure PRNG.",
    u_remediation_status: "open",
    u_due_date: "2025-06-25"
  }
});

Record({
  $id: Now.ID["find-9-3"],
  table: "x_snc_security_t_1_finding",
  data: {
    u_parent_request: req9,
    u_finding_title: "Informational Header Disclosure",
    u_severity: "informational",
    u_finding_description: "The X-Powered-By header reveals the application server version. Low risk but aids attacker reconnaissance.",
    u_affected_component: "HTTP response headers",
    u_recommendation: "Remove or obfuscate X-Powered-By and Server headers.",
    u_remediation_status: "open",
    u_due_date: "2025-07-01"
  }
});

// --- REQUEST 12: Cloud Security Review Azure DevOps ---
Record({
  $id: Now.ID["find-12-1"],
  table: "x_snc_security_t_1_finding",
  data: {
    u_parent_request: req12,
    u_finding_title: "Service Connections with Excessive Azure Permissions",
    u_severity: "high",
    u_finding_description: "Three Azure DevOps service connections have Contributor-level access to production subscriptions.",
    u_affected_component: "Azure DevOps Service Connections",
    u_recommendation: "Apply least-privilege RBAC roles scoped to specific resource groups.",
    u_remediation_status: "open",
    u_due_date: "2025-07-15"
  }
});

Record({
  $id: Now.ID["find-12-2"],
  table: "x_snc_security_t_1_finding",
  data: {
    u_parent_request: req12,
    u_finding_title: "Pipeline Secrets Not Rotated",
    u_severity: "medium",
    u_finding_description: "Variable groups contain secrets that have not been rotated in over 180 days.",
    u_affected_component: "Azure DevOps Variable Groups",
    u_recommendation: "Implement automated secret rotation via Azure Key Vault integration.",
    u_remediation_status: "open",
    u_due_date: "2025-07-20"
  }
});

Record({
  $id: Now.ID["find-12-3"],
  table: "x_snc_security_t_1_finding",
  data: {
    u_parent_request: req12,
    u_finding_title: "No Branch Protection on Release Branches",
    u_severity: "low",
    u_finding_description: "Release branches allow direct pushes without pull request review or required approvals.",
    u_affected_component: "Azure Repos branch policies",
    u_recommendation: "Enable required reviewers and build validation on release branches.",
    u_remediation_status: "open",
    u_due_date: "2025-07-25"
  }
});

// --- REQUEST 14: Pentest Supply Chain Portal (Completed) ---
Record({
  $id: Now.ID["find-14-1"],
  table: "x_snc_security_t_1_finding",
  data: {
    u_parent_request: req14,
    u_finding_title: "CSRF on Supplier Onboarding Form",
    u_severity: "high",
    u_finding_description: "The supplier onboarding form lacks CSRF protection, allowing forged submissions.",
    u_affected_component: "/suppliers/onboard form",
    u_recommendation: "Implement anti-CSRF tokens on all state-changing forms.",
    u_remediation_status: "closed",
    u_retest_result: "pass",
    u_remediation_notes: "CSRF tokens implemented globally. Validated across all forms.",
    u_due_date: "2025-02-20"
  }
});

Record({
  $id: Now.ID["find-14-2"],
  table: "x_snc_security_t_1_finding",
  data: {
    u_parent_request: req14,
    u_finding_title: "Information Disclosure via Error Pages",
    u_severity: "informational",
    u_finding_description: "Custom error pages not configured. Default server error pages leak framework version details.",
    u_affected_component: "Error handler configuration",
    u_recommendation: "Configure custom error pages for 4xx and 5xx responses.",
    u_remediation_status: "closed",
    u_retest_result: "pass",
    u_remediation_notes: "Custom error pages deployed for all HTTP error codes.",
    u_due_date: "2025-02-25"
  }
});

// --- REQUEST 16: Vuln Assessment Payments Microservices (Completed) ---
Record({
  $id: Now.ID["find-16-1"],
  table: "x_snc_security_t_1_finding",
  data: {
    u_parent_request: req16,
    u_finding_title: "Container Images Running as Root",
    u_severity: "high",
    u_finding_description: "Multiple containers in the payments cluster run as UID 0 (root), violating PCI-DSS container hardening requirements.",
    u_affected_component: "K8s deployments: pay-gateway, pay-processor",
    u_recommendation: "Set runAsNonRoot: true in pod security contexts. Rebuild images with non-root users.",
    u_remediation_status: "closed",
    u_retest_result: "pass",
    u_remediation_notes: "All payment containers rebuilt with non-root users. Pod security policies enforced.",
    u_due_date: "2025-02-01"
  }
});

Record({
  $id: Now.ID["find-16-2"],
  table: "x_snc_security_t_1_finding",
  data: {
    u_parent_request: req16,
    u_finding_title: "Unpatched OpenSSL in Base Image",
    u_severity: "critical",
    u_finding_description: "Base container images use OpenSSL 3.0.2 with known CVE-2023-0286 (high severity).",
    u_affected_component: "Container base image: payments-base:1.2",
    u_recommendation: "Update base images to latest OpenSSL 3.1.x. Implement automated image scanning in CI/CD.",
    u_remediation_status: "closed",
    u_retest_result: "pass",
    u_remediation_notes: "Base images rebuilt with OpenSSL 3.1.4. Trivy scanning added to pipeline.",
    u_due_date: "2025-01-28"
  }
});

Record({
  $id: Now.ID["find-16-3"],
  table: "x_snc_security_t_1_finding",
  data: {
    u_parent_request: req16,
    u_finding_title: "K8s Dashboard Exposed Internally",
    u_severity: "low",
    u_finding_description: "Kubernetes dashboard accessible from internal network without authentication.",
    u_affected_component: "K8s Dashboard service",
    u_recommendation: "Restrict access via NetworkPolicy. Require authentication via OIDC proxy.",
    u_remediation_status: "closed",
    u_retest_result: "pass",
    u_remediation_notes: "Dashboard placed behind OIDC proxy with MFA. NetworkPolicy restricts to ops subnet.",
    u_due_date: "2025-02-05"
  }
});
