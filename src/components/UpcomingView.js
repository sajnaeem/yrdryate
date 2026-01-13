import React from 'react';
import { getUpcomingDates } from '../utils/dateUtils';

const UpcomingView = ({ contacts, onContactClick }) => {
  const upcomingDates = getUpcomingDates(contacts, 14);

  return (
    <div className="view">
      <div className="view-header">
        <h1>Upcoming Dates</h1>
        <p className="view-subtitle">
          Birthdays and important dates in the next 14 days
        </p>
      </div>

      {upcomingDates.length === 0 ? (
        <div className="empty-state">
          <p>📅 No upcoming dates in the next 2 weeks</p>
        </div>
      ) : (
        <div className="upcoming-list">
          {upcomingDates.map((item, index) => (
            <div
              key={`${item.contactId}-${item.label}-${index}`}
              className="upcoming-item"
              onClick={() => onContactClick(item.contactId)}
            >
              <div className="upcoming-date-indicator">
                {item.daysUntil === 0 ? (
                  <span className="today">Today!</span>
                ) : item.daysUntil === 1 ? (
                  <span className="tomorrow">Tomorrow</span>
                ) : (
                  <span className="days-until">{item.daysUntil} days</span>
                )}
              </div>
              <div className="upcoming-details">
                <h3>{item.contactName}</h3>
                <p className="upcoming-label">{item.label}</p>
              </div>
              <div className="upcoming-full-date">
                {item.date.toLocaleDateString('en-US', {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UpcomingView;
