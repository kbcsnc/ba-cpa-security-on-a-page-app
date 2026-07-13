import React from "react";
import { UploadCloud } from "../utils/icons";

const DOC_MAP: Record<string, string[]> = {
  penetration_test: ["Architecture Diagram", "Network Diagram", "Rules of Engagement", "NDA"],
  vulnerability_assessment: ["Architecture Diagram", "Network Diagram", "Previous Test Report"],
  code_review: ["Architecture Diagram", "Data Flow Diagram", "Scope Statement"],
  cloud_security_review: ["Architecture Diagram", "Scope Statement", "NDA"],
  third_party_assessment: ["Architecture Diagram", "NDA", "Previous Test Report", "Data Flow Diagram"]
};

export default function StepDocuments({ form }) {
  const docs = DOC_MAP[form.u_testing_category] || ["Architecture Diagram"];

  return (
    <div className="stm-docs">
      <p className="stm-docs__info">Upload the required Phase 1 prerequisite documents below. You can also mark documents as "Will provide later".</p>
      {docs.map((doc, i) => (
        <div key={i} className="stm-docs__item">
          <div className="stm-docs__name"><UploadCloud size={16} /> {doc}</div>
          <div className="stm-docs__actions">
            <label className="stm-btn stm-btn--outline stm-btn--sm">
              Choose File <input type="file" style={{ display: "none" }} />
            </label>
            <label className="stm-checkbox">
              <input type="checkbox" /> Will provide later
            </label>
          </div>
        </div>
      ))}
    </div>
  );
}
