import "@servicenow/sdk/global";
import { Dashboard } from "@servicenow/sdk/core";
import { securityTestingWorkspace } from "./workspace.now";

const REQ_TABLE = "x_snc_security_t_1_request";
const FIND_TABLE = "x_snc_security_t_1_finding";

Dashboard({
  $id: Now.ID["stm-dashboard"],
  name: "Security Testing Dashboard",
  tabs: [
    {
      $id: Now.ID["stm-dashboard-overview-tab"],
      name: "Overview",
      widgets: [
        /* ================================================================
           ROW 0 — Section Headings (y=0, h=3)
           ================================================================ */
        {
          $id: Now.ID["stm-heading-assessment"],
          component: "heading",
          componentProps: { label: "Assessment & Testing Overview", level: "1", align: "start" },
          height: 3, width: 24, position: { x: 0, y: 0 }
        },
        {
          $id: Now.ID["stm-heading-approvals"],
          component: "heading",
          componentProps: { label: "Approvals & New Risks", level: "1", align: "start" },
          height: 3, width: 24, position: { x: 24, y: 0 }
        },

        /* ================================================================
           ROW 1 — KPI Scorecards + Approval Charts (y=3, h=12)
           ================================================================ */
        // Overall Requests (active)
        {
          $id: Now.ID["stm-w-overall-requests"],
          component: "single-score",
          componentProps: {
            dataSources: [{ label: "Requests", sourceType: "table", tableOrViewName: REQ_TABLE, filterQuery: "active=true", id: "data_source_1" }],
            headerTitle: "Overall Requests",
            metrics: [{ dataSource: "data_source_1", id: "metric_1", aggregateFunction: "COUNT", axisId: "primary" }]
          },
          height: 12, width: 6, position: { x: 0, y: 3 }
        },
        // Pentest Requests
        {
          $id: Now.ID["stm-w-pentest-requests"],
          component: "single-score",
          componentProps: {
            dataSources: [{ label: "Pentest", sourceType: "table", tableOrViewName: REQ_TABLE, filterQuery: "u_testing_category=penetration_test^active=true", id: "data_source_1" }],
            headerTitle: "Pentest Requests",
            metrics: [{ dataSource: "data_source_1", id: "metric_1", aggregateFunction: "COUNT", axisId: "primary" }]
          },
          height: 12, width: 6, position: { x: 6, y: 3 }
        },
        // POC Requests (Vulnerability Assessments)
        {
          $id: Now.ID["stm-w-poc-requests"],
          component: "single-score",
          componentProps: {
            dataSources: [{ label: "POC", sourceType: "table", tableOrViewName: REQ_TABLE, filterQuery: "u_testing_category=vulnerability_assessment^active=true", id: "data_source_1" }],
            headerTitle: "POC Requests",
            metrics: [{ dataSource: "data_source_1", id: "metric_1", aggregateFunction: "COUNT", axisId: "primary" }]
          },
          height: 12, width: 6, position: { x: 12, y: 3 }
        },
        // Pending Approval Requests (Under Review + Final Review)
        {
          $id: Now.ID["stm-w-pending-approval"],
          component: "single-score",
          componentProps: {
            dataSources: [{ label: "Pending", sourceType: "table", tableOrViewName: REQ_TABLE, filterQuery: "stateIN3,10", id: "data_source_1" }],
            headerTitle: "Pending Approval Requests",
            metrics: [{ dataSource: "data_source_1", id: "metric_1", aggregateFunction: "COUNT", axisId: "primary" }]
          },
          height: 12, width: 6, position: { x: 18, y: 3 }
        },
        // Approvals Status — Vertical Bar by State
        {
          $id: Now.ID["stm-w-approvals-bar"],
          component: "vertical-bar",
          componentProps: {
            dataSources: [{ label: "Requests", sourceType: "table", tableOrViewName: REQ_TABLE, filterQuery: "", id: "data_source_1" }],
            headerTitle: "Approvals Status",
            metrics: [{ dataSource: "data_source_1", id: "metric_1", aggregateFunction: "COUNT", axisId: "primary" }],
            groupBy: [{ groupBy: [{ dataSource: "data_source_1", groupByField: "state" }], maxNumberOfGroups: 12, showOthers: false }],
            sortBy: "value"
          },
          height: 12, width: 12, position: { x: 24, y: 3 }
        },
        // New Risks This Week — Donut by Severity
        {
          $id: Now.ID["stm-w-risks-donut"],
          component: "donut",
          componentProps: {
            dataSources: [{ label: "Findings", sourceType: "table", tableOrViewName: FIND_TABLE, filterQuery: "", id: "data_source_1" }],
            headerTitle: "Risks by Severity",
            metrics: [{ dataSource: "data_source_1", id: "metric_1", aggregateFunction: "COUNT", axisId: "primary" }],
            groupBy: [{ groupBy: [{ dataSource: "data_source_1", groupByField: "u_severity" }], maxNumberOfGroups: 5, showOthers: false }],
            sortBy: "value"
          },
          height: 12, width: 12, position: { x: 36, y: 3 }
        },

        /* ================================================================
           ROW 2 — Status Breakdowns + Approved List (y=15, h=12)
           ================================================================ */
        // Assessment Request Status — Donut by State (active only)
        {
          $id: Now.ID["stm-w-assessment-status"],
          component: "donut",
          componentProps: {
            dataSources: [{ label: "Active Requests", sourceType: "table", tableOrViewName: REQ_TABLE, filterQuery: "active=true", id: "data_source_1" }],
            headerTitle: "Assessment Request Status",
            metrics: [{ dataSource: "data_source_1", id: "metric_1", aggregateFunction: "COUNT", axisId: "primary" }],
            groupBy: [{ groupBy: [{ dataSource: "data_source_1", groupByField: "state" }], maxNumberOfGroups: 10, showOthers: false }],
            sortBy: "value"
          },
          height: 12, width: 12, position: { x: 0, y: 15 }
        },
        // Requests by Category — Donut
        {
          $id: Now.ID["stm-w-category-donut"],
          component: "donut",
          componentProps: {
            dataSources: [{ label: "Requests", sourceType: "table", tableOrViewName: REQ_TABLE, filterQuery: "active=true", id: "data_source_1" }],
            headerTitle: "Requests by Category",
            metrics: [{ dataSource: "data_source_1", id: "metric_1", aggregateFunction: "COUNT", axisId: "primary" }],
            groupBy: [{ groupBy: [{ dataSource: "data_source_1", groupByField: "u_testing_category" }], maxNumberOfGroups: 5, showOthers: false }],
            sortBy: "value"
          },
          height: 12, width: 12, position: { x: 12, y: 15 }
        },
        // Recently Approved Requests — List
        {
          $id: Now.ID["stm-w-approved-list"],
          component: "list",
          componentProps: {
            dataSources: [{ label: "Completed", sourceType: "table", tableOrViewName: REQ_TABLE, filterQuery: "state=100^ORDERBYDESCsys_updated_on", id: "data_source_1" }],
            headerTitle: "Recently Completed Requests"
          },
          height: 12, width: 24, position: { x: 24, y: 15 }
        },

        /* ================================================================
           ROW 3 — Section Headings (y=27, h=3)
           ================================================================ */
        {
          $id: Now.ID["stm-heading-process"],
          component: "heading",
          componentProps: { label: "Process Health & Cycle Time", level: "1", align: "start" },
          height: 3, width: 24, position: { x: 0, y: 27 }
        },
        {
          $id: Now.ID["stm-heading-sla"],
          component: "heading",
          componentProps: { label: "SLA Trend for All Assessments", level: "1", align: "start" },
          height: 3, width: 24, position: { x: 24, y: 27 }
        },

        /* ================================================================
           ROW 4 — Process Health KPIs + SLA Trend (y=30, h=14)
           ================================================================ */
        // Assessments In Progress
        {
          $id: Now.ID["stm-w-in-progress"],
          component: "single-score",
          componentProps: {
            dataSources: [{ label: "In Progress", sourceType: "table", tableOrViewName: REQ_TABLE, filterQuery: "stateIN4,5,6,7,8,9", id: "data_source_1" }],
            headerTitle: "Assessments In Progress",
            metrics: [{ dataSource: "data_source_1", id: "metric_1", aggregateFunction: "COUNT", axisId: "primary" }]
          },
          height: 14, width: 8, position: { x: 0, y: 30 }
        },
        // Completed Assessments
        {
          $id: Now.ID["stm-w-completed-count"],
          component: "single-score",
          componentProps: {
            dataSources: [{ label: "Completed", sourceType: "table", tableOrViewName: REQ_TABLE, filterQuery: "state=100", id: "data_source_1" }],
            headerTitle: "Completed Assessments",
            metrics: [{ dataSource: "data_source_1", id: "metric_1", aggregateFunction: "COUNT", axisId: "primary" }]
          },
          height: 14, width: 8, position: { x: 8, y: 30 }
        },
        // Open Findings Count
        {
          $id: Now.ID["stm-w-open-findings"],
          component: "single-score",
          componentProps: {
            dataSources: [{ label: "Findings", sourceType: "table", tableOrViewName: FIND_TABLE, filterQuery: "u_remediation_statusNOT INclosed,remediated,accepted_risk", id: "data_source_1" }],
            headerTitle: "Open Findings",
            metrics: [{ dataSource: "data_source_1", id: "metric_1", aggregateFunction: "COUNT", axisId: "primary" }]
          },
          height: 14, width: 8, position: { x: 16, y: 30 }
        },
        // SLA Trend — Line chart of requests created over time
        {
          $id: Now.ID["stm-w-sla-trend"],
          component: "line",
          componentProps: {
            dataSources: [{ label: "Requests", sourceType: "table", tableOrViewName: REQ_TABLE, filterQuery: "", id: "data_source_1" }],
            headerTitle: "Request Trend Over Time",
            metrics: [{ dataSource: "data_source_1", id: "metric_1", aggregateFunction: "COUNT", axisId: "primary" }],
            trendBy: {
              trendByFrequency: "month",
              trendByFields: [{ field: "sys_created_on", metric: "metric_1" }]
            }
          },
          height: 14, width: 24, position: { x: 24, y: 30 }
        },

        /* ================================================================
           ROW 5 — Section Headings (y=44, h=3)
           ================================================================ */
        {
          $id: Now.ID["stm-heading-findings"],
          component: "heading",
          componentProps: { label: "Findings Analysis", level: "1", align: "start" },
          height: 3, width: 24, position: { x: 0, y: 44 }
        },
        {
          $id: Now.ID["stm-heading-remediation"],
          component: "heading",
          componentProps: { label: "Remediation Status Trend", level: "1", align: "start" },
          height: 3, width: 24, position: { x: 24, y: 44 }
        },

        /* ================================================================
           ROW 6 — Findings Analysis + Remediation Trend (y=47, h=14)
           ================================================================ */
        // Findings by Remediation Status — Horizontal Bar
        {
          $id: Now.ID["stm-w-remediation-bar"],
          component: "horizontal-bar",
          componentProps: {
            dataSources: [{ label: "Findings", sourceType: "table", tableOrViewName: FIND_TABLE, filterQuery: "", id: "data_source_1" }],
            headerTitle: "Findings by Remediation Status",
            metrics: [{ dataSource: "data_source_1", id: "metric_1", aggregateFunction: "COUNT", axisId: "primary" }],
            groupBy: [{ groupBy: [{ dataSource: "data_source_1", groupByField: "u_remediation_status" }], maxNumberOfGroups: 6, showOthers: false }],
            sortBy: "value"
          },
          height: 14, width: 12, position: { x: 0, y: 47 }
        },
        // Findings by Severity — Vertical Bar
        {
          $id: Now.ID["stm-w-severity-bar"],
          component: "vertical-bar",
          componentProps: {
            dataSources: [{ label: "Findings", sourceType: "table", tableOrViewName: FIND_TABLE, filterQuery: "", id: "data_source_1" }],
            headerTitle: "Findings by Severity",
            metrics: [{ dataSource: "data_source_1", id: "metric_1", aggregateFunction: "COUNT", axisId: "primary" }],
            groupBy: [{ groupBy: [{ dataSource: "data_source_1", groupByField: "u_severity" }], maxNumberOfGroups: 5, showOthers: false }],
            sortBy: "value"
          },
          height: 14, width: 12, position: { x: 12, y: 47 }
        },
        // Findings Trend — Line chart
        {
          $id: Now.ID["stm-w-findings-trend"],
          component: "line",
          componentProps: {
            dataSources: [{ label: "Findings", sourceType: "table", tableOrViewName: FIND_TABLE, filterQuery: "", id: "data_source_1" }],
            headerTitle: "Findings Created Over Time",
            metrics: [{ dataSource: "data_source_1", id: "metric_1", aggregateFunction: "COUNT", axisId: "primary" }],
            trendBy: {
              trendByFrequency: "month",
              trendByFields: [{ field: "sys_created_on", metric: "metric_1" }]
            }
          },
          height: 14, width: 24, position: { x: 24, y: 47 }
        }
      ]
    }
  ],
  visibilities: [
    {
      $id: Now.ID["stm-dashboard-visibility"],
      experience: securityTestingWorkspace
    }
  ],
  permissions: []
});
