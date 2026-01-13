import React from 'react';
import ContactCard from './ContactCard';
import { getDaysOverdue } from '../utils/dateUtils';

const ReachOutView = ({
  contacts,
  getHealth,
  getLastTouchpoint,
  onContactClick,
  onQuickTouch,
}) => {
  // Sort by most overdue first
  const sortedContacts = [...contacts]
    .map((contact) => ({
      ...contact,
      daysOverdue: getDaysOverdue(contact.lastContactDate, contact.cadence),
    }))
    .filter((contact) => contact.daysOverdue > 0)
    .sort((a, b) => b.daysOverdue - a.daysOverdue);

  return (
    <div className="view">
      <div className="view-header">
        <h1>Reach Out Today</h1>
        <p className="view-subtitle">
          {sortedContacts.length} contact{sortedContacts.length !== 1 ? 's' : ''} overdue
        </p>
      </div>

      {sortedContacts.length === 0 ? (
        <div className="empty-state">
          <p>🎉 You're all caught up!</p>
          <p>No contacts are overdue for a touchpoint.</p>
        </div>
      ) : (
        <div className="contact-list">
          {sortedContacts.map((contact) => (
            <ContactCard
              key={contact.id}
              contact={contact}
              health={getHealth(contact.id)}
              lastTouchpoint={getLastTouchpoint(contact.id)}
              onClick={onContactClick}
              onQuickTouch={onQuickTouch}
              showOverdue
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ReachOutView;
