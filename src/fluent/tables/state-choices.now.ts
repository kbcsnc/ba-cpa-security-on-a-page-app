import "@servicenow/sdk/global";
import { Record } from "@servicenow/sdk/core";

// Custom state choices for Security Testing Request table
// Extends task's state field with lifecycle-specific states

Record({
  $id: Now.ID["state-draft"],
  table: "sys_choice",
  data: {
    name: "x_snc_security_t_1_request",
    element: "state",
    value: "1",
    label: "Draft",
    sequence: 1,
    language: "en",
    inactive: false
  }
});

Record({
  $id: Now.ID["state-submitted"],
  table: "sys_choice",
  data: {
    name: "x_snc_security_t_1_request",
    element: "state",
    value: "2",
    label: "Submitted",
    sequence: 2,
    language: "en",
    inactive: false
  }
});

Record({
  $id: Now.ID["state-under-review"],
  table: "sys_choice",
  data: {
    name: "x_snc_security_t_1_request",
    element: "state",
    value: "3",
    label: "Under Review",
    sequence: 3,
    language: "en",
    inactive: false
  }
});

Record({
  $id: Now.ID["state-scoping"],
  table: "sys_choice",
  data: {
    name: "x_snc_security_t_1_request",
    element: "state",
    value: "4",
    label: "Scoping",
    sequence: 4,
    language: "en",
    inactive: false
  }
});

Record({
  $id: Now.ID["state-awaiting-docs"],
  table: "sys_choice",
  data: {
    name: "x_snc_security_t_1_request",
    element: "state",
    value: "5",
    label: "Awaiting Documents",
    sequence: 5,
    language: "en",
    inactive: false
  }
});

Record({
  $id: Now.ID["state-vendor-assigned"],
  table: "sys_choice",
  data: {
    name: "x_snc_security_t_1_request",
    element: "state",
    value: "6",
    label: "Vendor Assigned",
    sequence: 6,
    language: "en",
    inactive: false
  }
});

Record({
  $id: Now.ID["state-testing-in-progress"],
  table: "sys_choice",
  data: {
    name: "x_snc_security_t_1_request",
    element: "state",
    value: "7",
    label: "Testing In Progress",
    sequence: 7,
    language: "en",
    inactive: false
  }
});

Record({
  $id: Now.ID["state-findings-remediation"],
  table: "sys_choice",
  data: {
    name: "x_snc_security_t_1_request",
    element: "state",
    value: "8",
    label: "Findings Under Remediation",
    sequence: 8,
    language: "en",
    inactive: false
  }
});

Record({
  $id: Now.ID["state-retest"],
  table: "sys_choice",
  data: {
    name: "x_snc_security_t_1_request",
    element: "state",
    value: "9",
    label: "Re-test",
    sequence: 9,
    language: "en",
    inactive: false
  }
});

Record({
  $id: Now.ID["state-final-review"],
  table: "sys_choice",
  data: {
    name: "x_snc_security_t_1_request",
    element: "state",
    value: "10",
    label: "Final Review",
    sequence: 10,
    language: "en",
    inactive: false
  }
});

Record({
  $id: Now.ID["state-closed-complete"],
  table: "sys_choice",
  data: {
    name: "x_snc_security_t_1_request",
    element: "state",
    value: "100",
    label: "Closed - Complete",
    sequence: 100,
    language: "en",
    inactive: false
  }
});

Record({
  $id: Now.ID["state-closed-rejected"],
  table: "sys_choice",
  data: {
    name: "x_snc_security_t_1_request",
    element: "state",
    value: "200",
    label: "Closed - Rejected",
    sequence: 200,
    language: "en",
    inactive: false
  }
});
