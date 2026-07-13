import React, { useEffect, useState } from "react";
import { ArrowLeft, ClipboardList, UserCheck, Bug, FileCheck2, Send, CheckCircle2, XCircle, Clock, Pencil, Save, Plus, Upload, X, FileText, AlertTriangle, Shield, Calendar, MapPin, Building2, User } from "lucide-react";
import { fetchRequest, fetchFindings, fetchDocuments, updateRequest, updateFinding, createFinding, createDocument } from "../../services/api";
import { display, value } from "../../utils/fields";

const STATE_LABELS: Record<string, string> = {
  "1": "Draft", "2": "Submitted", "3": "Under Review", "4": "Scoping",
  "5": "Awaiting Documents", "6": "Vendor Assigned", "7": "Testing In Progress",
  "8": "Findings Under Remediation", "9": "Re-test", "10": "Final Review",
  "100": "Closed - Complete", "200": "Closed - Rejected"
};
const LIFECYCLE = ["1","2","3","4","5","6","7","8","9","10"];
const APPROVAL_STATES = ["3","10"];
const SEV_MAP: Record<string, string> = { critical: "stm-badge--critical", high: "stm-badge--high", medium: "stm-badge--warning", low: "stm-badge--info", informational: "stm-badge--neutral" };

export default function FulfilForm({ id, onBack }: { id: string; onBack: () => void }) {
  const [req, setReq] = useState<any>(null);
  const [findings, setFindings] = useState<any[]>([]);
  const [docs, setDocs] = useState<any[]>([]);
  const [tab, setTab] = useState("details");
  const [acting, setActing] = useState(false);

  useEffect(() => {
    if (!id) return;
    fetchRequest(id).then(setReq);
    fetchFindings(id).then(setFindings);
    fetchDocuments(id).then(setDocs);
  }, [id]);

  if (!req) return <p className="ws-loading">Loading...</p>;

  const stateVal = value(req.state);
  const stateIdx = LIFECYCLE.indexOf(stateVal);
  const isClosed = stateVal === "100" || stateVal === "200";
  const canApprove = APPROVAL_STATES.includes(stateVal);
  const nextState = stateVal === "3" ? "4" : stateVal === "10" ? "100" : "";
  const rejectState = "200";

  async function handleApprove() {
    setActing(true);
    try { const updated = await updateRequest(value(req.sys_id), { state: nextState }); setReq(updated); } catch {}
    setActing(false);
  }
  async function handleReject() {
    setActing(true);
    try { const updated = await updateRequest(value(req.sys_id), { state: rejectState, close_notes: "Rejected by security team during review." }); setReq(updated); } catch {}
    setActing(false);
  }

  const TABS = [
    { key: "details", label: "Request Details", icon: <ClipboardList size={14} /> },
    { key: "docs", label: "Documents", icon: <FileCheck2 size={14} /> },
    { key: "vendor", label: "Vendor", icon: <UserCheck size={14} /> },
    { key: "findings", label: `Findings (${findings.length})`, icon: <Bug size={14} /> },
    { key: "closure", label: "Closure", icon: <Send size={14} /> }
  ];

  return (
    <div className="ws-fulfil">
      <button className="stm-btn stm-btn--ghost" onClick={onBack}><ArrowLeft size={16} /> Back to Queue</button>
      <div className="ws-fulfil__header">
        <div>
          <h1>{display(req.number) || value(req.number)} — {display(req.u_project_name)}</h1>
          <span className={`stm-badge ${isClosed ? (stateVal === "100" ? "stm-badge--positive" : "stm-badge--critical") : "stm-badge--info"}`}>
            {STATE_LABELS[stateVal] || display(req.state)}
          </span>
        </div>
      </div>

      <div className="ws-lifecycle">
        <div className="ws-lifecycle__label">Request Lifecycle</div>
        <div className="ws-lifecycle__track">
          {LIFECYCLE.map((sv, i) => {
            const done = stateIdx > i || isClosed;
            const current = stateIdx === i && !isClosed;
            return (
              <div key={sv} className={`ws-lifecycle__step ${done ? "ws-lifecycle__step--done" : ""} ${current ? "ws-lifecycle__step--current" : ""}`}>
                <div className="ws-lifecycle__node">
                  {done ? <CheckCircle2 size={16} /> : current ? <Clock size={16} /> : <span className="ws-lifecycle__num">{i + 1}</span>}
                </div>
                <span className="ws-lifecycle__name">{STATE_LABELS[sv]}</span>
              </div>
            );
          })}
          {isClosed && (
            <div className={`ws-lifecycle__step ${stateVal === "100" ? "ws-lifecycle__step--complete" : "ws-lifecycle__step--rejected"}`}>
              <div className="ws-lifecycle__node">{stateVal === "100" ? <CheckCircle2 size={16} /> : <XCircle size={16} />}</div>
              <span className="ws-lifecycle__name">{STATE_LABELS[stateVal]}</span>
            </div>
          )}
        </div>
      </div>

      {canApprove && (
        <div className="ws-action-bar">
          <div className="ws-action-bar__info">
            <Clock size={18} />
            <span>This request is <strong>awaiting your review</strong>. {stateVal === "3" ? "Approve to move to Scoping, or Reject to close." : "Approve to close as Complete, or Reject."}</span>
          </div>
          <div className="ws-action-bar__btns">
            <button className="stm-btn stm-btn--approve" onClick={handleApprove} disabled={acting}><CheckCircle2 size={16} /> {acting ? "Processing..." : "Approve"}</button>
            <button className="stm-btn stm-btn--reject" onClick={handleReject} disabled={acting}><XCircle size={16} /> Reject</button>
          </div>
        </div>
      )}

      <div className="ws-tabs">
        {TABS.map(t => (
          <button key={t.key} className={`ws-tabs__tab ${tab === t.key ? "ws-tabs__tab--active" : ""}`} onClick={() => setTab(t.key)}>
            {t.icon} {t.label}
          </button>
        ))}
      </div>
      <div className="ws-fulfil__body">
        {tab === "details" && <DetailsSection req={req} onSave={setReq} />}
        {tab === "docs" && <DocsSection docs={docs} requestId={value(req.sys_id)} onDocsChange={setDocs} />}
        {tab === "vendor" && <VendorSection req={req} onSave={setReq} />}
        {tab === "findings" && <FindingsSection findings={findings} requestId={value(req.sys_id)} onFindingsChange={setFindings} />}
        {tab === "closure" && <ClosureSection req={req} onSave={setReq} />}
      </div>

      {/* Summary Report */}
      <SummaryReport req={req} findings={findings} docs={docs} />
    </div>
  );
}

