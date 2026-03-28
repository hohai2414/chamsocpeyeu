import React from 'react';
import './SummaryCard.css';

function SummaryCard({ value, label }) {
  return (
    <div className="summary-card">
      <div className="summary-value">{value}</div>
      <div className="summary-label">{label}</div>
    </div>
  );
}

export default SummaryCard;
