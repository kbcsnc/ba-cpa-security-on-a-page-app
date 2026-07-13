import React, { useState } from "react";
import { ShieldPlus, ArrowLeft, Upload, CheckCircle, Circle, ArrowRight, FileText } from "lucide-react";
import { createRequest } from "../../services/api";

const CATEGORIES = [
  { value: "penetration_test", label: "Penetration Test" },
  { value: "vulnerability_assessment", label: "Vulnerability Assessment" },
  { value: "code_review", label: "Code Review" },
  { value: "cloud_security_review", label: "Cloud Security Review" },
  { value: "third_party_assessment", label: "Third-Party Assessment" }
];
const ENVIRONMENTS = [
  { value: "production", label: "Production" }, { value: "uat", label: "UAT" },
  { value: "development", label: "Development" }, { value: "cloud", label: "Cloud (AWS/Azure/GCP)" }
];
const CLASSIFICATIONS = [
  { value: "public", label: "Public" }, { value: "internal", label: "Internal" },
  { value: "confidential", label: "Confidential" }, { value: "highly_confidential", label: "Highly Confidential" }
];
const COMPLIANCE = [
  { value: "iso_27001", label: "ISO 27001" }, { value: "soc2", label: "SOC2" },
  { value: "pci_dss", label: "PCI-DSS" }, { value: "gdpr", label: "GDPR" },
  { value: "internal_policy", label: "Internal Policy" }, { value: "project_gate", label: "Project Gate" }
];

const DOC_MAP: Record<string, string[]> = {
  penetration_test: ["Architecture Diagram", "Network Diagram", "Rules of Engagement"],
  vulnerability_assessment: ["Architecture Diagram", "Network Diagram", "Previous Test Report"],
  code_review: ["Architecture Diagram", "Data Flow Diagram", "Scope Statement"],
  cloud_security_review: ["Architecture Diagram", "Scope Statement", "NDA"],
  third_party_assessment: ["Architecture Diagram", "NDA", "Previous Test Report"]
};

const LIFECYCLE = [
  { step: 1, label: "Request Intake", desc: "Submit project details and documents" },
  { step: 2, label: "Review & Approval", desc: "Security team reviews and approves" },
  { step: 3, label: "Scoping & Prerequisites", desc: "Define scope, collect documents" },
  { step: 4, label: "Vendor Assignment & Testing", desc: "Assign vendor and execute tests" }
];

export default function IntakeForm({ onBack, onCreated }: { onBack: () => void; onCreated: (id: string) => void }) {
  const [form, setForm] = useState({
    u_project_name: "", u_testing_category: "", u_environment: "",
    u_data_classification: "", u_requested_start_date: "",
    u_business_justification: "", u_compliance_driver: "",
    u_environment_detail: "", u_department: "", state: "2"
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function update(field: string, val: string) { setForm(prev => ({ ...prev, [field]: val })); }

  const requiredDocs = DOC_MAP[form.u_testing_category] || [];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.u_project_name || !form.u_testing_category) {
      setError("Project Name and Testing Type are required.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const result = await createRequest(form);
      const id = result.sys_id?.value || result.sys_id;
      onCreated(id);
    } catch {
      setError("Failed to submit request. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="ws-intake">
      <button className="stm-btn stm-btn--ghost" onClick={onBack}><ArrowLeft size={16} /> Back to Dashboard</button>

      <div className="ws-intake__layout">
        {/* Main form card */}
        <div className="ws-intake__card">
          <div className="ws-intake__header">
            <ShieldPlus size={22} />
            <div>
              <h1>Security Testing Request</h1>
              <p className="ws-intake__subtitle">Submit a new request for security testing</p>
            </div>
          </div>

          <form className="ws-intake__form" onSubmit={handleSubmit}>
            <div className="ws-intake__section">
              <h3>Project Details</h3>
              <div className="ws-intake__grid">
                <div className="ws-intake__field">
                  <label>Project Name *</label>
                  <input className="stm-input" value={form.u_project_name} onChange={e => update("u_project_name", e.target.value)} placeholder="Application or project name" />
                </div>
                <div className="ws-intake__field">
                  <label>Testing Type *</label>
                  <select className="stm-select" value={form.u_testing_category} onChange={e => update("u_testing_category", e.target.value)}>
                    <option value="">-- Select --</option>
                    {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                  </select>
                </div>
                <div className="ws-intake__field">
                  <label>Environment</label>
                  <select className="stm-select" value={form.u_environment} onChange={e => update("u_environment", e.target.value)}>
                    <option value="">-- Select --</option>
                    {ENVIRONMENTS.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                  </select>
                </div>
                <div className="ws-intake__field">
                  <label>Requested Start Date</label>
                  <input className="stm-input" type="date" value={form.u_requested_start_date} onChange={e => update("u_requested_start_date", e.target.value)} />
                </div>
                <div className="ws-intake__field">
                  <label>Data Classification</label>
                  <select className="stm-select" value={form.u_data_classification} onChange={e => update("u_data_classification", e.target.value)}>
                    <option value="">-- Select --</option>
                    {CLASSIFICATIONS.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                  </select>
                </div>
                <div className="ws-intake__field">
                  <label>Compliance Driver</label>
                  <select className="stm-select" value={form.u_compliance_driver} onChange={e => update("u_compliance_driver", e.target.value)}>
                    <option value="">-- Select --</option>
                    {COMPLIANCE.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* Upload Documents section */}
            <div className="ws-intake__section">
              <h3><Upload size={16} /> Upload Documents</h3>
              {requiredDocs.length > 0 ? (
                <div className="ws-intake__docs">
                  {requiredDocs.map((doc, i) => (
                    <div key={i} className="ws-intake__doc-row">
                      <div className="ws-intake__doc-name"><FileText size={14} /> {doc}</div>
                      <label className="stm-btn stm-btn--outline stm-btn--sm">
                        Choose File <input type="file" style={{ display: "none" }} />
                      </label>
                    </div>
                  ))}
                  <p className="ws-intake__doc-hint">Documents can also be uploaded after submission during the scoping phase.</p>
                </div>
              ) : (
                <p className="ws-intake__doc-hint">Select a testing type to see required documents.</p>
              )}
            </div>

            <div className="ws-intake__section">
              <h3>Additional Information</h3>
              <div className="ws-intake__field ws-intake__field--full">
                <label>Business Justification</label>
                <textarea className="stm-textarea" rows={3} value={form.u_business_justification} onChange={e => update("u_business_justification", e.target.value)} placeholder="Explain why this testing is needed..." />
              </div>
            </div>

            {error && <p className="ws-intake__error">{error}</p>}
            <div className="ws-intake__actions">
              <button type="button" className="stm-btn stm-btn--ghost" onClick={onBack}>Cancel</button>
              <button type="submit" className="stm-btn stm-btn--primary" disabled={submitting}>
                {submitting ? "Submitting..." : "Submit"} {!submitting && <ArrowRight size={14} />}
              </button>
            </div>
          </form>
        </div>

        {/* Lifecycle sidebar */}
        <div className="ws-intake__sidebar">
          <h3>Request Lifecycle</h3>
          <div className="ws-intake__lifecycle">
            {LIFECYCLE.map((s, i) => (
              <div key={s.step} className={`ws-sidebar-lc__step ${i === 0 ? "ws-sidebar-lc__step--active" : ""}`}>
                <div className="ws-sidebar-lc__icon">
                  {i === 0 ? <CheckCircle size={20} /> : <Circle size={20} />}
                </div>
                <div>
                  <div className="ws-sidebar-lc__label">{s.label}</div>
                  <div className="ws-sidebar-lc__desc">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
