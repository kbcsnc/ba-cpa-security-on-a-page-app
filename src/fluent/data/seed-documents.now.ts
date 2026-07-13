import "@servicenow/sdk/global";
import { Record } from "@servicenow/sdk/core";
import { req2, req3, req4, req5, req6, req7, req8 } from "./seed-requests.now";

// --- REQUEST 2: Submitted (Customer Portal v3.2 Pentest) ---
Record({
  $id: Now.ID["doc-2-1"],
  table: "x_snc_security_t_1_document",
  data: {
    u_parent_request: req2,
    u_document_name: "Customer Portal Architecture Diagram",
    u_document_type: "architecture_diagram",
    u_collection_phase: "phase_1",
    u_status: "received",
    u_notes: "Uploaded with initial submission. Shows frontend, API gateway, and payment service tiers."
  }
});

Record({
  $id: Now.ID["doc-2-2"],
  table: "x_snc_security_t_1_document",
  data: {
    u_parent_request: req2,
    u_document_name: "Payment Data Flow Diagram",
    u_document_type: "data_flow_diagram",
    u_collection_phase: "phase_1",
    u_status: "received"
  }
});

Record({
  $id: Now.ID["doc-2-3"],
  table: "x_snc_security_t_1_document",
  data: {
    u_parent_request: req2,
    u_document_name: "2024 PCI-DSS Audit Report",
    u_document_type: "previous_test_report",
    u_collection_phase: "phase_1",
    u_status: "pending",
    u_notes: "Requested from compliance team — expected by end of week."
  }
});

// --- REQUEST 3: Scoping (Mobile Banking API) ---
Record({
  $id: Now.ID["doc-3-1"],
  table: "x_snc_security_t_1_document",
  data: {
    u_parent_request: req3,
    u_document_name: "API Gateway Architecture Overview",
    u_document_type: "architecture_diagram",
    u_collection_phase: "phase_1",
    u_status: "received"
  }
});

Record({
  $id: Now.ID["doc-3-2"],
  table: "x_snc_security_t_1_document",
  data: {
    u_parent_request: req3,
    u_document_name: "API Endpoint & Data Flow Documentation",
    u_document_type: "data_flow_diagram",
    u_collection_phase: "phase_1",
    u_status: "received"
  }
});

Record({
  $id: Now.ID["doc-3-3"],
  table: "x_snc_security_t_1_document",
  data: {
    u_parent_request: req3,
    u_document_name: "Scope Statement - Mobile API Assessment",
    u_document_type: "scope_statement",
    u_collection_phase: "phase_2",
    u_status: "pending",
    u_notes: "Awaiting scope sign-off from security lead after kickoff meeting."
  }
});

// --- REQUEST 4: Testing In Progress (AWS Cloud Security Review) ---
Record({
  $id: Now.ID["doc-4-1"],
  table: "x_snc_security_t_1_document",
  data: {
    u_parent_request: req4,
    u_document_name: "AWS Infrastructure Architecture Diagram",
    u_document_type: "architecture_diagram",
    u_collection_phase: "phase_1",
    u_status: "received"
  }
});

Record({
  $id: Now.ID["doc-4-2"],
  table: "x_snc_security_t_1_document",
  data: {
    u_parent_request: req4,
    u_document_name: "Rules of Engagement - Cloud Review",
    u_document_type: "rules_of_engagement",
    u_collection_phase: "phase_2",
    u_status: "received",
    u_notes: "Signed by both parties. Covers us-east-1 and eu-west-1 regions."
  }
});

Record({
  $id: Now.ID["doc-4-3"],
  table: "x_snc_security_t_1_document",
  data: {
    u_parent_request: req4,
    u_document_name: "NDA - Accenture Cloud Security Services",
    u_document_type: "nda",
    u_collection_phase: "phase_2",
    u_status: "received"
  }
});

// --- REQUEST 5: Findings Under Remediation (HR Portal Pentest) ---
Record({
  $id: Now.ID["doc-5-1"],
  table: "x_snc_security_t_1_document",
  data: {
    u_parent_request: req5,
    u_document_name: "HR Self-Service Portal Architecture",
    u_document_type: "architecture_diagram",
    u_collection_phase: "phase_1",
    u_status: "received"
  }
});

Record({
  $id: Now.ID["doc-5-2"],
  table: "x_snc_security_t_1_document",
  data: {
    u_parent_request: req5,
    u_document_name: "Penetration Test Scope & Rules of Engagement",
    u_document_type: "rules_of_engagement",
    u_collection_phase: "phase_2",
    u_status: "received"
  }
});

// --- REQUEST 6: Final Review (Vendor Integration Platform) ---
Record({
  $id: Now.ID["doc-6-1"],
  table: "x_snc_security_t_1_document",
  data: {
    u_parent_request: req6,
    u_document_name: "Vendor Integration Platform Architecture",
    u_document_type: "architecture_diagram",
    u_collection_phase: "phase_1",
    u_status: "received"
  }
});

Record({
  $id: Now.ID["doc-6-2"],
  table: "x_snc_security_t_1_document",
  data: {
    u_parent_request: req6,
    u_document_name: "NDA - Acer Security Services",
    u_document_type: "nda",
    u_collection_phase: "phase_2",
    u_status: "received"
  }
});

Record({
  $id: Now.ID["doc-6-3"],
  table: "x_snc_security_t_1_document",
  data: {
    u_parent_request: req6,
    u_document_name: "Previous Assessment Report (2024)",
    u_document_type: "previous_test_report",
    u_collection_phase: "phase_1",
    u_status: "received"
  }
});

// --- REQUEST 7: Closed - Complete (CRM Vuln Assessment) ---
Record({
  $id: Now.ID["doc-7-1"],
  table: "x_snc_security_t_1_document",
  data: {
    u_parent_request: req7,
    u_document_name: "CRM System Architecture (Azure)",
    u_document_type: "architecture_diagram",
    u_collection_phase: "phase_1",
    u_status: "received"
  }
});

Record({
  $id: Now.ID["doc-7-2"],
  table: "x_snc_security_t_1_document",
  data: {
    u_parent_request: req7,
    u_document_name: "Vulnerability Assessment Scope Statement",
    u_document_type: "scope_statement",
    u_collection_phase: "phase_2",
    u_status: "received"
  }
});

// --- REQUEST 8: Closed - Rejected (Marketing Analytics Dashboard) ---
Record({
  $id: Now.ID["doc-8-1"],
  table: "x_snc_security_t_1_document",
  data: {
    u_parent_request: req8,
    u_document_name: "Marketing Dashboard Architecture",
    u_document_type: "architecture_diagram",
    u_collection_phase: "phase_1",
    u_status: "not_required",
    u_notes: "Request was rejected — document collection not required."
  }
});
