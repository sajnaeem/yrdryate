import React, { useState } from 'react';

const TouchpointForm = ({ onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    type: 'meaningful',
    note: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form className="touchpoint-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Touchpoint Type</label>
        <div className="touchpoint-type-options">
          <label className={`type-option ${formData.type === 'light' ? 'selected' : ''}`}>
            <input
              type="radio"
              name="type"
              value="light"
              checked={formData.type === 'light'}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, type: e.target.value }))
              }
            />
            <span className="type-icon">💬</span>
            <span className="type-label">Light</span>
            <span className="type-desc">Text, like, comment</span>
          </label>
          <label className={`type-option ${formData.type === 'meaningful' ? 'selected' : ''}`}>
            <input
              type="radio"
              name="type"
              value="meaningful"
              checked={formData.type === 'meaningful'}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, type: e.target.value }))
              }
            />
            <span className="type-icon">🤝</span>
            <span className="type-label">Meaningful</span>
            <span className="type-desc">Call, video, hangout</span>
          </label>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="note">Quick Note (optional)</label>
        <textarea
          id="note"
          value={formData.note}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, note: e.target.value }))
          }
          placeholder="What did you discuss?"
          rows={3}
        />
      </div>

      <div className="form-actions">
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn-primary">
          Log Touchpoint
        </button>
      </div>
    </form>
  );
};

export default TouchpointForm;
