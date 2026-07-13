import "@servicenow/sdk/global";
import { UxListMenuConfig } from "@servicenow/sdk/core";
import { securityTeamApplicability } from "../../security/roles-acls.now";

export const stmListConfig = UxListMenuConfig({
  $id: Now.ID["stm-list-menu-config"],
  name: "Security Testing List Configuration",
  description: "Navigation menu for the Security Testing Workspace",
  categories: [
    {
      $id: Now.ID["stm-cat-requests"],
      title: "Security Testing Requests",
      order: 10,
      lists: [
        {
          $id: Now.ID["stm-list-open-requests"],
          title: "Open",
          order: 10,
          condition: "stateNOT IN100,200^EQ",
          table: "x_snc_security_t_1_request",
          columns: "number,u_project_name,state,u_testing_category,u_requestor,u_environment,assigned_to,sys_updated_on",
          applicabilities: [
            {
              $id: Now.ID["stm-list-open-requests-app"],
              applicability: securityTeamApplicability
            }
          ]
        },
        {
          $id: Now.ID["stm-list-assigned-requests"],
          title: "Assigned to you",
          order: 20,
          condition: "assigned_toDYNAMIC90d1921e5f510100a9ad2572f2b477fe^EQ",
          table: "x_snc_security_t_1_request",
          columns: "number,u_project_name,state,u_testing_category,u_requestor,u_environment,assigned_to,sys_updated_on",
          applicabilities: [
            {
              $id: Now.ID["stm-list-assigned-requests-app"],
              applicability: securityTeamApplicability
            }
          ]
        },
        {
          $id: Now.ID["stm-list-all-requests"],
          title: "All",
          order: 30,
          condition: "",
          table: "x_snc_security_t_1_request",
          columns: "number,u_project_name,state,u_testing_category,u_requestor,u_environment,u_data_classification,assigned_to,u_vendor,sys_updated_on",
          applicabilities: [
            {
              $id: Now.ID["stm-list-all-requests-app"],
              applicability: securityTeamApplicability
            }
          ]
        }
      ]
    },
    {
      $id: Now.ID["stm-cat-findings"],
      title: "Security Findings",
      order: 20,
      lists: [
        {
          $id: Now.ID["stm-list-open-findings"],
          title: "Open",
          order: 10,
          condition: "u_remediation_statusINopen,in_progress,retest_required^EQ",
          table: "x_snc_security_t_1_finding",
          columns: "u_finding_title,u_severity,u_parent_request,u_remediation_status,u_affected_component,u_remediation_owner,u_due_date,u_retest_result",
          applicabilities: [
            {
              $id: Now.ID["stm-list-open-findings-app"],
              applicability: securityTeamApplicability
            }
          ]
        },
        {
          $id: Now.ID["stm-list-all-findings"],
          title: "All",
          order: 20,
          condition: "",
          table: "x_snc_security_t_1_finding",
          columns: "u_finding_title,u_severity,u_parent_request,u_remediation_status,u_affected_component,u_remediation_owner,u_due_date,u_retest_result",
          applicabilities: [
            {
              $id: Now.ID["stm-list-all-findings-app"],
              applicability: securityTeamApplicability
            }
          ]
        }
      ]
    },
    {
      $id: Now.ID["stm-cat-documents"],
      title: "Documents",
      order: 30,
      lists: [
        {
          $id: Now.ID["stm-list-pending-docs"],
          title: "Pending",
          order: 10,
          condition: "u_status=pending^EQ",
          table: "x_snc_security_t_1_document",
          columns: "u_document_name,u_document_type,u_parent_request,u_collection_phase,u_status,u_notes",
          applicabilities: [
            {
              $id: Now.ID["stm-list-pending-docs-app"],
              applicability: securityTeamApplicability
            }
          ]
        },
        {
          $id: Now.ID["stm-list-all-docs"],
          title: "All",
          order: 20,
          condition: "",
          table: "x_snc_security_t_1_document",
          columns: "u_document_name,u_document_type,u_parent_request,u_collection_phase,u_status,u_notes",
          applicabilities: [
            {
              $id: Now.ID["stm-list-all-docs-app"],
              applicability: securityTeamApplicability
            }
          ]
        }
      ]
    }
  ]
});
