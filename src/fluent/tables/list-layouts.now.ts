import "@servicenow/sdk/global";
import { List, default_view } from "@servicenow/sdk/core";

/* ================================================================
   MAIN LIST COLUMNS — what appears in workspace simple lists
   These define the columns for each table's default list view.
   ================================================================ */

// Request table — main list columns
List({
  table: "x_snc_security_t_1_request",
  view: default_view,
  columns: [
    { element: "number", position: 0 },
    { element: "u_project_name", position: 1 },
    { element: "state", position: 2 },
    { element: "u_testing_category", position: 3 },
    { element: "u_requestor", position: 4 },
    { element: "u_environment", position: 5 },
    { element: "u_data_classification", position: 6 },
    { element: "assigned_to", position: 7 },
    { element: "u_vendor", position: 8 },
    { element: "sys_updated_on", position: 9 }
  ]
});

// Finding table — main list columns
List({
  table: "x_snc_security_t_1_finding",
  view: default_view,
  columns: [
    { element: "u_finding_title", position: 0 },
    { element: "u_severity", position: 1 },
    { element: "u_parent_request", position: 2 },
    { element: "u_remediation_status", position: 3 },
    { element: "u_affected_component", position: 4 },
    { element: "u_remediation_owner", position: 5 },
    { element: "u_due_date", position: 6 },
    { element: "u_retest_result", position: 7 }
  ]
});

// Document table — main list columns
List({
  table: "x_snc_security_t_1_document",
  view: default_view,
  columns: [
    { element: "u_document_name", position: 0 },
    { element: "u_document_type", position: 1 },
    { element: "u_parent_request", position: 2 },
    { element: "u_collection_phase", position: 3 },
    { element: "u_status", position: 4 },
    { element: "u_notes", position: 5 }
  ]
});

/* ================================================================
   RELATED LISTS — tabs on the Request record page
   These make Findings and Documents appear as tabs when viewing
   a Request record in the workspace.
   ================================================================ */

// Findings related list on Request record
List({
  table: "x_snc_security_t_1_finding",
  view: default_view,
  parent: "x_snc_security_t_1_request",
  columns: [
    { element: "u_finding_title", position: 0 },
    { element: "u_severity", position: 1 },
    { element: "u_remediation_status", position: 2 },
    { element: "u_affected_component", position: 3 },
    { element: "u_remediation_owner", position: 4 },
    { element: "u_due_date", position: 5 },
    { element: "u_retest_result", position: 6 }
  ]
});

// Documents related list on Request record
List({
  table: "x_snc_security_t_1_document",
  view: default_view,
  parent: "x_snc_security_t_1_request",
  columns: [
    { element: "u_document_name", position: 0 },
    { element: "u_document_type", position: 1 },
    { element: "u_collection_phase", position: 2 },
    { element: "u_status", position: 3 },
    { element: "u_notes", position: 4 }
  ]
});
