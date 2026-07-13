import "@servicenow/sdk/global";
import { BusinessRule } from "@servicenow/sdk/core";
import {
  autoPopulateShortDesc,
  onSubmission,
  onApproval,
  onRejection,
  onVendorAssignment,
  onFinalApproval
} from "../../server/workflow-scripts.js";

// ============================================================
// BUSINESS RULES for Security Testing Request lifecycle
// ============================================================

// 1. Auto-populate short description on insert
BusinessRule({
  $id: Now.ID["br-auto-short-desc"],
  name: "STM - Auto Populate Short Description",
  table: "x_snc_security_t_1_request",
  when: "before",
  action: ["insert"],
  script: autoPopulateShortDesc,
  order: 50,
  active: true,
  description: "Auto-populates the short description from testing category and project name on record creation."
});

// 2. On Submission — Confirmation and notification
BusinessRule({
  $id: Now.ID["br-on-submission"],
  name: "STM - On Request Submitted",
  table: "x_snc_security_t_1_request",
  when: "after",
  action: ["insert", "update"],
  filterCondition: "state=2",
  condition: "current.state.changesTo('2')",
  script: onSubmission,
  order: 100,
  active: true,
  description: "Sends confirmation to requestor and notifies Security Team queue when a request is submitted."
});

// 3. On Approval — State to Scoping, notify requestor
BusinessRule({
  $id: Now.ID["br-on-approval"],
  name: "STM - On Request Approved",
  table: "x_snc_security_t_1_request",
  when: "after",
  action: ["update"],
  condition: "current.state.changesTo('4')",
  script: onApproval,
  order: 100,
  active: true,
  description: "Notifies requestor when their request is approved and scoping begins."
});

// 4. On Rejection — State to Closed-Rejected, notify requestor
BusinessRule({
  $id: Now.ID["br-on-rejection"],
  name: "STM - On Request Rejected",
  table: "x_snc_security_t_1_request",
  when: "after",
  action: ["update"],
  condition: "current.state.changesTo('200')",
  script: onRejection,
  order: 100,
  active: true,
  description: "Sends rejection notification with reason to requestor."
});

// 5. On Vendor Assignment — Set state to Testing In Progress
BusinessRule({
  $id: Now.ID["br-on-vendor-assigned"],
  name: "STM - On Vendor Assigned",
  table: "x_snc_security_t_1_request",
  when: "before",
  action: ["update"],
  condition: "current.u_vendor.changes() && !current.u_vendor.nil()",
  script: onVendorAssignment,
  order: 100,
  active: true,
  description: "Auto-sets state to Testing In Progress when a vendor is assigned and notifies the requestor."
});

// 6. On Final Approval — Close as Complete
BusinessRule({
  $id: Now.ID["br-on-final-approval"],
  name: "STM - On Final Approval",
  table: "x_snc_security_t_1_request",
  when: "after",
  action: ["update"],
  condition: "current.state.changesTo('100')",
  script: onFinalApproval,
  order: 100,
  active: true,
  description: "Generates summary notification to requestor when the request is closed as complete."
});

// 7. Set requestor to current user on insert
BusinessRule({
  $id: Now.ID["br-set-requestor"],
  name: "STM - Default Requestor to Current User",
  table: "x_snc_security_t_1_request",
  when: "before",
  action: ["insert"],
  condition: "current.u_requestor.nil()",
  script: `current.setValue('u_requestor', gs.getUserID());`,
  order: 10,
  active: true,
  description: "Sets the requestor field to the current user if not already set."
});
