import { useState, useEffect, useCallback } from 'react';
import { getTouchpoints, saveTouchpoints, generateId } from '../utils/storage';

export const useTouchpoints = () => {
  const [touchpoints, setTouchpoints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadedTouchpoints = getTouchpoints();
    setTouchpoints(loadedTouchpoints);
    setLoading(false);
  }, []);

  const addTouchpoint = useCallback((touchpointData) => {
    const newTouchpoint = {
      id: generateId(),
      date: new Date().toISOString(),
      ...touchpointData,
    };
    setTouchpoints((prev) => {
      const updated = [...prev, newTouchpoint];
      saveTouchpoints(updated);
      return updated;
    });
    return newTouchpoint;
  }, []);

  const getContactTouchpoints = useCallback(
    (contactId) => {
      return touchpoints
        .filter((tp) => tp.contactId === contactId)
        .sort((a, b) => new Date(b.date) - new Date(a.date));
    },
    [touchpoints]
  );

  const getLastTouchpoint = useCallback(
    (contactId) => {
      const contactTouchpoints = getContactTouchpoints(contactId);
      return contactTouchpoints.length > 0 ? contactTouchpoints[0] : null;
    },
    [getContactTouchpoints]
  );

  const deleteTouchpoint = useCallback((id) => {
    setTouchpoints((prev) => {
      const updated = prev.filter((tp) => tp.id !== id);
      saveTouchpoints(updated);
      return updated;
    });
  }, []);

  const deleteContactTouchpoints = useCallback((contactId) => {
    setTouchpoints((prev) => {
      const updated = prev.filter((tp) => tp.contactId !== contactId);
      saveTouchpoints(updated);
      return updated;
    });
  }, []);

  return {
    touchpoints,
    loading,
    addTouchpoint,
    getContactTouchpoints,
    getLastTouchpoint,
    deleteTouchpoint,
    deleteContactTouchpoints,
  };
};
