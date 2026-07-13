import React, { useEffect, useState } from "react";
import { FileSearch, ArrowLeft, AlertTriangle, Paperclip, Clock } from "../utils/icons";
import { fetchRequest, fetchFindings, fetchDocuments } from "../services/api";
import { display, value } from "../utils/fields";

const STAGES = ["Submitted", "Under Review", "Scoping", "Awaiting Documents", "Vendor Assigned", "Testing In Progress", "Findings Under Remediation", "Final Review"];

const SEV_COLORS: Record<string, string> = {
  "Critical": "stm-badge--critical", "High": "stm-badge--high",
  "Medium": "stm-badge--warning", "Low": "stm-badge--info", "Informational": "stm-badge--neutral"
};

export default function RequestDetail({ id, onBack }) {
  const [req, setReq] = useState<any>(null);
  const [findings, setFindings] = useState<any[]>([]);
  const [docs, setDocs] = useState<any[]>([]);

  useEffect(() => {
    if (!id) return;
    fetchRequest(id).then(setReq);
    fetchFindings(id).then(setFindings);
    fetchDocuments(id).then(setDocs);
  }, [id]);

  if (!req) return <p className="stm-loading">Loading request details...</p>;

  const stateLabel = display(req.state);
  const stageIdx = STAGES.indexOf(stateLabel);

  const sevCounts: Record<string, number> = {};
  findings.forEach(f => { const s = display(f.u_severity); sevCounts[s] = (sevCounts[s] || 0) + 1; });

  return (
    <div className="stm-detail">
      <button className="stm-btn stm-btn--ghost" onClick={onBack}><ArrowLeft size={16} /> Back to My Requests</button>
      <div className="stm-detail__header">
        <FileSearch size={28} className="stm-icon--accent" />
        <div>
          <h1>{display(req.number)} — {display(req.u_project_name)}</h1>
          <span className={`stm-badge ${stateLabel.includes("Closed") ? (stateLabel.includes("Complete") ? "stm-badge--positive" : "stm-badge--critical") : "stm-badge--info"}`}>{stateLabel}</span>
        </div>
      </div>
      <div className="stm-progress">
        {STAGES.map((s, i) => (
          <div key={i} className={`stm-progress__step ${i <= stageIdx ? "stm-progress__step--done" : ""} ${i === stageIdx ? "stm-progress__step--current" : ""}`}>
            <div className="stm-progress__dot" />
            <span>{s}</span>
          </div>
        ))}
      </div>
      <div className="stm-detail__grid">
        <div className="stm-detail__section">
          <h2>Request Summary</h2>
          <div className="stm-kv"><span>Category</span><span>{display(req.u_testing_category)}</span></div>
          <div className="stm-kv"><span>Environment</span><span>{display(req.u_environment)}</span></div>
          <div className="stm-kv"><span>App Type</span><span>{display(req.u_app_type)}</span></div>
          <div className="stm-kv"><span>Classification</span><span>{display(req.u_data_classification)}</span></div>
          <div className="stm-kv"><span>Compliance</span><span>{display(req.u_compliance_driver)}</span></div>
          <div className="stm-kv"><span><Clock size={14} /> Requested Start</span><span>{display(req.u_requested_start_date)}</span></div>
        </div>
        <div className="stm-detail__section">
          <h2><Paperclip size={18} /> Documents ({docs.length})</h2>
          {docs.length === 0 ? <p>No documents yet.</p> : docs.map((d, i) => (
            <div key={i} className="stm-doc-row">
              <span>{display(d.u_document_name)}</span>
              <span className={`stm-badge stm-badge--sm ${display(d.u_status) === "Received" ? "stm-badge--positive" : "stm-badge--warning"}`}>{display(d.u_status)}</span>
            </div>
          ))}
        </div>
      </div>
      {findings.length > 0 && (
        <div className="stm-detail__section">
          <h2><AlertTriangle size={18} /> Findings Summary</h2>
          <div className="stm-findings-summary">
            {Object.entries(sevCounts).map(([sev, count]) => (
              <span key={sev} className={`stm-badge ${SEV_COLORS[sev] || "stm-badge--neutral"}`}>{sev}: {count}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
