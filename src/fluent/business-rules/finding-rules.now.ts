import "@servicenow/sdk/global";
import { BusinessRule } from "@servicenow/sdk/core";
import {
  onCriticalFinding,
  checkAllFindingsRemediated
} from "../../server/workflow-scripts.js";

// ============================================================
// BUSINESS RULES for Security Finding table
// ============================================================

// 6. On Critical/High Finding Created — Send immediate alert
BusinessRule({
  $id: Now.ID["br-critical-finding"],
  name: "STM - Alert on Critical/High Finding",
  table: "x_snc_security_t_1_finding",
  when: "after",
  action: ["insert"],
  filterCondition: "u_severity=critical^ORu_severity=high",
  script: onCriticalFinding,
  order: 100,
  active: true,
  description: "Sends immediate alert to Security Team lead and request assignee when a Critical or High finding is created."
});

// 7. On All Findings Remediated — Prompt Final Review
BusinessRule({
  $id: Now.ID["br-all-remediated"],
  name: "STM - Check All Findings Remediated",
  table: "x_snc_security_t_1_finding",
  when: "after",
  action: ["update"],
  condition: "current.u_remediation_status.changesTo('remediated') || current.u_remediation_status.changesTo('closed') || current.u_remediation_status.changesTo('accepted_risk')",
  script: checkAllFindingsRemediated,
  order: 200,
  active: true,
  description: "Checks if all findings for a request are remediated/closed/accepted. If so, sets request to Final Review state."
});
