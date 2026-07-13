import "@servicenow/sdk/global";
import { Record } from "@servicenow/sdk/core";

const KB_CHEUNG = "26f171aecf37fe14fdebbb4e5d851cb7";

export const req1 = Record({
  $id: Now.ID["req-1"],
  table: "x_snc_security_t_1_request",
  data: {
    short_description: "Code Review - Internal Knowledge Base v2.0",
    number: "SECTEST0001001",
    state: 1,
    active: true,
    u_requestor: KB_CHEUNG,
    u_department: "Engineering",
    u_project_name: "Internal Knowledge Base v2.0",
    u_testing_category: "code_review",
    u_environment: "development",
    u_environment_detail: "https://gitlab.internal.acme.com/kb-v2",
    u_app_type: "web_application",
    u_data_classification: "internal",
    u_business_justification: "Major rewrite of internal KB platform with new document management features. Want to proactively identify security issues before moving to UAT."
  }
});

export const req2 = Record({
  $id: Now.ID["req-2"],
  table: "x_snc_security_t_1_request",
  data: {
    short_description: "Penetration Test - Customer Portal v3.2",
    number: "SECTEST0001002",
    state: 3,
    active: true,
    u_requestor: KB_CHEUNG,
    u_department: "Engineering",
    u_project_name: "Customer Portal v3.2",
    u_testing_category: "penetration_test",
    u_environment: "production",
    u_environment_detail: "https://portal.acme.com (203.0.113.10-20)",
    u_app_type: "web_application",
    u_data_classification: "confidential",
    u_requested_start_date: "2025-07-15",
    u_business_justification: "Annual penetration test required before PCI-DSS re-certification. Customer portal processes card payments and must be tested before the August audit window.",
    u_compliance_driver: "pci_dss"
  }
});

export const req3 = Record({
  $id: Now.ID["req-3"],
  table: "x_snc_security_t_1_request",
  data: {
    short_description: "Vulnerability Assessment - Mobile Banking API",
    number: "SECTEST0001003",
    state: 4,
    active: true,
    u_requestor: KB_CHEUNG,
    u_department: "Digital Products",
    u_project_name: "Mobile Banking API Gateway",
    u_testing_category: "vulnerability_assessment",
    u_environment: "uat",
    u_environment_detail: "https://api-uat.banking.acme.com (10.50.20.0/24)",
    u_app_type: "api",
    u_data_classification: "highly_confidential",
    u_requested_start_date: "2025-07-01",
    u_business_justification: "New API gateway for mobile banking app launching Q3. SOC2 compliance requires vulnerability assessment of all externally-facing services before production go-live.",
    u_compliance_driver: "soc2",
    assigned_to: "92385f3f6773011041bc9aa901b730a0"
  }
});

export const req4 = Record({
  $id: Now.ID["req-4"],
  table: "x_snc_security_t_1_request",
  data: {
    short_description: "Cloud Security Review - AWS Migration Phase 2",
    number: "SECTEST0001004",
    state: 7,
    active: true,
    u_requestor: KB_CHEUNG,
    u_department: "Cloud Infrastructure",
    u_project_name: "AWS Migration Phase 2 - Data Warehouse",
    u_testing_category: "cloud_security_review",
    u_environment: "cloud",
    u_environment_detail: "AWS Account: 123456789012 (us-east-1, eu-west-1)",
    u_app_type: "infrastructure",
    u_data_classification: "confidential",
    u_requested_start_date: "2025-06-10",
    u_business_justification: "Migrating core data warehouse to AWS. ISO 27001 compliance requires cloud security review before production workloads go live.",
    u_compliance_driver: "iso_27001",
    assigned_to: "92385f3f6773011041bc9aa901b730a0",
    u_vendor: "c3599ba3db6712003b9cffefbf96191c",
    u_vendor_ref: "ACCENTURE-SEC-2025-0412",
    u_actual_start_date: "2025-06-15"
  }
});

