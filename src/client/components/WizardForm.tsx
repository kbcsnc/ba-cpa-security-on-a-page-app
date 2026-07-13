import React, { useState } from "react";
import { ShieldCheck, ArrowRight, ArrowLeft } from "../utils/icons";
import StepProject from "./StepProject";
import StepEnvironment from "./StepEnvironment";
import StepDocuments from "./StepDocuments";
import { createRequest } from "../services/api";

const STEPS = ["Project Details", "Environment & Technical", "Documents Upload"];

export default function WizardForm({ onSubmitted, onCancel }) {
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    u_project_name: "", u_testing_category: "", u_app_type: "",
    u_data_classification: "", u_business_justification: "",
    u_compliance_driver: "", u_requested_start_date: "",
    u_environment: "", u_environment_detail: "", u_department: "",
    state: "2"
  });

  function update(field: string, val: string) {
    setForm(prev => ({ ...prev, [field]: val }));
  }

  async function handleSubmit() {
    setSubmitting(true);
    try {
      const result = await createRequest(form);
      onSubmitted(result.sys_id?.value || result.sys_id, result.number?.display_value || result.number);
    } catch { setSubmitting(false); }
  }

  return (
    <div className="stm-wizard">
      <div className="stm-wizard__header">
        <ShieldCheck size={28} className="stm-icon--accent" />
        <h1>New Security Testing Request</h1>
      </div>
      <div className="stm-stepper">
        {STEPS.map((s, i) => (
          <div key={i} className={`stm-stepper__step ${i === step ? "stm-stepper__step--active" : ""} ${i < step ? "stm-stepper__step--done" : ""}`}>
            <span className="stm-stepper__num">{i < step ? "✓" : i + 1}</span>
            <span className="stm-stepper__label">{s}</span>
          </div>
        ))}
      </div>
      <div className="stm-wizard__body">
        {step === 0 && <StepProject form={form} update={update} />}
        {step === 1 && <StepEnvironment form={form} update={update} />}
        {step === 2 && <StepDocuments form={form} />}
      </div>
      <div className="stm-wizard__actions">
        {step > 0 && <button className="stm-btn stm-btn--secondary" onClick={() => setStep(step - 1)}><ArrowLeft size={16} /> Back</button>}
        <button className="stm-btn stm-btn--ghost" onClick={onCancel}>Cancel</button>
        {step < 2 ? (
          <button className="stm-btn stm-btn--primary" onClick={() => setStep(step + 1)}>Next <ArrowRight size={16} /></button>
        ) : (
          <button className="stm-btn stm-btn--primary" onClick={handleSubmit} disabled={submitting}>
            {submitting ? "Submitting..." : "Submit Request"}
          </button>
        )}
      </div>
    </div>
  );
}
