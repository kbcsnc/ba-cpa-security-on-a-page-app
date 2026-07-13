import "@servicenow/sdk/global";
import {
  Table,
  StringColumn,
  ChoiceColumn,
  ReferenceColumn
} from "@servicenow/sdk/core";

export const x_snc_security_t_1_document = Table({
  name: "x_snc_security_t_1_document",
  label: "Security Testing Document",
  allow_web_service_access: true,
  accessible_from: "public",
  actions: ["create", "read", "update", "delete"],
  audit: true,
  display: "u_document_name",
  schema: {
    // Parent Request reference
    u_parent_request: ReferenceColumn({
      label: "Parent Request",
      referenceTable: "x_snc_security_t_1_request",
      mandatory: true
    }),

    // Document Name
    u_document_name: StringColumn({
      label: "Document Name",
      maxLength: 200,
      mandatory: true
    }),

    // Document Type
    u_document_type: ChoiceColumn({
      label: "Document Type",
      dropdown: "dropdown_with_none",
      mandatory: true,
      choices: {
        architecture_diagram: { label: "Architecture Diagram", sequence: 0 },
        network_diagram: { label: "Network Diagram", sequence: 1 },
        scope_statement: { label: "Scope Statement", sequence: 2 },
        rules_of_engagement: { label: "Rules of Engagement", sequence: 3 },
        nda: { label: "NDA", sequence: 4 },
        previous_test_report: { label: "Previous Test Report", sequence: 5 },
        data_flow_diagram: { label: "Data Flow Diagram", sequence: 6 },
        other: { label: "Other", sequence: 7 }
      }
    }),

    // Collection Phase
    u_collection_phase: ChoiceColumn({
      label: "Collection Phase",
      dropdown: "dropdown_without_none",
      default: "phase_1",
      mandatory: true,
      choices: {
        phase_1: { label: "Phase 1 - Initial Prerequisites", sequence: 0 },
        phase_2: { label: "Phase 2 - Scoping Documents", sequence: 1 }
      }
    }),

    // Status
    u_status: ChoiceColumn({
      label: "Status",
      dropdown: "dropdown_without_none",
      default: "pending",
      mandatory: true,
      choices: {
        pending: { label: "Pending", sequence: 0 },
        received: { label: "Received", sequence: 1 },
        not_required: { label: "Not Required", sequence: 2 }
      }
    }),

    // Notes
    u_notes: StringColumn({
      label: "Notes",
      maxLength: 4000
    })
  }
});
