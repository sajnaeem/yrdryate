import React, { useState, useCallback } from 'react';
import { useContacts } from './hooks/useContacts';
import { useTouchpoints } from './hooks/useTouchpoints';
import { calculateHealthScore, getTodayString } from './utils/dateUtils';

import ContactForm from './components/ContactForm';
import ContactDetail from './components/ContactDetail';
import ReachOutView from './components/ReachOutView';
import DormantView from './components/DormantView';
import UpcomingView from './components/UpcomingView';
import AllContactsView from './components/AllContactsView';

import './App.css';

const VIEWS = {
  REACH_OUT: 'reach-out',
  DORMANT: 'dormant',
  UPCOMING: 'upcoming',
  ALL: 'all',
  DETAIL: 'detail',
  ADD: 'add',
  EDIT: 'edit',
};

function App() {
  const {
    contacts,
    loading: contactsLoading,
    addContact,
    updateContact,
    deleteContact,
    getContact,
  } = useContacts();

  const {
    touchpoints,
    loading: touchpointsLoading,
    addTouchpoint,
    getContactTouchpoints,
    getLastTouchpoint,
    deleteContactTouchpoints,
  } = useTouchpoints();

  const [currentView, setCurrentView] = useState(VIEWS.REACH_OUT);
  const [selectedContactId, setSelectedContactId] = useState(null);
  const [editingContact, setEditingContact] = useState(null);

  const getHealth = useCallback(
    (contactId) => {
      const contact = getContact(contactId);
      if (!contact) return 'red';
      const contactTouchpoints = getContactTouchpoints(contactId);
      return calculateHealthScore(contactTouchpoints, contact.cadence);
    },
    [getContact, getContactTouchpoints]
  );

  const handleContactClick = (contactId) => {
    setSelectedContactId(contactId);
    setCurrentView(VIEWS.DETAIL);
  };

  const handleQuickTouch = (contactId) => {
    const today = getTodayString();
    addTouchpoint({
      contactId,
      type: 'meaningful',
      note: '',
    });
    updateContact(contactId, { lastContactDate: today });
  };

  const handleAddTouchpoint = (contactId, data) => {
    const today = getTodayString();
    addTouchpoint({
      contactId,
      ...data,
    });
    updateContact(contactId, { lastContactDate: today });
  };

  const handleSaveContact = (data) => {
    if (editingContact) {
      updateContact(editingContact.id, data);
      setEditingContact(null);
      setCurrentView(VIEWS.DETAIL);
    } else {
      const newContact = addContact(data);
      setSelectedContactId(newContact.id);
      setCurrentView(VIEWS.DETAIL);
    }
  };

  const handleEditContact = (contact) => {
    setEditingContact(contact);
    setCurrentView(VIEWS.EDIT);
  };

  const handleDeleteContact = (contactId) => {
    deleteContact(contactId);
    deleteContactTouchpoints(contactId);
    setSelectedContactId(null);
    setCurrentView(VIEWS.ALL);
  };

  const handleBackFromDetail = () => {
    setSelectedContactId(null);
    setCurrentView(VIEWS.ALL);
  };

  const handleCancelForm = () => {
    if (editingContact) {
      setEditingContact(null);
      setCurrentView(VIEWS.DETAIL);
    } else {
      setCurrentView(VIEWS.ALL);
    }
  };

  if (contactsLoading || touchpointsLoading) {
    return (
      <div className="app loading">
        <p>Loading...</p>
      </div>
    );
  }

  const renderView = () => {
    switch (currentView) {
      case VIEWS.ADD:
      case VIEWS.EDIT:
        return (
          <div className="view">
            <div className="view-header">
              <h1>{editingContact ? 'Edit Contact' : 'Add Contact'}</h1>
            </div>
            <ContactForm
              contact={editingContact}
              onSave={handleSaveContact}
              onCancel={handleCancelForm}
            />
          </div>
        );

      case VIEWS.DETAIL:
        const contact = getContact(selectedContactId);
        if (!contact) {
          setCurrentView(VIEWS.ALL);
          return null;
        }
        return (
          <ContactDetail
            contact={contact}
            health={getHealth(selectedContactId)}
            touchpoints={getContactTouchpoints(selectedContactId)}
            onEdit={handleEditContact}
            onDelete={handleDeleteContact}
            onAddTouchpoint={handleAddTouchpoint}
            onBack={handleBackFromDetail}
          />
        );

      case VIEWS.REACH_OUT:
        return (
          <ReachOutView
            contacts={contacts}
            getHealth={getHealth}
            getLastTouchpoint={getLastTouchpoint}
            onContactClick={handleContactClick}
            onQuickTouch={handleQuickTouch}
          />
        );

      case VIEWS.DORMANT:
        return (
          <DormantView
            contacts={contacts}
            getHealth={getHealth}
            getLastTouchpoint={getLastTouchpoint}
            onContactClick={handleContactClick}
            onQuickTouch={handleQuickTouch}
          />
        );

      case VIEWS.UPCOMING:
        return (
          <UpcomingView
            contacts={contacts}
            onContactClick={handleContactClick}
          />
        );

      case VIEWS.ALL:
      default:
        return (
          <AllContactsView
            contacts={contacts}
            getHealth={getHealth}
            getLastTouchpoint={getLastTouchpoint}
            onContactClick={handleContactClick}
            onQuickTouch={handleQuickTouch}
            onAddContact={() => setCurrentView(VIEWS.ADD)}
          />
        );
    }
  };

  const isNavVisible =
    currentView !== VIEWS.ADD &&
    currentView !== VIEWS.EDIT &&
    currentView !== VIEWS.DETAIL;

  return (
    <div className="app">
      <main className="main-content">{renderView()}</main>

      {isNavVisible && (
        <nav className="bottom-nav">
          <button
            className={`nav-item ${currentView === VIEWS.REACH_OUT ? 'active' : ''}`}
            onClick={() => setCurrentView(VIEWS.REACH_OUT)}
          >
            <span className="nav-icon">📞</span>
            <span className="nav-label">Reach Out</span>
          </button>
          <button
            className={`nav-item ${currentView === VIEWS.DORMANT ? 'active' : ''}`}
            onClick={() => setCurrentView(VIEWS.DORMANT)}
          >
            <span className="nav-icon">💤</span>
            <span className="nav-label">Dormant</span>
          </button>
          <button
            className={`nav-item ${currentView === VIEWS.UPCOMING ? 'active' : ''}`}
            onClick={() => setCurrentView(VIEWS.UPCOMING)}
          >
            <span className="nav-icon">🎂</span>
            <span className="nav-label">Upcoming</span>
          </button>
          <button
            className={`nav-item ${currentView === VIEWS.ALL ? 'active' : ''}`}
            onClick={() => setCurrentView(VIEWS.ALL)}
          >
            <span className="nav-icon">👥</span>
            <span className="nav-label">All</span>
          </button>
        </nav>
      )}
    </div>
  );
}

export default App;
