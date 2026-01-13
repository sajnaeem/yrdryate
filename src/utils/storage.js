const CONTACTS_KEY = 'relationship_crm_contacts';
const TOUCHPOINTS_KEY = 'relationship_crm_touchpoints';

export const getContacts = () => {
  try {
    const data = localStorage.getItem(CONTACTS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading contacts from localStorage:', error);
    return [];
  }
};

export const saveContacts = (contacts) => {
  try {
    localStorage.setItem(CONTACTS_KEY, JSON.stringify(contacts));
  } catch (error) {
    console.error('Error saving contacts to localStorage:', error);
  }
};

export const getTouchpoints = () => {
  try {
    const data = localStorage.getItem(TOUCHPOINTS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading touchpoints from localStorage:', error);
    return [];
  }
};

export const saveTouchpoints = (touchpoints) => {
  try {
    localStorage.setItem(TOUCHPOINTS_KEY, JSON.stringify(touchpoints));
  } catch (error) {
    console.error('Error saving touchpoints to localStorage:', error);
  }
};

export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};
