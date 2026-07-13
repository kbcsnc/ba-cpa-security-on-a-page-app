import "@servicenow/sdk/global";
import { Workspace } from "@servicenow/sdk/core";
import { stmListConfig } from "./list-menu.now";

export const securityTestingWorkspace = Workspace({
  $id: Now.ID["stm-workspace"],
  title: "Security Testing",
  path: "security-testing",
  tables: [
    "x_snc_security_t_1_request",
    "x_snc_security_t_1_finding",
    "x_snc_security_t_1_document"
  ],
  listConfig: stmListConfig
});
