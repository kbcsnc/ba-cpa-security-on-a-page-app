import "@servicenow/sdk/global";
import { Role, Acl, Applicability } from "@servicenow/sdk/core";

// ============================================================
// ROLES
// ============================================================

// Requestor role - employees who submit security testing requests
export const securityRequestor = Role({
  name: "x_snc_security_t_1.requestor",
  description: "Can submit and track security testing requests via the Employee Portal."
});

// Security Team Member role - manages and fulfils requests
export const securityTeamMember = Role({
  name: "x_snc_security_t_1.security_team",
  description: "Can manage, review, assign, and close security testing requests. Full access to the Security Team Workspace.",
  containsRoles: ["canvas_user"]
});

// Security Team Lead role - elevated privileges, contains team member
export const securityTeamLead = Role({
  name: "x_snc_security_t_1.security_lead",
  description: "Security Team Lead with approval authority and escalation management.",
  containsRoles: [securityTeamMember]
});

// ============================================================
// APPLICABILITY — for Workspace visibility
// ============================================================

export const securityTeamApplicability = Applicability({
  $id: Now.ID["stm-workspace-applicability"],
  name: "Security Testing Workspace Users",
  roles: [securityTeamMember, securityTeamLead]
});

// ============================================================
// ACLs — Security Testing Request Table
// ============================================================

// Requestors can create requests
Acl({
  $id: Now.ID["acl-req-create"],
  type: "record",
  table: "x_snc_security_t_1_request",
  operation: "create",
  roles: [securityRequestor, securityTeamMember],
  active: true
});

// Requestors can read their own requests; Security Team can read all
Acl({
  $id: Now.ID["acl-req-read"],
  type: "record",
  table: "x_snc_security_t_1_request",
  operation: "read",
  roles: [securityRequestor, securityTeamMember],
  active: true
});

// Only Security Team can write/update requests
Acl({
  $id: Now.ID["acl-req-write"],
  type: "record",
  table: "x_snc_security_t_1_request",
  operation: "write",
  roles: [securityTeamMember],
  active: true
});

// Only Security Team Lead can delete requests
Acl({
  $id: Now.ID["acl-req-delete"],
  type: "record",
  table: "x_snc_security_t_1_request",
  operation: "delete",
  roles: [securityTeamLead],
  active: true
});

// ============================================================
// ACLs — Security Testing Document Table
// ============================================================

Acl({
  $id: Now.ID["acl-doc-create"],
  type: "record",
  table: "x_snc_security_t_1_document",
  operation: "create",
  roles: [securityRequestor, securityTeamMember],
  active: true
});

Acl({
  $id: Now.ID["acl-doc-read"],
  type: "record",
  table: "x_snc_security_t_1_document",
  operation: "read",
  roles: [securityRequestor, securityTeamMember],
  active: true
});

Acl({
  $id: Now.ID["acl-doc-write"],
  type: "record",
  table: "x_snc_security_t_1_document",
  operation: "write",
  roles: [securityRequestor, securityTeamMember],
  active: true
});

// ============================================================
// ACLs — Security Finding Table
// ============================================================

Acl({
  $id: Now.ID["acl-find-create"],
  type: "record",
  table: "x_snc_security_t_1_finding",
  operation: "create",
  roles: [securityTeamMember],
  active: true
});

Acl({
  $id: Now.ID["acl-find-read"],
  type: "record",
  table: "x_snc_security_t_1_finding",
  operation: "read",
  roles: [securityRequestor, securityTeamMember],
  active: true
});

Acl({
  $id: Now.ID["acl-find-write"],
  type: "record",
  table: "x_snc_security_t_1_finding",
  operation: "write",
  roles: [securityTeamMember],
  active: true
});

Acl({
  $id: Now.ID["acl-find-delete"],
  type: "record",
  table: "x_snc_security_t_1_finding",
  operation: "delete",
  roles: [securityTeamLead],
  active: true
});

// ============================================================
// ACL — Workspace Route
// ============================================================

Acl({
  $id: Now.ID["acl-workspace-route"],
  localOrExisting: "Existing",
  type: "ux_route",
  operation: "read",
  roles: ["x_snc_security_t_1.security_team", "x_snc_security_t_1.security_lead"],
  table: "now",
  field: "security-testing.*"
});
