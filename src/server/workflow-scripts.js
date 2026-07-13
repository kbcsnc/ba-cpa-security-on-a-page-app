import { gs, GlideRecord } from "@servicenow/glide";

/**
 * Auto-populate short description from testing category on submission
 */
export function autoPopulateShortDesc(current, previous) {
  var category = current.getValue("u_testing_category");
  var projectName = current.getValue("u_project_name");
  var labels = {
    penetration_test: "Penetration Test",
    vulnerability_assessment: "Vulnerability Assessment",
    code_review: "Code Review",
    cloud_security_review: "Cloud Security Review",
    third_party_assessment: "Third-Party Assessment"
  };
  var label = labels[category] || "Security Test";
  current.setValue("short_description", label + " - " + projectName);
}

/**
 * On submission: Send confirmation event and notify Security Team queue
 */
export function onSubmission(current, previous) {
  var requestor = current.getValue("u_requestor");
  var number = current.getValue("number");
  gs.eventQueue("x_snc_security_t_1.request.submitted", current, requestor, number);
  gs.addInfoMessage("Security testing request " + number + " has been submitted successfully.");
}

/**
 * On approval (state -> Scoping): Notify requestor
 */
export function onApproval(current, previous) {
  var requestor = current.getValue("u_requestor");
  var number = current.getValue("number");
  gs.eventQueue("x_snc_security_t_1.request.approved", current, requestor, number);
}

/**
 * On rejection (state -> Closed - Rejected): Notify requestor with reason
 */
export function onRejection(current, previous) {
  var requestor = current.getValue("u_requestor");
  var number = current.getValue("number");
  var reason = current.getValue("close_notes");
  gs.eventQueue("x_snc_security_t_1.request.rejected", current, requestor, reason);
}

/**
 * On vendor assignment: Auto-set state to Testing In Progress
 */
export function onVendorAssignment(current, previous) {
  current.setValue("state", "7");
  var number = current.getValue("number");
  var requestor = current.getValue("u_requestor");
  gs.eventQueue("x_snc_security_t_1.request.testing_started", current, requestor, number);
}

/**
 * On critical/high finding created: Alert security team and assignee
 */
export function onCriticalFinding(current, previous) {
  var severity = current.getValue("u_severity");
  if (severity === "critical" || severity === "high") {
    var parentReq = new GlideRecord("x_snc_security_t_1_request");
    if (parentReq.get(current.getValue("u_parent_request"))) {
      var assignee = parentReq.getValue("assigned_to");
      var title = current.getValue("u_finding_title");
      gs.eventQueue("x_snc_security_t_1.finding.critical_alert", current, assignee, title);
    }
  }
}

/**
 * Check if all findings are remediated for a request and prompt Final Review
 */
export function checkAllFindingsRemediated(current, previous) {
  var parentId = current.getValue("u_parent_request");
  var gr = new GlideRecord("x_snc_security_t_1_finding");
  gr.addQuery("u_parent_request", parentId);
  gr.addQuery("u_remediation_status", "!=", "remediated");
  gr.addQuery("u_remediation_status", "!=", "closed");
  gr.addQuery("u_remediation_status", "!=", "accepted_risk");
  gr.query();

  if (gr.getRowCount() === 0) {
    var parentReq = new GlideRecord("x_snc_security_t_1_request");
    if (parentReq.get(parentId)) {
      var state = parentReq.getValue("state");
      if (state !== "10" && state !== "100" && state !== "200") {
        parentReq.setValue("state", "10");
        parentReq.update();
        gs.eventQueue("x_snc_security_t_1.request.final_review", parentReq, parentReq.getValue("assigned_to"), parentReq.getValue("number"));
      }
    }
  }
}

/**
 * On final approval (state -> Closed - Complete): Generate summary notification
 */
export function onFinalApproval(current, previous) {
  var requestor = current.getValue("u_requestor");
  var number = current.getValue("number");
  gs.eventQueue("x_snc_security_t_1.request.closed_complete", current, requestor, number);
}
