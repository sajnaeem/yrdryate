import React, { useState, useEffect } from 'react';

const RELATIONSHIP_TYPES = ['close friend', 'friend', 'family', 'mentor'];
const CADENCE_OPTIONS = ['weekly', 'bi-weekly', 'monthly', 'quarterly'];

const ContactForm = ({ contact, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    relationshipType: 'friend',
    cadence: 'monthly',
    lastContactDate: '',
    importantDates: [],
    notes: '',
  });

  const [newDate, setNewDate] = useState({ label: '', date: '' });

  useEffect(() => {
    if (contact) {
      setFormData({
        name: contact.name || '',
        relationshipType: contact.relationshipType || 'friend',
        cadence: contact.cadence || 'monthly',
        lastContactDate: contact.lastContactDate || '',
        importantDates: contact.importantDates || [],
        notes: contact.notes || '',
      });
    }
  }, [contact]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddDate = () => {
    if (newDate.label && newDate.date) {
      setFormData((prev) => ({
        ...prev,
        importantDates: [...prev.importantDates, { ...newDate }],
      }));
      setNewDate({ label: '', date: '' });
    }
  };

  const handleRemoveDate = (index) => {
    setFormData((prev) => ({
      ...prev,
      importantDates: prev.importantDates.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;
    onSave(formData);
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="name">Name *</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter name"
          required
          autoFocus
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="relationshipType">Relationship</label>
          <select
            id="relationshipType"
            name="relationshipType"
            value={formData.relationshipType}
            onChange={handleChange}
          >
            {RELATIONSHIP_TYPES.map((type) => (
              <option key={type} value={type}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="cadence">Contact Cadence</label>
          <select
            id="cadence"
            name="cadence"
            value={formData.cadence}
            onChange={handleChange}
          >
            {CADENCE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="lastContactDate">Last Contact Date</label>
        <input
          type="date"
          id="lastContactDate"
          name="lastContactDate"
          value={formData.lastContactDate}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Important Dates</label>
        <div className="important-dates-list">
          {formData.importantDates.map((date, index) => (
            <div key={index} className="important-date-item">
              <span>
                {date.label}: {new Date(date.date).toLocaleDateString()}
              </span>
              <button
                type="button"
                className="btn-icon"
                onClick={() => handleRemoveDate(index)}
              >
                ×
              </button>
            </div>
          ))}
        </div>
        <div className="add-date-row">
          <input
            type="text"
            placeholder="Label (e.g., Birthday)"
            value={newDate.label}
            onChange={(e) =>
              setNewDate((prev) => ({ ...prev, label: e.target.value }))
            }
          />
          <input
            type="date"
            value={newDate.date}
            onChange={(e) =>
              setNewDate((prev) => ({ ...prev, date: e.target.value }))
            }
          />
          <button
            type="button"
            className="btn-secondary"
            onClick={handleAddDate}
            disabled={!newDate.label || !newDate.date}
          >
            Add
          </button>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="notes">Life Context Notes</label>
        <textarea
          id="notes"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          placeholder="Job, location, family situation, what they're working on..."
          rows={4}
        />
      </div>

      <div className="form-actions">
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn-primary">
          {contact ? 'Update Contact' : 'Add Contact'}
        </button>
      </div>
    </form>
  );
};

export default ContactForm;
