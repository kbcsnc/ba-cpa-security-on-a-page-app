import React, { useEffect, useState } from "react";
import { fetchAllRequests } from "../../services/api";
import { display, value } from "../../utils/fields";

const ACTIVE_VALUES = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];
const STATE_LABELS: Record<string, string> = {
  "1": "Draft", "2": "Submitted", "3": "Under Review", "4": "Scoping",
  "5": "Awaiting Documents", "6": "Vendor Assigned", "7": "Testing In Progress",
  "8": "Findings Under Remediation", "9": "Re-test", "10": "Final Review",
  "100": "Closed - Complete", "200": "Closed - Rejected"
};

/* Tinted-chip style matching the distinctive pipeline palette.
   Each state gets a unique light bg + dark text + border combo. */
const STATE_CHIP: Record<string, { bg: string; color: string; border: string }> = {
  "1":   { bg: "#f3f4f6", color: "#374151", border: "#d1d5db" },  // grey — Draft
  "2":   { bg: "#eff6ff", color: "#1e40af", border: "#bfdbfe" },  // blue — Submitted
  "3":   { bg: "#f5f3ff", color: "#5b21b6", border: "#ddd6fe" },  // purple — Under Review
  "4":   { bg: "#ecfeff", color: "#155e75", border: "#a5f3fc" },  // cyan — Scoping
  "5":   { bg: "#fffbeb", color: "#92400e", border: "#fde68a" },  // amber — Awaiting Docs
  "6":   { bg: "#f0fdfa", color: "#115e59", border: "#99f6e4" },  // teal — Vendor Assigned
  "7":   { bg: "#f0fdf4", color: "#166534", border: "#bbf7d0" },  // green — Testing
  "8":   { bg: "#fef2f2", color: "#991b1b", border: "#fecaca" },  // red — Remediation
  "9":   { bg: "#fff1f2", color: "#9f1239", border: "#fecdd3" },  // rose — Re-test
  "10":  { bg: "#ecfdf5", color: "#065f46", border: "#a7f3d0" },  // emerald — Final Review
  "100": { bg: "#f0fdf4", color: "#166534", border: "#bbf7d0" },  // green — Complete
  "200": { bg: "#fef2f2", color: "#991b1b", border: "#fecaca" },  // red — Rejected
};

function StateChip({ stateVal, label }: { stateVal: string; label: string }) {
  const chip = STATE_CHIP[stateVal] || STATE_CHIP["1"];
  return (
    <span style={{
      display: "inline-block", padding: "2px 10px", borderRadius: 12, fontSize: 11, fontWeight: 600,
      background: chip.bg, color: chip.color, border: `1px solid ${chip.border}`
    }}>
      {label}
    </span>
  );
}

export default function RequestQueue({ onSelect }: { onSelect: (id: string) => void }) {
  const [requests, setRequests] = useState<any[]>([]);
  const [filter, setFilter] = useState("active");
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchAllRequests().then(r => { setRequests(r); setLoading(false); }); }, []);

  const filtered = requests.filter(r => {
    const sv = value(r.state);
    if (filter === "active") return ACTIVE_VALUES.includes(sv);
    if (filter === "all") return true;
    return sv === filter;
  });

  function stateLabel(r: any) { return STATE_LABELS[value(r.state)] || display(r.state) || value(r.state); }

  return (
    <div className="ws-queue">
      <div className="ws-queue__filters">
        {[
          { f: "active", l: "Active" }, { f: "all", l: "All" },
          { f: "2", l: "Submitted" }, { f: "4", l: "Scoping" }, { f: "7", l: "Testing" }
        ].map(({ f, l }) => (
          <button key={f} className={`ws-filter-btn ${filter === f ? "ws-filter-btn--active" : ""}`} onClick={() => setFilter(f)}>{l}</button>
        ))}
      </div>
      {loading ? <p className="ws-loading">Loading...</p> : (
        <div className="ws-table-wrap">
          <table className="ws-table">
            <thead>
              <tr><th>Number</th><th>Project</th><th>Requestor</th><th>Category</th><th>State</th><th>Assigned To</th><th>Action</th></tr>
            </thead>
            <tbody>
              {filtered.map(r => (
                <tr key={value(r.sys_id)}>
                  <td className="ws-table__link" onClick={() => onSelect(value(r.sys_id))}>{display(r.number) || value(r.number) || "—"}</td>
                  <td>{display(r.u_project_name)}</td>
                  <td>{display(r.u_requestor)}</td>
                  <td>{display(r.u_testing_category)}</td>
                  <td><StateChip stateVal={value(r.state)} label={stateLabel(r)} /></td>
                  <td>{display(r.assigned_to) || "—"}</td>
                  <td><button className="stm-btn stm-btn--sm stm-btn--outline" onClick={() => onSelect(value(r.sys_id))}>Open</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <p className="ws-empty-msg">No requests match this filter.</p>}
        </div>
      )}
    </div>
  );
}
