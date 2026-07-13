import "@servicenow/sdk/global";
import { ApplicationMenu, Record } from "@servicenow/sdk/core";

// Application Menu Category
const appCategory = Record({
  $id: Now.ID["stm-category"],
  table: "sys_app_category",
  data: {
    name: "Security Testing",
    style: "border-color: #0080a3; background-color: #e6f4f9;"
  }
});

// Application Menu
const stmMenu = ApplicationMenu({
  $id: Now.ID["stm-menu"],
  title: "Security Testing",
  hint: "Security Testing Management",
  description: "Manage security testing requests, findings, and documents",
  category: appCategory,
  active: true,
  order: 100
});

// Module: Employee Portal
Record({
  $id: Now.ID["mod-portal"],
  table: "sys_app_module",
  data: {
    title: "Employee Portal",
    application: stmMenu,
    link_type: "DIRECT",
    query: "x_snc_security_t_1_portal.do",
    hint: "Submit and track security testing requests",
    active: true,
    order: 100
  }
});

// Module: Security Team Workspace (Configurable Workspace)
Record({
  $id: Now.ID["mod-workspace"],
  table: "sys_app_module",
  data: {
    title: "Security Team Workspace",
    application: stmMenu,
    link_type: "DIRECT",
    query: "/now/security-testing/home",
    hint: "Manage and fulfil security testing requests",
    active: true,
    order: 200
  }
});

// Separator
Record({
  $id: Now.ID["mod-separator"],
  table: "sys_app_module",
  data: {
    title: "Tables",
    application: stmMenu,
    link_type: "SEPARATOR",
    active: true,
    order: 300
  }
});

// Module: Request List
Record({
  $id: Now.ID["mod-requests"],
  table: "sys_app_module",
  data: {
    title: "All Requests",
    application: stmMenu,
    link_type: "LIST",
    name: "x_snc_security_t_1_request",
    active: true,
    order: 400
  }
});

// Module: Findings List
Record({
  $id: Now.ID["mod-findings"],
  table: "sys_app_module",
  data: {
    title: "All Findings",
    application: stmMenu,
    link_type: "LIST",
    name: "x_snc_security_t_1_finding",
    active: true,
    order: 500
  }
});

// Module: Documents List
Record({
  $id: Now.ID["mod-documents"],
  table: "sys_app_module",
  data: {
    title: "All Documents",
    application: stmMenu,
    link_type: "LIST",
    name: "x_snc_security_t_1_document",
    active: true,
    order: 600
  }
});
