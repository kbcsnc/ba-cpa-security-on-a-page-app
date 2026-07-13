import "@servicenow/sdk/global";
import { UiPage } from "@servicenow/sdk/core";
import workspacePage from "../../client/workspace.html";

export const x_snc_security_t_1_workspace = UiPage({
  $id: Now.ID["security-workspace"],
  endpoint: "x_snc_security_t_1_workspace.do",
  html: workspacePage,
  direct: true
});
