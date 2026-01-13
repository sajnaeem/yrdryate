import { useState, useEffect, useCallback } from 'react';
import { getContacts, saveContacts, generateId } from '../utils/storage';

export const useContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadedContacts = getContacts();
    setContacts(loadedContacts);
    setLoading(false);
  }, []);

  const addContact = useCallback((contactData) => {
    const newContact = {
      id: generateId(),
      createdAt: new Date().toISOString(),
      ...contactData,
    };
    setContacts((prev) => {
      const updated = [...prev, newContact];
      saveContacts(updated);
      return updated;
    });
    return newContact;
  }, []);

  const updateContact = useCallback((id, updates) => {
    setContacts((prev) => {
      const updated = prev.map((contact) =>
        contact.id === id ? { ...contact, ...updates } : contact
      );
      saveContacts(updated);
      return updated;
    });
  }, []);

  const deleteContact = useCallback((id) => {
    setContacts((prev) => {
      const updated = prev.filter((contact) => contact.id !== id);
      saveContacts(updated);
      return updated;
    });
  }, []);

  const getContact = useCallback(
    (id) => {
      return contacts.find((contact) => contact.id === id);
    },
    [contacts]
  );

  return {
    contacts,
    loading,
    addContact,
    updateContact,
    deleteContact,
    getContact,
  };
};
