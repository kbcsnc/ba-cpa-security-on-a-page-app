import "@servicenow/sdk/global";
import {
  Table,
  StringColumn,
  ChoiceColumn,
  ReferenceColumn,
  DateColumn,
  OverrideColumn
} from "@servicenow/sdk/core";

export const x_snc_security_t_1_request = Table({
  name: "x_snc_security_t_1_request",
  label: "Security Testing Request",
  extends: "task",
  allow_web_service_access: true,
  accessible_from: "public",
  actions: ["create", "read", "update", "delete"],
  extensible: false,
  audit: true,
  auto_number: {
    prefix: "SECTEST",
    number: 1000,
    number_of_digits: 7
  },
  schema: {
    // Override inherited state field with custom default
    state: OverrideColumn({
      default: "1"
    }),

    // Requestor reference
    u_requestor: ReferenceColumn({
      label: "Requestor",
      referenceTable: "sys_user",
      mandatory: true
    }),

    // Department
    u_department: StringColumn({
      label: "Department",
      maxLength: 100
    }),

    // Project / Application Name
    u_project_name: StringColumn({
      label: "Project / Application Name",
      maxLength: 200,
      mandatory: true
    }),

    // Testing Category
    u_testing_category: ChoiceColumn({
      label: "Testing Category",
      mandatory: true,
      dropdown: "dropdown_with_none",
      choices: {
        penetration_test: { label: "Penetration Test", sequence: 0 },
        vulnerability_assessment: { label: "Vulnerability Assessment", sequence: 1 },
        code_review: { label: "Code Review", sequence: 2 },
        cloud_security_review: { label: "Cloud Security Review", sequence: 3 },
        third_party_assessment: { label: "Third-Party Assessment", sequence: 4 }
      }
    }),

    // Testing Environment
    u_environment: ChoiceColumn({
      label: "Testing Environment",
      dropdown: "dropdown_with_none",
      choices: {
        production: { label: "Production", sequence: 0 },
        uat: { label: "UAT", sequence: 1 },
        development: { label: "Development", sequence: 2 },
        cloud: { label: "Cloud (AWS/Azure/GCP)", sequence: 3 }
      }
    }),

    // Environment URL / IP Range
    u_environment_detail: StringColumn({
      label: "Environment URL / IP Range",
      maxLength: 500
    }),

    // Application Type
    u_app_type: ChoiceColumn({
      label: "Application Type",
      dropdown: "dropdown_with_none",
      choices: {
        web_application: { label: "Web Application", sequence: 0 },
        mobile_app: { label: "Mobile App", sequence: 1 },
        api: { label: "API", sequence: 2 },
        internal_system: { label: "Internal System", sequence: 3 },
        infrastructure: { label: "Infrastructure", sequence: 4 }
      }
    }),

    // Data Classification
    u_data_classification: ChoiceColumn({
      label: "Data Classification",
      dropdown: "dropdown_with_none",
      choices: {
        public: { label: "Public", sequence: 0 },
        internal: { label: "Internal", sequence: 1 },
        confidential: { label: "Confidential", sequence: 2 },
        highly_confidential: { label: "Highly Confidential", sequence: 3 }
      }
    }),

    // Requested Start Date
    u_requested_start_date: DateColumn({
      label: "Requested Start Date"
    }),

    // Business Justification (multi-line)
    u_business_justification: StringColumn({
      label: "Business Justification",
      maxLength: 4000
    }),

    // Compliance Driver
    u_compliance_driver: ChoiceColumn({
      label: "Compliance Driver",
      dropdown: "dropdown_with_none",
      choices: {
        iso_27001: { label: "ISO 27001", sequence: 0 },
        soc2: { label: "SOC2", sequence: 1 },
        pci_dss: { label: "PCI-DSS", sequence: 2 },
        gdpr: { label: "GDPR", sequence: 3 },
        internal_policy: { label: "Internal Policy", sequence: 4 },
        project_gate: { label: "Project Gate", sequence: 5 }
      }
    }),

    // Vendor / Tester
    u_vendor: ReferenceColumn({
      label: "Vendor / Tester",
      referenceTable: "core_company"
    }),

    // Vendor Ticket / Reference
    u_vendor_ref: StringColumn({
      label: "Vendor Ticket / Reference",
      maxLength: 200
    }),

    // Testing Start Date Actual
    u_actual_start_date: DateColumn({
      label: "Testing Start Date (Actual)"
    }),

    // Testing End Date Actual
    u_actual_end_date: DateColumn({
      label: "Testing End Date (Actual)"
    })
  }
});
