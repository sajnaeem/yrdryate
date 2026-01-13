import React from 'react';
import HealthIndicator from './HealthIndicator';
import { formatRelativeDate, getDaysOverdue } from '../utils/dateUtils';

const ContactCard = ({
  contact,
  health,
  lastTouchpoint,
  onClick,
  onQuickTouch,
  showOverdue = false,
}) => {
  const daysOverdue = getDaysOverdue(contact.lastContactDate, contact.cadence);

  const handleQuickTouch = (e) => {
    e.stopPropagation();
    onQuickTouch(contact.id);
  };

  return (
    <div className="contact-card" onClick={() => onClick(contact.id)}>
      <div className="contact-card-header">
        <div className="contact-card-title">
          <HealthIndicator health={health} />
          <h3>{contact.name}</h3>
        </div>
        <span className="relationship-badge">{contact.relationshipType}</span>
      </div>

      <div className="contact-card-meta">
        <span className="cadence">{contact.cadence}</span>
        <span className="last-contact">
          {formatRelativeDate(contact.lastContactDate)}
        </span>
      </div>

      {showOverdue && daysOverdue > 0 && (
        <div className="overdue-info">
          <span className="days-overdue">{daysOverdue} days overdue</span>
        </div>
      )}

      {lastTouchpoint && lastTouchpoint.note && (
        <div className="last-note">
          <span className="note-label">Last note:</span>
          <span className="note-text">{lastTouchpoint.note}</span>
        </div>
      )}

      <div className="contact-card-actions">
        <button
          className="btn-touch"
          onClick={handleQuickTouch}
          title="Log a touchpoint"
        >
          📞 Reached out
        </button>
      </div>
    </div>
  );
};

export default ContactCard;