export const req5 = Record({
  $id: Now.ID["req-5"],
  table: "x_snc_security_t_1_request",
  data: {
    short_description: "Penetration Test - HR Self-Service Portal",
    number: "SECTEST0001005",
    state: 8,
    active: true,
    u_requestor: KB_CHEUNG,
    u_department: "Human Resources",
    u_project_name: "HR Self-Service Portal",
    u_testing_category: "penetration_test",
    u_environment: "production",
    u_environment_detail: "https://hr.acme.com (198.51.100.50-60)",
    u_app_type: "web_application",
    u_data_classification: "highly_confidential",
    u_requested_start_date: "2025-05-20",
    u_business_justification: "HR portal redesign with new employee data management features. Project gate requires penetration test before UAT sign-off.",
    u_compliance_driver: "project_gate",
    assigned_to: "92385f3f6773011041bc9aa901b730a0",
    u_vendor: "fd5788f6c3b42150f4ada6bc7a0131d8",
    u_vendor_ref: "ABC-PT-2025-0089",
    u_actual_start_date: "2025-05-25",
    u_actual_end_date: "2025-06-05"
  }
});

export const req6 = Record({
  $id: Now.ID["req-6"],
  table: "x_snc_security_t_1_request",
  data: {
    short_description: "Third-Party Assessment - Vendor Integration Platform",
    number: "SECTEST0001006",
    state: 10,
    active: true,
    u_requestor: KB_CHEUNG,
    u_department: "Procurement IT",
    u_project_name: "Vendor Integration Platform",
    u_testing_category: "third_party_assessment",
    u_environment: "uat",
    u_environment_detail: "https://vendor-hub-uat.acme.com (172.16.30.0/24)",
    u_app_type: "web_application",
    u_data_classification: "confidential",
    u_requested_start_date: "2025-05-01",
    u_business_justification: "New vendor integration platform connecting 200+ suppliers. SOC2 and internal policy require third-party assessment before production onboarding.",
    u_compliance_driver: "soc2",
    assigned_to: "92385f3f6773011041bc9aa901b730a0",
    u_vendor: "820351a1c0a8018b67c73d51c074097c",
    u_vendor_ref: "ACER-TPA-2025-0156",
    u_actual_start_date: "2025-05-10",
    u_actual_end_date: "2025-05-28"
  }
});

export const req7 = Record({
  $id: Now.ID["req-7"],
  table: "x_snc_security_t_1_request",
  data: {
    short_description: "Vulnerability Assessment - Internal CRM System",
    number: "SECTEST0001007",
    state: 100,
    active: false,
    u_requestor: KB_CHEUNG,
    u_department: "Sales Operations",
    u_project_name: "Internal CRM System Upgrade",
    u_testing_category: "vulnerability_assessment",
    u_environment: "cloud",
    u_environment_detail: "Azure Subscription: crm-prod (eastus2)",
    u_app_type: "internal_system",
    u_data_classification: "internal",
    u_requested_start_date: "2025-04-01",
    u_business_justification: "Annual vulnerability assessment of CRM system as part of ISO 27001 continuous improvement programme.",
    u_compliance_driver: "iso_27001",
    assigned_to: "92385f3f6773011041bc9aa901b730a0",
    u_vendor: "c3599ba3db6712003b9cffefbf96191c",
    u_vendor_ref: "ACCENTURE-VA-2025-0203",
    u_actual_start_date: "2025-04-10",
    u_actual_end_date: "2025-04-25",
    close_notes: "All findings remediated and re-tested successfully. Final report approved by Security Lead. No outstanding risks."
  }
});

export const req8 = Record({
  $id: Now.ID["req-8"],
  table: "x_snc_security_t_1_request",
  data: {
    short_description: "Code Review - Marketing Analytics Dashboard",
    number: "SECTEST0001008",
    state: 200,
    active: false,
    u_requestor: KB_CHEUNG,
    u_department: "Marketing",
    u_project_name: "Marketing Analytics Dashboard",
    u_testing_category: "code_review",
    u_environment: "development",
    u_environment_detail: "https://gitlab.internal.acme.com/mktg-analytics",
    u_app_type: "web_application",
    u_data_classification: "public",
    u_requested_start_date: "2025-06-01",
    u_business_justification: "New marketing analytics dashboard displaying campaign performance metrics.",
    u_compliance_driver: "internal_policy",
    assigned_to: "92385f3f6773011041bc9aa901b730a0",
    close_notes: "Rejected: Application only handles public marketing data with no PII or sensitive information. Does not meet threshold for formal security code review per policy SP-402. Recommended self-service SAST scan instead."
  }
});

