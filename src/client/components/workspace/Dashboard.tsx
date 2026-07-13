import React, { useEffect, useState } from "react";
import { LayoutDashboard, ClockAlert, BarChart3, Bug, ArrowLeft, ChevronRight, ChevronDown, PlusCircle, FilePlus2, CheckSquare, ClipboardCheck, Hammer, RefreshCw, Shield, AlertTriangle, Activity } from "lucide-react";
import { fetchAllRequests, fetchFindings } from "../../services/api";
import { display, value } from "../../utils/fields";

const STATE_LABELS: Record<string, string> = {
  "1": "Draft", "2": "Submitted", "3": "Under Review", "4": "Scoping",
  "5": "Awaiting Documents", "6": "Vendor Assigned", "7": "Testing In Progress",
  "8": "Findings Under Remediation", "9": "Re-test", "10": "Final Review",
  "100": "Closed - Complete", "200": "Closed - Rejected"
};
const STATE_COLORS: Record<string, string> = {
  "1": "#6b7280", "2": "#2563eb", "3": "#7c3aed", "4": "#0891b2",
  "5": "#d97706", "6": "#0d9488", "7": "#16a34a", "8": "#dc2626",
  "9": "#e11d48", "10": "#059669", "100": "#16a34a", "200": "#dc2626"
};
const ACTIVE_VALUES = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];
const CRITICAL_HIGH = ["critical", "high"];
const SEV_ORDER = ["critical", "high", "medium", "low", "informational"];
const SEV_BADGE: Record<string, string> = {
  critical: "stm-badge--critical", high: "stm-badge--high",
  medium: "stm-badge--warning", low: "stm-badge--info", informational: "stm-badge--neutral"
};
const CAT_LABELS: Record<string, string> = {
  penetration_test: "Pentest", vulnerability_assessment: "Vuln Assessment",
  code_review: "Code Review", cloud_security_review: "Cloud Review", third_party_assessment: "Third-Party"
};

type DrillDown = { title: string; rows: any[]; columns: { key: string; label: string; render?: (r: any) => any }[] } | null;

/* Risk Rating Matrix — map severity to risk labels (soft tinted palette) */
const RISK_COLS = [
  { key: "critical", label: "Ultra", bg: "#fef2f2", color: "#991b1b", border: "#fecaca", dotColor: "#ef4444" },
  { key: "high", label: "High", bg: "#fff7ed", color: "#9a3412", border: "#fed7aa", dotColor: "#f97316" },
  { key: "medium", label: "Moderate", bg: "#fffbeb", color: "#92400e", border: "#fde68a", dotColor: "#f59e0b" },
  { key: "low", label: "Low", bg: "#fefce8", color: "#713f12", border: "#fde047", dotColor: "#eab308" },
  { key: "informational", label: "Insignificant", bg: "#eff6ff", color: "#1e40af", border: "#bfdbfe", dotColor: "#3b82f6" }
];
const ASSESSMENT_CATS = ["vulnerability_assessment", "cloud_security_review", "third_party_assessment", "code_review"];
const TESTING_CATS = ["penetration_test"];

function daysSince(d: string) { return d ? Math.max(0, Math.floor((Date.now() - new Date(d).getTime()) / 86400000)) : 0; }

