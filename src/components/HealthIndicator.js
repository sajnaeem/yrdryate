import React from 'react';

const HealthIndicator = ({ health, size = 'small' }) => {
  const colors = {
    green: '#22c55e',
    yellow: '#eab308',
    red: '#ef4444',
  };

  const sizes = {
    small: 10,
    medium: 14,
    large: 18,
  };

  return (
    <span
      className="health-indicator"
      style={{
        display: 'inline-block',
        width: sizes[size],
        height: sizes[size],
        borderRadius: '50%',
        backgroundColor: colors[health] || colors.red,
        marginRight: '8px',
        flexShrink: 0,
      }}
      title={`Relationship health: ${health}`}
    />
  );
};

export default HealthIndicator;