/* ================================================================
   EDITABLE FIELD + KV DISPLAY
   ================================================================ */
function KV({ label, val }: { label: string; val: string }) {
  return (
    <div className="ws-kv">
      <span className="ws-kv__label">{label}</span>
      <span className="ws-kv__value">{val || "—"}</span>
    </div>
  );
}

function EditField({ label, fieldKey, val, onChange, type = "text", options }: {
  label: string; fieldKey: string; val: string; onChange: (k: string, v: string) => void; type?: string; options?: { value: string; label: string }[];
}) {
  return (
    <div className="ws-intake__field">
      <label>{label}</label>
      {options ? (
        <select className="stm-select" value={val} onChange={e => onChange(fieldKey, e.target.value)}>
          <option value="">— Select —</option>
          {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      ) : type === "textarea" ? (
        <textarea className="stm-textarea" rows={4} value={val} onChange={e => onChange(fieldKey, e.target.value)} />
      ) : (
        <input className="stm-input" type={type} value={val} onChange={e => onChange(fieldKey, e.target.value)} />
      )}
    </div>
  );
}

function SaveBar({ editing, saving, saved, onEdit, onSave, onCancel }: {
  editing: boolean; saving: boolean; saved: boolean; onEdit: () => void; onSave: () => void; onCancel: () => void;
}) {
  if (!editing) return (
    <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 12 }}>
      <button className="stm-btn stm-btn--outline" onClick={onEdit}><Pencil size={14} /> Edit</button>
    </div>
  );
  return (
    <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, marginBottom: 12 }}>
      {saved && <span style={{ color: "#166534", fontSize: 13, alignSelf: "center" }}>✓ Saved</span>}
      <button className="stm-btn stm-btn--ghost" onClick={onCancel}><X size={14} /> Cancel</button>
      <button className="stm-btn stm-btn--primary" onClick={onSave} disabled={saving}><Save size={14} /> {saving ? "Saving..." : "Save"}</button>
    </div>
  );
}

/* ================================================================
   TAB: REQUEST DETAILS (editable)
   ================================================================ */
function DetailsSection({ req, onSave }: { req: any; onSave: (r: any) => void }) {
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState<Record<string, string>>({});

  function startEdit() {
    setForm({
      u_testing_category: value(req.u_testing_category), u_environment: value(req.u_environment),
      u_app_type: value(req.u_app_type), u_data_classification: value(req.u_data_classification),
      u_compliance_driver: value(req.u_compliance_driver), u_department: value(req.u_department),
      u_environment_detail: value(req.u_environment_detail), u_requested_start_date: value(req.u_requested_start_date),
      u_business_justification: value(req.u_business_justification), u_project_name: value(req.u_project_name)
    });
    setEditing(true); setSaved(false);
  }
  function onChange(k: string, v: string) { setForm(prev => ({ ...prev, [k]: v })); }
  async function handleSave() {
    setSaving(true);
    try { const updated = await updateRequest(value(req.sys_id), form); onSave(updated); setSaved(true); setEditing(false); } catch {}
    setSaving(false);
  }

  const CATEGORIES = [
    { value: "penetration_test", label: "Penetration Test" }, { value: "vulnerability_assessment", label: "Vulnerability Assessment" },
    { value: "code_review", label: "Code Review" }, { value: "cloud_security_review", label: "Cloud Security Review" },
    { value: "third_party_assessment", label: "Third-Party Assessment" }
  ];
  const ENVS = [{ value: "development", label: "Development" }, { value: "uat", label: "UAT" }, { value: "production", label: "Production" }, { value: "cloud", label: "Cloud" }];
  const APPS = [{ value: "web_application", label: "Web Application" }, { value: "mobile_app", label: "Mobile App" }, { value: "api", label: "API" }, { value: "internal_system", label: "Internal System" }, { value: "infrastructure", label: "Infrastructure" }];
  const CLASS = [{ value: "public", label: "Public" }, { value: "internal", label: "Internal" }, { value: "confidential", label: "Confidential" }, { value: "highly_confidential", label: "Highly Confidential" }];
  const COMP = [{ value: "pci_dss", label: "PCI-DSS" }, { value: "soc2", label: "SOC2" }, { value: "iso_27001", label: "ISO 27001" }, { value: "gdpr", label: "GDPR" }, { value: "internal_policy", label: "Internal Policy" }, { value: "project_gate", label: "Project Gate" }];

  return (
    <div className="ws-section-card">
      <h2><ClipboardList size={16} /> Request Details</h2>
      <SaveBar editing={editing} saving={saving} saved={saved} onEdit={startEdit} onSave={handleSave} onCancel={() => setEditing(false)} />
      {editing ? (
        <div className="ws-intake__grid">
          <EditField label="Project Name" fieldKey="u_project_name" val={form.u_project_name} onChange={onChange} />
          <EditField label="Category" fieldKey="u_testing_category" val={form.u_testing_category} onChange={onChange} options={CATEGORIES} />
          <EditField label="Environment" fieldKey="u_environment" val={form.u_environment} onChange={onChange} options={ENVS} />
          <EditField label="App Type" fieldKey="u_app_type" val={form.u_app_type} onChange={onChange} options={APPS} />
          <EditField label="Classification" fieldKey="u_data_classification" val={form.u_data_classification} onChange={onChange} options={CLASS} />
          <EditField label="Compliance" fieldKey="u_compliance_driver" val={form.u_compliance_driver} onChange={onChange} options={COMP} />
          <EditField label="Department" fieldKey="u_department" val={form.u_department} onChange={onChange} />
          <EditField label="URL / IP" fieldKey="u_environment_detail" val={form.u_environment_detail} onChange={onChange} />
          <EditField label="Requested Start" fieldKey="u_requested_start_date" val={form.u_requested_start_date} onChange={onChange} type="date" />
          <div className="ws-intake__field ws-intake__field--full">
            <label>Business Justification</label>
            <textarea className="stm-textarea" rows={4} value={form.u_business_justification} onChange={e => onChange("u_business_justification", e.target.value)} />
          </div>
        </div>
      ) : (
        <>
          <div className="ws-kv-grid">
            <KV label="Project Name" val={display(req.u_project_name)} />
            <KV label="Category" val={display(req.u_testing_category)} />
            <KV label="Environment" val={display(req.u_environment)} />
            <KV label="App Type" val={display(req.u_app_type)} />
            <KV label="Classification" val={display(req.u_data_classification)} />
            <KV label="Compliance" val={display(req.u_compliance_driver)} />
            <KV label="Requestor" val={display(req.u_requestor)} />
            <KV label="Department" val={display(req.u_department)} />
            <KV label="URL / IP" val={display(req.u_environment_detail)} />
            <KV label="Requested Start" val={display(req.u_requested_start_date)} />
            <KV label="Assigned To" val={display(req.assigned_to)} />
          </div>
          <h3>Business Justification</h3>
          <p className="ws-justify-text">{display(req.u_business_justification) || "—"}</p>
        </>
      )}
    </div>
  );
}

