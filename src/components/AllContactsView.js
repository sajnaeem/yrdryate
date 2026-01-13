import React, { useState, useMemo } from 'react';
import ContactCard from './ContactCard';

const RELATIONSHIP_TYPES = ['all', 'close friend', 'friend', 'family', 'mentor'];

const AllContactsView = ({
  contacts,
  getHealth,
  getLastTouchpoint,
  onContactClick,
  onQuickTouch,
  onAddContact,
}) => {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const filteredContacts = useMemo(() => {
    return contacts
      .filter((contact) => {
        const matchesSearch = contact.name
          .toLowerCase()
          .includes(search.toLowerCase());
        const matchesFilter =
          filter === 'all' || contact.relationshipType === filter;
        return matchesSearch && matchesFilter;
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [contacts, search, filter]);

  return (
    <div className="view">
      <div className="view-header">
        <h1>All Contacts</h1>
        <button className="btn-primary" onClick={onAddContact}>
          + Add Contact
        </button>
      </div>

      <div className="filters">
        <input
          type="text"
          className="search-input"
          placeholder="Search contacts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="filter-select"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          {RELATIONSHIP_TYPES.map((type) => (
            <option key={type} value={type}>
              {type === 'all'
                ? 'All Types'
                : type.charAt(0).toUpperCase() + type.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {filteredContacts.length === 0 ? (
        <div className="empty-state">
          {contacts.length === 0 ? (
            <>
              <p>👋 No contacts yet</p>
              <p>Add your first contact to get started!</p>
            </>
          ) : (
            <p>No contacts match your search</p>
          )}
        </div>
      ) : (
        <div className="contact-list">
          {filteredContacts.map((contact) => (
            <ContactCard
              key={contact.id}
              contact={contact}
              health={getHealth(contact.id)}
              lastTouchpoint={getLastTouchpoint(contact.id)}
              onClick={onContactClick}
              onQuickTouch={onQuickTouch}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AllContactsView;
