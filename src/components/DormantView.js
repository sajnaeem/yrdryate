import React from 'react';
import ContactCard from './ContactCard';
import { isDormant, getDaysOverdue } from '../utils/dateUtils';

const DormantView = ({
  contacts,
  getHealth,
  getLastTouchpoint,
  onContactClick,
  onQuickTouch,
}) => {
  // Filter to dormant contacts (2x+ overdue) and sort by most overdue
  const dormantContacts = contacts
    .filter((contact) => isDormant(contact.lastContactDate, contact.cadence))
    .map((contact) => ({
      ...contact,
      daysOverdue: getDaysOverdue(contact.lastContactDate, contact.cadence),
    }))
    .sort((a, b) => b.daysOverdue - a.daysOverdue);

  return (
    <div className="view">
      <div className="view-header">
        <h1>Dormant Relationships</h1>
        <p className="view-subtitle">
          Contacts 2x+ overdue on their cadence — these relationships are drifting
        </p>
      </div>

      {dormantContacts.length === 0 ? (
        <div className="empty-state">
          <p>✨ No dormant relationships!</p>
          <p>You're maintaining all your connections well.</p>
        </div>
      ) : (
        <div className="contact-list">
          {dormantContacts.map((contact) => (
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

export default DormantView;