// REQUEST 9: Re-test — remediation done, verifying fixes
export const req9 = Record({
  $id: Now.ID["req-9"],
  table: "x_snc_security_t_1_request",
  data: {
    short_description: "Penetration Re-test - Payment Gateway API",
    number: "SECTEST0001009",
    state: 9,
    active: true,
    u_requestor: KB_CHEUNG,
    u_department: "Engineering",
    u_project_name: "Payment Gateway API v2.1",
    u_testing_category: "penetration_test",
    u_environment: "uat",
    u_environment_detail: "https://pay-uat.acme.com (10.30.10.0/24)",
    u_app_type: "api",
    u_data_classification: "highly_confidential",
    u_requested_start_date: "2025-06-01",
    u_business_justification: "Re-test of payment gateway API after critical findings were remediated during the initial penetration test round.",
    u_compliance_driver: "pci_dss",
    assigned_to: "92385f3f6773011041bc9aa901b730a0",
    u_vendor: "fd5788f6c3b42150f4ada6bc7a0131d8",
    u_vendor_ref: "ABC-PT-2025-0112",
    u_actual_start_date: "2025-06-08"
  }
});

// --- Additional seed data for dashboard visualizations ---

export const req10 = Record({
  $id: Now.ID["req-10"],
  table: "x_snc_security_t_1_request",
  data: {
    short_description: "Penetration Test - E-Commerce Platform v5",
    number: "SECTEST0001010",
    state: 2,
    active: true,
    u_requestor: KB_CHEUNG,
    u_department: "Digital Commerce",
    u_project_name: "E-Commerce Platform v5",
    u_testing_category: "penetration_test",
    u_environment: "uat",
    u_environment_detail: "https://shop-uat.acme.com",
    u_app_type: "web_application",
    u_data_classification: "confidential",
    u_requested_start_date: "2025-08-01",
    u_business_justification: "New e-commerce platform launching Q3. PCI-DSS requires pen test before go-live.",
    u_compliance_driver: "pci_dss"
  }
});

export const req11 = Record({
  $id: Now.ID["req-11"],
  table: "x_snc_security_t_1_request",
  data: {
    short_description: "Vulnerability Assessment - IoT Device Gateway",
    number: "SECTEST0001011",
    state: 5,
    active: true,
    u_requestor: KB_CHEUNG,
    u_department: "IoT Engineering",
    u_project_name: "IoT Device Gateway v3",
    u_testing_category: "vulnerability_assessment",
    u_environment: "cloud",
    u_environment_detail: "AWS IoT Core - us-west-2",
    u_app_type: "infrastructure",
    u_data_classification: "confidential",
    u_requested_start_date: "2025-07-10",
    u_business_justification: "New IoT gateway processing 50K device connections. Requires vuln assessment before production deployment.",
    u_compliance_driver: "iso_27001",
    assigned_to: "92385f3f6773011041bc9aa901b730a0"
  }
});

export const req12 = Record({
  $id: Now.ID["req-12"],
  table: "x_snc_security_t_1_request",
  data: {
    short_description: "Cloud Security Review - Azure DevOps Migration",
    number: "SECTEST0001012",
    state: 6,
    active: true,
    u_requestor: KB_CHEUNG,
    u_department: "DevOps",
    u_project_name: "Azure DevOps CI/CD Migration",
    u_testing_category: "cloud_security_review",
    u_environment: "cloud",
    u_environment_detail: "Azure DevOps Org: acme-corp (westeurope)",
    u_app_type: "infrastructure",
    u_data_classification: "internal",
    u_requested_start_date: "2025-06-20",
    u_business_justification: "Migrating CI/CD pipelines to Azure DevOps. Security review required for SOC2 Type II.",
    u_compliance_driver: "soc2",
    assigned_to: "92385f3f6773011041bc9aa901b730a0",
    u_vendor: "c3599ba3db6712003b9cffefbf96191c",
    u_vendor_ref: "ACCENTURE-CSR-2025-0518"
  }
});

