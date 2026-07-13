import React from "react";

const ENVIRONMENTS = [
  { value: "production", label: "Production" }, { value: "uat", label: "UAT" },
  { value: "development", label: "Development" }, { value: "cloud", label: "Cloud (AWS/Azure/GCP)" }
];

export default function StepEnvironment({ form, update }) {
  return (
    <div className="stm-form-grid">
      <div className="stm-field">
        <label>Testing Environment</label>
        <select className="stm-select" value={form.u_environment} onChange={e => update("u_environment", e.target.value)}>
          <option value="">-- Select --</option>
          {ENVIRONMENTS.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
      </div>
      <div className="stm-field">
        <label>Department</label>
        <input className="stm-input" value={form.u_department} onChange={e => update("u_department", e.target.value)} placeholder="e.g. Engineering, Finance" />
      </div>
      <div className="stm-field stm-field--full">
        <label>Environment URL / IP Range</label>
        <input className="stm-input" value={form.u_environment_detail} onChange={e => update("u_environment_detail", e.target.value)} placeholder="e.g. https://app.example.com or 10.0.0.0/24" />
      </div>
    </div>
  );
}
