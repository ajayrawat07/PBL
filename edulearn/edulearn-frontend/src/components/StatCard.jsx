import React from 'react';

const StatCard = ({
  icon: Icon,
  label,
  value,
  subtext,
  iconColor = 'var(--accent-600)',
  iconBg = 'var(--accent-light)',
}) => {
  return (
    <div className="stat-card">
      <div>
        <p style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '4px' }}>
          {label}
        </p>
        <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary-900)', lineHeight: 1 }}>
          {value}
        </h3>
        {subtext && (
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '6px' }}>
            {subtext}
          </p>
        )}
      </div>
      {Icon && (
        <div className="stat-icon" style={{ backgroundColor: iconBg, color: iconColor }}>
          <Icon size={24} />
        </div>
      )}
    </div>
  );
};

export default StatCard;
