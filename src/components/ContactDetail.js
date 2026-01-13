import React, { useState } from 'react';
import HealthIndicator from './HealthIndicator';
import TouchpointForm from './TouchpointForm';
import { formatDate, formatRelativeDate, getDaysOverdue, CADENCE_DAYS } from '../utils/dateUtils';

const ContactDetail = ({
  contact,
  health,
  touchpoints,
  onEdit,
  onDelete,
  onAddTouchpoint,
  onBack,
}) => {
  const [showTouchpointForm, setShowTouchpointForm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const daysOverdue = getDaysOverdue(contact.lastContactDate, contact.cadence);
  const daysUntilDue = -daysOverdue;

  const handleAddTouchpoint = (data) => {
    onAddTouchpoint(contact.id, data);
    setShowTouchpointForm(false);
  };

  const handleDelete = () => {
    onDelete(contact.id);
    onBack();
  };

  return (
    <div className="contact-detail">
      <div className="detail-header">
        <button className="btn-back" onClick={onBack}>
          ← Back
        </button>
        <div className="detail-actions">
          <button className="btn-secondary" onClick={() => onEdit(contact)}>
            Edit
          </button>
          <button
            className="btn-danger"
            onClick={() => setShowDeleteConfirm(true)}
          >
            Delete
          </button>
        </div>
      </div>

      <div className="detail-main">
        <div className="detail-title">
          <HealthIndicator health={health} size="large" />
          <h1>{contact.name}</h1>
        </div>

        <div className="detail-badges">
          <span className="relationship-badge">{contact.relationshipType}</span>
          <span className="cadence-badge">{contact.cadence}</span>
        </div>

        <div className="detail-status">
          {daysOverdue > 0 ? (
            <p className="status-overdue">
              ⚠️ {daysOverdue} days overdue for contact
            </p>
          ) : (
            <p className="status-ok">
              ✓ Due in {daysUntilDue} days
            </p>
          )}
          <p className="last-contact">
            Last contact: {formatRelativeDate(contact.lastContactDate)}
            {contact.lastContactDate && ` (${formatDate(contact.lastContactDate)})`}
          </p>
        </div>

        {contact.importantDates && contact.importantDates.length > 0 && (
          <div className="detail-section">
            <h2>Important Dates</h2>
            <ul className="important-dates">
              {contact.importantDates.map((date, index) => (
                <li key={index}>
                  <strong>{date.label}:</strong> {formatDate(date.date)}
                </li>
              ))}
            </ul>
          </div>
        )}

        {contact.notes && (
          <div className="detail-section">
            <h2>Life Context</h2>
            <p className="notes-text">{contact.notes}</p>
          </div>
        )}

        <div className="detail-section">
          <div className="section-header">
            <h2>Touchpoint History</h2>
            <button
              className="btn-primary"
              onClick={() => setShowTouchpointForm(true)}
            >
              + Log Touchpoint
            </button>
          </div>

          {showTouchpointForm && (
            <div className="modal-overlay">
              <div className="modal">
                <h3>Log Touchpoint</h3>
                <TouchpointForm
                  onSave={handleAddTouchpoint}
                  onCancel={() => setShowTouchpointForm(false)}
                />
              </div>
            </div>
          )}

          {touchpoints.length === 0 ? (
            <p className="empty-state">No touchpoints logged yet</p>
          ) : (
            <ul className="touchpoint-list">
              {touchpoints.map((tp) => (
                <li key={tp.id} className="touchpoint-item">
                  <div className="touchpoint-header">
                    <span className="touchpoint-type">
                      {tp.type === 'meaningful' ? '🤝' : '💬'}{' '}
                      {tp.type === 'meaningful' ? 'Meaningful' : 'Light'}
                    </span>
                    <span className="touchpoint-date">
                      {formatRelativeDate(tp.date)}
                    </span>
                  </div>
                  {tp.note && <p className="touchpoint-note">{tp.note}</p>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {showDeleteConfirm && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Delete Contact</h3>
            <p>
              Are you sure you want to delete {contact.name}? This will also
              remove all touchpoint history.
            </p>
            <div className="form-actions">
              <button
                className="btn-secondary"
                onClick={() => setShowDeleteConfirm(false)}
              >
                Cancel
              </button>
              <button className="btn-danger" onClick={handleDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactDetail;
