import "@servicenow/sdk/global";
import { UiPage } from "@servicenow/sdk/core";
import portalPage from "../../client/portal.html";

export const x_snc_security_t_1_portal = UiPage({
  $id: Now.ID["employee-portal"],
  endpoint: "x_snc_security_t_1_portal.do",
  html: portalPage,
  direct: true
});