/* ================================================================
   TAB: DOCUMENTS (view, upload, save)
   ================================================================ */
function DocsSection({ docs, requestId, onDocsChange }: { docs: any[]; requestId: string; onDocsChange: (d: any[]) => void }) {
  const [showAdd, setShowAdd] = useState(false);
  const [saving, setSaving] = useState(false);
  const [newDoc, setNewDoc] = useState({ u_document_name: "", u_document_type: "", u_collection_phase: "phase_1", u_status: "pending", u_notes: "" });

  const phase1 = docs.filter(d => value(d.u_collection_phase) === "phase_1" || display(d.u_collection_phase).includes("Phase 1"));
  const phase2 = docs.filter(d => value(d.u_collection_phase) === "phase_2" || display(d.u_collection_phase).includes("Phase 2"));

  async function handleAdd() {
    setSaving(true);
    try {
      const created = await createDocument({ ...newDoc, u_parent_request: requestId });
      onDocsChange([...docs, created]);
      setNewDoc({ u_document_name: "", u_document_type: "", u_collection_phase: "phase_1", u_status: "pending", u_notes: "" });
      setShowAdd(false);
    } catch {}
    setSaving(false);
  }

  const DOC_TYPES = [
    { value: "scope_statement", label: "Scope Statement" }, { value: "architecture_diagram", label: "Architecture Diagram" },
    { value: "nda", label: "NDA" }, { value: "rules_of_engagement", label: "Rules of Engagement" },
    { value: "previous_test_report", label: "Previous Test Report" }
  ];

  const renderDocs = (list: any[]) => list.length === 0 ? <p className="ws-empty-msg">No documents.</p> : list.map((d, i) => (
    <div key={i} className="stm-doc-row">
      <span>{display(d.u_document_name) || value(d.u_document_name)}</span>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <span style={{ fontSize: 12, color: "#525252" }}>{display(d.u_document_type) || value(d.u_document_type)}</span>
        <span className={`stm-badge stm-badge--sm ${value(d.u_status) === "received" ? "stm-badge--positive" : value(d.u_status) === "not_required" ? "stm-badge--neutral" : "stm-badge--warning"}`}>
          {display(d.u_status) || value(d.u_status)}
        </span>
      </div>
    </div>
  ));

  return (
    <div className="ws-section-card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <h2 style={{ margin: 0 }}><FileCheck2 size={16} /> Documents</h2>
        {!showAdd && <button className="stm-btn stm-btn--outline" onClick={() => setShowAdd(true)}><Plus size={14} /> Add Document</button>}
      </div>

      {showAdd && (
        <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 8, padding: 16, marginBottom: 16 }}>
          <h3 style={{ fontSize: 14, marginBottom: 12 }}>Add New Document</h3>
          <div className="ws-intake__grid">
            <EditField label="Document Name" fieldKey="u_document_name" val={newDoc.u_document_name} onChange={(_, v) => setNewDoc(p => ({ ...p, u_document_name: v }))} />
            <EditField label="Document Type" fieldKey="u_document_type" val={newDoc.u_document_type} onChange={(_, v) => setNewDoc(p => ({ ...p, u_document_type: v }))} options={DOC_TYPES} />
            <EditField label="Collection Phase" fieldKey="u_collection_phase" val={newDoc.u_collection_phase} onChange={(_, v) => setNewDoc(p => ({ ...p, u_collection_phase: v }))} options={[{ value: "phase_1", label: "Phase 1" }, { value: "phase_2", label: "Phase 2" }]} />
            <EditField label="Status" fieldKey="u_status" val={newDoc.u_status} onChange={(_, v) => setNewDoc(p => ({ ...p, u_status: v }))} options={[{ value: "pending", label: "Pending" }, { value: "received", label: "Received" }, { value: "not_required", label: "Not Required" }]} />
          </div>
          <div className="ws-intake__field ws-intake__field--full">
            <label>Notes</label>
            <textarea className="stm-textarea" rows={2} value={newDoc.u_notes} onChange={e => setNewDoc(p => ({ ...p, u_notes: e.target.value }))} />
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 8 }}>
            <button className="stm-btn stm-btn--ghost" onClick={() => setShowAdd(false)}><X size={14} /> Cancel</button>
            <button className="stm-btn stm-btn--primary" onClick={handleAdd} disabled={saving || !newDoc.u_document_name}><Upload size={14} /> {saving ? "Saving..." : "Save Document"}</button>
          </div>
        </div>
      )}

      <h3 style={{ marginTop: 4 }}>Phase 1 — Initial Prerequisites</h3>
      {renderDocs(phase1)}
      <h3 style={{ marginTop: 20 }}>Phase 2 — Scoping Documents</h3>
      {renderDocs(phase2)}
    </div>
  );
}

