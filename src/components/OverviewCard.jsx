import React from 'react';
import './OverviewCard.css';

// theme can be 'blue', 'orange', or 'green'
function OverviewCard({ title, value, theme = 'blue', fullWidth = false }) {
  return (
    <div className={`overview-card theme-${theme} ${fullWidth ? 'full-width' : ''}`}>
      <h3 className="overview-title">{title}</h3>
      <div className="overview-value-container">
        <span className="overview-value">{value || '-'}</span>
      </div>
    </div>
  );
}

export default OverviewCard;
