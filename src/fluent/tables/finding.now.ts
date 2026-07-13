import "@servicenow/sdk/global";
import {
  Table,
  StringColumn,
  ChoiceColumn,
  ReferenceColumn,
  DateColumn
} from "@servicenow/sdk/core";

export const x_snc_security_t_1_finding = Table({
  name: "x_snc_security_t_1_finding",
  label: "Security Finding",
  allow_web_service_access: true,
  accessible_from: "public",
  actions: ["create", "read", "update", "delete"],
  audit: true,
  display: "u_finding_title",
  schema: {
    // Parent Request reference
    u_parent_request: ReferenceColumn({
      label: "Parent Request",
      referenceTable: "x_snc_security_t_1_request",
      mandatory: true
    }),

    // Finding Title
    u_finding_title: StringColumn({
      label: "Finding Title",
      maxLength: 200,
      mandatory: true
    }),

    // Severity
    u_severity: ChoiceColumn({
      label: "Severity",
      dropdown: "dropdown_with_none",
      mandatory: true,
      choices: {
        critical: { label: "Critical", sequence: 0 },
        high: { label: "High", sequence: 1 },
        medium: { label: "Medium", sequence: 2 },
        low: { label: "Low", sequence: 3 },
        informational: { label: "Informational", sequence: 4 }
      }
    }),

    // Finding Description (multi-line)
    u_finding_description: StringColumn({
      label: "Finding Description",
      maxLength: 4000
    }),

    // Affected Component
    u_affected_component: StringColumn({
      label: "Affected Component",
      maxLength: 200
    }),

    // Recommendation (multi-line)
    u_recommendation: StringColumn({
      label: "Recommendation",
      maxLength: 4000
    }),

    // Remediation Owner
    u_remediation_owner: ReferenceColumn({
      label: "Remediation Owner",
      referenceTable: "sys_user"
    }),

    // Remediation Notes (multi-line)
    u_remediation_notes: StringColumn({
      label: "Remediation Notes",
      maxLength: 4000
    }),

    // Remediation Status
    u_remediation_status: ChoiceColumn({
      label: "Remediation Status",
      dropdown: "dropdown_without_none",
      default: "open",
      choices: {
        open: { label: "Open", sequence: 0 },
        in_progress: { label: "In Progress", sequence: 1 },
        remediated: { label: "Remediated", sequence: 2 },
        accepted_risk: { label: "Accepted Risk", sequence: 3 },
        retest_required: { label: "Re-test Required", sequence: 4 },
        closed: { label: "Closed", sequence: 5 }
      }
    }),

    // Retest Result
    u_retest_result: ChoiceColumn({
      label: "Retest Result",
      dropdown: "dropdown_with_none",
      choices: {
        pass: { label: "Pass", sequence: 0 },
        fail: { label: "Fail", sequence: 1 },
        partial_pending: { label: "Partial - Pending", sequence: 2 }
      }
    }),

    // Due Date
    u_due_date: DateColumn({
      label: "Due Date"
    })
  }
});