/* ================================================================
   TAB: VENDOR (editable)
   ================================================================ */
function VendorSection({ req, onSave }: { req: any; onSave: (r: any) => void }) {
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState<Record<string, string>>({});

  function startEdit() {
    setForm({
      u_vendor_ref: value(req.u_vendor_ref),
      u_actual_start_date: value(req.u_actual_start_date),
      u_actual_end_date: value(req.u_actual_end_date)
    });
    setEditing(true); setSaved(false);
  }
  function onChange(k: string, v: string) { setForm(prev => ({ ...prev, [k]: v })); }
  async function handleSave() {
    setSaving(true);
    try { const updated = await updateRequest(value(req.sys_id), form); onSave(updated); setSaved(true); setEditing(false); } catch {}
    setSaving(false);
  }

  return (
    <div className="ws-section-card">
      <h2><UserCheck size={16} /> Vendor Assignment</h2>
      <SaveBar editing={editing} saving={saving} saved={saved} onEdit={startEdit} onSave={handleSave} onCancel={() => setEditing(false)} />
      {editing ? (
        <div className="ws-intake__grid">
          <EditField label="Vendor Reference" fieldKey="u_vendor_ref" val={form.u_vendor_ref} onChange={onChange} />
          <EditField label="Actual Start Date" fieldKey="u_actual_start_date" val={form.u_actual_start_date} onChange={onChange} type="date" />
          <EditField label="Actual End Date" fieldKey="u_actual_end_date" val={form.u_actual_end_date} onChange={onChange} type="date" />
        </div>
      ) : (
        <div className="ws-kv-grid ws-kv-grid--single">
          <KV label="Vendor" val={display(req.u_vendor)} />
          <KV label="Vendor Reference" val={display(req.u_vendor_ref)} />
          <KV label="Actual Start" val={display(req.u_actual_start_date)} />
          <KV label="Actual End" val={display(req.u_actual_end_date)} />
        </div>
      )}
    </div>
  );
}

/* ================================================================
   TAB: FINDINGS (view, edit, add new)
   ================================================================ */