export default function Dashboard({ onOpenRequest, onNewRequest }) {
  const [requests, setRequests] = useState<any[]>([]);
  const [findings, setFindings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [drill, setDrill] = useState<DrillDown>(null);
  const [expandedStages, setExpandedStages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    (async () => {
      try {
        const reqs = await fetchAllRequests();
        setRequests(reqs);
        const allFindings: any[] = [];
        for (const r of reqs.slice(0, 20)) {
          const f = await fetchFindings(value(r.sys_id));
          allFindings.push(...f);
        }
        setFindings(allFindings);
        // Auto-expand first populated stage
        const firstStage = ACTIVE_VALUES.find(sv => reqs.some(r => value(r.state) === sv));
        if (firstStage) setExpandedStages({ [firstStage]: true });
      } catch (e) { console.error("[STM] Dashboard load error:", e); }
      setLoading(false);
    })();
  }, []);

  if (loading) return <p className="ws-loading">Loading dashboard...</p>;

  const active = requests.filter(r => ACTIVE_VALUES.includes(value(r.state)));
  const openFindings = findings.filter(f => {
    const s = value(f.u_remediation_status);
    return s !== "closed" && s !== "remediated" && s !== "accepted_risk";
  });
  const critHigh = openFindings.filter(f => CRITICAL_HIGH.includes(value(f.u_severity)));
  const pendingVendor = active.filter(r => {
    const st = value(r.state);
    return (st === "3" || st === "4" || st === "5") && !value(r.u_vendor);
  });
  const sevCounts: Record<string, number> = {};
  openFindings.forEach(f => { const s = value(f.u_severity); sevCounts[s] = (sevCounts[s] || 0) + 1; });
  const overdue = active.filter(r => {
    const reqStart = value(r.u_requested_start_date);
    return reqStart && new Date(reqStart) < new Date() && parseInt(value(r.state)) < 7;
  });
  const avgDays = active.length > 0
    ? Math.round(active.reduce((a, r) => a + daysSince(value(r.sys_updated_on)), 0) / active.length) : 0;

  // Group active requests by state
  const stageGroups: Record<string, any[]> = {};
  active.forEach(r => { const sv = value(r.state); (stageGroups[sv] = stageGroups[sv] || []).push(r); });

  // Build request→category lookup for risk matrix
  const reqCatMap: Record<string, string> = {};
  requests.forEach(r => { reqCatMap[value(r.sys_id)] = value(r.u_testing_category); });
  // Count findings by row (Assessment vs Testing) × severity, and collect lists for drill-down
  const riskData: Record<string, Record<string, number>> = { assessment: {}, testing: {} };
  const riskFindings: Record<string, Record<string, any[]>> = { assessment: {}, testing: {} };
  findings.forEach(f => {
    const sev = value(f.u_severity);
    const cat = reqCatMap[value(f.u_parent_request)] || "";
    const rowKey = ASSESSMENT_CATS.includes(cat) ? "assessment" : TESTING_CATS.includes(cat) ? "testing" : "";
    if (rowKey) {
      riskData[rowKey][sev] = (riskData[rowKey][sev] || 0) + 1;
      (riskFindings[rowKey][sev] = riskFindings[rowKey][sev] || []).push(f);
    }
  });

  function toggleStage(sv: string) { setExpandedStages(prev => ({ ...prev, [sv]: !prev[sv] })); }

  const reqCols = [
    { key: "number", label: "Number", render: (r: any) => <span className="ws-table__link" onClick={() => onOpenRequest(value(r.sys_id))}>{display(r.number) || value(r.number) || "—"}</span> },
    { key: "u_project_name", label: "Project", render: (r: any) => display(r.u_project_name) },
    { key: "state", label: "State", render: (r: any) => <span className="stm-badge stm-badge--sm stm-badge--info">{STATE_LABELS[value(r.state)] || value(r.state)}</span> },
    { key: "u_testing_category", label: "Category", render: (r: any) => display(r.u_testing_category) }
  ];
  const findCols = [
    { key: "u_finding_title", label: "Finding", render: (f: any) => display(f.u_finding_title) || value(f.u_finding_title) },
    { key: "u_severity", label: "Severity", render: (f: any) => <span className={`stm-badge stm-badge--sm ${SEV_BADGE[value(f.u_severity)] || "stm-badge--neutral"}`}>{value(f.u_severity)}</span> },
    { key: "u_remediation_status", label: "Status", render: (f: any) => display(f.u_remediation_status) || value(f.u_remediation_status) },
    { key: "u_due_date", label: "Due", render: (f: any) => display(f.u_due_date) || value(f.u_due_date) || "—" }
  ];

  if (drill) {
    return (
      <div className="ws-dashboard">
        <button className="stm-btn stm-btn--ghost" onClick={() => setDrill(null)} style={{ marginBottom: 16 }}><ArrowLeft size={16} /> Back to Dashboard</button>
        <h2 className="ws-section-title">{drill.title}</h2>
        <div className="ws-table-wrap">
          <table className="ws-table">
            <thead><tr>{drill.columns.map(c => <th key={c.key}>{c.label}</th>)}</tr></thead>
            <tbody>
              {drill.rows.map((row, i) => (
                <tr key={i}>{drill.columns.map(c => <td key={c.key}>{c.render ? c.render(row) : "—"}</td>)}</tr>
              ))}
              {drill.rows.length === 0 && <tr><td colSpan={drill.columns.length} style={{ textAlign: "center", color: "#999" }}>No records</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="ws-dashboard">
      <div className="ws-dash-header">
        <h1 className="ws-section-title"><LayoutDashboard size={22} /> Command Dashboard</h1>
        <button className="stm-btn stm-btn--primary" onClick={onNewRequest}><PlusCircle size={16} /> New Request</button>
      </div>
      <div className="ws-kpi-row">
        <div className="ws-kpi ws-kpi--clickable" onClick={() => setDrill({ title: "Active Requests", rows: active, columns: reqCols })}>
          <span className="ws-kpi__val">{active.length}</span><span className="ws-kpi__label">Active Requests <ChevronRight size={12} /></span>
        </div>
        <div className="ws-kpi">
          <span className="ws-kpi__val">{avgDays}</span><span className="ws-kpi__label">Avg Days in Stage</span>
        </div>
        <div className="ws-kpi ws-kpi--danger ws-kpi--clickable" onClick={() => setDrill({ title: "Open Critical / High Findings", rows: critHigh, columns: findCols })}>
          <span className="ws-kpi__val">{critHigh.length}</span><span className="ws-kpi__label">Open Critical/High <ChevronRight size={12} /></span>
        </div>
        <div className="ws-kpi ws-kpi--clickable" onClick={() => setDrill({ title: "Pending Vendor Assignment", rows: pendingVendor, columns: reqCols })}>
          <span className="ws-kpi__val">{pendingVendor.length}</span><span className="ws-kpi__label">Pending Vendor <ChevronRight size={12} /></span>
        </div>
      </div>

      {/* Risk Rating Matrix */}
      <h2 className="ws-section-title"><AlertTriangle size={18} /> Risk Rating by Category</h2>
      <div style={{ background: "var(--stm-bg, #fff)", borderRadius: 8, border: "1px solid var(--stm-border, #dadada)", overflow: "hidden", marginBottom: 24 }}>
        <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
          <thead>
            <tr>
              <th style={{ padding: "14px 16px", fontSize: 12, fontWeight: 700, color: "var(--stm-text-sec, #525252)", background: "var(--stm-surface, #f6f6f6)", textAlign: "center", border: "1px solid var(--stm-border, #dadada)", width: "20%", textTransform: "uppercase", letterSpacing: "0.5px" }}>Category</th>
              {RISK_COLS.map(c => (
                <th key={c.key} style={{ padding: "12px 16px", fontSize: 13, fontWeight: 700, textAlign: "center", background: c.bg, color: c.color, border: `1px solid ${c.border}`, width: "16%" }}>
                  <span style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: c.dotColor, marginRight: 6, verticalAlign: "middle" }} />
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[{ key: "assessment", label: "Assessment" }, { key: "testing", label: "Testing" }].map(row => (
              <tr key={row.key}>
                <td style={{ padding: "16px", fontSize: 14, fontWeight: 600, textAlign: "center", background: "var(--stm-surface, #f6f6f6)", border: "1px solid var(--stm-border, #dadada)", color: "var(--stm-text, #1d1d1d)" }}>{row.label}</td>
                {RISK_COLS.map(c => {
                  const cnt = riskData[row.key][c.key] || 0;
                  const cellFindings = riskFindings[row.key][c.key] || [];
                  const clickable = cnt > 0;
                  const riskLabel = `${c.label} ${row.label}`;
                  return (
                    <td
                      key={c.key}
                      onClick={clickable ? () => setDrill({ title: `${riskLabel} Findings (${cnt})`, rows: cellFindings, columns: findCols }) : undefined}
                      style={{
                        padding: "16px", fontSize: 24, fontWeight: 700, textAlign: "center",
                        border: `1px solid ${clickable ? c.border : "var(--stm-border, #dadada)"}`,
                        background: clickable ? c.bg : "var(--stm-bg, #fff)",
                        color: clickable ? c.color : "#cbd5e1",
                        cursor: clickable ? "pointer" : "default",
                        transition: "box-shadow .15s, transform .1s"
                      }}
                      onMouseEnter={clickable ? (e) => { (e.currentTarget as HTMLElement).style.boxShadow = `inset 0 0 0 2px ${c.dotColor}`; (e.currentTarget as HTMLElement).style.transform = "scale(1.04)"; } : undefined}
                      onMouseLeave={clickable ? (e) => { (e.currentTarget as HTMLElement).style.boxShadow = "none"; (e.currentTarget as HTMLElement).style.transform = "scale(1)"; } : undefined}
                    >
                      {cnt > 0 ? cnt : "–"}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Scorecard Widgets */}
      <h2 className="ws-section-title"><Activity size={18} /> Security Posture Overview</h2>
      <div className="ws-score-grid">
        {[
          { color: "blue", icon: <FilePlus2 size={22} />, label: "New Requests", count: requests.filter(r => ["1","2"].includes(value(r.state))).length, rows: requests.filter(r => ["1","2"].includes(value(r.state))), title: "New Requests (Draft & Submitted)", cols: reqCols },
          { color: "green", icon: <CheckSquare size={22} />, label: "Completed", count: requests.filter(r => value(r.state) === "100").length, rows: requests.filter(r => value(r.state) === "100"), title: "Completed Requests", cols: reqCols },
          { color: "teal", icon: <ClipboardCheck size={22} />, label: "Assessments Initiated", count: requests.filter(r => ["3","4"].includes(value(r.state))).length, rows: requests.filter(r => ["3","4"].includes(value(r.state))), title: "Assessments Initiated (Under Review / Scoping)", cols: reqCols },
          { color: "amber", icon: <Hammer size={22} />, label: "In Progress", count: requests.filter(r => ["5","6","7","8"].includes(value(r.state))).length, rows: requests.filter(r => ["5","6","7","8"].includes(value(r.state))), title: "Projects In Progress", cols: reqCols },
          { color: "red", icon: <RefreshCw size={22} />, label: "Re-testing", count: requests.filter(r => value(r.state) === "9").length, rows: requests.filter(r => value(r.state) === "9"), title: "Re-testing", cols: reqCols },
          { color: "purple", icon: <Shield size={22} />, label: "Active Pentests", count: requests.filter(r => value(r.u_testing_category) === "penetration_test" && ACTIVE_VALUES.includes(value(r.state))).length, rows: requests.filter(r => value(r.u_testing_category) === "penetration_test" && ACTIVE_VALUES.includes(value(r.state))), title: "Active Penetration Tests", cols: reqCols }
        ].map(card => (
          <div key={card.label} className={`ws-score ws-score--${card.color} ws-score--clickable`} onClick={() => setDrill({ title: card.title, rows: card.rows, columns: card.cols })}>
            <div className="ws-score__accent" />
            <div className="ws-score__body">
              <div className="ws-score__icon">{card.icon}</div>
              <div className="ws-score__info">
                <span className="ws-score__label">{card.label}</span>
                <span className="ws-score__val">{card.count}</span>
              </div>
            </div>
            <div className="ws-score__bar"><div className="ws-score__fill" style={{ width: `${Math.min(100, card.count * 14)}%` }} /></div>
          </div>
        ))}
      </div>

      <h2 className="ws-section-title"><BarChart3 size={18} /> Pipeline by Stage</h2>
      <div className="ws-pipeline-rich">
        {ACTIVE_VALUES.filter(sv => stageGroups[sv]).map(sv => {
          const reqs = stageGroups[sv];
          const isOpen = expandedStages[sv];
          return (
            <div key={sv} className="ws-stage-group">
              <div className="ws-stage-header" onClick={() => toggleStage(sv)}>
                <div className="ws-stage-header__left">
                  {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                  <span className="ws-stage-dot" style={{ background: STATE_COLORS[sv] || "#0080a3" }} />
                  <span className="ws-stage-name">{STATE_LABELS[sv]}</span>
                </div>
                <span className="ws-stage-count">{reqs.length} request{reqs.length !== 1 ? "s" : ""}</span>
              </div>
              {isOpen && (
                <div className="ws-stage-cards">
                  {reqs.map(r => {
                    const days = daysSince(value(r.sys_updated_on));
                    const cat = value(r.u_testing_category);
                    const findingsForReq = findings.filter(f => value(f.u_parent_request) === value(r.sys_id));
                    return (
                      <div key={value(r.sys_id)} className="ws-stage-card" onClick={() => onOpenRequest(value(r.sys_id))}>
                        <div className="ws-stage-card__top">
                          <span className="ws-stage-card__num">{display(r.number) || value(r.number) || "—"}</span>
                          <span className="ws-stage-card__cat">{CAT_LABELS[cat] || display(r.u_testing_category) || cat}</span>
                        </div>
                        <div className="ws-stage-card__name">{display(r.u_project_name)}</div>
                        <div className="ws-stage-card__meta">
                          <span>{display(r.u_requestor) || "—"}</span>
                          <span>{days}d in stage</span>
                          {findingsForReq.length > 0 && <span>{findingsForReq.length} finding{findingsForReq.length !== 1 ? "s" : ""}</span>}
                          {display(r.u_compliance_driver) && <span>{display(r.u_compliance_driver)}</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
        {Object.keys(stageGroups).length === 0 && <p className="ws-empty-msg">No active requests in pipeline</p>}
      </div>

      <div className="ws-two-col">
        <div>
          <h2 className="ws-section-title"><Bug size={18} /> Findings by Severity</h2>
          <div className="ws-sev-chart">
            {SEV_ORDER.map(s => (
              <div key={s} className="ws-sev-row ws-sev-row--clickable" onClick={() => setDrill({ title: `${s.charAt(0).toUpperCase() + s.slice(1)} Findings`, rows: openFindings.filter(f => value(f.u_severity) === s), columns: findCols })}>
                <span className={`stm-badge stm-badge--sm ${SEV_BADGE[s]}`}>{s.charAt(0).toUpperCase() + s.slice(1)}</span>
                <div className="ws-sev-bar"><div className="ws-sev-fill" style={{ width: `${(sevCounts[s] || 0) * 24}px` }} /></div>
                <span>{sevCounts[s] || 0}</span>
                <ChevronRight size={14} className="ws-chevron" />
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="ws-section-title"><ClockAlert size={18} /> Overdue Actions ({overdue.length})</h2>
          <div className="ws-overdue-list">
            {overdue.slice(0, 8).map(r => (
              <div key={value(r.sys_id)} className="ws-overdue-item" onClick={() => onOpenRequest(value(r.sys_id))}>
                <span className="ws-overdue-num">{display(r.number) || value(r.number)}</span>
                <span>{display(r.u_project_name)}</span>
                <span className="stm-badge stm-badge--sm stm-badge--critical">Overdue</span>
              </div>
            ))}
            {overdue.length === 0 && <p className="ws-empty-msg">No overdue actions — all on track</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
