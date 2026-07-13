import React from "react";
import { Info } from "../utils/icons";

const CATEGORIES = [
  { value: "penetration_test", label: "Penetration Test", tip: "Simulate real-world attacks to identify exploitable vulnerabilities" },
  { value: "vulnerability_assessment", label: "Vulnerability Assessment", tip: "Scan and identify known security vulnerabilities in systems" },
  { value: "code_review", label: "Code Review", tip: "Manual or automated analysis of source code for security flaws" },
  { value: "cloud_security_review", label: "Cloud Security Review", tip: "Assess cloud infrastructure configuration and security posture" },
  { value: "third_party_assessment", label: "Third-Party Assessment", tip: "Evaluate security of external vendor integrations" }
];

const APP_TYPES = [
  { value: "web_application", label: "Web Application" }, { value: "mobile_app", label: "Mobile App" },
  { value: "api", label: "API" }, { value: "internal_system", label: "Internal System" },
  { value: "infrastructure", label: "Infrastructure" }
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

export default function StepProject({ form, update }) {
  return (
    <div className="stm-form-grid">
      <div className="stm-field"><label>Project / Application Name *</label>
        <input className="stm-input" value={form.u_project_name} onChange={e => update("u_project_name", e.target.value)} placeholder="Enter project or application name" />
      </div>
      <div className="stm-field"><label>Testing Category *</label>
        <select className="stm-select" value={form.u_testing_category} onChange={e => update("u_testing_category", e.target.value)}>
          <option value="">-- Select --</option>
          {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
        {form.u_testing_category && <div className="stm-tooltip"><Info size={14} /> {CATEGORIES.find(c => c.value === form.u_testing_category)?.tip}</div>}
      </div>
      <div className="stm-field"><label>Application Type</label>
        <select className="stm-select" value={form.u_app_type} onChange={e => update("u_app_type", e.target.value)}>
          <option value="">-- Select --</option>
          {APP_TYPES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
      </div>
      <div className="stm-field"><label>Data Classification</label>
        <select className="stm-select" value={form.u_data_classification} onChange={e => update("u_data_classification", e.target.value)}>
          <option value="">-- Select --</option>
          {CLASSIFICATIONS.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
      </div>
      <div className="stm-field stm-field--full"><label>Business Justification *</label>
        <textarea className="stm-textarea" rows={4} value={form.u_business_justification} onChange={e => update("u_business_justification", e.target.value)} placeholder="Explain why this testing is needed..." />
      </div>
      <div className="stm-field"><label>Compliance Driver</label>
        <select className="stm-select" value={form.u_compliance_driver} onChange={e => update("u_compliance_driver", e.target.value)}>
          <option value="">-- Select --</option>
          {COMPLIANCE.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
      </div>
      <div className="stm-field"><label>Requested Start Date</label>
        <input className="stm-input" type="date" value={form.u_requested_start_date} onChange={e => update("u_requested_start_date", e.target.value)} />
      </div>
    </div>
  );
}