export const req13 = Record({
  $id: Now.ID["req-13"],
  table: "x_snc_security_t_1_request",
  data: {
    short_description: "Code Review - Patient Records API",
    number: "SECTEST0001013",
    state: 100,
    active: false,
    u_requestor: KB_CHEUNG,
    u_department: "Health IT",
    u_project_name: "Patient Records API v2",
    u_testing_category: "code_review",
    u_environment: "development",
    u_environment_detail: "https://gitlab.internal.acme.com/health-api",
    u_app_type: "api",
    u_data_classification: "highly_confidential",
    u_requested_start_date: "2025-03-15",
    u_business_justification: "API handling patient health records requires code review per HIPAA compliance.",
    u_compliance_driver: "internal_policy",
    assigned_to: "92385f3f6773011041bc9aa901b730a0",
    u_actual_start_date: "2025-03-20",
    u_actual_end_date: "2025-04-05",
    close_notes: "Code review complete. 3 medium findings remediated. No outstanding issues."
  }
});

export const req14 = Record({
  $id: Now.ID["req-14"],
  table: "x_snc_security_t_1_request",
  data: {
    short_description: "Penetration Test - Supply Chain Portal",
    number: "SECTEST0001014",
    state: 100,
    active: false,
    u_requestor: KB_CHEUNG,
    u_department: "Supply Chain",
    u_project_name: "Supply Chain Management Portal",
    u_testing_category: "penetration_test",
    u_environment: "production",
    u_environment_detail: "https://supply.acme.com",
    u_app_type: "web_application",
    u_data_classification: "confidential",
    u_requested_start_date: "2025-02-01",
    u_business_justification: "Annual penetration test of supply chain portal per ISO 27001 requirements.",
    u_compliance_driver: "iso_27001",
    assigned_to: "92385f3f6773011041bc9aa901b730a0",
    u_vendor: "fd5788f6c3b42150f4ada6bc7a0131d8",
    u_vendor_ref: "ABC-PT-2025-0034",
    u_actual_start_date: "2025-02-10",
    u_actual_end_date: "2025-03-01",
    close_notes: "Penetration test complete. All critical/high findings remediated. Risk accepted for 2 low findings."
  }
});

export const req15 = Record({
  $id: Now.ID["req-15"],
  table: "x_snc_security_t_1_request",
  data: {
    short_description: "Third-Party Assessment - Cloud SaaS Provider",
    number: "SECTEST0001015",
    state: 3,
    active: true,
    u_requestor: KB_CHEUNG,
    u_department: "Vendor Management",
    u_project_name: "CloudSync SaaS Vendor Assessment",
    u_testing_category: "third_party_assessment",
    u_environment: "cloud",
    u_environment_detail: "CloudSync SaaS - vendor hosted",
    u_app_type: "web_application",
    u_data_classification: "confidential",
    u_requested_start_date: "2025-07-20",
    u_business_justification: "New SaaS vendor for data synchronization. Third-party security assessment required per procurement policy.",
    u_compliance_driver: "internal_policy"
  }
});

export const req16 = Record({
  $id: Now.ID["req-16"],
  table: "x_snc_security_t_1_request",
  data: {
    short_description: "Vulnerability Assessment - Payments Microservices",
    number: "SECTEST0001016",
    state: 100,
    active: false,
    u_requestor: KB_CHEUNG,
    u_department: "Payments",
    u_project_name: "Payments Microservices Cluster",
    u_testing_category: "vulnerability_assessment",
    u_environment: "production",
    u_environment_detail: "K8s cluster pay-prod (10.40.0.0/16)",
    u_app_type: "api",
    u_data_classification: "highly_confidential",
    u_requested_start_date: "2025-01-15",
    u_business_justification: "PCI-DSS quarterly vulnerability assessment of payment processing microservices.",
    u_compliance_driver: "pci_dss",
    assigned_to: "92385f3f6773011041bc9aa901b730a0",
    u_vendor: "c3599ba3db6712003b9cffefbf96191c",
    u_vendor_ref: "ACCENTURE-VA-2025-0098",
    u_actual_start_date: "2025-01-20",
    u_actual_end_date: "2025-02-10",
    close_notes: "Quarterly vuln assessment passed. All critical patches applied within SLA."
  }
});
