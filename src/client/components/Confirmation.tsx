import React from "react";
import { CheckCircle2, ArrowRight } from "../utils/icons";

export default function Confirmation({ number, onTrack }) {
  return (
    <div className="stm-confirm">
      <CheckCircle2 size={64} className="stm-icon--positive" />
      <h1>Request Submitted Successfully</h1>
      <p className="stm-confirm__number">Request Number: <strong>{number || "SECTEST"}</strong></p>
      <div className="stm-confirm__steps">
        <h3>What happens next?</h3>
        <ol>
          <li>The Security Team will review your request within 2 business days</li>
          <li>You will be notified once the review is complete</li>
          <li>Additional documents may be requested during the scoping phase</li>
          <li>Testing will commence after vendor assignment</li>
        </ol>
      </div>
      <button className="stm-btn stm-btn--primary" onClick={onTrack}>
        Track My Requests <ArrowRight size={16} />
      </button>
    </div>
  );
}
