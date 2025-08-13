// src/components/HealthStatusCard.jsx
import React from 'react';
import '../styles/HealthStatusCard.css';

const HealthStatusCard = ({ data }) => {
  const { label, progress, date, icon, color } = data;

  const formattedDate = new Date(date).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <div className="health-card">
      <div className="icon-label">
        <img src={icon} alt={label} className="health-icon" />
        <h4>{label}</h4>
      </div>

      <div className="date">{formattedDate}</div>

      <div className="progress-bar-background">
        <div
          className="progress-bar-fill"
          style={{
            width: `${progress}%`,
            backgroundColor: color || '#007bff',
          }}
        ></div>
      </div>

      <div className="progress-label">{progress}%</div>
    </div>
  );
};

export default HealthStatusCard;