function FindingsSection({ findings, requestId, onFindingsChange }: { findings: any[]; requestId: string; onFindingsChange: (f: any[]) => void }) {
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [newF, setNewF] = useState({ u_finding_title: "", u_severity: "medium", u_finding_description: "", u_remediation_status: "open", u_affected_component: "", u_recommendation: "", u_due_date: "" });

  const SEVS = [{ value: "critical", label: "Critical" }, { value: "high", label: "High" }, { value: "medium", label: "Medium" }, { value: "low", label: "Low" }, { value: "informational", label: "Informational" }];
  const STATUSES = [{ value: "open", label: "Open" }, { value: "remediated", label: "Remediated" }, { value: "retest_required", label: "Retest Required" }, { value: "accepted_risk", label: "Accepted Risk" }, { value: "closed", label: "Closed" }];

  function startEdit(i: number) {
    const f = findings[i];
    setEditForm({
      u_finding_title: value(f.u_finding_title), u_severity: value(f.u_severity),
      u_finding_description: value(f.u_finding_description), u_remediation_status: value(f.u_remediation_status),
      u_affected_component: value(f.u_affected_component), u_recommendation: value(f.u_recommendation),
      u_due_date: value(f.u_due_date), u_remediation_notes: value(f.u_remediation_notes)
    });
    setEditIdx(i);
  }

  async function handleSaveEdit() {
    if (editIdx === null) return;
    setSaving(true);
    try {
      const updated = await updateFinding(value(findings[editIdx].sys_id), editForm);
      const copy = [...findings]; copy[editIdx] = updated; onFindingsChange(copy);
      setEditIdx(null);
    } catch {}
    setSaving(false);
  }

  async function handleAdd() {
    setSaving(true);
    try {
      const created = await createFinding({ ...newF, u_parent_request: requestId });
      onFindingsChange([...findings, created]);
      setNewF({ u_finding_title: "", u_severity: "medium", u_finding_description: "", u_remediation_status: "open", u_affected_component: "", u_recommendation: "", u_due_date: "" });
      setShowAdd(false);
    } catch {}
    setSaving(false);
  }

  return (
    <div className="ws-section-card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <h2 style={{ margin: 0 }}><Bug size={16} /> Findings</h2>
        {!showAdd && <button className="stm-btn stm-btn--outline" onClick={() => setShowAdd(true)}><Plus size={14} /> Add Finding</button>}
      </div>

      {showAdd && (
        <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 8, padding: 16, marginBottom: 16 }}>
          <h3 style={{ fontSize: 14, marginBottom: 12 }}>Add New Finding</h3>
          <div className="ws-intake__grid">
            <div className="ws-intake__field ws-intake__field--full">
              <label>Title</label>
              <input className="stm-input" value={newF.u_finding_title} onChange={e => setNewF(p => ({ ...p, u_finding_title: e.target.value }))} />
            </div>
            <EditField label="Severity" fieldKey="u_severity" val={newF.u_severity} onChange={(_, v) => setNewF(p => ({ ...p, u_severity: v }))} options={SEVS} />
            <EditField label="Status" fieldKey="u_remediation_status" val={newF.u_remediation_status} onChange={(_, v) => setNewF(p => ({ ...p, u_remediation_status: v }))} options={STATUSES} />
            <EditField label="Affected Component" fieldKey="u_affected_component" val={newF.u_affected_component} onChange={(_, v) => setNewF(p => ({ ...p, u_affected_component: v }))} />
            <EditField label="Due Date" fieldKey="u_due_date" val={newF.u_due_date} onChange={(_, v) => setNewF(p => ({ ...p, u_due_date: v }))} type="date" />
            <div className="ws-intake__field ws-intake__field--full">
              <label>Description</label>
              <textarea className="stm-textarea" rows={3} value={newF.u_finding_description} onChange={e => setNewF(p => ({ ...p, u_finding_description: e.target.value }))} />
            </div>
            <div className="ws-intake__field ws-intake__field--full">
              <label>Recommendation</label>
              <textarea className="stm-textarea" rows={2} value={newF.u_recommendation} onChange={e => setNewF(p => ({ ...p, u_recommendation: e.target.value }))} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 8 }}>
            <button className="stm-btn stm-btn--ghost" onClick={() => setShowAdd(false)}><X size={14} /> Cancel</button>
            <button className="stm-btn stm-btn--primary" onClick={handleAdd} disabled={saving || !newF.u_finding_title}><Save size={14} /> {saving ? "Saving..." : "Save Finding"}</button>
          </div>
        </div>
      )}

      {findings.length === 0 && !showAdd && <p className="ws-empty-msg">No findings recorded.</p>}
      {findings.map((f, i) => editIdx === i ? (
        <div key={i} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 8, padding: 16, marginBottom: 12 }}>
          <div className="ws-intake__grid">
            <div className="ws-intake__field ws-intake__field--full">
              <label>Title</label>
              <input className="stm-input" value={editForm.u_finding_title} onChange={e => setEditForm(p => ({ ...p, u_finding_title: e.target.value }))} />
            </div>
            <EditField label="Severity" fieldKey="u_severity" val={editForm.u_severity} onChange={(_, v) => setEditForm(p => ({ ...p, u_severity: v }))} options={SEVS} />
            <EditField label="Status" fieldKey="u_remediation_status" val={editForm.u_remediation_status} onChange={(_, v) => setEditForm(p => ({ ...p, u_remediation_status: v }))} options={STATUSES} />
            <EditField label="Affected Component" fieldKey="u_affected_component" val={editForm.u_affected_component} onChange={(_, v) => setEditForm(p => ({ ...p, u_affected_component: v }))} />
            <EditField label="Due Date" fieldKey="u_due_date" val={editForm.u_due_date} onChange={(_, v) => setEditForm(p => ({ ...p, u_due_date: v }))} type="date" />
            <div className="ws-intake__field ws-intake__field--full">
              <label>Description</label>
              <textarea className="stm-textarea" rows={3} value={editForm.u_finding_description} onChange={e => setEditForm(p => ({ ...p, u_finding_description: e.target.value }))} />
            </div>
            <div className="ws-intake__field ws-intake__field--full">
              <label>Recommendation</label>
              <textarea className="stm-textarea" rows={2} value={editForm.u_recommendation} onChange={e => setEditForm(p => ({ ...p, u_recommendation: e.target.value }))} />
            </div>
            <div className="ws-intake__field ws-intake__field--full">
              <label>Remediation Notes</label>
              <textarea className="stm-textarea" rows={2} value={editForm.u_remediation_notes} onChange={e => setEditForm(p => ({ ...p, u_remediation_notes: e.target.value }))} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end", marginTop: 8 }}>
            <button className="stm-btn stm-btn--ghost" onClick={() => setEditIdx(null)}><X size={14} /> Cancel</button>
            <button className="stm-btn stm-btn--primary" onClick={handleSaveEdit} disabled={saving}><Save size={14} /> {saving ? "Saving..." : "Save"}</button>
          </div>
        </div>
      ) : (
        <div key={i} className="ws-finding-row" style={{ cursor: "pointer" }} onClick={() => startEdit(i)}>
          <div className="ws-finding-top">
            <span className={`stm-badge stm-badge--sm ${SEV_MAP[value(f.u_severity)] || "stm-badge--neutral"}`}>{display(f.u_severity) || value(f.u_severity)}</span>
            <strong>{display(f.u_finding_title) || value(f.u_finding_title)}</strong>
            <Pencil size={12} style={{ marginLeft: "auto", color: "#94a3b8" }} />
          </div>
          <p className="ws-finding-desc">{display(f.u_finding_description) || value(f.u_finding_description)}</p>
          <div className="ws-finding-meta">
            <span>Status: {display(f.u_remediation_status) || value(f.u_remediation_status)}</span>
            {(display(f.u_due_date) || value(f.u_due_date)) && <span>Due: {display(f.u_due_date) || value(f.u_due_date)}</span>}
            {(display(f.u_affected_component) || value(f.u_affected_component)) && <span>Component: {display(f.u_affected_component) || value(f.u_affected_component)}</span>}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ================================================================
   TAB: CLOSURE (editable)
   ================================================================ */
function ClosureSection({ req, onSave }: { req: any; onSave: (r: any) => void }) {
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState<Record<string, string>>({});

  function startEdit() {
    setForm({ close_notes: value(req.close_notes) });
    setEditing(true); setSaved(false);
  }
  async function handleSave() {
    setSaving(true);
    try { const updated = await updateRequest(value(req.sys_id), form); onSave(updated); setSaved(true); setEditing(false); } catch {}
    setSaving(false);
  }

  return (
    <div className="ws-section-card">
      <h2><Send size={16} /> Final Report & Closure</h2>
      <SaveBar editing={editing} saving={saving} saved={saved} onEdit={startEdit} onSave={handleSave} onCancel={() => setEditing(false)} />
      {editing ? (
        <div>
          <KV label="Current State" val={STATE_LABELS[value(req.state)] || display(req.state)} />
          <div className="ws-intake__field" style={{ marginTop: 12 }}>
            <label>Close Notes</label>
            <textarea className="stm-textarea" rows={5} value={form.close_notes} onChange={e => setForm({ close_notes: e.target.value })} />
          </div>
        </div>
      ) : (
        <div className="ws-kv-grid ws-kv-grid--single">
          <KV label="Current State" val={STATE_LABELS[value(req.state)] || display(req.state)} />
          <KV label="Close Notes" val={display(req.close_notes)} />
        </div>
      )}
    </div>
  );
}

/* ================================================================
   SUMMARY REPORT — below tabs
   ================================================================ */
const SR: Record<string, React.CSSProperties> = {
  wrap: { marginTop: 24, background: "var(--stm-bg, #fff)", border: "1px solid var(--stm-border, #dadada)", borderRadius: 10, overflow: "hidden" },
  hdr: { display: "flex", alignItems: "center", gap: 10, padding: "16px 20px", borderBottom: "1px solid var(--stm-border, #dadada)", background: "var(--stm-surface, #f6f6f6)" },
  hdrIcon: { color: "#075985" },
  hdrTitle: { fontSize: 15, fontWeight: 700, color: "var(--stm-text, #1d1d1d)", margin: 0 },
  body: { padding: 20 },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 },
  card: { background: "var(--stm-surface, #f6f6f6)", borderRadius: 8, padding: 16, border: "1px solid var(--stm-border, #dadada)" },
  cardFull: { gridColumn: "1 / -1", background: "var(--stm-surface, #f6f6f6)", borderRadius: 8, padding: 16, border: "1px solid var(--stm-border, #dadada)" },
  cardTitle: { fontSize: 12, fontWeight: 700, textTransform: "uppercase" as const, letterSpacing: "0.5px", color: "var(--stm-text-sec, #525252)", marginBottom: 10, display: "flex", alignItems: "center", gap: 6 },
  row: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 0", borderBottom: "1px solid rgba(0,0,0,.05)", fontSize: 13 },
  label: { color: "var(--stm-text-sec, #525252)", fontWeight: 600 },
  val: { color: "var(--stm-text, #1d1d1d)" },
  pill: { display: "inline-block", padding: "2px 10px", borderRadius: 12, fontSize: 11, fontWeight: 600 },
  barTrack: { height: 8, background: "#e2e8f0", borderRadius: 4, overflow: "hidden", marginTop: 8 },
  barFill: { height: "100%", borderRadius: 4, transition: "width .3s" },
  sevGrid: { display: "flex", gap: 8, flexWrap: "wrap" as const, marginTop: 6 },
  sevChip: { display: "inline-flex", alignItems: "center", gap: 4, padding: "4px 10px", borderRadius: 8, fontSize: 12, fontWeight: 600 },
  flagRow: { display: "flex", gap: 10, flexWrap: "wrap" as const, marginTop: 4 },
  flag: { display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 10px", borderRadius: 6, fontSize: 11, fontWeight: 600 },
};

const SEV_CHIP_COLORS: Record<string, { bg: string; color: string; border: string }> = {
  critical: { bg: "#fef2f2", color: "#991b1b", border: "#fecaca" },
  high: { bg: "#fff7ed", color: "#9a3412", border: "#fed7aa" },
  medium: { bg: "#fffbeb", color: "#92400e", border: "#fde68a" },
  low: { bg: "#fefce8", color: "#713f12", border: "#fde047" },
  informational: { bg: "#eff6ff", color: "#1e40af", border: "#bfdbfe" },
};

const STATUS_CHIP_COLORS: Record<string, { bg: string; color: string; border: string }> = {
  open: { bg: "#fef2f2", color: "#991b1b", border: "#fecaca" },
  in_progress: { bg: "#fff7ed", color: "#9a3412", border: "#fed7aa" },
  retest_required: { bg: "#fffbeb", color: "#92400e", border: "#fde68a" },
  remediated: { bg: "#f0fdf4", color: "#166534", border: "#bbf7d0" },
  accepted_risk: { bg: "#f3f4f6", color: "#374151", border: "#d1d5db" },
  closed: { bg: "#f0fdf4", color: "#166534", border: "#bbf7d0" },
};

function SummaryReport({ req, findings, docs }: { req: any; findings: any[]; docs: any[] }) {
  const stateVal = value(req.state);
  const isClosed = stateVal === "100" || stateVal === "200";

  // Severity counts
  const sevCounts: Record<string, number> = {};
  findings.forEach(f => { const s = value(f.u_severity); sevCounts[s] = (sevCounts[s] || 0) + 1; });
  const SEV_ORDER_KEYS = ["critical", "high", "medium", "low", "informational"];

  // Remediation status counts
  const remCounts: Record<string, number> = {};
  findings.forEach(f => { const s = value(f.u_remediation_status); remCounts[s] = (remCounts[s] || 0) + 1; });
  const openFindings = (remCounts["open"] || 0) + (remCounts["in_progress"] || 0) + (remCounts["retest_required"] || 0);
  const closedFindings = (remCounts["remediated"] || 0) + (remCounts["closed"] || 0) + (remCounts["accepted_risk"] || 0);
  const remPct = findings.length > 0 ? Math.round((closedFindings / findings.length) * 100) : 0;

  // Document readiness
  const docsReceived = docs.filter(d => value(d.u_status) === "received").length;
  const docsPending = docs.filter(d => value(d.u_status) === "pending").length;
  const docsNotReq = docs.filter(d => value(d.u_status) === "not_required").length;
  const docPct = docs.length > 0 ? Math.round((docsReceived / Math.max(1, docs.length - docsNotReq)) * 100) : 0;

  // Vendor status
  const hasVendor = !!display(req.u_vendor);
  const hasStart = !!display(req.u_actual_start_date);
  const hasEnd = !!display(req.u_actual_end_date);

  // Overall risk level
  const riskLevel = (sevCounts["critical"] || 0) > 0 ? "Critical" : (sevCounts["high"] || 0) > 0 ? "High" : (sevCounts["medium"] || 0) > 0 ? "Moderate" : findings.length > 0 ? "Low" : "None";
  const riskColors: Record<string, { bg: string; color: string; border: string }> = {
    Critical: { bg: "#fef2f2", color: "#991b1b", border: "#fecaca" },
    High: { bg: "#fff7ed", color: "#9a3412", border: "#fed7aa" },
    Moderate: { bg: "#fffbeb", color: "#92400e", border: "#fde68a" },
    Low: { bg: "#f0fdf4", color: "#166534", border: "#bbf7d0" },
    None: { bg: "#f3f4f6", color: "#374151", border: "#d1d5db" },
  };
  const rc = riskColors[riskLevel];

  // State pill colors
  const stateChip = isClosed
    ? stateVal === "100" ? { bg: "#f0fdf4", color: "#166534", border: "#bbf7d0" } : { bg: "#fef2f2", color: "#991b1b", border: "#fecaca" }
    : { bg: "#eff6ff", color: "#1e40af", border: "#bfdbfe" };

  return (
    <div style={SR.wrap}>
      <div style={SR.hdr}>
        <FileText size={18} style={SR.hdrIcon} />
        <h2 style={SR.hdrTitle}>Summary Report</h2>
        <span style={{ ...SR.pill, background: rc.bg, color: rc.color, border: `1px solid ${rc.border}`, marginLeft: "auto" }}>
          Risk: {riskLevel}
        </span>
      </div>
      <div style={SR.body}>
        <div style={SR.grid}>

          {/* Request Overview */}
          <div style={SR.card}>
            <div style={SR.cardTitle}><ClipboardList size={13} /> Request Overview</div>
            <div style={SR.row}><span style={SR.label}>State</span><span style={{ ...SR.pill, background: stateChip.bg, color: stateChip.color, border: `1px solid ${stateChip.border}` }}>{STATE_LABELS[stateVal] || display(req.state)}</span></div>
            <div style={SR.row}><span style={SR.label}>Category</span><span style={SR.val}>{display(req.u_testing_category) || "—"}</span></div>
            <div style={SR.row}><span style={SR.label}>Environment</span><span style={SR.val}>{display(req.u_environment) || "—"}</span></div>
            <div style={SR.row}><span style={SR.label}>Classification</span><span style={SR.val}>{display(req.u_data_classification) || "—"}</span></div>
            <div style={SR.row}><span style={SR.label}>Compliance</span><span style={SR.val}>{display(req.u_compliance_driver) || "—"}</span></div>
            <div style={{ ...SR.flagRow, marginTop: 10 }}>
              {display(req.u_requestor) && <span style={{ ...SR.flag, background: "#eff6ff", color: "#1e40af", border: "1px solid #bfdbfe" }}><User size={10} /> {display(req.u_requestor)}</span>}
              {display(req.u_department) && <span style={{ ...SR.flag, background: "#f5f3ff", color: "#5b21b6", border: "1px solid #ddd6fe" }}><Building2 size={10} /> {display(req.u_department)}</span>}
              {display(req.assigned_to) && <span style={{ ...SR.flag, background: "#f0fdfa", color: "#115e59", border: "1px solid #99f6e4" }}><Shield size={10} /> {display(req.assigned_to)}</span>}
            </div>
          </div>

          {/* Document Readiness */}
          <div style={SR.card}>
            <div style={SR.cardTitle}><FileCheck2 size={13} /> Document Readiness</div>
            <div style={SR.row}><span style={SR.label}>Total Documents</span><span style={SR.val}>{docs.length}</span></div>
            <div style={SR.row}>
              <span style={SR.label}>Received</span>
              <span style={{ ...SR.pill, background: "#f0fdf4", color: "#166534", border: "1px solid #bbf7d0" }}>{docsReceived}</span>
            </div>
            <div style={SR.row}>
              <span style={SR.label}>Pending</span>
              <span style={{ ...SR.pill, background: docsPending > 0 ? "#fffbeb" : "#f3f4f6", color: docsPending > 0 ? "#92400e" : "#374151", border: `1px solid ${docsPending > 0 ? "#fde68a" : "#d1d5db"}` }}>{docsPending}</span>
            </div>
            <div style={SR.row}><span style={SR.label}>Not Required</span><span style={{ ...SR.pill, background: "#f3f4f6", color: "#374151", border: "1px solid #d1d5db" }}>{docsNotReq}</span></div>
            <div style={{ marginTop: 8, fontSize: 12, color: "var(--stm-text-sec, #525252)" }}>Completion: {docPct}%</div>
            <div style={SR.barTrack}>
              <div style={{ ...SR.barFill, width: `${docPct}%`, background: docPct === 100 ? "#16a34a" : docPct >= 50 ? "#f59e0b" : "#ef4444" }} />
            </div>
          </div>

          {/* Vendor Status */}
          <div style={SR.card}>
            <div style={SR.cardTitle}><UserCheck size={13} /> Vendor Assignment</div>
            <div style={SR.row}>
              <span style={SR.label}>Vendor</span>
              {hasVendor
                ? <span style={{ ...SR.pill, background: "#f0fdf4", color: "#166534", border: "1px solid #bbf7d0" }}>{display(req.u_vendor)}</span>
                : <span style={{ ...SR.pill, background: "#fffbeb", color: "#92400e", border: "1px solid #fde68a" }}>Not Assigned</span>
              }
            </div>
            <div style={SR.row}><span style={SR.label}>Reference</span><span style={SR.val}>{display(req.u_vendor_ref) || "—"}</span></div>
            <div style={{ ...SR.flagRow, marginTop: 10 }}>
              <span style={{ ...SR.flag, background: hasStart ? "#f0fdf4" : "#f3f4f6", color: hasStart ? "#166534" : "#6b7280", border: `1px solid ${hasStart ? "#bbf7d0" : "#d1d5db"}` }}>
                <Calendar size={10} /> Start: {display(req.u_actual_start_date) || "TBD"}
              </span>
              <span style={{ ...SR.flag, background: hasEnd ? "#f0fdf4" : "#f3f4f6", color: hasEnd ? "#166534" : "#6b7280", border: `1px solid ${hasEnd ? "#bbf7d0" : "#d1d5db"}` }}>
                <Calendar size={10} /> End: {display(req.u_actual_end_date) || "TBD"}
              </span>
            </div>
          </div>

          {/* Closure */}
          <div style={SR.card}>
            <div style={SR.cardTitle}><Send size={13} /> Closure Status</div>
            <div style={SR.row}>
              <span style={SR.label}>Current State</span>
              <span style={{ ...SR.pill, background: stateChip.bg, color: stateChip.color, border: `1px solid ${stateChip.border}` }}>
                {STATE_LABELS[stateVal] || display(req.state)}
              </span>
            </div>
            <div style={SR.row}><span style={SR.label}>Requested Start</span><span style={SR.val}>{display(req.u_requested_start_date) || "—"}</span></div>
            <div style={SR.row}><span style={SR.label}>Close Notes</span><span style={{ ...SR.val, maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" as const }}>{display(req.close_notes) || "—"}</span></div>
            {display(req.u_environment_detail) && (
              <div style={{ ...SR.flagRow, marginTop: 10 }}>
                <span style={{ ...SR.flag, background: "#f3f4f6", color: "#374151", border: "1px solid #d1d5db" }}><MapPin size={10} /> {display(req.u_environment_detail)}</span>
              </div>
            )}
          </div>

          {/* Findings Summary — full width */}
          <div style={SR.cardFull}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={SR.cardTitle}><Bug size={13} /> Findings Summary</div>
              <span style={{ ...SR.pill, background: rc.bg, color: rc.color, border: `1px solid ${rc.border}` }}>
                <AlertTriangle size={10} style={{ verticalAlign: "middle", marginRight: 3 }} />{findings.length} Total
              </span>
            </div>

            {/* Severity chips */}
            <div style={{ fontSize: 12, fontWeight: 600, color: "var(--stm-text-sec, #525252)", marginBottom: 4 }}>By Severity</div>
            <div style={SR.sevGrid}>
              {SEV_ORDER_KEYS.map(s => {
                const c = SEV_CHIP_COLORS[s];
                const cnt = sevCounts[s] || 0;
                return (
                  <span key={s} style={{ ...SR.sevChip, background: c.bg, color: c.color, border: `1px solid ${c.border}`, opacity: cnt > 0 ? 1 : 0.45 }}>
                    {s.charAt(0).toUpperCase() + s.slice(1)}: {cnt}
                  </span>
                );
              })}
            </div>

            {/* Remediation status */}
            <div style={{ fontSize: 12, fontWeight: 600, color: "var(--stm-text-sec, #525252)", marginTop: 14, marginBottom: 4 }}>Remediation Progress</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" as const }}>
              {Object.entries(remCounts).map(([status, cnt]) => {
                const sc = STATUS_CHIP_COLORS[status] || STATUS_CHIP_COLORS["open"];
                const label = status.split("_").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
                return <span key={status} style={{ ...SR.sevChip, background: sc.bg, color: sc.color, border: `1px solid ${sc.border}` }}>{label}: {cnt}</span>;
              })}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10 }}>
              <span style={{ fontSize: 12, color: "var(--stm-text-sec, #525252)" }}>Resolved: {remPct}%</span>
              <div style={{ ...SR.barTrack, flex: 1, marginTop: 0 }}>
                <div style={{ ...SR.barFill, width: `${remPct}%`, background: remPct === 100 ? "#16a34a" : remPct >= 50 ? "#f59e0b" : "#ef4444" }} />
              </div>
              <span style={{ fontSize: 11, color: "var(--stm-text-sec, #525252)" }}>{openFindings} open / {closedFindings} resolved</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
