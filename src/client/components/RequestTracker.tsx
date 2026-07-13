import React, { useEffect, useState } from "react";
import { ShieldCheck, Plus, Clock } from "../utils/icons";
import { fetchMyRequests, fetchCurrentUserId } from "../services/api";
import { display, value } from "../utils/fields";

const STATE_COLORS: Record<string, string> = {
  "Draft": "stm-badge--neutral", "Submitted": "stm-badge--info",
  "Under Review": "stm-badge--info", "Scoping": "stm-badge--warning",
  "Awaiting Documents": "stm-badge--warning", "Vendor Assigned": "stm-badge--warning",
  "Testing In Progress": "stm-badge--warning", "Findings Under Remediation": "stm-badge--warning",
  "Re-test": "stm-badge--warning", "Final Review": "stm-badge--warning",
  "Closed - Complete": "stm-badge--positive", "Closed - Rejected": "stm-badge--critical"
};

function daysSince(dateStr: string) {
  if (!dateStr) return 0;
  return Math.floor((Date.now() - new Date(dateStr).getTime()) / 86400000);
}

export default function RequestTracker({ onNew, onSelect }) {
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const userId = await fetchCurrentUserId();
        if (!userId) {
          setError("Unable to identify current user. Please refresh the page.");
          setLoading(false);
          return;
        }
        const data = await fetchMyRequests(userId);
        setRequests(data);
      } catch (err) {
        console.error("[STM] RequestTracker load error:", err);
        setError("Failed to load requests. Please try again.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (error) {
    return (
      <div className="stm-tracker">
        <div className="stm-tracker__header">
          <div><ShieldCheck size={28} className="stm-icon--accent" /><h1>My Security Testing Requests</h1></div>
        </div>
        <div className="stm-empty"><p>{error}</p></div>
      </div>
    );
  }

  return (
    <div className="stm-tracker">
      <div className="stm-tracker__header">
        <div><ShieldCheck size={28} className="stm-icon--accent" /><h1>My Security Testing Requests</h1></div>
        <button className="stm-btn stm-btn--primary" onClick={onNew}><Plus size={16} /> New Request</button>
      </div>
      {loading ? <p className="stm-loading">Loading requests...</p> : requests.length === 0 ? (
        <div className="stm-empty">
          <p>No requests found. Submit your first security testing request.</p>
          <button className="stm-btn stm-btn--primary" onClick={onNew} style={{ marginTop: "16px" }}><Plus size={16} /> New Request</button>
        </div>
      ) : (
        <div className="stm-card-list">
          {requests.map(r => (
            <div key={value(r.sys_id)} className="stm-card" onClick={() => onSelect(value(r.sys_id))}>
              <div className="stm-card__top">
                <span className="stm-card__number">{display(r.number)}</span>
                <span className={`stm-badge ${STATE_COLORS[display(r.state)] || "stm-badge--neutral"}`}>{display(r.state)}</span>
              </div>
              <h3 className="stm-card__title">{display(r.u_project_name)}</h3>
              <div className="stm-card__meta">
                <span>{display(r.u_testing_category)}</span>
                <span><Clock size={14} /> {daysSince(value(r.sys_created_on))} days ago</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
